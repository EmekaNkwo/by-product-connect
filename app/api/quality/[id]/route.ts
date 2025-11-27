import { NextRequest, NextResponse } from 'next/server';
import { qualityService } from '@/lib/services/qualityService';

export async function GET(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const qualityCheck = await qualityService.getQualityCheckById(params.id);

        if (!qualityCheck) {
            return NextResponse.json(
                { error: 'Quality check not found' },
                { status: 404 }
            );
        }

        return NextResponse.json(qualityCheck);
    } catch (error) {
        console.error('Error fetching quality check:', error);
        return NextResponse.json(
            { error: 'Failed to fetch quality check' },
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

        if (!status) {
            return NextResponse.json(
                { error: 'status is required' },
                { status: 400 }
            );
        }

        const qualityCheck = await qualityService.updateQualityCheckStatus(
            params.id,
            status,
            updates
        );

        return NextResponse.json(qualityCheck);
    } catch (error) {
        console.error('Error updating quality check:', error);
        return NextResponse.json(
            { error: 'Failed to update quality check' },
            { status: 500 }
        );
    }
}

