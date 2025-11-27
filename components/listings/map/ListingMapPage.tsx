"use client";

import React from "react";
import { useParams } from "next/navigation";
import { ListingMapHeader } from "./ListingMapHeader";
import { ListingMapContent } from "./ListingMapContent";
import { ListingMapLoading } from "./ListingMapLoading";
import { ListingMapError } from "./ListingMapError";
import { useListingMap } from "./useListingMap";

export const ListingMapPage: React.FC = () => {
  const params = useParams();
  const listingId = params.id as string;
  const { listing, loading, markers, route, center } = useListingMap(listingId);

  if (loading) {
    return <ListingMapLoading />;
  }

  if (!listing) {
    return <ListingMapError />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        <ListingMapHeader />
        <ListingMapContent center={center} markers={markers} route={route} />
      </div>
    </div>
  );
};
