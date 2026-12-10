import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function Home() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');
  const [type, setType] = useState('');

  const fetchJobs = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/jobs`, {
        params: { search, location, type }
      });
      setJobs(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, [search, location, type]);

  return (
    <div style={{ maxWidth: '900px', margin: '20px auto', padding: '0 15px' }}>
      <h2>Jobs Dhoondho</h2>

      {/* Search + Filter */}
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
        <input placeholder="Job search karo... Ex: React" value={search} onChange={(e) => setSearch(e.target.value)} style={{ padding: '10px', flex: 1 }} />
        <input placeholder="Location... Ex: Indore" value={location} onChange={(e) => setLocation(e.target.value)} style={{ padding: '10px', flex: 1 }} />
        <select value={type} onChange={(e) => setType(e.target.value)} style={{ padding: '10px' }}>
          <option value="">Sabhi Type</option>
          <option value="Full-time">Full-time</option>
          <option value="Part-time">Part-time</option>
          <option value="Internship">Internship</option>
          <option value="Remote">Remote</option>
        </select>
      </div>

      <Link to="/post-job" style={{ display: 'inline-block', marginBottom: '20px', padding: '10px 20px', background: '#111', color: 'white', textDecoration: 'none', borderRadius: '5px' }}>
        + Job Post Karo
      </Link>

      {jobs.length === 0 ? <p>Abhi koi job nahi hai. Pehli job post karo!</p> : null}

      {jobs.map((job) => (
        <div key={job._id} style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '10px', marginBottom: '15px' }}>
          <h3>{job.title}</h3>
          <p>{job.company} - {job.location}</p>
          <p>Salary: {job.salary} | Type: {job.type}</p>
          <p>{job.description?.slice(0, 100)}...</p>

          {/* Yahi wala Details Dekho - Isko sahi kar de */}
          <Link to={`/jobs/${job._id}`} style={{ color: 'blue', textDecoration: 'underline' }}>
            Details Dekho
          </Link>
        </div>
      ))}
    </div>
  );
}

export default Home;