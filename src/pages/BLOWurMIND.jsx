// FREEurMIND.jsx
import React from 'react';
import { Link } from 'react-router-dom';

import logo from '/Users/yitsun/Downloads/yitsun_chen/src/images/TAIWAN01.png';

const FREEurMIND = () => {
  return (
    <div className="page-container">

      <header className="header">
        <h1 className="heading">BLOW ur MIND</h1>
      </header>    

            <div>
                      <div className="X-Scroll-Bar" id="empty">
                      <Link to="/LIVEnoFEAR" className="TAIWAN-logo-container">
                      <img src={logo} className="TAIWAN-logo" alt="TAIWAN Logo" />
                      </Link>
                      </div>
            </div>                                  

      <main className="contents-container">
      <a href="https://openresearch-repository.anu.edu.au/server/api/core/bitstreams/e2dd8852-2dd2-41db-b645-a7d8c7637c5d/content" target="_blank" rel="noreferrer">
                   Narrativising AIDS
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

      <div class="ticker-wrap">
  <div class="ticker">
    <span class="item-collection-1">
      <span class="item">I SUPPORT TAIWAN INDEPENDENCE! ➜</span>
      <span class="item">TRUMP is a CONVICTED FELON! ➜</span>
      <span class="item">ELON is an IDIOT! - NO CURE! ➜</span>
      <span class="item">UPDATED WEBPAGE LAUNCH - Out Now! ➜</span>
    </span>
    <span class="item-collection-2">
      <span class="item">HEY HEY HO HO XIJINGPIN HAS GOT - TO GO! ➜</span>
      <span class="item">SANTA is COMING AFTER - YOU! ➜</span>
      <span class="item">REAL NEWS CENTRE - Out NOW! ➜</span>
      <span class="item">HEALTH for ALL - UN for TAIWAN! ➜</span>
    </span>
  </div>
</div>  

      <footer className="acknowledgement">
        <p>Thank you for visiting my page!</p>
        <p>Copyright &copy; 2025. All Rights Reserved</p>
      </footer>

    </div>
  );
};

export default FREEurMIND;
