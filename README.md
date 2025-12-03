# Portfolio Management Company Website

A simple React-based website for a portfolio management company featuring a home page with blog posts and a portfolio page with performance statistics and charts.

## Features

- **Home Page**: Displays latest blog posts with card-based layout
- **Portfolio Page**: 
  - Trailing returns table showing performance across different time periods
  - Equity curve chart comparing portfolio performance vs NIFTY50
  - Drawdown chart showing portfolio risk metrics
  - Interactive charts using Recharts library

## Technology Stack

- React 18.2.0
- React Router DOM 6.20.0 (for navigation)
- Recharts 2.10.0 (for data visualization)
- CSS3 (for styling)

## Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm start
   ```

3. **Open Browser**
   - The app will automatically open at `http://localhost:3000`
   - If not, manually navigate to `http://localhost:3000`

## Project Structure

```
portfolio-management/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header.js           # Navigation header component
│   │   ├── Home.js              # Home page component
│   │   ├── Portfolio.js         # Portfolio page component
│   │   └── NoData.js            # No data page component
│   ├── styles/
│   │   ├── App.css              # Global app styles
│   │   ├── Header.css           # Header/navigation styles
│   │   ├── Home.css             # Home page styles
│   │   ├── Portfolio.css        # Portfolio page styles
│   │   ├── NoData.css           # No data page styles
│   │   └── index.css            # Root styles
│   ├── data/
│   │   └── portfolioData.js     # Historical NAV data and calculations
│   ├── App.js                   # Main app component with routing
│   └── index.js                 # Entry point
├── package.json
└── README.md
```

## Available Pages

### Home Page (`/`)
- Hero section with getting started information
- Community section
- Website visit section
- Latest blog posts in a grid layout

### Portfolio Page (`/portfolio`)
- Performance metrics table showing:
  - 7D, 1M, 3M, 6M, 1Y, 3Y, 5Y, 7Y, 10Y, 15Y returns
  - Drawdown (DD) and Maximum Drawdown (MAXDD)
- Equity curve chart (2017-2024)
- Drawdown chart showing portfolio risk

## Data Source

The portfolio data is sourced from the provided Excel sheet and includes:
- Historical NAV values from January 2017 to April 2024
- Comparison between "Focused" portfolio and NIFTY50 index
- Monthly performance data points

## Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

## Customization

To customize the website:

1. **Update Blog Posts**: Edit the `blogs` array in `src/components/Home.js`
2. **Update Portfolio Data**: Modify `src/data/portfolioData.js`
3. **Change Colors**: Update CSS files in `src/styles/` folder
4. **Add Navigation Items**: Edit the navbar in `src/App.js`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Notes

- The application is fully responsive and works on mobile devices
- Charts are interactive with hover tooltips
- Navigation is simple and intuitive

## Future Enhancements

- Add authentication for user accounts
- Implement actual blog post pages
- Add filtering and sorting for blog posts
- Include more detailed portfolio analytics
- Add export functionality for reports

## License

This project is created for demonstration purposes.

