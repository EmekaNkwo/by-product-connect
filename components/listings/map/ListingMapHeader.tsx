import React from "react";
import { Button } from "@/components/ui/Button";
import { ArrowLeft, MapPin } from "lucide-react";

export const ListingMapHeader: React.FC = () => {
  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-6">
        <Button
          variant="ghost"
          onClick={() => window.history.back()}
          className="flex items-center gap-2 hover:bg-gray-100"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Listing
        </Button>
      </div>
      <div className="flex items-center gap-3">
        <div className="p-3 bg-primary-100 rounded-lg">
          <MapPin className="w-6 h-6 text-primary-600" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Location Map</h1>
          <p className="text-gray-600 mt-1">
            View pickup location and potential buyer locations
          </p>
        </div>
      </div>
    </div>
  );
};
