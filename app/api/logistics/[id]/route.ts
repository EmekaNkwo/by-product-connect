import { NextRequest, NextResponse } from 'next/server';
import { logisticsService } from '@/lib/services/logisticsService';

export async function GET(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const logistics = await logisticsService.getLogisticsByTransaction(
            params.id
        );

        return NextResponse.json(logistics);
    } catch (error) {
        console.error('Error fetching logistics:', error);
        return NextResponse.json(
            { error: 'Failed to fetch logistics' },
            { status: 500 }
        );
    }
}

export async function PUT(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const body = await request.json();
        const { status, ...updates } = body;

        const logistics = await logisticsService.updateLogisticsStatus(
            params.id,
            status || 'PLANNED',
            updates
        );

        return NextResponse.json(logistics);
    } catch (error) {
        console.error('Error updating logistics:', error);
        return NextResponse.json(
            { error: 'Failed to update logistics' },
            { status: 500 }
        );
    }
}

