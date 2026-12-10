import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';

function Dashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem('token');

      if (!token) {
        navigate('/login', { replace: true });
        return;
      }

      try {
        const response = await API.get('/auth/me');
        setUser(response.data.user);
    } catch (err) {
        console.error('Dashboard profile error:', err);

        setError(
            err.response?.data?.message ||
            err.message ||
            'Unable to load your profile.'
        );
    } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login', { replace: true });
  };

  if (loading) {
    return <div className="dashboard-loading">Loading dashboard...</div>;
  }

  if (!user) {
    return (
      <div className="dashboard-loading">
        <h2>Unable to load dashboard</h2>
        <p>{error || 'Profile information is unavailable.'}</p>
        <button onClick={handleLogout}>
          Return to Login
        </button>
      </div>
    );
}

  return (
    <div className="dashboard-page">
      <header className="dashboard-navbar">
        <div className="dashboard-brand">
          <span className="dashboard-logo">A</span>
          AuthSphere
        </div>

        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </header>

      <main className="dashboard-content">
        <div className="dashboard-welcome">
          <span className="dashboard-tag">PERSONAL DASHBOARD</span>
          <h1>Welcome, {user.name}!</h1>
          <p>You have successfully logged in to your account.</p>
        </div>

        <section className="dashboard-profile">
          <div className="profile-avatar">
            {user.name?.charAt(0).toUpperCase()}
          </div>

          <div>
            <h2>{user.name}</h2>
            <p>{user.email}</p>
            <span className="account-status">Account Active</span>
          </div>
        </section>

        <section className="dashboard-cards">
          <div className="dashboard-card">
            <h3>My Profile</h3>
            <p>View your registered account information.</p>
          </div>

          <div className="dashboard-card">
            <h3>Account Security</h3>
            <p>Your account is protected with JWT authentication.</p>
          </div>

          <div className="dashboard-card">
            <h3>Authentication</h3>
            <p>You are currently logged in successfully.</p>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
