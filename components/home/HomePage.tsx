import React from "react";
import { Package, Leaf, TrendingUp, MapPin } from "lucide-react";
import { HomeHero } from "./HomeHero";
import { HomeFeatures } from "./HomeFeatures";
import { HomeHowItWorks } from "./HomeHowItWorks";
import { Feature, HowItWorksStep } from "./types";

const features: Feature[] = [
  {
    icon: Package,
    title: "50+ Listings",
    description:
      "Discover a wide variety of agricultural by-products ready for reuse",
    iconColor: "blue",
  },
  {
    icon: Leaf,
    title: "Smart Matching",
    description:
      "AI-powered matching based on compatibility, proximity, and quality",
    iconColor: "green",
  },
  {
    icon: MapPin,
    title: "Logistics",
    description:
      "Optimized route planning and load consolidation for cost-effective transport",
    iconColor: "blue",
  },
  {
    icon: TrendingUp,
    title: "Sustainability",
    description:
      "Track your environmental impact and circular economy contributions",
    iconColor: "purple",
  },
];

const howItWorksSteps: HowItWorksStep[] = [
  {
    number: 1,
    title: "List Your By-Products",
    description:
      "Processors can list their agricultural waste and by-products with detailed specifications",
  },
  {
    number: 2,
    title: "Smart Matching",
    description:
      "Our algorithm matches your by-products with potential buyers based on multiple factors",
  },
  {
    number: 3,
    title: "Complete Transactions",
    description:
      "Coordinate logistics, verify quality, and track your sustainability impact",
  },
];

export const HomePage: React.FC = () => {
  return (
    <main className="min-h-screen bg-gradient-to-br from-green-50 via-yellow-50 to-blue-50">
      <div className="container mx-auto px-4 py-12 sm:py-16 lg:py-20 max-w-7xl">
        <HomeHero />
        <HomeFeatures features={features} />
        <HomeHowItWorks steps={howItWorksSteps} />
      </div>
    </main>
  );
};
