import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="page-home">
      <section className="hero-section">
        <div className="hero-backdrop-artifact"></div>
        <h1 className="hero-headline">
          The Unseen<br />
          Connection.
        </h1>
        <p className="hero-subhead">
          An enigmatic network for those who exist in the periphery. High-fidelity encounters, strictly curated, perfectly anonymous.
        </p>
        <div className="hero-cta">
          <Link to="/explore" className="btn-primary">Enter the Void</Link>
        </div>
      </section>

      <section className="features-section">
        <h2 className="section-title">Operational Integrity</h2>
        <div className="feature-grid">
          <div className="feature-card">
            <h3>Decentralized Logic</h3>
            <p>Built on a stack that prioritizes speed and security, keeping your interactions strictly between nodes.</p>
          </div>
          <div className="feature-card">
            <h3>Anonymity First</h3>
            <p>We believe in the power of the unknown. Reveal only what you choose, when you choose to.</p>
          </div>
          <div className="feature-card">
            <h3>Strict Curation</h3>
            <p>Every account is verified through an automated audit process to ensure the highest signal-to-noise ratio.</p>
          </div>
        </div>
      </section>

      <section className="how-it-works-section">
        <h2 className="section-title">The Protocol</h2>
        <div className="process-flow">
          <div className="process-step">
            <span className="step-num">01</span>
            <h3>Sync Identity</h3>
            <p>Create your presence within our database of shadows.</p>
          </div>
          <div className="process-step">
            <span className="step-num">02</span>
            <h3>Explore Nodes</h3>
            <p>Browse through high-value matches curated by our algorithm.</p>
          </div>
          <div className="process-step">
            <span className="step-num">03</span>
            <h3>Initiate Contact</h3>
            <p>Establish a secure link and begin your correspondence.</p>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="stat-card">
          <span className="stat-value">99.2%</span>
          <p className="stat-label">Retention Rate</p>
        </div>
        <div className="stat-card">
          <span className="stat-value">12k+</span>
          <p className="stat-label">Active Nodes</p>
        </div>
        <div className="stat-card">
          <span className="stat-value">4.8ms</span>
          <p className="stat-label">Response Latency</p>
        </div>
      </section>

      <section className="testimonials-section">
        <h2 className="section-title">Signals from the Field</h2>
        <div className="testimonial-grid">
          <blockquote className="testimonial-card">
            <p>"The most minimalist platform I've ever encountered. It feels like a secret society."</p>
            <footer>— Subject 482</footer>
          </blockquote>
          <blockquote className="testimonial-card">
            <p>"Efficiency is the core of this service. No fluff, just direct connection."</p>
            <footer>— Subject 919</footer>
          </blockquote>
        </div>
      </section>

      <section className="final-cta-section">
        <h2 className="section-title">Are you ready?</h2>
        <Link to="/explore" className="btn-primary">Initiate Session</Link>
      </section>
    </div>
  );
};

export default Home;