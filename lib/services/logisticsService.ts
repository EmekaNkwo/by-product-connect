import { prisma } from '@/lib/prisma';

export interface RouteOptimizationParams {
    transactionIds: string[];
    startLocation: {
        latitude: number;
        longitude: number;
    };
}

export interface LogisticsData {
    transactionId: string;
    routeId?: string;
    driverName?: string;
    vehicleType?: string;
    vehicleNumber?: string;
    startLocation: string;
    endLocation: string;
    startLatitude?: number;
    startLongitude?: number;
    endLatitude?: number;
    endLongitude?: number;
    distance?: number;
    estimatedDuration?: number;
    actualStartTime?: Date;
    actualEndTime?: Date;
    status?: string;
    cost?: number;
    notes?: string;
}

export class LogisticsService {
    /**
     * Calculate distance between two coordinates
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
     * Estimate transport cost based on distance and quantity
     */
    estimateTransportCost(distance: number, quantity: number): number {
        // Base cost per km
        const baseCostPerKm = 2.0;
        // Additional cost per ton per km
        const costPerTonKm = 0.15;
        return distance * (baseCostPerKm + quantity * costPerTonKm);
    }

    /**
     * Find consolidation opportunities (multiple transactions on same route)
     */
    async findConsolidationOpportunities(transactionIds: string[]) {
        const transactions = await prisma.transaction.findMany({
            where: {
                id: { in: transactionIds },
                status: { in: ['CONFIRMED', 'PENDING'] },
            },
            include: {
                listing: true,
                buyer: true,
                processor: true,
            },
        });

        // Group by similar routes (within 50km of each other)
        const routes: any[] = [];
        const processed = new Set<string>();

        for (const transaction of transactions) {
            if (processed.has(transaction.id)) continue;

            const route = {
                transactions: [transaction],
                startLat: transaction.listing.pickupLatitude,
                startLng: transaction.listing.pickupLongitude,
                endLat: transaction.buyer.latitude,
                endLng: transaction.buyer.longitude,
            };

            // Find nearby transactions
            for (const other of transactions) {
                if (
                    processed.has(other.id) ||
                    other.id === transaction.id ||
                    !other.listing.pickupLatitude ||
                    !other.listing.pickupLongitude ||
                    !other.buyer.latitude ||
                    !other.buyer.longitude
                ) {
                    continue;
                }

                const startDistance = this.calculateDistance(
                    route.startLat!,
                    route.startLng!,
                    other.listing.pickupLatitude!,
                    other.listing.pickupLongitude!
                );

                const endDistance = this.calculateDistance(
                    route.endLat!,
                    route.endLng!,
                    other.buyer.latitude!,
                    other.buyer.longitude!
                );

                // If both start and end are within 50km, consolidate
                if (startDistance < 50 && endDistance < 50) {
                    route.transactions.push(other);
                    processed.add(other.id);
                }
            }

            if (route.startLat && route.startLng && route.endLat && route.endLng) {
                routes.push(route);
                processed.add(transaction.id);
            }
        }

        return routes.map((route, index) => ({
            routeId: `ROUTE-${Date.now()}-${index}`,
            transactions: route.transactions,
            totalDistance: this.calculateDistance(
                route.startLat!,
                route.startLng!,
                route.endLat!,
                route.endLng!
            ),
            totalQuantity: route.transactions.reduce(
                (sum, t) => sum + t.quantity,
                0
            ),
            estimatedCost: this.estimateTransportCost(
                this.calculateDistance(
                    route.startLat!,
                    route.startLng!,
                    route.endLat!,
                    route.endLng!
                ),
                route.transactions.reduce((sum, t) => sum + t.quantity, 0)
            ),
        }));
    }

    /**
     * Create logistics record
     */
    async createLogistics(data: LogisticsData) {
        return prisma.logistics.create({
            data: {
                ...data,
                status: data.status || 'PLANNED',
            },
            include: {
                transaction: {
                    include: {
                        listing: true,
                        buyer: true,
                        processor: true,
                    },
                },
            },
        });
    }

    /**
     * Get logistics for a transaction
     */
    async getLogisticsByTransaction(transactionId: string) {
        return prisma.logistics.findMany({
            where: { transactionId },
            include: {
                transaction: {
                    include: {
                        listing: true,
                        buyer: true,
                        processor: true,
                    },
                },
            },
            orderBy: { createdAt: 'desc' },
        });
    }

    /**
     * Update logistics status
     */
    async updateLogisticsStatus(
        id: string,
        status: string,
        updates?: Partial<LogisticsData>
    ) {
        return prisma.logistics.update({
            where: { id },
            data: {
                status,
                ...updates,
            },
            include: {
                transaction: {
                    include: {
                        listing: true,
                        buyer: true,
                        processor: true,
                    },
                },
            },
        });
    }

    /**
     * Get all logistics with filters
     */
    async getLogistics(filters: {
        status?: string;
        routeId?: string;
        transactionId?: string;
    }) {
        return prisma.logistics.findMany({
            where: filters,
            include: {
                transaction: {
                    include: {
                        listing: true,
                        buyer: true,
                        processor: true,
                    },
                },
            },
            orderBy: { createdAt: 'desc' },
        });
    }

    /**
     * Plan route for multiple transactions
     */
    async planRoute(params: RouteOptimizationParams) {
        const transactions = await prisma.transaction.findMany({
            where: {
                id: { in: params.transactionIds },
            },
            include: {
                listing: true,
                buyer: true,
                processor: true,
            },
        });

        // Simple route planning: nearest neighbor algorithm
        const route: any[] = [];
        const unvisited = [...transactions];
        let currentLocation = params.startLocation;

        while (unvisited.length > 0) {
            let nearest = unvisited[0];
            let nearestDistance = Infinity;

            for (const transaction of unvisited) {
                if (
                    !transaction.listing.pickupLatitude ||
                    !transaction.listing.pickupLongitude
                ) {
                    continue;
                }

                const distance = this.calculateDistance(
                    currentLocation.latitude,
                    currentLocation.longitude,
                    transaction.listing.pickupLatitude,
                    transaction.listing.pickupLongitude
                );

                if (distance < nearestDistance) {
                    nearest = transaction;
                    nearestDistance = distance;
                }
            }

            route.push(nearest);
            unvisited.splice(unvisited.indexOf(nearest), 1);

            if (nearest.listing.pickupLatitude && nearest.listing.pickupLongitude) {
                currentLocation = {
                    latitude: nearest.listing.pickupLatitude,
                    longitude: nearest.listing.pickupLongitude,
                };
            }
        }

        // Calculate total distance
        let totalDistance = 0;
        for (let i = 0; i < route.length; i++) {
            if (i === 0) {
                totalDistance += this.calculateDistance(
                    params.startLocation.latitude,
                    params.startLocation.longitude,
                    route[i].listing.pickupLatitude!,
                    route[i].listing.pickupLongitude!
                );
            } else {
                totalDistance += this.calculateDistance(
                    route[i - 1].listing.pickupLatitude!,
                    route[i - 1].listing.pickupLongitude!,
                    route[i].listing.pickupLatitude!,
                    route[i].listing.pickupLongitude!
                );
            }
        }

        return {
            route,
            totalDistance,
            estimatedDuration: totalDistance / 60, // Assuming 60 km/h average speed
            estimatedCost: this.estimateTransportCost(
                totalDistance,
                route.reduce((sum, t) => sum + t.quantity, 0)
            ),
        };
    }
}

export const logisticsService = new LogisticsService();

