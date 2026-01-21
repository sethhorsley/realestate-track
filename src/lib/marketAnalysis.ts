import type { MarketData, MarketMetric, MarketRecommendation, MarketAnalysis } from '../types/market';

// Generate sample historical data (in a real app, this would come from an API)
export function generateHistoricalData(): MarketData[] {
  const data: MarketData[] = [];
  const baseDate = new Date('2024-01-01');
  
  for (let i = 0; i < 12; i++) {
    const date = new Date(baseDate);
    date.setMonth(date.getMonth() + i);
    
    data.push({
      date: date.toISOString().split('T')[0],
      medianHomePrice: 425000 + (Math.random() * 50000 - 25000) + (i * 2000),
      inventoryLevel: 2.8 + (Math.random() * 0.6 - 0.3),
      daysOnMarket: 35 + (Math.random() * 20 - 10),
      mortgageRate: 6.5 + (Math.random() * 0.4 - 0.2) + (i * 0.05),
      priceToIncomeRatio: 5.2 + (Math.random() * 0.4 - 0.2),
      rentVsBuyRatio: 1.15 + (Math.random() * 0.1 - 0.05),
    });
  }
  
  return data;
}

export function getCurrentMarketData(): MarketData {
  const historical = generateHistoricalData();
  return historical[historical.length - 1];
}

function calculateTrend(current: number, previous: number): 'up' | 'down' | 'stable' {
  const change = ((current - previous) / previous) * 100;
  if (Math.abs(change) < 1) return 'stable';
  return change > 0 ? 'up' : 'down';
}

export function calculateMetrics(currentData: MarketData, historicalData: MarketData[]): MarketMetric[] {
  const previousData = historicalData[historicalData.length - 2];
  
  return [
    {
      name: 'Median Home Price',
      value: currentData.medianHomePrice,
      change: ((currentData.medianHomePrice - previousData.medianHomePrice) / previousData.medianHomePrice) * 100,
      description: 'Average home price in the market. Lower prices or declining trends favor buyers.',
      weight: 0.25,
      trend: calculateTrend(currentData.medianHomePrice, previousData.medianHomePrice),
    },
    {
      name: 'Inventory Level',
      value: currentData.inventoryLevel,
      change: ((currentData.inventoryLevel - previousData.inventoryLevel) / previousData.inventoryLevel) * 100,
      description: 'Months of housing supply. Higher inventory (>6 months) favors buyers, lower (<3 months) favors sellers.',
      weight: 0.20,
      trend: calculateTrend(currentData.inventoryLevel, previousData.inventoryLevel),
    },
    {
      name: 'Days on Market',
      value: currentData.daysOnMarket,
      change: ((currentData.daysOnMarket - previousData.daysOnMarket) / previousData.daysOnMarket) * 100,
      description: 'Average days homes stay listed. More days indicates a cooling market, favoring buyers.',
      weight: 0.15,
      trend: calculateTrend(currentData.daysOnMarket, previousData.daysOnMarket),
    },
    {
      name: 'Mortgage Rate',
      value: currentData.mortgageRate,
      change: ((currentData.mortgageRate - previousData.mortgageRate) / previousData.mortgageRate) * 100,
      description: 'Current mortgage interest rate. Lower rates make buying more affordable.',
      weight: 0.20,
      trend: calculateTrend(currentData.mortgageRate, previousData.mortgageRate),
    },
    {
      name: 'Price-to-Income Ratio',
      value: currentData.priceToIncomeRatio,
      change: ((currentData.priceToIncomeRatio - previousData.priceToIncomeRatio) / previousData.priceToIncomeRatio) * 100,
      description: 'Home price relative to median income. Ratio >5 suggests homes are overvalued.',
      weight: 0.10,
      trend: calculateTrend(currentData.priceToIncomeRatio, previousData.priceToIncomeRatio),
    },
    {
      name: 'Rent vs Buy Ratio',
      value: currentData.rentVsBuyRatio,
      change: ((currentData.rentVsBuyRatio - previousData.rentVsBuyRatio) / previousData.rentVsBuyRatio) * 100,
      description: 'Cost of renting vs buying. Ratio <1 favors buying, >1.2 favors renting.',
      weight: 0.10,
      trend: calculateTrend(currentData.rentVsBuyRatio, previousData.rentVsBuyRatio),
    },
  ];
}

export function generateRecommendation(metrics: MarketMetric[]): MarketRecommendation {
  let score = 0;
  const reasoning: string[] = [];
  
  metrics.forEach(metric => {
    let metricScore = 0;
    
    switch (metric.name) {
      case 'Median Home Price':
        // Falling prices favor buyers
        if (metric.trend === 'down') {
          metricScore = 30;
          reasoning.push(`Home prices are declining (${metric.change.toFixed(1)}%), creating buyer opportunities`);
        } else if (metric.trend === 'up' && metric.change > 5) {
          metricScore = -20;
          reasoning.push(`Rapidly rising prices (${metric.change.toFixed(1)}%) suggest waiting may be prudent`);
        }
        break;
        
      case 'Inventory Level':
        // Higher inventory favors buyers
        if (metric.value > 6) {
          metricScore = 25;
          reasoning.push(`High inventory (${metric.value.toFixed(1)} months) gives buyers negotiating power`);
        } else if (metric.value < 3) {
          metricScore = -25;
          reasoning.push(`Low inventory (${metric.value.toFixed(1)} months) creates competitive seller's market`);
        }
        break;
        
      case 'Days on Market':
        // More days on market favors buyers
        if (metric.value > 60) {
          metricScore = 20;
          reasoning.push(`Homes sitting longer (${metric.value.toFixed(0)} days) indicate motivated sellers`);
        } else if (metric.value < 20) {
          metricScore = -15;
          reasoning.push(`Homes selling quickly (${metric.value.toFixed(0)} days) shows strong demand`);
        }
        break;
        
      case 'Mortgage Rate':
        // Lower rates favor buyers
        if (metric.value < 5) {
          metricScore = 25;
          reasoning.push(`Favorable mortgage rates (${metric.value.toFixed(2)}%) improve affordability`);
        } else if (metric.value > 7) {
          metricScore = -30;
          reasoning.push(`High mortgage rates (${metric.value.toFixed(2)}%) significantly increase costs`);
        }
        break;
        
      case 'Price-to-Income Ratio':
        // Lower ratio favors buyers
        if (metric.value < 4) {
          metricScore = 15;
          reasoning.push(`Healthy price-to-income ratio (${metric.value.toFixed(1)}) suggests affordability`);
        } else if (metric.value > 5.5) {
          metricScore = -20;
          reasoning.push(`High price-to-income ratio (${metric.value.toFixed(1)}) indicates overvaluation`);
        }
        break;
        
      case 'Rent vs Buy Ratio':
        // Lower ratio favors buying
        if (metric.value < 1) {
          metricScore = 15;
          reasoning.push(`Buying is more cost-effective than renting (ratio: ${metric.value.toFixed(2)})`);
        } else if (metric.value > 1.2) {
          metricScore = -15;
          reasoning.push(`Renting may be more economical (ratio: ${metric.value.toFixed(2)})`);
        }
        break;
    }
    
    score += metricScore * metric.weight * 10;
  });
  
  // Determine action based on score
  let action: 'buy' | 'wait' | 'sell';
  if (score > 30) {
    action = 'buy';
  } else if (score < -30) {
    action = 'sell';
  } else {
    action = 'wait';
  }
  
  // Calculate confidence
  const confidence = Math.min(100, Math.abs(score) * 2);
  
  // Add general recommendation
  if (action === 'buy') {
    reasoning.unshift('Market conditions favor buyers - good time to purchase');
  } else if (action === 'sell') {
    reasoning.unshift('Market conditions favor sellers - consider selling or waiting');
  } else {
    reasoning.unshift('Market is neutral - consider your personal circumstances');
  }
  
  return {
    action,
    confidence: Math.round(confidence),
    reasoning,
    score: Math.round(score),
  };
}

export function analyzeMarket(): MarketAnalysis {
  const historicalData = generateHistoricalData();
  const currentData = getCurrentMarketData();
  const metrics = calculateMetrics(currentData, historicalData);
  const recommendation = generateRecommendation(metrics);
  
  return {
    metrics,
    recommendation,
    currentData,
    historicalData,
  };
}
