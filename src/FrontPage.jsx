import React, { useEffect, useState } from 'react';
import './PortfolioCSS/Front.css';
import PROFILE from './profile';

// Intro overlay: plays once over the page, then removes itself
const FrontPage = () => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 3100);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="text-container">
      <div className="text">Hello! <br />I'm {PROFILE.name}</div>
    </div>
  );
};

export default FrontPage;
