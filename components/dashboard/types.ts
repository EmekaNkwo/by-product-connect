export interface SustainabilityMetrics {
    wasteDiverted: number;
    carbonReduced: number;
    waterSaved: number;
    transactionsCompleted: number;
}

export interface TimeSeriesData {
    date: string;
    wasteDiverted?: number;
    carbonReduced?: number;
    waterSaved?: number;
}

