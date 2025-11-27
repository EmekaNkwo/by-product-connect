import { prisma } from '@/lib/prisma';
import { TransactionStatus } from '@prisma/client';

export interface CreateTransactionData {
    listingId: string;
    matchId?: string;
    processorId: string;
    buyerId: string;
    quantity: number;
    unitPrice: number;
    totalPrice: number;
    pickupDate?: Date;
    deliveryDate?: Date;
    transportMethod?: string;
    notes?: string;
}

export class TransactionService {
    async createTransaction(data: CreateTransactionData) {
        return prisma.transaction.create({
            data: {
                ...data,
                status: TransactionStatus.PENDING,
                paymentStatus: 'PENDING',
            },
            include: {
                listing: true,
                buyer: {
                    select: {
                        id: true,
                        companyName: true,
                        email: true,
                        phone: true,
                    },
                },
                processor: {
                    select: {
                        id: true,
                        companyName: true,
                        email: true,
                        phone: true,
                    },
                },
                match: true,
            },
        });
    }

    async getTransactionById(id: string) {
        return prisma.transaction.findUnique({
            where: { id },
            include: {
                listing: {
                    include: {
                        processor: true,
                    },
                },
                buyer: true,
                processor: true,
                match: true,
                logistics: {
                    orderBy: { createdAt: 'desc' },
                },
                qualityChecks: {
                    include: {
                        checker: {
                            select: {
                                id: true,
                                companyName: true,
                            },
                        },
                    },
                    orderBy: { createdAt: 'desc' },
                },
            },
        });
    }

    async getTransactions(filters: {
        processorId?: string;
        buyerId?: string;
        status?: TransactionStatus;
        paymentStatus?: string;
    }) {
        return prisma.transaction.findMany({
            where: filters,
            include: {
                listing: {
                    select: {
                        id: true,
                        title: true,
                        category: true,
                    },
                },
                buyer: {
                    select: {
                        id: true,
                        companyName: true,
                        city: true,
                        state: true,
                    },
                },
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
        });
    }

    async updateTransactionStatus(
        id: string,
        status: TransactionStatus,
        updates?: Partial<CreateTransactionData>
    ) {
        return prisma.transaction.update({
            where: { id },
            data: {
                status,
                ...updates,
            },
            include: {
                listing: true,
                buyer: true,
                processor: true,
            },
        });
    }

    async updatePaymentStatus(
        id: string,
        paymentStatus: string,
        paymentDate?: Date,
        paymentMethod?: string
    ) {
        return prisma.transaction.update({
            where: { id },
            data: {
                paymentStatus,
                paymentDate: paymentDate || new Date(),
                paymentMethod,
            },
            include: {
                listing: true,
                buyer: true,
                processor: true,
            },
        });
    }

    async getTransactionStats(userId: string, role: 'PROCESSOR' | 'BUYER') {
        const where =
            role === 'PROCESSOR'
                ? { processorId: userId }
                : { buyerId: userId };

        const [total, completed, pending, inTransit, totalValue] =
            await Promise.all([
                prisma.transaction.count({ where }),
                prisma.transaction.count({
                    where: { ...where, status: TransactionStatus.COMPLETED },
                }),
                prisma.transaction.count({
                    where: { ...where, status: TransactionStatus.PENDING },
                }),
                prisma.transaction.count({
                    where: { ...where, status: TransactionStatus.IN_TRANSIT },
                }),
                prisma.transaction.aggregate({
                    where: { ...where, status: TransactionStatus.COMPLETED },
                    _sum: { totalPrice: true },
                }),
            ]);

        return {
            total,
            completed,
            pending,
            inTransit,
            totalValue: totalValue._sum.totalPrice || 0,
        };
    }
}

export const transactionService = new TransactionService();

