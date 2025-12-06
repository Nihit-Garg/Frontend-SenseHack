# Safe Vellore Navigation - Frontend

Frontend application for the Safe Vellore Navigation MVP - a safety-first map, routing & incident reporting system.

## Tech Stack

- **Build Tool:** Vite
- **Framework:** React (JavaScript)
- **Routing:** React Router
- **Map:** React-Leaflet + Leaflet (OpenStreetMap)
- **HTTP Client:** Axios

## Project Structure

```
safe-vellore-frontend/
├── public/                 # Static assets
├── src/
│   ├── api/
│   │   └── index.js       # API layer for backend communication
│   ├── components/
│   │   ├── MapView.jsx    # Map component with heatmap & routes
│   │   ├── RouteControls.jsx  # Route selection controls
│   │   └── ReportForm.jsx # Incident report form
│   ├── pages/
│   │   ├── HomePage.jsx   # Main page with map & routing
│   │   ├── ReportPage.jsx # Incident reporting page
│   │   └── DashboardPage.jsx  # Recent incidents dashboard
│   ├── styles/
│   │   └── App.css        # Global styles
│   ├── App.jsx            # Main app with routing
│   └── main.jsx           # Entry point
├── index.html             # HTML template
├── vite.config.js         # Vite configuration
├── package.json           # Dependencies
├── .env                   # Environment variables (create from .env.example)
└── README.md              # This file
```

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy the `.env.example` file to `.env`:

```bash
cp .env.example .env
```

Edit `.env` and set the backend API URL:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

**Note:** The backend must be running at this URL for the frontend to work.

### 3. Run the Development Server

```bash
npm run dev
```

The app will start at `http://localhost:3000`

### 4. Build for Production

```bash
npm run build
```

The production build will be in the `dist/` folder.

### 5. Preview Production Build

```bash
npm run preview
```

## Features

### 1. Home Page
- **Interactive Map:** OpenStreetMap with Leaflet integration
- **Safety Heatmap:** Visual overlay showing safety scores for different segments
  - Green circles: High safety (75-100)
  - Orange circles: Medium safety (50-74)
  - Red circles: Low safety (0-49)
- **Route Planning:** Select origin and mode (safest/fastest)
- **Route Visualization:** Primary route (solid blue) and alternative route (dashed gray)
- **Route Information:** Distance, duration, and safety score for each route

### 2. Report Page
- **Incident Form:** Submit new incident reports
- **Fields:**
  - Location (segment selector with current safety scores)
  - Category (dark street, theft, harassment, accident, etc.)
  - Severity (1-5 scale)
  - Description (optional)
- **Real-time Feedback:** Success/error messages after submission

### 3. Dashboard Page
- **Recent Incidents:** List of 20 most recent incident reports
- **Incident Cards:** Show category, severity, location, description, and timestamp
- **Severity Badges:** Color-coded severity indicators
- **Refresh Button:** Reload latest incidents

## API Integration

The frontend communicates with the backend via the API layer in `src/api/index.js`:

### API Functions

```javascript
// Get safety heatmap data
getHeatmap()

// Get route recommendations
getRoute(origin, mode)

// Submit incident report
createReport(reportData)

// Get recent incidents
getRecentReports(limit)

// Health check
healthCheck()
```

### API Configuration

The base URL is configured via the `VITE_API_BASE_URL` environment variable. The default is `http://localhost:5000/api`.

## Map Configuration

### Center Coordinates
The map is centered on Vellore: `[12.9165, 79.1325]`

### Zoom Level
Default zoom: 13

### Map Tiles
Uses OpenStreetMap tiles (free, no API key required)

### Heatmap Visualization
- Circle markers represent segments
- Radius scales with incident count
- Color indicates safety score:
  - `#2ecc71` (Green): High safety
  - `#f39c12` (Orange): Medium safety
  - `#e74c3c` (Red): Low safety

### Route Visualization
- **Primary Route:** Solid blue line (weight: 5)
- **Alternative Route:** Dashed gray line (weight: 4)

## Styling

All styles are in `src/styles/App.css` with:
- Responsive design (mobile-friendly)
- Clean, modern UI
- Color-coded safety indicators
- Loading states and error handling

## Development Notes

### Hot Module Replacement (HMR)
Vite provides fast HMR for instant feedback during development.

### Environment Variables
All environment variables must be prefixed with `VITE_` to be accessible in the app.

### Leaflet CSS
Leaflet CSS is loaded via CDN in `index.html` to ensure proper map rendering.

## Troubleshooting

### Map not displaying
- Ensure Leaflet CSS is loaded in `index.html`
- Check browser console for errors
- Verify internet connection (map tiles require network access)

### API errors
- Ensure backend is running at the configured URL
- Check CORS settings on the backend
- Verify `.env` file has correct `VITE_API_BASE_URL`

### Build errors
- Clear `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Check Node.js version (recommended: 18+)

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Performance

- **Initial Load:** < 2s on typical connection
- **HMR Updates:** < 100ms
- **Map Rendering:** Optimized with React-Leaflet

## License

MIT
