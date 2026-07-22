import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Profile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [matching, setMatching] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`/api/users/${id}`);
        setUser(res.data);
      } catch (err) {
        setError('Profile could not be retrieved from the void.');
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [id]);

  const handleMatch = async () => {
    try {
      setMatching(true);
      await axios.post('/api/matchs', {
        userOne: 'currentUser', // Mock session context
        userTwo: id,
        status: 'pending'
      });
      alert('Connection attempt broadcasted.');
    } catch (err) {
      alert('Failed to initiate protocol.');
    } finally {
      setMatching(false);
    }
  };

  if (loading) return <div className="page-loader">Scanning existence...</div>;
  if (error) return <div className="page-error">{error}</div>;

  return (
    <div className="profile-page">
      <section className="profile-header">
        <div className="profile-hero-artifact"></div>
        <h1 className="profile-name">{user?.username || 'Unknown Entity'}</h1>
        <div className="profile-meta">
          <span>{user?.age ?? '--'} YEARS</span>
          <span>{user?.location || 'LOCATION OBSCURED'}</span>
        </div>
      </section>

      <section className="profile-body">
        <div className="profile-card">
          <h3 className="section-title">SUBJECT DOSSIER</h3>
          <p className="profile-bio">{user?.bio || 'This subject has chosen to remain silent.'}</p>
          
          <div className="profile-actions">
            <button 
              className="btn-primary" 
              onClick={handleMatch}
              disabled={matching}
            >
              {matching ? 'INITIATING...' : 'ESTABLISH CONNECTION'}
            </button>
            <button 
              className="btn-secondary" 
              onClick={() => navigate('/explore')}
            >
              RETURN TO GRID
            </button>
          </div>
        </div>
      </section>
      
      <div className="noise-overlay"></div>
    </div>
  );
};

export default Profile;