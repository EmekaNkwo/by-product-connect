import { NextRequest, NextResponse } from 'next/server';
import { logisticsService } from '@/lib/services/logisticsService';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { transactionIds } = body;

        if (!transactionIds || !Array.isArray(transactionIds)) {
            return NextResponse.json(
                { error: 'transactionIds array is required' },
                { status: 400 }
            );
        }

        const opportunities = await logisticsService.findConsolidationOpportunities(
            transactionIds
        );

        return NextResponse.json(opportunities);
    } catch (error) {
        console.error('Error finding consolidation opportunities:', error);
        return NextResponse.json(
            { error: 'Failed to find consolidation opportunities' },
            { status: 500 }
        );
    }
}

