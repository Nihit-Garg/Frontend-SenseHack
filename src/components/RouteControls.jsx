import { useState } from 'react';

/**
 * RouteControls Component
 * Provides controls for selecting origin/destination and route mode
 */
function RouteControls({ onRouteRequest }) {
  const [origin, setOrigin] = useState('vit-cmc');
  const [mode, setMode] = useState('safest');

  const handleSubmit = (e) => {
    e.preventDefault();
    onRouteRequest(origin, mode);
  };

  return (
    <div className="route-controls">
      <h3>Route Planning</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="origin">Select Route:</label>
          <select
            id="origin"
            value={origin}
            onChange={(e) => setOrigin(e.target.value)}
          >
            <option value="vit-cmc">VIT to CMC Hospital</option>
            <option value="vit-bus-stand">VIT to Bus Stand</option>
            <option value="vit-railway-station">VIT to Railway Station</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="mode">Route Preference:</label>
          <select
            id="mode"
            value={mode}
            onChange={(e) => setMode(e.target.value)}
          >
            <option value="safest">Safest Route</option>
            <option value="fastest">Fastest Route</option>
          </select>
        </div>

        <button type="submit" className="btn btn-primary">
          Get Route
        </button>
      </form>
    </div>
  );
}

export default RouteControls;
