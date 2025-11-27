"use client";

import React from "react";
import { DashboardHeader } from "./DashboardHeader";
import { DashboardMetrics } from "./DashboardMetrics";
import { DashboardCharts } from "./DashboardCharts";
import { DashboardSummary } from "./DashboardSummary";
import { DashboardLoading } from "./DashboardLoading";
import { useDashboard } from "./useDashboard";

export const DashboardPage: React.FC = () => {
  const { metrics, timeSeries, loading } = useDashboard();

  if (loading) {
    return <DashboardLoading />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8">
      <div className="container mx-auto px-4 max-w-7xl">
        <DashboardHeader />

        {metrics && (
          <>
            <DashboardMetrics metrics={metrics} />
            <DashboardCharts timeSeries={timeSeries} />
            <DashboardSummary metrics={metrics} />
          </>
        )}
      </div>
    </div>
  );
};
