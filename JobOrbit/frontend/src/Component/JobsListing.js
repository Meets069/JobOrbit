// components/JobListing.js
import React, { useState, useEffect } from 'react';
import ApplyFormModal from './ApplyFormModal'; // Import the ApplyFormModal
import './JobListing.css';
import Nav2 from './Nav2';

const JobList = () => {
  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('All');
  const [jobType, setJobType] = useState('All');
  const [selectedJobTitle, setSelectedJobTitle] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showApplyForm, setShowApplyForm] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await fetch('https://remoteok.com/api');
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        const processedJobs = data.map((job) => ({
          id: job.id,
          position: job.position || "Job Title Not Available",
          company: job.company || "Company Name Not Available",
          location: job.location || "Remote",
          contract: job.contract || "Contract Type Not Available",
          salary: job.salary || "Not Disclosed",
          type: job.type || "Full-time",
          posted_at: job.posted_at || "Posted Recently",
          salary_range: job.salary_range || "Competitive Salary",
          url: job.url || "#",
        }));

        setJobs(processedJobs);
        setFilteredJobs(processedJobs);
      } catch (err) {
        setError(`Error fetching jobs: ${err.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  const handleSearch = () => {
    const result = jobs.filter((job) => {
      const matchesSearchTerm = job.position.toLowerCase().includes(searchTerm.toLowerCase()) || 
                                job.company.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesJobType = jobType === 'All' || job.type.toLowerCase() === jobType.toLowerCase();
      const matchesCountry = selectedCountry === 'All' || job.location.toLowerCase() === selectedCountry.toLowerCase();
      const matchesJobTitle = selectedJobTitle === 'All' || job.position.toLowerCase() === selectedJobTitle.toLowerCase();
      return matchesSearchTerm && matchesJobType && matchesCountry && matchesJobTitle;
    });
    setFilteredJobs(result);
  };

  const uniqueCountries = [...new Set(jobs.map((job) => job.location))];
  const uniqueJobTitles = [...new Set(jobs.map((job) => job.position))];

  return (
      <>
      <Nav2></Nav2>
    <div className="job-list-container">
      {/* Filter Panel */}
      <div className="filter-panel">
        <h3>Filter Jobs</h3>
        <input
          type="text"
          className="search-bar"
          placeholder="Search by job title or company..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <div className="filter-item">
          <label>Country:</label>
          <select value={selectedCountry} onChange={(e) => setSelectedCountry(e.target.value)}>
            <option value="All">All</option>
            {uniqueCountries.map((country, index) => (
              <option key={index} value={country}>{country}</option>
            ))}
          </select>
        </div>

        <div className="filter-item">
          <label>Job Type:</label>
          <div className="radio-group">
            <label>
              <input
                type="radio"
                name="jobType"
                value="All"
                checked={jobType === 'All'}
                onChange={() => setJobType('All')}
              /> All
            </label>
            <label>
              <input
                type="radio"
                name="jobType"
                value="Full-time"
                checked={jobType === 'Full-time'}
                onChange={() => setJobType('Full-time')}
              /> Full-time
            </label>
            <label>
              <input
                type="radio"
                name="jobType"
                value="Part-time"
                checked={jobType === 'Part-time'}
                onChange={() => setJobType('Part-time')}
              /> Part-time
            </label>
          </div>
        </div>

        <div className="filter-item">
          <label>Job Title:</label>
          <select value={selectedJobTitle} onChange={(e) => setSelectedJobTitle(e.target.value)}>
            <option value="All">All</option>
            {uniqueJobTitles.map((title, index) => (
              <option key={index} value={title}>{title}</option>
            ))}
          </select>
        </div>

        <button className="search-button" onClick={handleSearch}>
          Apply Filters
        </button>
      </div>

      {/* Loading and Error Messages */}
      {loading && <p>Loading jobs...</p>}
      {error && <p className="error-message">{error}</p>}

      {/* Job Listings */}
      <div className="job-list">
        {filteredJobs.length > 0 ? (
          filteredJobs.map((job) => (
            <div key={job.id} className="job-card">
              <h3 className="job-title">{job.position}</h3>
              <p className="job-company">{job.company}</p>
              <p className="job-location">{job.location}</p>
              <p className="job-type">{job.type}</p>
              <p className="job-posted-at">Posted at: {job.posted_at}</p>
              <p className="job-salary-range">Salary Range: {job.salary_range}</p>
              <button
                className="apply-btn"
                onClick={() => {
                  setSelectedJob(job);
                  setShowApplyForm(true);
                }}
              >
                Apply Job
              </button>
            </div>
          ))
        ) : (
          !loading && <p>No jobs found.</p>
        )}
      </div>

      {/* Apply Form Modal */}
      {showApplyForm && (
        <ApplyFormModal
          selectedJob={selectedJob}
          setShowApplyForm={setShowApplyForm}
        />
      )}
    </div>
    </>
  );
};

export default JobList;
