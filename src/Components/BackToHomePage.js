import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const BackToHomePage = () => {
  const navigate = useNavigate();
  const location = useLocation();

  if (location.pathname === '/') return null; 

  return (
    <div className="btnPage">
      <button onClick={() => navigate('/')}>Back to Home Page</button>
    </div>
  );
};

export default BackToHomePage;