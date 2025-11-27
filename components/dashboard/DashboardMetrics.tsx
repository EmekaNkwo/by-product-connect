import React from "react";
import { Card, CardContent } from "@/components/ui/Card";
import { Package, Leaf, Activity, TrendingUp } from "lucide-react";
import { SustainabilityMetrics } from "./types";

interface DashboardMetricsProps {
  metrics: SustainabilityMetrics;
}

export const DashboardMetrics: React.FC<DashboardMetricsProps> = ({
  metrics,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <Card className="border border-gray-200 shadow-md hover:shadow-lg transition-shadow">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">
                Waste Diverted
              </p>
              <p className="text-3xl font-bold text-gray-900">
                {metrics.wasteDiverted.toFixed(1)}
              </p>
              <p className="text-xs text-gray-500 mt-1">tons</p>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg">
              <Package className="w-10 h-10 text-blue-600" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border border-gray-200 shadow-md hover:shadow-lg transition-shadow">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">
                Carbon Reduced
              </p>
              <p className="text-3xl font-bold text-gray-900">
                {metrics.carbonReduced.toFixed(1)}
              </p>
              <p className="text-xs text-gray-500 mt-1">kg CO2</p>
            </div>
            <div className="p-3 bg-green-50 rounded-lg">
              <Leaf className="w-10 h-10 text-green-600" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border border-gray-200 shadow-md hover:shadow-lg transition-shadow">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">
                Water Saved
              </p>
              <p className="text-3xl font-bold text-gray-900">
                {metrics.waterSaved.toFixed(1)}
              </p>
              <p className="text-xs text-gray-500 mt-1">liters</p>
            </div>
            <div className="p-3 bg-cyan-50 rounded-lg">
              <Activity className="w-10 h-10 text-cyan-600" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border border-gray-200 shadow-md hover:shadow-lg transition-shadow">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">
                Transactions
              </p>
              <p className="text-3xl font-bold text-gray-900">
                {metrics.transactionsCompleted}
              </p>
              <p className="text-xs text-gray-500 mt-1">completed</p>
            </div>
            <div className="p-3 bg-purple-50 rounded-lg">
              <TrendingUp className="w-10 h-10 text-purple-600" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
