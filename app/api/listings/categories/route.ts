import { NextResponse } from 'next/server';
import { listingService } from '@/lib/services/listingService';

export async function GET() {
    try {
        const categories = await listingService.getCategories();
        return NextResponse.json({ categories });
    } catch (error) {
        console.error('Error fetching categories:', error);
        return NextResponse.json(
            { error: 'Failed to fetch categories' },
            { status: 500 }
        );
    }
}

