import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

function ApplicantsList() {
  const { id } = useParams();
  const token = localStorage.getItem('token');
  const API = import.meta.env.VITE_API_URL;
  const [list, setList] = useState([]);

  useEffect(() => {
    axios.get(`${API}/applications/job/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => setList(res.data.applications || res.data || [])).catch(err => console.log(err));
  }, [id]);

  return (
    <div style={{ maxWidth: '800px', margin: '20px auto', padding: '20px' }}>
      <h2>Kis-Kis Ne Apply Kiya? ({list.length})</h2>
      {list.length === 0 ? <p>Abhi tak kisi ne Apply nahi kiya hai.</p> : list.map((a, i) => (
        <div key={i} style={{ background: '#fff', padding: '15px', borderRadius: '10px', marginBottom: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
          <h3 style={{ margin: 0 }}>{a.name || a.applicant?.name || a.user?.name}</h3>
          <p style={{ margin: '5px 0' }}>{a.email || a.applicant?.email}</p>
          <p style={{ margin: '5px 0' }}>{a.coverLetter}</p>
          {a.resumeLink && <a href={a.resumeLink} target="_blank" rel="noreferrer">Resume Dekho</a>}
        </div>
      ))}
    </div>
  );
}
export default ApplicantsList;