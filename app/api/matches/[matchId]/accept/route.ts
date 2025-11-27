import { NextRequest, NextResponse } from 'next/server';
import { matchingService } from '@/lib/services/matchingService';

export async function POST(
    request: NextRequest,
    { params }: { params: { matchId: string } }
) {
    try {
        const match = await matchingService.acceptMatch(params.matchId);

        return NextResponse.json(match);
    } catch (error) {
        console.error('Error accepting match:', error);
        return NextResponse.json(
            { error: 'Failed to accept match' },
            { status: 500 }
        );
    }
}

