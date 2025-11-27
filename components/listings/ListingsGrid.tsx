import React from "react";
import { ListingCard } from "./ListingCard";
import { Listing } from "./types";

interface ListingsGridProps {
  listings: Listing[];
}

export const ListingsGrid: React.FC<ListingsGridProps> = ({ listings }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
      {listings.map((listing) => (
        <ListingCard key={listing.id} listing={listing} />
      ))}
    </div>
  );
};
