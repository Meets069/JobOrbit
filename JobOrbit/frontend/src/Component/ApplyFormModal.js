import React, { useEffect, useState } from 'react';

const ApplyFormModal = ({ selectedJob, setShowApplyForm }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    resume: null,
    coverLetter: '', // New field for cover letter
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const token = localStorage.getItem('token'); // Assuming token is saved in localStorage

  // Fetch user profile data on modal open
  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const response = await fetch('http://localhost:5000/profile', {
          headers: { Authorization: token },
        });
        const data = await response.json();
        setFormData({
          name: data.username, // Assuming response contains 'username' and 'email'
          email: data.email,
          resume: formData.resume, // Preserve resume input value
          coverLetter: formData.coverLetter, // Preserve cover letter
        });
        setLoading(false);
      } catch (error) {
        console.error('Error fetching user profile:', error);
        setError('Could not fetch profile. Please try again later.');
      }
    };

    if (token) {
      fetchUserProfile();
    }
  }, [token]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Create FormData to handle file uploads
    const data = new FormData();
    data.append('name', formData.name);
    data.append('email', formData.email);
    data.append('resume', formData.resume); // Assuming you're handling file uploads later
    data.append('coverLetter', formData.coverLetter); // Append cover letter to the data
    data.append('jobPosition', selectedJob.position);
    data.append('jobCompany', selectedJob.company);

    try {
      const response = await fetch('http://127.0.0.1:5000/api/apply', {
        method: 'POST',
        body: data,
      });

      if (response.ok) {
        alert('Job application submitted successfully!');
        setShowApplyForm(false);
      } else {
        alert('Error submitting job application.');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error submitting job application.');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    setFormData({ ...formData, resume: e.target.files[0] });
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="apply-form-modal">
      <div className="apply-form-content">
        <h2>Apply for {selectedJob.position} at {selectedJob.company}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name:</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Email:</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Resume:</label>
            <input
              type="file"
              name="resume"
              onChange={handleFileChange}
              required
              accept=".doc,.docx,.pdf"
            />
          </div>
          <div className="form-group">
            <label>Cover Letter:</label>
            <textarea
              name="coverLetter"
              value={formData.coverLetter}
              onChange={handleInputChange}
              rows="5"
              maxLength="1000" // Limiting to 1000 characters (~100 words)
              placeholder="Write your cover letter here..."
              required
            />
          </div>
          <button type="submit">Submit Application</button>
          <button type="button" onClick={() => setShowApplyForm(false)}>Cancel</button>
        </form>
        {error && <p>{error}</p>}
      </div>
    </div>
  );
};

export default ApplyFormModal;
