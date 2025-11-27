import React from "react";
import { TrendingUp } from "lucide-react";

export const DashboardHeader: React.FC = () => {
  return (
    <div className="mb-10">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-3 bg-primary-100 rounded-lg">
          <TrendingUp className="w-6 h-6 text-primary-600" />
        </div>
        <h1 className="text-4xl font-bold text-gray-900">
          Sustainability Dashboard
        </h1>
      </div>
      <p className="text-gray-600 text-lg ml-14">
        Track your environmental impact and circular economy contributions
      </p>
    </div>
  );
};
