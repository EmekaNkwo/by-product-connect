import React from "react";
import { Card, CardContent } from "@/components/ui/Card";
import { Listing } from "./types";
import { ListingsGrid } from "./ListingsGrid";
import { ListingsPagination } from "./ListingsPagination";
import { Pagination } from "./types";

interface ListingsContentProps {
  loading: boolean;
  listings: Listing[];
  pagination: Pagination;
  onPageChange: (page: number) => void;
}

export const ListingsContent: React.FC<ListingsContentProps> = ({
  loading,
  listings,
  pagination,
  onPageChange,
}) => {
  if (loading) {
    return (
      <Card className="border border-gray-200">
        <CardContent className="p-16 text-center">
          <div className="animate-pulse">
            <div className="w-16 h-16 border-4 border-primary-200 border-t-primary-600 rounded-full mx-auto mb-4"></div>
            <p className="text-gray-600 font-medium">Loading listings...</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (listings.length === 0) {
    return (
      <Card className="border border-gray-200">
        <CardContent className="p-16 text-center">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg
              className="w-10 h-10 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <p className="text-gray-600 font-medium mb-2">No listings found</p>
          <p className="text-sm text-gray-500">
            Try adjusting your filters to see more results
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <div className="mb-6 flex items-center justify-between bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
        <p className="text-sm font-medium text-gray-700">
          Showing{" "}
          <span className="font-bold text-gray-900">{listings.length}</span> of{" "}
          <span className="font-bold text-gray-900">{pagination.total}</span>{" "}
          listings
        </p>
      </div>
      <ListingsGrid listings={listings} />
      <ListingsPagination pagination={pagination} onPageChange={onPageChange} />
    </>
  );
};
