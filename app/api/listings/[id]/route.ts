import { NextRequest, NextResponse } from 'next/server';
import { listingService } from '@/lib/services/listingService';

export async function GET(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const listing = await listingService.getListingById(params.id);

        if (!listing) {
            return NextResponse.json(
                { error: 'Listing not found' },
                { status: 404 }
            );
        }

        return NextResponse.json(listing);
    } catch (error) {
        console.error('Error fetching listing:', error);
        return NextResponse.json(
            { error: 'Failed to fetch listing' },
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
        const listing = await listingService.updateListing(params.id, body);

        return NextResponse.json(listing);
    } catch (error) {
        console.error('Error updating listing:', error);
        return NextResponse.json(
            { error: 'Failed to update listing' },
            { status: 500 }
        );
    }
}

export async function DELETE(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        await listingService.deleteListing(params.id);

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Error deleting listing:', error);
        return NextResponse.json(
            { error: 'Failed to delete listing' },
            { status: 500 }
        );
    }
}

