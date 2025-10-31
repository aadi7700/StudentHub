import React from 'react';
import { Link } from 'react-router-dom';
import'./home.css';

const Home = () => {
  return (
    <div className="home-container">
      <h1>Welcome to StudentHub 🎓</h1>
      <p>A platform to share and discover valuable resources:</p>
      <ul className="resource-list">
        <li><Link to="/videos">Videos</Link> – Educational video links</li>
        <li><Link to="/notes">Class Notes</Link> – Study materials and notes</li>
        <li><Link to="/news">News</Link> – Latest relevant news for students</li>
        <li><Link to="/opportunities">Opportunities</Link> – Internships, scholarships, and more</li>
      </ul>
      <p>Start exploring and sharing knowledge with fellow students!</p>
    </div>
  );
};

export default Home;
