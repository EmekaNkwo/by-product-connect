import { prisma } from '@/lib/prisma';
import { ListingStatus } from '@prisma/client';

export interface ListingFilters {
    category?: string;
    status?: ListingStatus;
    minQuantity?: number;
    maxQuantity?: number;
    minPrice?: number;
    maxPrice?: number;
    state?: string;
    city?: string;
    search?: string;
}

export interface CreateListingData {
    processorId: string;
    title: string;
    description: string;
    category: string;
    subCategory?: string;
    quantity: number;
    pricePerUnit: number;
    moistureContent?: number;
    proteinContent?: number;
    fiberContent?: number;
    fatContent?: number;
    ashContent?: number;
    phLevel?: number;
    shelfLife?: number;
    pickupAddress: string;
    pickupCity: string;
    pickupState: string;
    pickupZipCode: string;
    pickupLatitude?: number;
    pickupLongitude?: number;
    availableFrom: Date;
    availableUntil?: Date;
    collectionDays: string[];
    requiresCertification: boolean;
    certifications: string[];
}

export class ListingService {
    async getListings(filters: ListingFilters = {}, page = 1, pageSize = 20) {
        const where: any = {};

        if (filters.category) {
            where.category = filters.category;
        }

        if (filters.status) {
            where.status = filters.status;
        }

        if (filters.minQuantity || filters.maxQuantity) {
            where.quantity = {};
            if (filters.minQuantity) where.quantity.gte = filters.minQuantity;
            if (filters.maxQuantity) where.quantity.lte = filters.maxQuantity;
        }

        if (filters.minPrice || filters.maxPrice) {
            where.pricePerUnit = {};
            if (filters.minPrice) where.pricePerUnit.gte = filters.minPrice;
            if (filters.maxPrice) where.pricePerUnit.lte = filters.maxPrice;
        }

        if (filters.state) {
            where.pickupState = filters.state;
        }

        if (filters.city) {
            where.pickupCity = filters.city;
        }

        if (filters.search) {
            where.OR = [
                { title: { contains: filters.search, mode: 'insensitive' } },
                { description: { contains: filters.search, mode: 'insensitive' } },
                { category: { contains: filters.search, mode: 'insensitive' } },
            ];
        }

        const skip = (page - 1) * pageSize;

        const [listings, total] = await Promise.all([
            prisma.listing.findMany({
                where,
                include: {
                    processor: {
                        select: {
                            id: true,
                            companyName: true,
                            city: true,
                            state: true,
                        },
                    },
                },
                orderBy: { createdAt: 'desc' },
                skip,
                take: pageSize,
            }),
            prisma.listing.count({ where }),
        ]);

        return {
            listings,
            pagination: {
                page,
                pageSize,
                total,
                totalPages: Math.ceil(total / pageSize),
            },
        };
    }

    async getListingById(id: string) {
        return prisma.listing.findUnique({
            where: { id },
            include: {
                processor: {
                    select: {
                        id: true,
                        companyName: true,
                        email: true,
                        phone: true,
                        address: true,
                        city: true,
                        state: true,
                        zipCode: true,
                        website: true,
                        description: true,
                        latitude: true,
                        longitude: true,
                    },
                },
                matches: {
                    include: {
                        buyer: {
                            select: {
                                id: true,
                                companyName: true,
                                city: true,
                                state: true,
                            },
                        },
                    },
                    orderBy: { overallScore: 'desc' },
                    take: 10,
                },
            },
        });
    }

    async createListing(data: CreateListingData) {
        return prisma.listing.create({
            data: {
                ...data,
                status: ListingStatus.ACTIVE,
                currency: 'USD',
                unit: 'tons',
            },
            include: {
                processor: {
                    select: {
                        id: true,
                        companyName: true,
                    },
                },
            },
        });
    }

    async updateListing(id: string, data: Partial<CreateListingData>) {
        return prisma.listing.update({
            where: { id },
            data,
            include: {
                processor: {
                    select: {
                        id: true,
                        companyName: true,
                    },
                },
            },
        });
    }

    async deleteListing(id: string) {
        return prisma.listing.delete({
            where: { id },
        });
    }

    async getCategories() {
        const listings = await prisma.listing.findMany({
            select: { category: true, subCategory: true },
            distinct: ['category'],
        });

        const categories = listings.map((l) => l.category);
        return Array.from(new Set(categories)).sort();
    }

    async getSubCategories(category: string) {
        const listings = await prisma.listing.findMany({
            where: { category },
            select: { subCategory: true },
            distinct: ['subCategory'],
        });

        return listings
            .map((l) => l.subCategory)
            .filter((sc): sc is string => sc !== null)
            .sort();
    }
}

export const listingService = new ListingService();

