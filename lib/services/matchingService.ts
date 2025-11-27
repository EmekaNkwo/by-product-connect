import { prisma } from '@/lib/prisma';

export interface MatchCriteria {
    buyerId: string;
    listingId?: string;
    minCompatibilityScore?: number;
    maxDistance?: number;
}

export class MatchingService {
    /**
     * Calculate distance between two coordinates (Haversine formula)
     */
    private calculateDistance(
        lat1: number,
        lon1: number,
        lat2: number,
        lon2: number
    ): number {
        const R = 6371; // Earth's radius in kilometers
        const dLat = this.toRad(lat2 - lat1);
        const dLon = this.toRad(lon2 - lon1);
        const a =
            Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(this.toRad(lat1)) *
            Math.cos(this.toRad(lat2)) *
            Math.sin(dLon / 2) *
            Math.sin(dLon / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c;
    }

    private toRad(degrees: number): number {
        return degrees * (Math.PI / 180);
    }

    /**
     * Calculate compatibility score based on buyer needs and listing specs
     */
    private calculateCompatibilityScore(listing: any, buyer: any): number {
        let score = 70; // Base score

        // Category matching (simplified - in real app, would check buyer preferences)
        // For now, assume all categories are compatible
        score += 10;

        // Quality specifications matching
        if (listing.proteinContent && listing.proteinContent > 10) {
            score += 5; // Higher protein is generally better for feed
        }

        if (listing.moistureContent && listing.moistureContent < 50) {
            score += 5; // Lower moisture is better for storage
        }

        // Certification matching
        if (listing.certifications && listing.certifications.length > 0) {
            score += 10;
        }

        return Math.min(100, score);
    }

    /**
     * Calculate proximity score based on distance
     */
    private calculateProximityScore(distance: number): number {
        if (distance < 50) return 100;
        if (distance < 100) return 90;
        if (distance < 150) return 75;
        if (distance < 250) return 60;
        if (distance < 500) return 40;
        return 20;
    }

    /**
     * Calculate volume score based on quantity matching
     */
    private calculateVolumeScore(listingQuantity: number, buyerNeeds?: number): number {
        if (!buyerNeeds) return 80; // Default score if buyer needs unknown

        const ratio = listingQuantity / buyerNeeds;
        if (ratio >= 0.8 && ratio <= 1.2) return 100; // Perfect match
        if (ratio >= 0.5 && ratio <= 2.0) return 85; // Good match
        if (ratio >= 0.3 && ratio <= 3.0) return 70; // Acceptable
        return 50; // Poor match
    }

    /**
     * Calculate timing score based on availability
     */
    private calculateTimingScore(listing: any): number {
        const now = new Date();
        const availableFrom = new Date(listing.availableFrom);
        const availableUntil = listing.availableUntil
            ? new Date(listing.availableUntil)
            : null;

        if (availableFrom > now) {
            const daysUntil = (availableFrom.getTime() - now.getTime()) / (1000 * 60 * 60 * 24);
            if (daysUntil > 30) return 60; // Too far in future
            if (daysUntil > 14) return 75;
            return 90; // Soon available
        }

        if (availableUntil) {
            const daysRemaining = (availableUntil.getTime() - now.getTime()) / (1000 * 60 * 60 * 24);
            if (daysRemaining < 7) return 50; // Expiring soon
            if (daysRemaining < 14) return 70;
            return 90; // Good time remaining
        }

        return 85; // No expiry, always available
    }

    /**
     * Calculate quality score based on specifications
     */
    private calculateQualityScore(listing: any): number {
        let score = 70;

        // Check if key specifications are present
        if (listing.moistureContent !== null) score += 5;
        if (listing.proteinContent !== null) score += 5;
        if (listing.phLevel !== null) score += 5;
        if (listing.shelfLife !== null) score += 5;

        // Quality indicators
        if (listing.proteinContent && listing.proteinContent > 15) score += 5;
        if (listing.moistureContent && listing.moistureContent < 40) score += 5;

        return Math.min(100, score);
    }

    /**
     * Find matches for a buyer
     */
    async findMatchesForBuyer(buyerId: string, criteria: MatchCriteria = {}) {
        const buyer = await prisma.user.findUnique({
            where: { id: buyerId },
        });

        if (!buyer || buyer.role !== 'BUYER') {
            throw new Error('Invalid buyer');
        }

        const listings = await prisma.listing.findMany({
            where: {
                status: 'ACTIVE',
                ...(criteria.listingId && { id: criteria.listingId }),
            },
            include: {
                processor: true,
            },
        });

        const matches = [];

        for (const listing of listings) {
            if (
                !listing.pickupLatitude ||
                !listing.pickupLongitude ||
                !buyer.latitude ||
                !buyer.longitude
            ) {
                continue;
            }

            const distance = this.calculateDistance(
                listing.pickupLatitude,
                listing.pickupLongitude,
                buyer.latitude,
                buyer.longitude
            );

            if (criteria.maxDistance && distance > criteria.maxDistance) {
                continue;
            }

            const compatibilityScore = this.calculateCompatibilityScore(listing, buyer);
            const proximityScore = this.calculateProximityScore(distance);
            const volumeScore = this.calculateVolumeScore(listing.quantity);
            const timingScore = this.calculateTimingScore(listing);
            const qualityScore = this.calculateQualityScore(listing);

            // Weighted overall score
            const overallScore =
                compatibilityScore * 0.3 +
                proximityScore * 0.25 +
                volumeScore * 0.2 +
                timingScore * 0.15 +
                qualityScore * 0.1;

            if (
                criteria.minCompatibilityScore &&
                overallScore < criteria.minCompatibilityScore
            ) {
                continue;
            }

            const estimatedCost = distance * 2.0; // $2 per km estimate

            matches.push({
                listingId: listing.id,
                buyerId: buyer.id,
                compatibilityScore,
                proximityScore,
                volumeScore,
                timingScore,
                qualityScore,
                overallScore,
                distance,
                estimatedCost,
            });
        }

        // Sort by overall score
        matches.sort((a, b) => b.overallScore - a.overallScore);

        // Create or update match records
        const matchRecords = [];
        for (const match of matches.slice(0, 20)) {
            // Limit to top 20 matches
            const existingMatch = await prisma.match.findFirst({
                where: {
                    listingId: match.listingId,
                    buyerId: match.buyerId,
                },
            });

            if (existingMatch) {
                const updated = await prisma.match.update({
                    where: { id: existingMatch.id },
                    data: match,
                });
                matchRecords.push(updated);
            } else {
                const created = await prisma.match.create({
                    data: match,
                });
                matchRecords.push(created);
            }
        }

        return matchRecords;
    }

    /**
     * Get matches for a listing
     */
    async getMatchesForListing(listingId: string) {
        return prisma.match.findMany({
            where: { listingId },
            include: {
                buyer: {
                    select: {
                        id: true,
                        companyName: true,
                        city: true,
                        state: true,
                        description: true,
                    },
                },
                listing: {
                    select: {
                        id: true,
                        title: true,
                        category: true,
                    },
                },
            },
            orderBy: { overallScore: 'desc' },
        });
    }

    /**
     * Accept a match
     */
    async acceptMatch(matchId: string) {
        return prisma.match.update({
            where: { id: matchId },
            data: { isAccepted: true },
        });
    }
}

export const matchingService = new MatchingService();

