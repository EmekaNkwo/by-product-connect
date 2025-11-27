"use client";

import React, { useState, useEffect, useRef } from "react";
import { Card, CardContent } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { ListingFilters as ListingFiltersType } from "./types";
import { Search, Filter, X } from "lucide-react";

interface ListingFiltersProps {
  categories: string[];
  onFilterChange: (filters: ListingFiltersType) => void;
  onReset: () => void;
  isOpen?: boolean;
  onClose?: () => void;
}

export const ListingFilters: React.FC<ListingFiltersProps> = ({
  categories,
  onFilterChange,
  onReset,
  isOpen = false,
  onClose,
}) => {
  const drawerRef = useRef<HTMLDivElement>(null);
  const [startX, setStartX] = useState<number | null>(null);
  const [currentX, setCurrentX] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const [filters, setFilters] = useState({
    search: "",
    category: "",
    status: "",
    minQuantity: "",
    maxQuantity: "",
    minPrice: "",
    maxPrice: "",
    state: "",
    city: "",
  });

  // Handle touch events for swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    setStartX(e.touches[0].clientX);
    setIsDragging(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (startX === null || !isDragging) return;
    const current = e.touches[0].clientX;
    const diff = current - startX;

    // Only allow swiping right (closing) - positive translateX moves drawer right
    if (diff > 0) {
      setCurrentX(Math.min(diff, drawerRef.current?.offsetWidth || 320));
    }
  };

  const handleTouchEnd = () => {
    const threshold = 100; // Minimum swipe distance to close
    if (currentX && currentX > threshold && onClose) {
      // Swiped enough to close
      onClose();
    } else {
      // Snap back to open position
      setCurrentX(null);
    }
    setStartX(null);
    setIsDragging(false);
  };

  // Reset position when drawer opens/closes
  useEffect(() => {
    if (!isOpen) {
      setCurrentX(null);
    }
  }, [isOpen]);

  const handleChange = (field: string, value: string) => {
    const newFilters = { ...filters, [field]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleReset = () => {
    const emptyFilters = {
      search: "",
      category: "",
      status: "",
      minQuantity: "",
      maxQuantity: "",
      minPrice: "",
      maxPrice: "",
      state: "",
      city: "",
    };
    setFilters(emptyFilters);
    onReset();
  };

  const hasActiveFilters = Object.values(filters).some((v) => v !== "");

  const filterInputs = (
    <div className="space-y-5">
      <div>
        <label className="flex items-center gap-1 text-sm font-medium text-gray-700 mb-2">
          <Search className="w-4 h-4" />
          Search
        </label>
        <Input
          placeholder="Search listings..."
          value={filters.search}
          onChange={(e) => handleChange("search", e.target.value)}
        />
      </div>

      <Select
        label="Category"
        value={filters.category}
        onChange={(e) => handleChange("category", e.target.value)}
        options={[
          { value: "", label: "All Categories" },
          ...categories.map((cat) => ({ value: cat, label: cat })),
        ]}
      />

      <Select
        label="Status"
        value={filters.status}
        onChange={(e) => handleChange("status", e.target.value)}
        options={[
          { value: "", label: "All Statuses" },
          { value: "ACTIVE", label: "Active" },
          { value: "PENDING", label: "Pending" },
          { value: "SOLD", label: "Sold" },
        ]}
      />

      <div className="grid grid-cols-1 gap-4">
        <Input
          label="Min Quantity (tons)"
          type="number"
          value={filters.minQuantity}
          onChange={(e) => handleChange("minQuantity", e.target.value)}
        />
        <Input
          label="Max Quantity (tons)"
          type="number"
          value={filters.maxQuantity}
          onChange={(e) => handleChange("maxQuantity", e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-4">
        <Input
          label="Min Price ($)"
          type="number"
          value={filters.minPrice}
          onChange={(e) => handleChange("minPrice", e.target.value)}
        />
        <Input
          label="Max Price ($)"
          type="number"
          value={filters.maxPrice}
          onChange={(e) => handleChange("maxPrice", e.target.value)}
        />
      </div>

      <Input
        label="State"
        placeholder="e.g., CA"
        value={filters.state}
        onChange={(e) => handleChange("state", e.target.value)}
      />

      <Input
        label="City"
        placeholder="e.g., Fresno"
        value={filters.city}
        onChange={(e) => handleChange("city", e.target.value)}
      />

      {hasActiveFilters && (
        <Button
          variant="outline"
          onClick={handleReset}
          className="w-full mt-4 flex justify-center items-center border-gray-300 hover:bg-gray-50"
        >
          <X className="w-4 h-4 mr-2" />
          Clear All Filters
        </Button>
      )}
    </div>
  );

  const filtersContent = (
    <Card className="shadow-md border border-gray-200">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-gray-600" />
            <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
          </div>
          {hasActiveFilters && (
            <button
              onClick={handleReset}
              className="p-1 hover:bg-gray-100 rounded transition-colors"
              title="Clear all filters"
            >
              <X className="w-4 h-4 text-gray-500" />
            </button>
          )}
        </div>
        {filterInputs}
      </CardContent>
    </Card>
  );

  return (
    <>
      {/* Desktop view - always visible */}
      <div className="hidden lg:block">{filtersContent}</div>

      {/* Mobile drawer */}
      <div
        className={`lg:hidden fixed inset-0 z-50 transition-opacity duration-300 ${
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <div
          className={`absolute inset-0 bg-black transition-opacity duration-300 ${
            isOpen ? "opacity-50" : "opacity-0"
          }`}
          onClick={onClose}
        />

        {/* Drawer */}
        <div
          ref={drawerRef}
          className={`absolute right-0 top-0 h-full w-80 max-w-[85vw] bg-white shadow-xl ${
            currentX === null
              ? "transition-transform duration-300 ease-out"
              : ""
          }`}
          style={{
            transform:
              currentX !== null
                ? `translateX(${currentX}px)`
                : isOpen
                ? "translateX(0)"
                : "translateX(100%)",
          }}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div className="p-6 h-full overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Filter className="w-5 h-5 text-gray-600" />
                <h2 className="text-xl font-bold text-gray-900">Filters</h2>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-gray-500 hover:text-gray-700 rounded-lg hover:bg-gray-100"
                aria-label="Close drawer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            {filterInputs}
          </div>
        </div>
      </div>
    </>
  );
};
