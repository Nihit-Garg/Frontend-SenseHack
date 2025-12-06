import { useState } from 'react';
import ReportForm from '../components/ReportForm';
import { createReport } from '../api';

/**
 * ReportPage
 * Page for submitting incident reports
 */
function ReportPage() {
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleSubmit = async (formData) => {
    try {
      const response = await createReport(formData);
      
      if (response.success) {
        setSubmitStatus({
          type: 'success',
          message: 'Incident reported successfully! Thank you for helping make Vellore safer.',
        });
        
        // Clear status after 5 seconds
        setTimeout(() => {
          setSubmitStatus(null);
        }, 5000);
      }
    } catch (error) {
      setSubmitStatus({
        type: 'error',
        message: 'Failed to submit report. Please try again.',
      });
      console.error('Error submitting report:', error);
    }
  };

  return (
    <div className="page-container">
      <h1 className="page-title">Report an Incident</h1>
      <p style={{ marginBottom: '2rem', color: '#7f8c8d' }}>
        Help keep Vellore safe by reporting incidents in your area. Your reports help others make informed decisions about their routes.
      </p>
      
      <ReportForm onSubmit={handleSubmit} submitStatus={submitStatus} />
    </div>
  );
}

export default ReportPage;
