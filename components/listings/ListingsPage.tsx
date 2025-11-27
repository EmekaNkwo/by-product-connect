"use client";

import React, { useState, useEffect } from "react";
import { ListingFilters } from "./ListingFilters";
import { ListingsHeader } from "./ListingsHeader";
import { ListingsContent } from "./ListingsContent";
import { useListings } from "./useListings";
import { Filter } from "lucide-react";

export const ListingsPage: React.FC = () => {
  const {
    listings,
    categories,
    loading,
    pagination,
    handleFilterChange,
    handleReset,
    handlePageChange,
  } = useListings();

  const [isFiltersOpen, setIsFiltersOpen] = useState(false);

  // Prevent body scroll when drawer is open on mobile
  useEffect(() => {
    if (isFiltersOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isFiltersOpen]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8">
      <div className="container mx-auto px-4 max-w-7xl">
        <ListingsHeader />

        {/* Mobile filter trigger button */}
        <button
          onClick={() => setIsFiltersOpen(true)}
          className="lg:hidden fixed bottom-6 right-6 z-40 p-4 bg-primary-600 text-white rounded-full shadow-lg hover:bg-primary-700 transition-colors flex items-center gap-2"
          aria-label="Open filters"
        >
          <Filter className="w-5 h-5" />
          <span className="font-medium">Filters</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <ListingFilters
                categories={categories}
                onFilterChange={handleFilterChange}
                onReset={handleReset}
                isOpen={isFiltersOpen}
                onClose={() => setIsFiltersOpen(false)}
              />
            </div>
          </div>

          <div className="lg:col-span-3">
            <ListingsContent
              loading={loading}
              listings={listings}
              pagination={pagination}
              onPageChange={handlePageChange}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
