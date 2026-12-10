import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

function JobDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [showForm, setShowForm] = useState(false);
  // Profile wale field bhi form me add kar diye
  const [form, setForm] = useState({ name: '', email: '', phone: '', resumeLink: '', skills: '', location: '', coverLetter: '' });
  const [msg, setMsg] = useState('');
  const [applicants, setApplicants] = useState([]);
  const [showApplicants, setShowApplicants] = useState(false);

  const token = localStorage.getItem('token');

  let myId = null;
  try {
    if (token) {
      const payload = JSON.parse(atob(token.split('.')[1]));
      myId = payload.id || payload._id || payload.userId;
    }
  } catch (e) { }

  const user = JSON.parse(localStorage.getItem('user') || '{}');
  if (!myId) myId = user._id || user.id;

  const API = import.meta.env.VITE_API_URL;

  useEffect(() => {
    axios.get(`${API}/jobs/${id}`).then(res => setJob(res.data));
  }, [id]);

  // ===== NAYA WALA - PROFILE SE DATA LAO =====
  useEffect(() => {
    if (!token) return;
    // Pehle localStorage se bhar do taaki khaali na lage
    setForm(prev => ({
      ...prev,
      name: user.name || '',
      email: user.email || '',
    }));
    // Fir Backend se poora Profile lao
    axios.get(`${API}/users/profile`, { headers: { Authorization: `Bearer ${token}` } })
      .then(res => {
        setForm({
          name: res.data.name || '',
          email: res.data.email || '',
          phone: res.data.phone || '',
          resumeLink: res.data.resumeLink || '',
          skills: res.data.skills || '',
          location: res.data.location || '',
          coverLetter: res.data.bio || '', // Bio hi Cover Letter ban jayega
        });
      })
      .catch(() => { });
  }, []);

  const jobOwnerId = job?.postedBy ? (typeof job.postedBy === 'object' ? job.postedBy._id : job.postedBy) : null;
  const isOwner = job && myId && jobOwnerId && jobOwnerId.toString() === myId.toString();

  const handleApply = async (e) => {
    e.preventDefault();
    if (!token) { alert('Pehle login karo'); navigate('/login'); return; }
    try {
      await axios.post(`${API}/applications`, { ...form, jobId: id }, { headers: { Authorization: `Bearer ${token}` } });
      setMsg('Apply Ho Gaya! Best of Luck'); setShowForm(false);
    } catch (err) { setMsg(err.response?.data?.message || 'Error aa gaya'); }
  };

  const handleDelete = async () => {
    if (!window.confirm('Pakka delete karna hai?')) return;
    await axios.delete(`${API}/jobs/${id}`, { headers: { Authorization: `Bearer ${token}` } });
    alert('Job delete ho gayi'); navigate('/');
  };

  const handleShowApplicants = async () => {
    try {
      const res = await axios.get(`${API}/applications/job/${id}`, { headers: { Authorization: `Bearer ${token}` } });
      setApplicants(res.data); setShowApplicants(true);
    } catch (err) { alert(err.response?.data?.message || 'Error'); }
  };

  if (!job) return <p style={{ textAlign: 'center', marginTop: '50px' }}>Loading...</p>;

  return (
    <div style={{ maxWidth: '600px', margin: '30px auto', padding: '20px', border: '1px solid #ddd', borderRadius: '10px' }}>
      <h2>{job.title}</h2>
      <p><b>Company:</b> {job.company}</p>
      <p><b>Location:</b> {job.location}</p>
      <p><b>Salary:</b> {job.salary}</p>
      <p><b>Type:</b> {job.type}</p>
      <p><b>Description:</b><br />{job.description}</p>
      {msg && <p style={{ color: 'green', fontWeight: 'bold' }}>{msg}</p>}

      {isOwner ? (
        <div style={{ display: 'flex', gap: '10px', marginTop: '15px', flexWrap: 'wrap' }}>
          <button onClick={handleShowApplicants} style={{ padding: '10px 15px', background: '#111', color: 'white', cursor: 'pointer' }}>Applicants Dekho ({applicants.length})</button>
          <button onClick={handleDelete} style={{ padding: '10px 15px', background: 'red', color: 'white', border: 'none', cursor: 'pointer' }}>Delete Job</button>
          <button onClick={() => navigate(`/jobs/${id}/edit`)} style={{ padding: '10px 15px', background: 'orange', color: 'white', border: 'none', cursor: 'pointer' }}>Edit Job</button>
        </div>
      ) : (
        !showForm ? (
          <button onClick={() => setShowForm(true)} style={{ padding: '10px 20px', background: 'green', color: 'white', border: 'none', cursor: 'pointer', marginTop: '10px' }}>Apply Karo</button>
        ) : (
          <div style={{ marginTop: '20px', background: '#f8fafc', padding: '15px', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
            <h3 style={{ marginTop: 0 }}>Apply Karo - Tera Profile Data</h3>
            <p style={{ fontSize: '13px', color: '#64748b' }}>Ye data teri Profile se aaya hai. Kuch badalna hai toh yahin badal le.</p>
            <form onSubmit={handleApply} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <input placeholder="Full Name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} style={{ padding: '10px' }} />
              <input placeholder="Email" required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} style={{ padding: '10px' }} />
              <input placeholder="Phone Number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} style={{ padding: '10px' }} />
              <input placeholder="Resume ka Link" required value={form.resumeLink} onChange={(e) => setForm({ ...form, resumeLink: e.target.value })} style={{ padding: '10px' }} />
              <input placeholder="Skills - React, Node" value={form.skills} onChange={(e) => setForm({ ...form, skills: e.target.value })} style={{ padding: '10px' }} />
              <input placeholder="Location / City" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} style={{ padding: '10px' }} />
              <textarea placeholder="Cover Letter / Bio" value={form.coverLetter} onChange={(e) => setForm({ ...form, coverLetter: e.target.value })} rows="3" style={{ padding: '10px' }} />
              {/* Neeche Edit ka button nahi, seedha Apply ka button hai - jaise tune bola tha */}
              <button style={{ padding: '12px', background: 'green', color: 'white', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}>Apply Job Karo</button>
              <button type="button" onClick={() => navigate('/profile')} style={{ padding: '10px', background: '#fff', border: '1px solid #ddd', cursor: 'pointer' }}>Profile Me Jakar Permanently Badlo →</button>
            </form>
          </div>
        )
      )}

      {showApplicants && (
        <div style={{ marginTop: '25px', borderTop: '1px solid #ddd', paddingTop: '15px' }}>
          <h3>Applicants ({applicants.length})</h3>
          {applicants.length === 0 ? <p>Abhi kisi ne apply nahi kiya.</p> : null}
          {applicants.map((app) => (
            <div key={app._id} style={{ border: '1px solid #eee', padding: '10px', marginBottom: '10px', borderRadius: '8px' }}>
              <b>{app.name}</b> - {app.email}
              <p style={{ fontSize: '13px' }}>{app.phone} | {app.skills} | {app.location}</p>
              <p style={{ fontSize: '13px' }}>{app.coverLetter}</p>
              <a href={app.resumeLink} target="_blank" rel="noreferrer">Resume Dekho</a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
export default JobDetail;