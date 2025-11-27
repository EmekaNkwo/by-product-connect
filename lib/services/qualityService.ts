import { prisma } from '@/lib/prisma';
import { QualityStatus } from '@prisma/client';

export interface CreateQualityCheckData {
    transactionId: string;
    checkedBy: string;
    moistureContent?: number;
    proteinContent?: number;
    fiberContent?: number;
    fatContent?: number;
    phLevel?: number;
    contaminants?: string;
    certificationMet: boolean;
    notes?: string;
    attachments?: string[];
}

export class QualityService {
    async createQualityCheck(data: CreateQualityCheckData) {
        return prisma.qualityCheck.create({
            data: {
                ...data,
                status: QualityStatus.PENDING,
                testDate: new Date(),
            },
            include: {
                transaction: {
                    include: {
                        listing: true,
                        buyer: true,
                        processor: true,
                    },
                },
                checker: {
                    select: {
                        id: true,
                        companyName: true,
                        email: true,
                    },
                },
            },
        });
    }

    async getQualityCheckById(id: string) {
        return prisma.qualityCheck.findUnique({
            where: { id },
            include: {
                transaction: {
                    include: {
                        listing: true,
                        buyer: true,
                        processor: true,
                    },
                },
                checker: {
                    select: {
                        id: true,
                        companyName: true,
                        email: true,
                    },
                },
            },
        });
    }

    async getQualityChecksByTransaction(transactionId: string) {
        return prisma.qualityCheck.findMany({
            where: { transactionId },
            include: {
                checker: {
                    select: {
                        id: true,
                        companyName: true,
                    },
                },
            },
            orderBy: { createdAt: 'desc' },
        });
    }

    async updateQualityCheckStatus(
        id: string,
        status: QualityStatus,
        updates?: Partial<CreateQualityCheckData>
    ) {
        return prisma.qualityCheck.update({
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
                checker: {
                    select: {
                        id: true,
                        companyName: true,
                    },
                },
            },
        });
    }

    async getQualityStats(transactionId: string) {
        const checks = await prisma.qualityCheck.findMany({
            where: { transactionId },
            orderBy: { createdAt: 'desc' },
        });

        const approved = checks.filter((c) => c.status === QualityStatus.APPROVED)
            .length;
        const rejected = checks.filter((c) => c.status === QualityStatus.REJECTED)
            .length;
        const pending = checks.filter((c) => c.status === QualityStatus.PENDING)
            .length;

        return {
            total: checks.length,
            approved,
            rejected,
            pending,
            latest: checks[0] || null,
        };
    }
}

export const qualityService = new QualityService();

