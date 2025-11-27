export interface Listing {
    id: string;
    title: string;
    description: string;
    category: string;
    subCategory?: string | null;
    quantity: number;
    pricePerUnit: number;
    currency: string;
    status: string;
    pickupCity: string;
    pickupState: string;
    availableFrom: string;
    availableUntil?: string | null;
    processor: {
        companyName: string;
        city: string;
        state: string;
    };
}

export interface ListingFilters {
    search?: string;
    category?: string;
    status?: string;
    minQuantity?: string;
    maxQuantity?: string;
    minPrice?: string;
    maxPrice?: string;
    state?: string;
    city?: string;
}

export interface Pagination {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
}

