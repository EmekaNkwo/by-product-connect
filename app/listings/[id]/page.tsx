"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import dynamic from "next/dynamic";
import { Card, CardContent, CardHeader } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  MapPin,
  Package,
  DollarSign,
  Calendar,
  Building2,
  Phone,
  Mail,
  Globe,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

const MapView = dynamic(
  () =>
    import("@/components/map/MapView").then((mod) => ({
      default: mod.MapView,
    })),
  {
    ssr: false,
  }
);

export default function ListingDetailPage() {
  const params = useParams();
  const [listing, setListing] = useState<any>(null);
  const [matches, setMatches] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (params.id) {
      fetchListing();
      fetchMatches();
    }
  }, [params.id]);

  const fetchListing = async () => {
    try {
      const response = await fetch(`/api/listings/${params.id}`);
      const data = await response.json();
      setListing(data);
    } catch (error) {
      console.error("Error fetching listing:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchMatches = async () => {
    try {
      const response = await fetch(`/api/matches/listing/${params.id}`);
      const data = await response.json();
      setMatches(data);
    } catch (error) {
      console.error("Error fetching matches:", error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4">
          <Card>
            <CardContent className="p-12 text-center">
              <p className="text-gray-600">Loading listing details...</p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (!listing) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4">
          <Card>
            <CardContent className="p-12 text-center">
              <p className="text-gray-600">Listing not found</p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="mb-6">
          <Button variant="ghost" onClick={() => window.history.back()}>
            ← Back to Listings
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader
                title={listing.title}
                subtitle={listing.subCategory || listing.category}
                action={
                  <Badge
                    variant={
                      listing.status === "ACTIVE"
                        ? "success"
                        : listing.status === "PENDING"
                        ? "warning"
                        : "default"
                    }
                  >
                    {listing.status}
                  </Badge>
                }
              />
              <CardContent>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  {listing.description}
                </p>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div>
                    <div className="flex items-center text-gray-600 mb-1">
                      <Package className="w-4 h-4 mr-2" />
                      <span className="text-sm font-medium">Quantity</span>
                    </div>
                    <p className="text-lg font-semibold">
                      {listing.quantity.toFixed(1)} tons
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center text-gray-600 mb-1">
                      <DollarSign className="w-4 h-4 mr-2" />
                      <span className="text-sm font-medium">Price</span>
                    </div>
                    <p className="text-lg font-semibold">
                      ${listing.pricePerUnit.toFixed(2)}/ton
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center text-gray-600 mb-1">
                      <MapPin className="w-4 h-4 mr-2" />
                      <span className="text-sm font-medium">Location</span>
                    </div>
                    <p className="text-lg font-semibold">
                      {listing.pickupCity}, {listing.pickupState}
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center text-gray-600 mb-1">
                      <Calendar className="w-4 h-4 mr-2" />
                      <span className="text-sm font-medium">Available</span>
                    </div>
                    <p className="text-lg font-semibold">
                      {new Date(listing.availableFrom).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                {listing.collectionDays &&
                  listing.collectionDays.length > 0 && (
                    <div className="mb-6">
                      <h4 className="text-sm font-medium text-gray-700 mb-2">
                        Collection Days
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {listing.collectionDays.map((day: string) => (
                          <Badge key={day} variant="info">
                            {day}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                {listing.certifications &&
                  listing.certifications.length > 0 && (
                    <div className="mb-6">
                      <h4 className="text-sm font-medium text-gray-700 mb-2">
                        Certifications
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {listing.certifications.map((cert: string) => (
                          <Badge key={cert} variant="success">
                            {cert}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader title="Specifications" />
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  {listing.moistureContent !== null && (
                    <div>
                      <span className="text-sm text-gray-600">
                        Moisture Content:
                      </span>
                      <span className="ml-2 font-medium">
                        {listing.moistureContent.toFixed(1)}%
                      </span>
                    </div>
                  )}
                  {listing.proteinContent !== null && (
                    <div>
                      <span className="text-sm text-gray-600">
                        Protein Content:
                      </span>
                      <span className="ml-2 font-medium">
                        {listing.proteinContent.toFixed(1)}%
                      </span>
                    </div>
                  )}
                  {listing.fiberContent !== null && (
                    <div>
                      <span className="text-sm text-gray-600">
                        Fiber Content:
                      </span>
                      <span className="ml-2 font-medium">
                        {listing.fiberContent.toFixed(1)}%
                      </span>
                    </div>
                  )}
                  {listing.fatContent !== null && (
                    <div>
                      <span className="text-sm text-gray-600">
                        Fat Content:
                      </span>
                      <span className="ml-2 font-medium">
                        {listing.fatContent.toFixed(1)}%
                      </span>
                    </div>
                  )}
                  {listing.phLevel !== null && (
                    <div>
                      <span className="text-sm text-gray-600">pH Level:</span>
                      <span className="ml-2 font-medium">
                        {listing.phLevel.toFixed(1)}
                      </span>
                    </div>
                  )}
                  {listing.shelfLife !== null && (
                    <div>
                      <span className="text-sm text-gray-600">Shelf Life:</span>
                      <span className="ml-2 font-medium">
                        {listing.shelfLife} days
                      </span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {listing.pickupLatitude && listing.pickupLongitude && (
              <Card>
                <CardHeader title="Location Map" />
                <CardContent className="p-0">
                  <div className="h-[400px] w-full rounded-lg overflow-hidden">
                    <MapView
                      center={[listing.pickupLatitude, listing.pickupLongitude]}
                      zoom={12}
                      markers={[
                        {
                          position: [
                            listing.pickupLatitude,
                            listing.pickupLongitude,
                          ],
                          title: listing.title,
                          description: `${listing.pickupCity}, ${listing.pickupState}`,
                        },
                      ]}
                      height="400px"
                    />
                  </div>
                  <div className="p-4 border-t border-gray-200 bg-gray-50">
                    <div className="flex items-center text-sm text-gray-700">
                      <MapPin className="w-4 h-4 mr-2 text-primary-600" />
                      <span className="font-medium">
                        {listing.pickupAddress && `${listing.pickupAddress}, `}
                        {listing.pickupCity}, {listing.pickupState}
                        {listing.pickupZipCode && ` ${listing.pickupZipCode}`}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader title="Processor Information" />
              <CardContent>
                <div className="flex items-start mb-4">
                  <Building2 className="w-5 h-5 text-gray-400 mr-2 mt-0.5" />
                  <div>
                    <p className="font-semibold">
                      {listing.processor.companyName}
                    </p>
                    <p className="text-sm text-gray-600">
                      {listing.processor.city}, {listing.processor.state}
                    </p>
                  </div>
                </div>

                {listing.processor.phone && (
                  <div className="flex items-center text-sm text-gray-600 mb-2">
                    <Phone className="w-4 h-4 mr-2" />
                    {listing.processor.phone}
                  </div>
                )}

                {listing.processor.email && (
                  <div className="flex items-center text-sm text-gray-600 mb-2">
                    <Mail className="w-4 h-4 mr-2" />
                    {listing.processor.email}
                  </div>
                )}

                {listing.processor.website && (
                  <div className="flex items-center text-sm text-gray-600 mb-2">
                    <Globe className="w-4 h-4 mr-2" />
                    <a
                      href={listing.processor.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary-600 hover:underline"
                    >
                      Visit Website
                    </a>
                  </div>
                )}

                {listing.processor.description && (
                  <p className="text-sm text-gray-700 mt-4">
                    {listing.processor.description}
                  </p>
                )}

                <Button className="w-full mt-4">Contact Processor</Button>
              </CardContent>
            </Card>

            {matches.length > 0 && (
              <Card>
                <CardHeader title="Potential Matches" />
                <CardContent>
                  <div className="space-y-3">
                    {matches.slice(0, 5).map((match) => (
                      <div
                        key={match.id}
                        className="p-3 border border-gray-200 rounded-lg"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <p className="font-medium text-sm">
                            {match.buyer.companyName}
                          </p>
                          <Badge variant="success">
                            {match.overallScore.toFixed(0)}%
                          </Badge>
                        </div>
                        <p className="text-xs text-gray-600 mb-1">
                          {match.buyer.city}, {match.buyer.state}
                        </p>
                        <div className="flex items-center text-xs text-gray-500">
                          {match.distance && (
                            <span className="mr-3">
                              {match.distance.toFixed(1)} km away
                            </span>
                          )}
                          {match.estimatedCost && (
                            <span>Est. ${match.estimatedCost.toFixed(0)}</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
