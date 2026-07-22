import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function Explore() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get('/api/users');
        setUsers(data);
      } catch (err) {
        setError('Failed to fetch profiles. The void remains silent.');
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const filteredUsers = users.filter((u) =>
    u.username?.toLowerCase().includes(filter.toLowerCase()) ||
    u.location?.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="explore-page">
      <section className="explore-hero">
        <h1 className="section-title">Discovery</h1>
        <p className="section-subtitle">Navigate the perimeter. Find your anomaly.</p>
        
        <div className="search-container">
          <input
            type="text"
            placeholder="Search by username or location..."
            className="explore-search"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
        </div>
      </section>

      <section className="explore-grid-container">
        {loading ? (
          <div className="status-message">Calibrating signals...</div>
        ) : error ? (
          <div className="status-message error">{error}</div>
        ) : filteredUsers.length === 0 ? (
          <div className="status-message">No matching entities found in this sector.</div>
        ) : (
          <div className="match-grid">
            {filteredUsers.map((user) => (
              <div key={user._id} className="match-card">
                <div className="match-card-header">
                  <span className="match-username">{user.username || 'Unknown'}</span>
                  <span className="match-age">{user.age || '--'}</span>
                </div>
                <div className="match-card-body">
                  <p className="match-bio">{(user.bio || '').slice(0, 80)}...</p>
                  <p className="match-location">{user.location || 'Unknown Coordinates'}</p>
                </div>
                <Link to={`/profile/${user._id}`} className="match-cta">
                  Initiate Link
                </Link>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Explore;