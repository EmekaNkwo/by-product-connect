"use client";

import React, { useEffect, useRef, useState } from "react";
import { Package, X, Menu } from "lucide-react";

interface ListingsHeaderProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export const ListingsHeader: React.FC<ListingsHeaderProps> = ({
  isOpen = false,
  onClose,
}) => {
  const drawerRef = useRef<HTMLDivElement>(null);
  const [startX, setStartX] = useState<number | null>(null);
  const [currentX, setCurrentX] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  // Handle touch events for swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    setStartX(e.touches[0].clientX);
    setIsDragging(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (startX === null || !isDragging) return;
    const current = e.touches[0].clientX;
    const diff = startX - current;

    // Only allow swiping left (closing) - negative translateX moves drawer left
    if (diff > 0) {
      setCurrentX(-Math.min(diff, drawerRef.current?.offsetWidth || 320));
    }
  };

  const handleTouchEnd = () => {
    const threshold = 100; // Minimum swipe distance to close
    if (currentX && currentX < -threshold && onClose) {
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

  const headerContent = (
    <div className="mb-10">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-3 bg-primary-100 rounded-lg">
          <Package className="w-6 h-6 text-primary-600" />
        </div>
        <h1 className="text-2xl lg:text-4xl font-bold text-gray-900">
          By-Product Listings
        </h1>
      </div>
      <p className="text-gray-600 text-base lg:text-lg ml-0 lg:ml-14">
        Discover agricultural processing waste and by-products available for
        purchase
      </p>
    </div>
  );

  return (
    <>
      {/* Desktop view - always visible */}
      <div className="hidden lg:block">{headerContent}</div>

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
          className={`absolute left-0 top-0 h-full w-80 max-w-[85vw] bg-white shadow-xl ${
            currentX === null
              ? "transition-transform duration-300 ease-out"
              : ""
          } ${
            isOpen && currentX === null ? "translate-x-0" : "-translate-x-full"
          }`}
          style={{
            transform:
              currentX !== null
                ? `translateX(${currentX}px)`
                : isOpen
                ? "translateX(0)"
                : "translateX(-100%)",
          }}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div className="p-6 h-full overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Menu</h2>
              <button
                onClick={onClose}
                className="p-2 text-gray-500 hover:text-gray-700 rounded-lg hover:bg-gray-100"
                aria-label="Close drawer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            {headerContent}
          </div>
        </div>
      </div>
    </>
  );
};

// Mobile trigger button component
export const ListingsHeaderTrigger: React.FC<{
  onOpen: () => void;
}> = ({ onOpen }) => {
  return (
    <button
      onClick={onOpen}
      className="lg:hidden fixed top-4 left-4 z-40 p-3 bg-white rounded-lg shadow-lg hover:bg-gray-50 transition-colors"
      aria-label="Open menu"
    >
      <Menu className="w-6 h-6 text-gray-700" />
    </button>
  );
};
