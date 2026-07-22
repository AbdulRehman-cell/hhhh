import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Admin = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({ username: '', age: '', location: '', bio: '' });

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get('/api/users');
      setUsers(data);
    } catch (err) {
      setError('Failed to fetch user directory. The system may be offline.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Confirm deletion of this record?')) return;
    try {
      await axios.delete(`/api/users/${id}`);
      setUsers(users.filter((u) => u._id !== id));
    } catch (err) {
      alert('Deletion failed.');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/users', formData);
      setFormData({ username: '', age: '', location: '', bio: '' });
      fetchUsers();
    } catch (err) {
      alert('Creation failed.');
    }
  };

  return (
    <div className="admin-page">
      <header className="page-header">
        <h1>Control Console</h1>
        <p className="subtitle">High-fidelity moderation interface for hhhh internal protocols.</p>
      </header>

      <section className="admin-panel">
        <div className="admin-grid">
          <div className="admin-card">
            <h3>Add New Subject</h3>
            <form onSubmit={handleSubmit} className="admin-form">
              <input 
                placeholder="Username" 
                value={formData.username} 
                onChange={(e) => setFormData({...formData, username: e.target.value})} 
                required 
              />
              <input 
                type="number" 
                placeholder="Age" 
                value={formData.age} 
                onChange={(e) => setFormData({...formData, age: e.target.value})} 
                required 
              />
              <input 
                placeholder="Location" 
                value={formData.location} 
                onChange={(e) => setFormData({...formData, location: e.target.value})} 
                required 
              />
              <textarea 
                placeholder="Bio" 
                value={formData.bio} 
                onChange={(e) => setFormData({...formData, bio: e.target.value})} 
              />
              <button type="submit" className="action-btn">Initialize Record</button>
            </form>
          </div>

          <div className="admin-list-container">
            <h3>Active Directory</h3>
            {loading ? (
              <p className="loading-state">Synchronizing nodes...</p>
            ) : error ? (
              <p className="error-state">{error}</p>
            ) : (
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Username</th>
                    <th>Age</th>
                    <th>Location</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users?.map((user) => (
                    <tr key={user._id}>
                      <td>{user.username || 'Anonymous'}</td>
                      <td>{user.age || 'N/A'}</td>
                      <td>{user.location || 'N/A'}</td>
                      <td>
                        <button 
                          className="delete-link" 
                          onClick={() => handleDelete(user._id)}
                        >
                          Terminate
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Admin;