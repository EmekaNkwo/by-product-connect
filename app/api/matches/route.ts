import { NextRequest, NextResponse } from 'next/server';
import { matchingService } from '@/lib/services/matchingService';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { buyerId, ...criteria } = body;

        if (!buyerId) {
            return NextResponse.json(
                { error: 'buyerId is required' },
                { status: 400 }
            );
        }

        const matches = await matchingService.findMatchesForBuyer(buyerId, criteria);

        return NextResponse.json(matches);
    } catch (error: any) {
        console.error('Error finding matches:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to find matches' },
            { status: 500 }
        );
    }
}

