import { useEffect } from 'react';
import { MapContainer, TileLayer, Polyline, CircleMarker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

// Vellore city center coordinates
const VELLORE_CENTER = [12.9165, 79.1325];
const DEFAULT_ZOOM = 13;

/**
 * MapView Component
 * Displays OpenStreetMap with heatmap overlay and route visualization
 */
function MapView({ heatmapData, routeData, alternativeRoute }) {
  // Get color based on safety score
  const getColor = (score) => {
    if (score >= 75) return '#2ecc71'; // Green - High safety
    if (score >= 50) return '#f39c12'; // Orange - Medium safety
    return '#e74c3c'; // Red - Low safety
  };

  // Get radius based on incident count
  const getRadius = (incidentCount) => {
    return Math.max(50, Math.min(200, incidentCount * 30));
  };

  return (
    <div className="map-container">
      <MapContainer
        center={VELLORE_CENTER}
        zoom={DEFAULT_ZOOM}
        style={{ height: '100%', width: '100%' }}
      >
        {/* OpenStreetMap Tile Layer */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Heatmap Circles */}
        {heatmapData && heatmapData.map((tile) => (
          <CircleMarker
            key={tile.segmentId}
            center={[tile.lat, tile.lng]}
            radius={getRadius(tile.incidentCount)}
            pathOptions={{
              color: getColor(tile.score),
              fillColor: getColor(tile.score),
              fillOpacity: 0.3,
              weight: 2,
            }}
          >
            <Popup>
              <div>
                <strong>{tile.name}</strong>
                <br />
                Safety Score: {tile.score}/100
                <br />
                Incidents: {tile.incidentCount}
              </div>
            </Popup>
          </CircleMarker>
        ))}

        {/* Main Route (Primary) */}
        {routeData && routeData.coordinates && (
          <Polyline
            positions={routeData.coordinates}
            pathOptions={{
              color: '#3498db',
              weight: 5,
              opacity: 0.8,
            }}
          >
            <Popup>
              <div>
                <strong>{routeData.name}</strong>
                <br />
                Distance: {routeData.distance}
                <br />
                Duration: {routeData.duration}
                <br />
                Safety Score: {routeData.safetyScore}/100
              </div>
            </Popup>
          </Polyline>
        )}

        {/* Alternative Route */}
        {alternativeRoute && alternativeRoute.coordinates && (
          <Polyline
            positions={alternativeRoute.coordinates}
            pathOptions={{
              color: '#95a5a6',
              weight: 4,
              opacity: 0.6,
              dashArray: '10, 10',
            }}
          >
            <Popup>
              <div>
                <strong>{alternativeRoute.name}</strong>
                <br />
                Distance: {alternativeRoute.distance}
                <br />
                Duration: {alternativeRoute.duration}
                <br />
                Safety Score: {alternativeRoute.safetyScore}/100
              </div>
            </Popup>
          </Polyline>
        )}
      </MapContainer>
    </div>
  );
}

export default MapView;
