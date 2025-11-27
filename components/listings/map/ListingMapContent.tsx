import React from "react";
import dynamic from "next/dynamic";
import { Card, CardContent } from "@/components/ui/Card";
import { MapMarker } from "./types";
import { MapPin, Users } from "lucide-react";

const MapView = dynamic(
  () =>
    import("@/components/map/MapView").then((mod) => ({
      default: mod.MapView,
    })),
  {
    ssr: false,
  }
);

interface ListingMapContentProps {
  center: [number, number];
  markers: MapMarker[];
  route?: Array<[number, number]>;
}

export const ListingMapContent: React.FC<ListingMapContentProps> = ({
  center,
  markers,
  route,
}) => {
  const pickupMarkers = markers.filter((m) =>
    m.description.includes("Pickup location")
  );
  const buyerMarkers = markers.filter((m) =>
    m.description.includes("Potential buyer")
  );

  return (
    <Card className="border border-gray-200 shadow-lg">
      <CardContent className="p-0">
        <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Interactive Map
              </h2>
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span>{pickupMarkers.length} Pickup Location</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span>{buyerMarkers.length} Potential Buyers</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="h-[600px] w-full relative">
          <MapView
            center={center}
            zoom={8}
            markers={markers}
            route={route}
            height="600px"
          />
        </div>
        <div className="p-6 border-t border-gray-200 bg-gray-50">
          <div className="flex items-start gap-4">
            <div className="p-2 bg-blue-50 rounded-lg">
              <MapPin className="w-5 h-5 text-blue-600" />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900 mb-1">
                Map Information
              </p>
              <p className="text-sm text-gray-600">
                Showing pickup location and potential buyer locations. Click on
                markers to view details.
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
