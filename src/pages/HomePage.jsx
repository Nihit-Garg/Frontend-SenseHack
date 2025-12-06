import { useState, useEffect } from 'react';
import MapView from '../components/MapView';
import RouteControls from '../components/RouteControls';
import { getHeatmap, getRoute } from '../api';

/**
 * HomePage
 * Main page with map, heatmap overlay, and route planning
 */
function HomePage() {
  const [heatmapData, setHeatmapData] = useState([]);
  const [routeData, setRouteData] = useState(null);
  const [alternativeRoute, setAlternativeRoute] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch heatmap data on component mount
  useEffect(() => {
    fetchHeatmap();
  }, []);

  const fetchHeatmap = async () => {
    try {
      setLoading(true);
      const response = await getHeatmap();
      if (response.success) {
        setHeatmapData(response.tiles);
      }
      setError(null);
    } catch (err) {
      setError('Failed to load heatmap data. Please check if the backend is running.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleRouteRequest = async (origin, mode) => {
    try {
      setLoading(true);
      const response = await getRoute(origin, mode);
      if (response.success) {
        setRouteData(response.route);
        setAlternativeRoute(response.alternativeRoute);
      }
      setError(null);
    } catch (err) {
      setError('Failed to load route data.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getSafetyClass = (score) => {
    if (score >= 75) return 'high';
    if (score >= 50) return 'medium';
    return 'low';
  };

  return (
    <div className="page-container">
      <h1 className="page-title">Safe Vellore Navigation</h1>

      {error && (
        <div className="alert alert-error">
          {error}
        </div>
      )}

      {loading && (
        <div className="loading">
          <div className="spinner"></div>
          Loading...
        </div>
      )}

      <MapView
        heatmapData={heatmapData}
        routeData={routeData}
        alternativeRoute={alternativeRoute}
      />

      <RouteControls onRouteRequest={handleRouteRequest} />

      {routeData && (
        <div className="route-info">
          <h4>{routeData.name}</h4>
          <p>{routeData.description}</p>
          <div className="route-stats">
            <div className="route-stat">
              <label>Distance</label>
              <span>{routeData.distance}</span>
            </div>
            <div className="route-stat">
              <label>Duration</label>
              <span>{routeData.duration}</span>
            </div>
            <div className="route-stat">
              <label>Safety Score</label>
              <span className={`safety-score ${getSafetyClass(routeData.safetyScore)}`}>
                {routeData.safetyScore}/100
              </span>
            </div>
          </div>
        </div>
      )}

      {alternativeRoute && (
        <div className="route-info">
          <h4>{alternativeRoute.name} (Alternative)</h4>
          <p>{alternativeRoute.description}</p>
          <div className="route-stats">
            <div className="route-stat">
              <label>Distance</label>
              <span>{alternativeRoute.distance}</span>
            </div>
            <div className="route-stat">
              <label>Duration</label>
              <span>{alternativeRoute.duration}</span>
            </div>
            <div className="route-stat">
              <label>Safety Score</label>
              <span className={`safety-score ${getSafetyClass(alternativeRoute.safetyScore)}`}>
                {alternativeRoute.safetyScore}/100
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default HomePage;
