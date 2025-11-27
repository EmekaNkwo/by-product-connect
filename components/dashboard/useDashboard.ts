import { useEffect, useState } from "react";
import { SustainabilityMetrics, TimeSeriesData } from "./types";

export function useDashboard() {
    const [metrics, setMetrics] = useState<SustainabilityMetrics | null>(null);
    const [timeSeries, setTimeSeries] = useState<TimeSeriesData[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchMetrics();
        fetchTimeSeries();
    }, []);

    const fetchMetrics = async () => {
        try {
            const response = await fetch(
                "/api/sustainability/metrics?period=MONTHLY"
            );
            const data = await response.json();
            setMetrics(data);
        } catch (error) {
            console.error("Error fetching metrics:", error);
        } finally {
            setLoading(false);
        }
    };

    const fetchTimeSeries = async () => {
        try {
            const endDate = new Date();
            const startDate = new Date();
            startDate.setMonth(startDate.getMonth() - 6);

            const response = await fetch(
                `/api/sustainability/timeseries?startDate=${startDate.toISOString()}&endDate=${endDate.toISOString()}`
            );
            const data = await response.json();
            setTimeSeries(data);
        } catch (error) {
            console.error("Error fetching time series:", error);
        }
    };

    return {
        metrics,
        timeSeries,
        loading,
    };
}

