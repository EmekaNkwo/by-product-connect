import { NextRequest, NextResponse } from 'next/server';
import { logisticsService } from '@/lib/services/logisticsService';

export async function GET(request: NextRequest) {
    try {
        const searchParams = request.nextUrl.searchParams;
        const filters: any = {};

        if (searchParams.get('status')) {
            filters.status = searchParams.get('status');
        }
        if (searchParams.get('routeId')) {
            filters.routeId = searchParams.get('routeId');
        }
        if (searchParams.get('transactionId')) {
            filters.transactionId = searchParams.get('transactionId');
        }

        const logistics = await logisticsService.getLogistics(filters);

        return NextResponse.json(logistics);
    } catch (error) {
        console.error('Error fetching logistics:', error);
        return NextResponse.json(
            { error: 'Failed to fetch logistics' },
            { status: 500 }
        );
    }
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const logistics = await logisticsService.createLogistics(body);

        return NextResponse.json(logistics, { status: 201 });
    } catch (error) {
        console.error('Error creating logistics:', error);
        return NextResponse.json(
            { error: 'Failed to create logistics' },
            { status: 500 }
        );
    }
}

