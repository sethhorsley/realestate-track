export interface MarketMetric {
  name: string;
  value: number;
  change: number; // percentage change
  description: string;
  weight: number; // importance in decision making (0-1)
  trend: 'up' | 'down' | 'stable';
}

export interface MarketData {
  date: string;
  medianHomePrice: number;
  inventoryLevel: number;
  daysOnMarket: number;
  mortgageRate: number;
  priceToIncomeRatio: number;
  rentVsBuyRatio: number;
}

export interface MarketRecommendation {
  action: 'buy' | 'wait' | 'sell';
  confidence: number; // 0-100
  reasoning: string[];
  score: number; // -100 to 100 (negative = sell, positive = buy)
}

export interface MarketAnalysis {
  metrics: MarketMetric[];
  recommendation: MarketRecommendation;
  currentData: MarketData;
  historicalData: MarketData[];
}
