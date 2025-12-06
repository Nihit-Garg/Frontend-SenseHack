import { useState, useEffect } from 'react';
import { getRecentReports } from '../api';

/**
 * DashboardPage
 * Displays recent incident reports and statistics
 */
function DashboardPage() {
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchRecentIncidents();
  }, []);

  const fetchRecentIncidents = async () => {
    try {
      setLoading(true);
      const response = await getRecentReports(20);
      if (response.success) {
        setIncidents(response.incidents);
      }
      setError(null);
    } catch (err) {
      setError('Failed to load incidents. Please check if the backend is running.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
  };

  const formatCategory = (category) => {
    return category.replace(/_/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase());
  };

  if (loading) {
    return (
      <div className="page-container">
        <h1 className="page-title">Recent Incidents Dashboard</h1>
        <div className="loading">
          <div className="spinner"></div>
          Loading incidents...
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <h1 className="page-title">Recent Incidents Dashboard</h1>

      {error && (
        <div className="alert alert-error">
          {error}
        </div>
      )}

      <div className="alert alert-info">
        Showing {incidents.length} most recent incident reports
      </div>

      <div className="incidents-list">
        {incidents.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#7f8c8d', padding: '2rem' }}>
            No incidents reported yet.
          </p>
        ) : (
          incidents.map((incident) => (
            <div key={incident.id} className="incident-card">
              <div className="incident-header">
                <span className="incident-category">
                  {formatCategory(incident.category)}
                </span>
                <span className={`incident-severity severity-${incident.severity}`}>
                  Severity {incident.severity}
                </span>
              </div>

              <div className="incident-location">
                📍 {incident.segments?.name || 'Unknown Location'}
              </div>

              {incident.description && (
                <div className="incident-description">
                  {incident.description}
                </div>
              )}

              <div className="incident-time">
                Reported: {formatDate(incident.created_at)}
              </div>
            </div>
          ))
        )}
      </div>

      <button
        className="btn btn-secondary"
        onClick={fetchRecentIncidents}
        style={{ marginTop: '1rem' }}
      >
        Refresh
      </button>
    </div>
  );
}

export default DashboardPage;
