import { NextRequest, NextResponse } from 'next/server';
import { logisticsService } from '@/lib/services/logisticsService';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { transactionIds, startLocation } = body;

        if (!transactionIds || !Array.isArray(transactionIds)) {
            return NextResponse.json(
                { error: 'transactionIds array is required' },
                { status: 400 }
            );
        }

        if (!startLocation || !startLocation.latitude || !startLocation.longitude) {
            return NextResponse.json(
                { error: 'startLocation with latitude and longitude is required' },
                { status: 400 }
            );
        }

        const route = await logisticsService.planRoute({
            transactionIds,
            startLocation,
        });

        return NextResponse.json(route);
    } catch (error) {
        console.error('Error planning route:', error);
        return NextResponse.json(
            { error: 'Failed to plan route' },
            { status: 500 }
        );
    }
}

