import React from 'react';
import { Routes, Route, NavLink } from 'react-router-dom';
import Home from './pages/Home';
import Explore from './pages/Explore';
import Profile from './pages/Profile';
import Admin from './pages/Admin';

function App() {
  return (
    <div className="site-container">
      <nav className="site-nav">
        <div className="nav-brand">
          <NavLink to="/">hhhh</NavLink>
        </div>
        <div className="nav-links">
          <NavLink to="/" className={({ isActive }) => (isActive ? 'active' : '')}>Home</NavLink>
          <NavLink to="/explore" className={({ isActive }) => (isActive ? 'active' : '')}>Explore</NavLink>
          <NavLink to="/admin" className={({ isActive }) => (isActive ? 'active' : '')}>Admin</NavLink>
        </div>
      </nav>

      <main className="site-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/profile/:id" element={<Profile />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </main>

      <footer className="site-footer">
        <div className="footer-content">
          <p className="footer-copyright">&copy; {new Date().getFullYear()} hhhh. All rights reserved.</p>
          <div className="footer-links">
            <span>Privacy</span>
            <span>Terms</span>
            <span>Protocol</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;