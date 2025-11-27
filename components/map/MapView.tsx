"use client";

import React from "react";
import dynamic from "next/dynamic";

// Dynamically import the map component with no SSR
const MapComponent = dynamic(() => import("./MapComponent"), {
  ssr: false,
  loading: () => (
    <div
      style={{ height: "400px", width: "100%" }}
      className="rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center"
    >
      <p className="text-gray-500">Loading map...</p>
    </div>
  ),
});

interface MapViewProps {
  center: [number, number];
  zoom?: number;
  markers?: Array<{
    position: [number, number];
    title: string;
    description?: string;
  }>;
  route?: Array<[number, number]>;
  height?: string;
}

export const MapView: React.FC<MapViewProps> = (props) => {
  return <MapComponent {...props} />;
};
