import { useEffect, useState } from 'react';
import axios from 'axios';

function MyApplications() {
  const [apps, setApps] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return;
    axios.get(`${import.meta.env.VITE_API_URL}/applications/my`, {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => setApps(res.data)).catch(err => console.log(err));
  }, []);

  return (
    <div style={{ maxWidth: '800px', margin: '20px auto', padding: '0 15px' }}>
      <h2>Meri Applications</h2>
      {apps.length === 0 ? <p>Abhi tune kisi job pe apply nahi kiya hai.</p> : null}
      {apps.map((app) => (
        <div key={app._id} style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '10px', marginBottom: '15px' }}>
          <h3>{app.job?.title}</h3>
          <p>{app.job?.company} - {app.job?.location}</p>
          <p>Salary: {app.job?.salary}</p>
          <p><b>Tera Naam:</b> {app.name} | <b>Email:</b> {app.email}</p>
          <a href={app.resumeLink} target="_blank" rel="noreferrer">Resume Dekho</a>
          <p style={{ fontSize: '13px', color: '#666' }}>Apply kiya: {new Date(app.createdAt).toLocaleDateString()}</p>
        </div>
      ))}
    </div>
  );
}

export default MyApplications;