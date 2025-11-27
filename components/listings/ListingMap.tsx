"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { Card, CardContent, CardHeader } from "@/components/ui/Card";

// Dynamically import MapView to avoid SSR issues
const MapView = dynamic(
  () =>
    import("@/components/map/MapView").then((mod) => ({
      default: mod.MapView,
    })),
  {
    ssr: false,
  }
);

interface ListingMapProps {
  listings: Array<{
    id: string;
    title: string;
    pickupLatitude?: number | null;
    pickupLongitude?: number | null;
    pickupCity: string;
    pickupState: string;
    quantity: number;
    pricePerUnit: number;
  }>;
}

export const ListingMap: React.FC<ListingMapProps> = ({ listings }) => {
  const [center, setCenter] = useState<[number, number]>([36.7378, -119.7871]); // Default to Fresno, CA
  const [markers, setMarkers] = useState<any[]>([]);

  useEffect(() => {
    const validListings = listings.filter(
      (l) => l.pickupLatitude && l.pickupLongitude
    );

    if (validListings.length === 0) return;

    // Calculate center from all listings
    const avgLat =
      validListings.reduce((sum, l) => sum + l.pickupLatitude!, 0) /
      validListings.length;
    const avgLng =
      validListings.reduce((sum, l) => sum + l.pickupLongitude!, 0) /
      validListings.length;

    setCenter([avgLat, avgLng]);

    // Create markers
    const mapMarkers = validListings.map((listing) => ({
      position: [listing.pickupLatitude!, listing.pickupLongitude!] as [
        number,
        number
      ],
      title: listing.title,
      description: `${listing.quantity.toFixed(
        1
      )} tons @ $${listing.pricePerUnit.toFixed(2)}/ton - ${
        listing.pickupCity
      }, ${listing.pickupState}`,
    }));

    setMarkers(mapMarkers);
  }, [listings]);

  if (markers.length === 0) {
    return (
      <Card>
        <CardContent className="p-12 text-center">
          <p className="text-gray-600">
            No listings with location data available
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader title="Listings Map" />
      <CardContent>
        <MapView center={center} zoom={8} markers={markers} height="500px" />
      </CardContent>
    </Card>
  );
};
