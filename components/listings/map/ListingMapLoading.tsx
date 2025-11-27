import React from "react";
import { Card, CardContent } from "@/components/ui/Card";
import { MapPin } from "lucide-react";

export const ListingMapLoading: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        <Card className="border border-gray-200 shadow-lg">
          <CardContent className="p-16 text-center">
            <div className="animate-pulse">
              <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <MapPin className="w-10 h-10 text-primary-600" />
              </div>
              <div className="w-16 h-16 border-4 border-primary-200 border-t-primary-600 rounded-full mx-auto mb-4"></div>
              <p className="text-gray-600 font-medium text-lg">
                Loading map data...
              </p>
              <p className="text-sm text-gray-500 mt-2">
                Please wait while we fetch location information
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
