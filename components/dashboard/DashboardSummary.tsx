import React from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/Card";
import { SustainabilityMetrics } from "./types";

interface DashboardSummaryProps {
  metrics: SustainabilityMetrics | null;
}

export const DashboardSummary: React.FC<DashboardSummaryProps> = ({
  metrics,
}) => {
  if (!metrics) {
    return null;
  }

  return (
    <Card className="border border-gray-200 shadow-md">
      <CardHeader title="Impact Summary" />
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6 bg-blue-50 rounded-lg">
            <div className="text-5xl font-bold text-blue-600 mb-3">
              {metrics.wasteDiverted.toFixed(0)}
            </div>
            <p className="text-gray-700 font-medium">
              Tons of waste diverted from landfills
            </p>
          </div>
          <div className="text-center p-6 bg-green-50 rounded-lg">
            <div className="text-5xl font-bold text-green-600 mb-3">
              {metrics.carbonReduced.toFixed(0)}
            </div>
            <p className="text-gray-700 font-medium">
              kg of CO2 emissions prevented
            </p>
          </div>
          <div className="text-center p-6 bg-cyan-50 rounded-lg">
            <div className="text-5xl font-bold text-cyan-600 mb-3">
              {metrics.waterSaved.toFixed(0)}
            </div>
            <p className="text-gray-700 font-medium">Liters of water saved</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
