import { useState, useEffect } from 'react';
import { getHeatmap } from '../api';

/**
 * ReportForm Component
 * Form for submitting incident reports
 */
function ReportForm({ onSubmit, submitStatus }) {
  const [segments, setSegments] = useState([]);
  const [formData, setFormData] = useState({
    segmentId: '',
    category: 'dark_street',
    severity: 3,
    description: '',
  });

  // Fetch segments for dropdown
  useEffect(() => {
    const fetchSegments = async () => {
      try {
        const response = await getHeatmap();
        if (response.success) {
          setSegments(response.tiles);
        }
      } catch (error) {
        console.error('Error fetching segments:', error);
      }
    };

    fetchSegments();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'severity' ? parseInt(value) : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="report-form">
      <h2>Report an Incident</h2>
      
      {submitStatus && (
        <div className={`alert ${submitStatus.type === 'success' ? 'alert-success' : 'alert-error'}`}>
          {submitStatus.message}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="segmentId">Location (Segment):</label>
          <select
            id="segmentId"
            name="segmentId"
            value={formData.segmentId}
            onChange={handleChange}
            required
          >
            <option value="">Select a location...</option>
            {segments.map((segment) => (
              <option key={segment.segmentId} value={segment.segmentId}>
                {segment.name} (Safety: {segment.score}/100)
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="category">Incident Category:</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="dark_street">Dark Street / Poor Lighting</option>
            <option value="theft">Theft / Robbery</option>
            <option value="harassment">Harassment</option>
            <option value="accident">Accident</option>
            <option value="suspicious_activity">Suspicious Activity</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="severity">Severity Level:</label>
          <select
            id="severity"
            name="severity"
            value={formData.severity}
            onChange={handleChange}
            required
          >
            <option value="1">1 - Minor</option>
            <option value="2">2 - Low</option>
            <option value="3">3 - Moderate</option>
            <option value="4">4 - High</option>
            <option value="5">5 - Critical</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="description">Description (Optional):</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Provide additional details about the incident..."
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Submit Report
        </button>
      </form>
    </div>
  );
}

export default ReportForm;
