import { prisma } from '@/lib/prisma';

export interface SustainabilityMetrics {
    wasteDiverted: number;
    carbonReduced: number;
    waterSaved: number;
    transactionsCompleted: number;
}

export class SustainabilityService {
    /**
     * Calculate sustainability metrics for a user or transaction
     */
    async getMetrics(
        userId?: string,
        transactionId?: string,
        period: 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'YEARLY' = 'MONTHLY'
    ): Promise<SustainabilityMetrics> {
        const where: any = {};

        if (userId) {
            where.userId = userId;
        }
        if (transactionId) {
            where.transactionId = transactionId;
        }
        if (period) {
            where.period = period;
        }

        const metrics = await prisma.sustainabilityMetric.findMany({
            where,
        });

        const wasteDiverted = metrics
            .filter((m) => m.metricType === 'WASTE_DIVERTED')
            .reduce((sum, m) => sum + m.value, 0);

        const carbonReduced = metrics
            .filter((m) => m.metricType === 'CARBON_REDUCED')
            .reduce((sum, m) => sum + m.value, 0);

        const waterSaved = metrics
            .filter((m) => m.metricType === 'WATER_SAVED')
            .reduce((sum, m) => sum + m.value, 0);

        // Get transaction count if userId provided
        let transactionsCompleted = 0;
        if (userId) {
            transactionsCompleted = await prisma.transaction.count({
                where: {
                    OR: [{ processorId: userId }, { buyerId: userId }],
                    status: 'COMPLETED',
                },
            });
        } else if (transactionId) {
            transactionsCompleted = 1;
        }

        return {
            wasteDiverted,
            carbonReduced,
            waterSaved,
            transactionsCompleted,
        };
    }

    /**
     * Get time series data for metrics
     */
    async getTimeSeriesMetrics(
        userId?: string,
        startDate?: Date,
        endDate?: Date
    ) {
        const where: any = {};

        if (userId) {
            where.userId = userId;
        }
        if (startDate || endDate) {
            where.periodDate = {};
            if (startDate) where.periodDate.gte = startDate;
            if (endDate) where.periodDate.lte = endDate;
        }

        const metrics = await prisma.sustainabilityMetric.findMany({
            where,
            orderBy: { periodDate: 'asc' },
        });

        // Group by date and metric type
        const grouped: Record<string, any> = {};

        for (const metric of metrics) {
            const dateKey = metric.periodDate.toISOString().split('T')[0];

            if (!grouped[dateKey]) {
                grouped[dateKey] = {
                    date: dateKey,
                    wasteDiverted: 0,
                    carbonReduced: 0,
                    waterSaved: 0,
                };
            }

            if (metric.metricType === 'WASTE_DIVERTED') {
                grouped[dateKey].wasteDiverted += metric.value;
            } else if (metric.metricType === 'CARBON_REDUCED') {
                grouped[dateKey].carbonReduced += metric.value;
            } else if (metric.metricType === 'WATER_SAVED') {
                grouped[dateKey].waterSaved += metric.value;
            }
        }

        return Object.values(grouped);
    }

    /**
     * Get aggregated metrics by period
     */
    async getAggregatedMetrics(
        userId?: string,
        period: 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'YEARLY' = 'MONTHLY'
    ) {
        const where: any = { period };

        if (userId) {
            where.userId = userId;
        }

        const metrics = await prisma.sustainabilityMetric.findMany({
            where,
            orderBy: { periodDate: 'desc' },
            take: 12, // Last 12 periods
        });

        return metrics.map((m) => ({
            date: m.periodDate,
            type: m.metricType,
            value: m.value,
            unit: m.unit,
        }));
    }

    /**
     * Create sustainability metric
     */
    async createMetric(data: {
        transactionId?: string;
        userId?: string;
        metricType: string;
        value: number;
        unit: string;
        period: string;
        periodDate: Date;
        notes?: string;
    }) {
        return prisma.sustainabilityMetric.create({
            data,
        });
    }
}

export const sustainabilityService = new SustainabilityService();

