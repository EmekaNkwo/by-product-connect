import { NextRequest, NextResponse } from 'next/server';
import { qualityService } from '@/lib/services/qualityService';

export async function GET(
    request: NextRequest,
    { params }: { params: { transactionId: string } }
) {
    try {
        const qualityChecks = await qualityService.getQualityChecksByTransaction(
            params.transactionId
        );

        return NextResponse.json(qualityChecks);
    } catch (error) {
        console.error('Error fetching quality checks:', error);
        return NextResponse.json(
            { error: 'Failed to fetch quality checks' },
            { status: 500 }
        );
    }
}

