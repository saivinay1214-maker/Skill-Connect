import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="hero">
      <h1>SkillConnect</h1>
      <p>A Firebase-Based Student Achievement Showcase Platform</p>
      <p style={{ marginTop: '1rem', marginBottom: '2rem' }}>
        Welcome to SkillConnect! Build your professional portfolio, showcase your
        academic and extracurricular achievements, and connect with peers and administrators.
      </p>
      <div>
        <Link to="/register" className="btn-primary" style={{ display: 'inline-block', width: 'auto', padding: '1rem 2rem', marginRight: '1rem' }}>
          Get Started
        </Link>
        <Link to="/login" className="btn-primary" style={{ display: 'inline-block', width: 'auto', padding: '1rem 2rem', backgroundColor: '#fff', color: '#1a73e8', border: '1px solid #1a73e8' }}>
          Login
        </Link>
      </div>
    </div>
  );
};

export default Home;
