import React from "react";
import Link from "next/link";
import { ArrowRight, TrendingUp } from "lucide-react";

export const HomeHero: React.FC = () => {
  return (
    <div className="text-center mb-20">
      <div className="inline-block mb-6">
        <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold">
          <TrendingUp className="w-4 h-4" />
          Sustainable Circular Economy
        </span>
      </div>
      <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold mb-6">
        <span className="bg-gradient-to-r from-primary-600 to-green-600 bg-clip-text text-transparent">
          By-Product Connect
        </span>
      </h1>
      <p className="text-xl sm:text-2xl lg:text-3xl text-gray-700 font-medium mb-6">
        B2B Marketplace for Agricultural Processing Waste & By-Products
      </p>
      <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto mb-12 px-4 leading-relaxed">
        Connect waste generators with potential users to create a sustainable
        circular economy. Transform agricultural by-products into valuable
        resources.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center px-4">
        <Link
          href="/listings"
          className="group bg-primary-600 text-white px-8 sm:px-10 py-4 sm:py-5 rounded-xl font-semibold hover:bg-primary-700 transition-all duration-300 text-base sm:text-lg text-center shadow-lg hover:shadow-xl hover:-translate-y-1 flex items-center justify-center gap-2"
        >
          Browse Listings
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </Link>
        <Link
          href="/dashboard"
          className="group bg-white text-gray-900 border-2 border-gray-300 px-8 sm:px-10 py-4 sm:py-5 rounded-xl font-semibold hover:border-primary-600 hover:text-primary-600 transition-all duration-300 text-base sm:text-lg text-center shadow-md hover:shadow-lg hover:-translate-y-1 flex items-center justify-center gap-2"
        >
          View Dashboard
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
};
