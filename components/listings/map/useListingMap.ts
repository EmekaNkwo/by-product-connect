import { useEffect, useState, useMemo } from "react";
import { ListingMapData, MatchData, MapMarker } from "./types";

export function useListingMap(listingId: string) {
    const [listing, setListing] = useState<ListingMapData | null>(null);
    const [matches, setMatches] = useState<MatchData[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (listingId) {
            fetchListing();
            fetchMatches();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [listingId]);

    const fetchListing = async () => {
        try {
            const response = await fetch(`/api/listings/${listingId}`);
            const data = await response.json();
            setListing(data);
        } catch (error) {
            console.error("Error fetching listing:", error);
        } finally {
            setLoading(false);
        }
    };

    const fetchMatches = async () => {
        try {
            const response = await fetch(`/api/matches/listing/${listingId}`);
            const data = await response.json();
            setMatches(data);
        } catch (error) {
            console.error("Error fetching matches:", error);
        }
    };

    // Build markers from listing and matches (recompute when data changes)
    const { markers, route, center } = useMemo(() => {
        const computedMarkers: MapMarker[] = [];
        const computedRoute: [number, number][] = [];

        if (listing?.pickupLatitude && listing?.pickupLongitude) {
            computedMarkers.push({
                position: [listing.pickupLatitude, listing.pickupLongitude],
                title: listing.title,
                description: `Pickup location - ${listing.pickupCity}, ${listing.pickupState}`,
            });
            computedRoute.push([listing.pickupLatitude, listing.pickupLongitude]);
        }

        // Add buyer locations from matches
        matches.slice(0, 5).forEach((match) => {
            if (match.buyer.latitude && match.buyer.longitude) {
                computedMarkers.push({
                    position: [match.buyer.latitude, match.buyer.longitude],
                    title: match.buyer.companyName,
                    description: `Potential buyer - ${match.buyer.city}, ${match.buyer.state} (Score: ${match.overallScore.toFixed(0)}%)`,
                });
                computedRoute.push([match.buyer.latitude, match.buyer.longitude]);
            }
        });

        const computedCenter: [number, number] =
            listing?.pickupLatitude && listing?.pickupLongitude
                ? [listing.pickupLatitude, listing.pickupLongitude]
                : [36.7378, -119.7871];

        return {
            markers: computedMarkers,
            route: computedRoute.length > 1 ? computedRoute : undefined,
            center: computedCenter,
        };
    }, [listing, matches]);

    return {
        listing,
        matches,
        loading,
        markers,
        route,
        center,
    };
}

