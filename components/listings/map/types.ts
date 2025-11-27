export interface ListingMapData {
    id: string;
    title: string;
    pickupLatitude?: number | null;
    pickupLongitude?: number | null;
    pickupCity: string;
    pickupState: string;
}

export interface MatchData {
    id: string;
    overallScore: number;
    buyer: {
        companyName: string;
        city: string;
        state: string;
        latitude?: number | null;
        longitude?: number | null;
    };
}

export interface MapMarker {
    position: [number, number];
    title: string;
    description: string;
}

