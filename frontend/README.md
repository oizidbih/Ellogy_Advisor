# Ellogy Process Advisor - Frontend

React frontend for Business Process Mining and Analytics.

## Features

- Interactive process map visualization using React Flow
- File upload (CSV and JSON)
- Performance metrics dashboard
- Bottleneck analysis and recommendations
- Process path exploration
- Example data loader

## Installation

```bash
npm install
```

## Running the Application

```bash
npm start
```

The application will be available at `http://localhost:3000`

## Building for Production

```bash
npm run build
```

## Environment Variables

Create a `.env` file in the frontend directory:

```
REACT_APP_API_URL=http://localhost:8000
```

## Components

### ProcessMap
Interactive process flow visualization with:
- Node positioning
- Edge frequency and duration labels
- Zoom and pan controls
- Mini-map for navigation

### PerformanceMetrics
Dashboard showing:
- Total cases
- Unique activities
- Average/min/max durations
- Most common path
- Activity frequency charts

### Bottlenecks
Analysis of process bottlenecks with:
- Severity indicators (high/medium/low)
- Average waiting times
- Recommendations for improvement

### FileUpload
Drag-and-drop file upload supporting:
- CSV files
- JSON files
- Example data loading

## Technology Stack

- React 18
- React Flow (process visualization)
- Recharts (charts and analytics)
- Axios (API communication)

## Project Structure

```
src/
├── components/
│   ├── ProcessMap.js
│   ├── PerformanceMetrics.js
│   ├── Bottlenecks.js
│   └── FileUpload.js
├── services/
│   └── api.js
├── App.js
└── index.js
```

## License

MIT
