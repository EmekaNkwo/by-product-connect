import { NextRequest, NextResponse } from 'next/server';
import { sustainabilityService } from '@/lib/services/sustainabilityService';

export async function GET(request: NextRequest) {
    try {
        const searchParams = request.nextUrl.searchParams;
        const userId = searchParams.get('userId') || undefined;
        const transactionId = searchParams.get('transactionId') || undefined;
        const period = (searchParams.get('period') as any) || 'MONTHLY';

        const metrics = await sustainabilityService.getMetrics(
            userId,
            transactionId,
            period
        );

        return NextResponse.json(metrics);
    } catch (error) {
        console.error('Error fetching sustainability metrics:', error);
        return NextResponse.json(
            { error: 'Failed to fetch sustainability metrics' },
            { status: 500 }
        );
    }
}

