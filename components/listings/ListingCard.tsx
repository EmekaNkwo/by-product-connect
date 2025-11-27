"use client";

import React from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { MapPin, Package, DollarSign, Calendar } from "lucide-react";

interface ListingCardProps {
  listing: {
    id: string;
    title: string;
    description: string;
    category: string;
    subCategory?: string | null;
    quantity: number;
    pricePerUnit: number;
    currency: string;
    status: string;
    pickupCity: string;
    pickupState: string;
    availableFrom: string;
    availableUntil?: string | null;
    processor: {
      companyName: string;
      city: string;
      state: string;
    };
  };
}

export const ListingCard: React.FC<ListingCardProps> = ({ listing }) => {
  const getStatusVariant = (status: string) => {
    switch (status) {
      case "ACTIVE":
        return "success";
      case "PENDING":
        return "warning";
      case "SOLD":
        return "info";
      default:
        return "default";
    }
  };

  return (
    <Link href={`/listings/${listing.id}`}>
      <Card className="h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-200 group">
        <CardContent className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1 pr-2">
              <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-primary-600 transition-colors">
                {listing.title}
              </h3>
              {listing.subCategory && (
                <p className="text-sm text-gray-500 font-medium">
                  {listing.subCategory}
                </p>
              )}
            </div>
            <Badge
              variant={getStatusVariant(listing.status)}
              className="shrink-0"
            >
              {listing.status}
            </Badge>
          </div>

          <p className="text-gray-600 mb-5 line-clamp-2 leading-relaxed">
            {listing.description}
          </p>

          <div className="space-y-3 mb-5">
            <div className="flex items-center text-sm">
              <div className="p-1.5 bg-blue-50 rounded mr-3">
                <Package className="w-4 h-4 text-blue-600" />
              </div>
              <span className="font-semibold text-gray-900">
                {listing.quantity.toFixed(1)} tons
              </span>
            </div>

            <div className="flex items-center text-sm">
              <div className="p-1.5 bg-green-50 rounded mr-3">
                <DollarSign className="w-4 h-4 text-green-600" />
              </div>
              <span className="font-semibold text-gray-900">
                ${listing.pricePerUnit.toFixed(2)}/
                {listing.currency === "USD" ? "ton" : listing.currency}
              </span>
            </div>

            <div className="flex items-center text-sm text-gray-600">
              <div className="p-1.5 bg-red-50 rounded mr-3">
                <MapPin className="w-4 h-4 text-red-600" />
              </div>
              <span>
                {listing.pickupCity}, {listing.pickupState}
              </span>
            </div>

            <div className="flex items-center text-sm text-gray-600">
              <div className="p-1.5 bg-purple-50 rounded mr-3">
                <Calendar className="w-4 h-4 text-purple-600" />
              </div>
              <span>
                Available from{" "}
                {new Date(listing.availableFrom).toLocaleDateString()}
              </span>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-200">
            <p className="text-sm text-gray-500">
              By{" "}
              <span className="font-semibold text-gray-700">
                {listing.processor.companyName}
              </span>
            </p>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};
