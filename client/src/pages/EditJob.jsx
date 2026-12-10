import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

function EditJob() {
  const { id } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const API = import.meta.env.VITE_API_URL;

  const [form, setForm] = useState({ title: '', company: '', location: '', salary: '', type: 'Full-time', description: '' });

  useEffect(() => {
    axios.get(`${API}/jobs/${id}`).then(res => {
      const j = res.data.job || res.data;
      setForm({ title: j.title, company: j.company, location: j.location, salary: j.salary, type: j.type, description: j.description });
    });
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.put(`${API}/jobs/${id}`, form, { headers: { Authorization: `Bearer ${token}` } });
    alert('Job Update Ho Gayi!');
    navigate(`/jobs/${id}`);
  };

  return (
    <div style={{ maxWidth: '600px', margin: '20px auto', padding: '20px' }}>
      <h2>Job Edit Karo</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <input value={form.title} onChange={e => setForm({...form, title: e.target.value})} placeholder="Title" />
        <input value={form.company} onChange={e => setForm({...form, company: e.target.value})} placeholder="Company" />
        <input value={form.location} onChange={e => setForm({...form, location: e.target.value})} placeholder="Location" />
        <input value={form.salary} onChange={e => setForm({...form, salary: e.target.value})} placeholder="Salary" />
        <select value={form.type} onChange={e => setForm({...form, type: e.target.value})}>
          <option>Full-time</option><option>Part-time</option><option>Internship</option><option>Remote</option>
        </select>
        <textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})} rows="4" />
        <button type="submit" style={{ background: '#2563eb', color: '#fff', padding: '10px', border: 'none', borderRadius: '6px' }}>Update Karo</button>
      </form>
    </div>
  );
}
export default EditJob;




















// import { useEffect, useState } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import axios from 'axios';
// function EditJob() {
//   const { id } = useParams(); const navigate = useNavigate();
//   const [form, setForm] = useState({ title: '', company: '', location: '', salary: '', type: 'Full-time', description: '' });
//   useEffect(() => { axios.get(`${import.meta.env.VITE_API_URL}/jobs/${id}`).then(res => setForm(res.data)); }, [id]);
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const token = localStorage.getItem('token');
//     await axios.put(`${import.meta.env.VITE_API_URL}/jobs/${id}`, form, { headers: { Authorization: `Bearer ${token}` } });
//     alert('Job update ho gayi'); navigate(`/jobs/${id}`);
//   };
//   return (
//     <div style={{ maxWidth: '500px', margin: '30px auto' }}>
//       <h2>Edit Job</h2>
//       <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
//         <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Title" style={{ padding: '10px' }} />
//         <input value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} placeholder="Company" style={{ padding: '10px' }} />
//         <input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="Location" style={{ padding: '10px' }} />
//         <input value={form.salary} onChange={(e) => setForm({ ...form, salary: e.target.value })} placeholder="Salary" style={{ padding: '10px' }} />
//         <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Description" rows="4" style={{ padding: '10px' }} />
//         <button style={{ padding: '10px', background: 'black', color: 'white' }}>Update Karo</button>
//       </form>
//     </div>
//   );
// }
// export default EditJob;