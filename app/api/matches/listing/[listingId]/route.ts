import { NextRequest, NextResponse } from 'next/server';
import { matchingService } from '@/lib/services/matchingService';

export async function GET(
    request: NextRequest,
    { params }: { params: { listingId: string } }
) {
    try {
        const matches = await matchingService.getMatchesForListing(params.listingId);

        return NextResponse.json(matches);
    } catch (error) {
        console.error('Error fetching matches:', error);
        return NextResponse.json(
            { error: 'Failed to fetch matches' },
            { status: 500 }
        );
    }
}

