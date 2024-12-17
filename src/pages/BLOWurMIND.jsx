// FREEurMIND.jsx
import React from 'react';
import { Link } from 'react-router-dom';

import logo from '/Users/yitsun/Downloads/Yi-tsun_Chen/src/images/TAIWAN01.png';

const FREEurMIND = () => {
  return (
    <div className="page-container">

      <header className="header">
      <div className="X-Scroll-Bar">
                      <Link to="/LIVEnoFEAR" className="TAIWAN-logo-container">
                      <img src={logo} className="TAIWAN-logo" alt="TAIWAN Logo" />
                      </Link>
                      </div>
        
        <h1 className="heading">BLOW ur MIND</h1>
      </header>                             

      <main className="contents-container" id="youtube-container">
      <a href="https://openresearch-repository.anu.edu.au/server/api/core/bitstreams/e2dd8852-2dd2-41db-b645-a7d8c7637c5d/content" target="_blank" rel="noreferrer">
      👂 listen to those yet to be heard 👂
                </a>

        <iframe
          className="contents"
          src="https://www.youtube.com/embed/dQw4w9WgXcQ"
          title="YouTube video"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </main>

      <footer className="acknowledgement">
        <p>Thank you for visiting my page!</p>
        <p>Copyright &copy; 2025. All Rights Reserved</p>
      </footer>

    </div>
  );
};

export default FREEurMIND;
