import { useState, useEffect } from 'react';
import axios from 'axios';

function Profile() {
  const token = localStorage.getItem('token');
  const API = import.meta.env.VITE_API_URL;
  const [form, setForm] = useState({ name: '', email: '', phone: '', resumeLink: '', skills: '', location: '', bio: '' });
  const [pass, setPass] = useState({ oldPassword: '', newPassword: '' });

  useEffect(() => {
    axios.get(`${API}/users/profile`, { headers: { Authorization: `Bearer ${token}` } })
      .then(res => setForm(res.data));
  }, []);

  const handleUpdate = async (e) => {
    e.preventDefault();
    const res = await axios.put(`${API}/users/profile`, form, { headers: { Authorization: `Bearer ${token}` } });
    localStorage.setItem('user', JSON.stringify(res.data)); // Navbar turant update ho jaye
    alert('Profile Update Ho Gaya!');
    window.location.reload();
  };

  const handlePass = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`${API}/users/change-password`, pass, { headers: { Authorization: `Bearer ${token}` } });
      alert('Password Change Ho Gaya!');
    } catch (err) { alert(err.response?.data?.message); }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '20px auto', padding: '20px' }}>
      <h2>Meri Profile</h2>
      <form onSubmit={handleUpdate} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <label>Full Name</label>
        <input value={form.name || ''} onChange={e => setForm({...form, name: e.target.value})} />
        <label>Email (Change nahi hoga)</label>
        <input value={form.email || ''} disabled style={{ background: '#f1f5f9' }} />
        <label>Phone Number</label>
        <input value={form.phone || ''} onChange={e => setForm({...form, phone: e.target.value})} placeholder="98765xxxxx" />
        <label>Resume Link</label>
        <input value={form.resumeLink || ''} onChange={e => setForm({...form, resumeLink: e.target.value})} placeholder="Drive Link" />
        <label>Skills</label>
        <input value={form.skills || ''} onChange={e => setForm({...form, skills: e.target.value})} placeholder="React, Node, MongoDB" />
        <label>Location / City</label>
        <input value={form.location || ''} onChange={e => setForm({...form, location: e.target.value})} placeholder="Mandla" />
        <label>Bio / Cover Letter</label>
        <textarea value={form.bio || ''} onChange={e => setForm({...form, bio: e.target.value})} rows="3" placeholder="Apne baare me 2 line..." />
        <button style={{ background: '#2563eb', color: '#fff', padding: '10px', border: 'none', borderRadius: '6px' }}>Profile Update Karo</button>
      </form>

      <h3 style={{ marginTop: '30px' }}>Password Change Karo</h3>
      <form onSubmit={handlePass} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <input type="password" placeholder="Purana Password" onChange={e => setPass({...pass, oldPassword: e.target.value})} required />
        <input type="password" placeholder="Naya Password" onChange={e => setPass({...pass, newPassword: e.target.value})} required />
        <button style={{ background: '#111', color: '#fff', padding: '10px', border: 'none', borderRadius: '6px' }}>Password Change Karo</button>
      </form>
    </div>
  );
}
export default Profile;