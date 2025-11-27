import { NextRequest, NextResponse } from 'next/server';
import { qualityService } from '@/lib/services/qualityService';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const qualityCheck = await qualityService.createQualityCheck(body);

        return NextResponse.json(qualityCheck, { status: 201 });
    } catch (error) {
        console.error('Error creating quality check:', error);
        return NextResponse.json(
            { error: 'Failed to create quality check' },
            { status: 500 }
        );
    }
}

