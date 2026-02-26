import React, { useEffect, useState } from 'react';
import './jobseeker.css';
import axios from 'axios';

export default function ViewAppliedJobs() {

    const [jobseekerData, setJobSeekerData] = useState("");
    const [jobApplicants, setJobApplicants] = useState([]);
    const [error, setError] = useState('');
  
    const [searchTerm, setSearchTerm] = useState('');
  
    useEffect(() => {
      const storedJobSeekerData = localStorage.getItem('jobseeker');
      if (storedJobSeekerData) {
        const parsedJobSeekerData = JSON.parse(storedJobSeekerData);
        setJobSeekerData(parsedJobSeekerData);
      }
    }, []); // Empty dependency array ensures it runs only once on mount
  
    useEffect(() => {
      if (jobseekerData) {
        fetchJobApplicants();
      }
    }); 
  
    const fetchJobApplicants = async () => {
      try {
        const response = await axios.get(`http://localhost:2032/appliedjobs/${jobseekerData.email}`);
        setJobApplicants(response.data);
      } catch (error) {
        setError(error.response.data);
      }
    }
  
    const handleSearch = (event) => {
      setSearchTerm(event.target.value.toLowerCase()); // Ensure case-insensitive search
    };
  
    const filteredData = jobApplicants.filter((applicant) => {
      // Search across all relevant columns (modify as needed)
      const searchText = searchTerm;
      const applicantId = applicant.applicantId.toString().toLowerCase();
      const jobId = applicant.jobid.toString().toLowerCase();
      const status = applicant.jobStatus.toLowerCase();
      const appliedTime = applicant.appliedTime.toLowerCase();
  
      return (
        applicantId.includes(searchText) ||
        jobId.includes(searchText) ||
        status.includes(searchText) ||
        appliedTime.includes(searchText)
      );
    });
  
    return (
      <div className="App">
        
        <div className="table-container">
          <h3>Job Application Status</h3>
          
          {error && <h4 align="center" style={{ color: "red" }}>{error}</h4>}
          <input
            type="string"
            placeholder="Search by Job Details..."
            value={searchTerm}
            onChange={handleSearch}
          />
          <table className="job-table " align='center'>
            
            <thead>
              <tr>
                <th>Applicant ID</th>
                <th>Job ID</th>
                <th>Status</th>
                <th>Applied Time</th>
              </tr>
            </thead>
            <tbody>
              {Array.isArray(filteredData) && filteredData.length > 0 ? (
                filteredData.map((applicant, index) => (
                  <tr key={index}>
                    <td>{applicant.applicantId}</td>
                    <td>{applicant.jobid}</td>
                    
                    {applicant.jobStatus === 'SELECTED' ? (
                      <td style={{ color: 'green' }}>SELECTED</td>
                    ) : applicant.jobStatus === 'REJECTED' ? (
                      <td style={{ color: 'red' }}>REJECTED</td>
                    ) : (
                      <td>APPLIED</td>
                    )}
                    
                    <td>{applicant.appliedTime}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4">No Job Applications found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      
      </div>
    );
}


