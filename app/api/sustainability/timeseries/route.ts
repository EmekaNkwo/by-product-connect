import { NextRequest, NextResponse } from 'next/server';
import { sustainabilityService } from '@/lib/services/sustainabilityService';

export async function GET(request: NextRequest) {
    try {
        const searchParams = request.nextUrl.searchParams;
        const userId = searchParams.get('userId') || undefined;
        const startDate = searchParams.get('startDate')
            ? new Date(searchParams.get('startDate')!)
            : undefined;
        const endDate = searchParams.get('endDate')
            ? new Date(searchParams.get('endDate')!)
            : undefined;

        const timeSeries = await sustainabilityService.getTimeSeriesMetrics(
            userId,
            startDate,
            endDate
        );

        return NextResponse.json(timeSeries);
    } catch (error) {
        console.error('Error fetching time series metrics:', error);
        return NextResponse.json(
            { error: 'Failed to fetch time series metrics' },
            { status: 500 }
        );
    }
}

