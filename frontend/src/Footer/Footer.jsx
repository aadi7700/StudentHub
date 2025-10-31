import React, { useEffect, useState } from 'react';
import'./Footer.css';

const Footer = () => {
  const [showFooter, setShowFooter] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Check if user is near the bottom of the page (e.g., within 100px)
      const scrollPosition = window.innerHeight + window.scrollY;
      const threshold = document.body.offsetHeight - 100;
      setShowFooter(scrollPosition >= threshold);
    };

    window.addEventListener('scroll', handleScroll);
    // Run once on mount in case user is already at bottom
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <>
      {showFooter && (
        <footer className="footer">
          <p>© {new Date().getFullYear()} StudentHub. All rights reserved.</p>
          <p>Made with ❤️ by Students, for Students.</p>
        </footer>
      )}
    </>
  );
};

export default Footer;
