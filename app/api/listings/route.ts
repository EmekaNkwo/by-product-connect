import { NextRequest, NextResponse } from 'next/server';
import { listingService } from '@/lib/services/listingService';

export async function GET(request: NextRequest) {
    try {
        const searchParams = request.nextUrl.searchParams;
        const page = parseInt(searchParams.get('page') || '1');
        const pageSize = parseInt(searchParams.get('pageSize') || '20');

        const filters = {
            category: searchParams.get('category') || undefined,
            status: searchParams.get('status') as any,
            minQuantity: searchParams.get('minQuantity')
                ? parseFloat(searchParams.get('minQuantity')!)
                : undefined,
            maxQuantity: searchParams.get('maxQuantity')
                ? parseFloat(searchParams.get('maxQuantity')!)
                : undefined,
            minPrice: searchParams.get('minPrice')
                ? parseFloat(searchParams.get('minPrice')!)
                : undefined,
            maxPrice: searchParams.get('maxPrice')
                ? parseFloat(searchParams.get('maxPrice')!)
                : undefined,
            state: searchParams.get('state') || undefined,
            city: searchParams.get('city') || undefined,
            search: searchParams.get('search') || undefined,
        };

        const result = await listingService.getListings(filters, page, pageSize);

        return NextResponse.json(result);
    } catch (error) {
        console.error('Error fetching listings:', error);
        return NextResponse.json(
            { error: 'Failed to fetch listings' },
            { status: 500 }
        );
    }
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const listing = await listingService.createListing(body);

        return NextResponse.json(listing, { status: 201 });
    } catch (error) {
        console.error('Error creating listing:', error);
        return NextResponse.json(
            { error: 'Failed to create listing' },
            { status: 500 }
        );
    }
}

