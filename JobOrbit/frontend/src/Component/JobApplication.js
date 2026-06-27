import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Nav from './Nav';

const JobApplication = () => {
  const [applications, setApplications] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState('');

  useEffect(() => {
    // Fetch job applications from the backend
    const fetchApplications = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/applications');
        console.log('Applications data:', response.data); // Log the fetched data
        setApplications(response.data);
      } catch (error) {
        console.error('Error fetching applications:', error);
      }
    };

    fetchApplications();
  }, []);

  // Extract unique company names
  const companies = [...new Set(applications.map(app => app.jobCompany))];

  // Filter applications by the selected company
  const filteredApplications = selectedCompany
    ? applications.filter(app => app.jobCompany === selectedCompany)
    : [];

  // Handle updating the status to "Seen"
  const handleViewResume = async (id) => {
    try {
      const response = await axios.get(`http://localhost:5000/api/applications/${id}/view-resume`);
      console.log(response.data.message); // Log the success message
      // Update the application status locally
      setApplications(prevApplications =>
        prevApplications.map(app =>
          app._id === id ? { ...app, status: 'Seen' } : app
        )
      );
    } catch (error) {
      console.error('Error viewing resume:', error);
    }
  };

  return (
    <>
      <Nav />
      <div>
        <h2>Company List</h2>
        {companies.length === 0 ? (
          <p>No companies found.</p>
        ) : (
          <ul>
            {companies.map(company => (
              <li
                key={company}
                onClick={() => setSelectedCompany(company)}
                style={{ cursor: 'pointer', color: 'blue' }}
              >
                {company}
              </li>
            ))}
          </ul>
        )}

        {selectedCompany && (
          <div>
            <h3>Applications for {selectedCompany}</h3>
            {filteredApplications.length === 0 ? (
              <p>No applications found for this company.</p>
            ) : (
              <ul>
                {filteredApplications.map(application => (
                  <li key={application._id}>
                    <p><strong>Name:</strong> {application.name}</p>
                    <p><strong>Email:</strong> {application.email}</p>
                    <p><strong>Position:</strong> {application.jobPosition}</p>
                    <p><strong>Status:</strong> {application.status}</p>

                    {/* Resume Links */}
                    <p>
                      <strong>Resume:</strong>{' '}
                      <a
                        href={`http://localhost:5000${application.resume}`} // Full URL to view the resume
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: 'blue', textDecoration: 'underline' }}
                        onClick={() => handleViewResume(application._id)} // Update status when viewed
                      >
                        View Resume
                      </a>{' '}

                      {/* Modify the download link to include the username in the filename */}
                      |{' '}
                      <a
                        href={`http://localhost:5000${application.resume}`} // Full URL to download the resume
                        download={`${application.name}.pdf`} // Download with username-resume format
                        style={{ color: 'blue', textDecoration: 'underline' }}
                      >
                        Download Resume
                      </a>
                    </p>

                    <hr />
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default JobApplication;
