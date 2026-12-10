import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function PostJob() {
    const navigate = useNavigate();
    const token = localStorage.getItem('token');
    const API = import.meta.env.VITE_API_URL;

    const [form, setForm] = useState({
        title: '', company: '', location: '', salary: '', type: 'Full-time', description: ''
    });
    const [myJobs, setMyJobs] = useState([]);
    const [loading, setLoading] = useState(true);

    // Token se apni ID nikal lo
    let myId = null;
    try {
        if (token) {
            const payload = JSON.parse(atob(token.split('.')[1]));
            myId = payload.id || payload._id || payload.userId;
        }
    } catch (e) { }

    // Meri Jobs lao
    const fetchMyJobs = async () => {
        try {
            const res = await axios.get(`${API}/jobs`);
            const allJobs = res.data.jobs || res.data || [];
            // Sirf meri wali filter karo
            const mine = allJobs.filter(job => {
                const ownerId = typeof job.postedBy === 'object' ? job.postedBy._id : job.postedBy;
                return ownerId && myId && ownerId.toString() === myId.toString();
            });
            setMyJobs(mine);
        } catch (err) {
            console.log(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchMyJobs(); }, []);

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post(`${API}/jobs`, form, {
                headers: { Authorization: `Bearer ${token}` }
            });
            alert('Job Post Ho Gayi!');
            setForm({ title: '', company: '', location: '', salary: '', type: 'Full-time', description: '' });
            fetchMyJobs(); // List turant refresh ho jayegi
        } catch (err) {
            alert(err.response?.data?.message || 'Error aa gaya');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Pakka Delete karni hai ye Job?')) return;
        try {
            await axios.delete(`${API}/jobs/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            alert('Delete ho gayi');
            fetchMyJobs();
        } catch (err) {
            alert('Delete nahi hui');
        }
    };

    return (
        <div style={{ maxWidth: '800px', margin: '20px auto', padding: '20px' }}>
            {/* ===== 1. UPAR WALA FORM - TERA PURANA WALA ===== */}
            <h2>Post a New Job</h2>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', background: '#fff', padding: '20px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
                <input name="title" placeholder="Job Title" value={form.title} onChange={handleChange} required />
                <input name="company" placeholder="Company" value={form.company} onChange={handleChange} required />
                <input name="location" placeholder="Location" value={form.location} onChange={handleChange} required />
                <input name="salary" placeholder="Salary" value={form.salary} onChange={handleChange} required />
                <select name="type" value={form.type} onChange={handleChange}>
                    <option>Full-time</option><option>Part-time</option><option>Internship</option><option>Remote</option>
                </select>
                <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} required rows="4" />
                <button type="submit" style={{ background: '#2563eb', color: '#fff', padding: '10px', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Post Job</button>
            </form>

            {/* ===== 2. NEECHE WALI LIST - NAYI WALI ===== */}
            <h2 style={{ marginTop: '40px' }}>Meri Post Ki Hui Jobs ({myJobs.length})</h2>

            {loading ? <p>Loading...</p> : myJobs.length === 0 ? (
                <p style={{ background: '#f1f5f9', padding: '15px', borderRadius: '8px' }}>Abhi tak tune koi Job Post nahi ki hai. Upar se kar de.</p>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    {myJobs.map(job => (
                        <div key={job._id} style={{ background: '#fff', padding: '15px', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                            <div>
                                <h3 style={{ margin: 0 }}>{job.title}</h3>
                                <p style={{ margin: '5px 0', color: '#64748b' }}>{job.company} • {job.location} • ₹{job.salary}</p>
                            </div>

                            {/* Saare Button Ek Saath */}



                            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                <button onClick={() => navigate(`/jobs/${job._id}`)}>Job Dekho</button>
                                <button onClick={() => navigate(`/jobs/${job._id}/edit`)}>Edit</button>
                                <button onClick={() => navigate(`/jobs/${job._id}/applicants`)}>Applicants Dekho</button>
                                <button onClick={() => handleDelete(job._id)}>Delete</button>
                            </div>



                            {/* <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                <button onClick={() => navigate(`/jobs/${job._id}`)} style={{ background: '#0ea5e9', color: '#fff', border: 'none', padding: '7px 12px', borderRadius: '6px', cursor: 'pointer' }}>Job Dekho</button>
                                <button onClick={() => navigate(`/jobs/${job._id}`)} style={{ background: '#f59e0b', color: '#fff', border: 'none', padding: '7px 12px', borderRadius: '6px', cursor: 'pointer' }}>Edit</button>
                                <button onClick={() => navigate(`/jobs/${job._id}`)} style={{ background: '#16a34a', color: '#fff', border: 'none', padding: '7px 12px', borderRadius: '6px', cursor: 'pointer' }}>Applicants Dekho</button>
                                <button onClick={() => handleDelete(job._id)} style={{ background: '#dc2626', color: '#fff', border: 'none', padding: '7px 12px', borderRadius: '6px', cursor: 'pointer' }}>Delete</button>
                            </div> */}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default PostJob;