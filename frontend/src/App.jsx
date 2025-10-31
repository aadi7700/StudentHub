// App.jsx
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header.jsx';

import Home from './pages/home.jsx';
import Videos from './pages/videos.jsx';
import Notes from './pages/Notes.jsx';
import News from './pages/news.jsx';
import Opportunities from './pages/Opportunities.jsx';
import Login from './pages/login.jsx';
import './styles/global.css';
import Footer from './Footer/Footer.jsx';


function App() {
  const [user, setUser] = useState(null);

  // Optional: persist login using localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  return (
    <Router>
      <>
        <Header user={user} />  {/* Pass user as prop */}
        <main style={{ padding: '2rem' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/notes" element={<Notes />} />
            <Route path="/videos" element={<Videos />} />
            <Route path="/news" element={<News />} />
            <Route path="/opportunities" element={<Opportunities />} />
            <Route path="/Login" element={<Login setUser={setUser} />} />
          </Routes>
        </main>
        <Footer />
      </>
    </Router>
  );
}

export default App;
