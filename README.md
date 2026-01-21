# Real Estate Market Tracker

A modern web application built with Astro and Tailwind CSS that analyzes real estate market trends and provides data-driven recommendations on whether it's a good time to buy or sell property.

## Features

- **Market Analysis Dashboard**: View key market indicators at a glance
- **Buy/Sell Recommendations**: Get AI-powered recommendations based on multiple market factors
- **Historical Trends**: Visualize 12 months of market data with interactive charts
- **Metric Explanations**: Understand what each indicator means and how it affects your decision
- **Weighted Scoring**: Each metric is weighted based on its importance in real estate decisions

## Key Metrics Tracked

1. **Median Home Price** - Average home price trends
2. **Inventory Level** - Months of housing supply available
3. **Days on Market** - How long homes stay listed
4. **Mortgage Rate** - Current interest rates
5. **Price-to-Income Ratio** - Home affordability relative to income
6. **Rent vs Buy Ratio** - Cost comparison between renting and buying

## Tech Stack

- **[Astro](https://astro.build)** - Web framework for content-focused websites
- **[Bun](https://bun.sh)** - Fast JavaScript runtime and package manager
- **[Tailwind CSS](https://tailwindcss.com)** - Utility-first CSS framework
- **TypeScript** - Type-safe JavaScript

## Getting Started

### Prerequisites

- Bun installed on your system (install from https://bun.sh)

### Installation

1. Install dependencies:
```bash
bun install
```

2. Start the development server:
```bash
bun run dev
```

3. Open your browser to `http://localhost:4321`

## Available Scripts

- `bun run dev` - Start development server
- `bun run build` - Build for production
- `bun run preview` - Preview production build
- `bun run astro` - Run Astro CLI commands

## How the Analysis Works

The application analyzes multiple market indicators and assigns each a weight based on its importance:

- Each metric is evaluated for its current value and trend
- Metrics are weighted from 10-25% importance
- Positive scores favor buying, negative scores suggest waiting or selling
- The final recommendation is based on the combined weighted score
- Confidence level indicates how strongly the data supports the recommendation

### Scoring System

- **Score > 30**: Good time to buy
- **Score -30 to 30**: Neutral market, wait for better conditions
- **Score < -30**: Consider waiting or selling if you own property

## Project Structure

```
/
├── src/
│   ├── components/
│   │   ├── MetricCard.astro      # Individual metric display
│   │   ├── Recommendation.astro   # Buy/sell recommendation panel
│   │   └── TrendChart.astro      # Historical trend charts
│   ├── lib/
│   │   └── marketAnalysis.ts     # Core analysis logic
│   ├── pages/
│   │   └── index.astro           # Main dashboard page
│   ├── styles/
│   │   └── global.css            # Global styles with Tailwind
│   └── types/
│       └── market.ts             # TypeScript interfaces
├── astro.config.mjs              # Astro configuration
└── package.json
```

## Customization

### Adding Real Data

Currently, the app uses simulated data. To connect real data:

1. Replace the `generateHistoricalData()` function in `src/lib/marketAnalysis.ts`
2. Connect to a real estate API (e.g., Zillow, Redfin, or local MLS data)
3. Update the data fetching logic in the main page

### Adjusting Weights

Modify the `weight` values in `src/lib/marketAnalysis.ts` to change how much each metric influences the recommendation.

### Adding New Metrics

1. Add new properties to the `MarketData` interface in `src/types/market.ts`
2. Update the calculation logic in `src/lib/marketAnalysis.ts`
3. Create scoring rules in the `generateRecommendation()` function

## Deployment

Build the application for production:

```bash
bun run build
```

The built files will be in the `dist/` directory, ready to deploy to any static hosting service (Vercel, Netlify, Cloudflare Pages, etc.).

## Disclaimer

This application provides general market analysis and should not be considered financial advice. Real estate decisions should be based on your personal financial situation, local market conditions, and consultation with qualified professionals.

## License

MIT
