import { Link, useNavigate } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
    window.location.reload(); // Taaki Navbar turant update ho jaye
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '15px 30px', background: '#111', color: 'white' }}>
      <Link to="/" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold', fontSize: '20px' }}>
        Job Portal
      </Link>
      <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>Home</Link>
        {token ? (
          <>
            <Link to="/my-applications" style={{ color: 'white', textDecoration: 'none' }}>My Applications</Link>
            <Link to="/post-job" style={{ color: 'white', textDecoration: 'none' }}>Post Job</Link>
            <Link to="/profile" style={{ color: 'white', textDecoration: 'none', background: '#2563eb', padding: '5px 12px', borderRadius: '20px' }}>
              Hi, {user.name} 👤
            </Link>
            <button onClick={handleLogout} style={{ padding: '5px 15px', cursor: 'pointer' }}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" style={{ color: 'white', textDecoration: 'none' }}>Login</Link>
            <Link to="/register" style={{ color: 'white', textDecoration: 'none' }}>Register</Link>
          </>
        )}
      </div>
    </div>
  );
}

export default Navbar;