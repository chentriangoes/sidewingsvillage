import React from 'react';
import { Link } from 'react-router-dom';

import logo from '../images/taiwan01.png';

import goodaymite from '../videos/goodaymite.mp4'


export default function GOODayMITE () {

  return (
    <div className="page-container">

      <header className="header">
      <div className="X-Scroll-Bar">
                      <Link to="/LIVEnoFEAR" className="TAIWAN-logo-container">
                      <img src={logo} className="TAIWAN-logo" alt="TAIWAN Logo" />
                      </Link>
                      </div>
        <h1 className="heading">GOOD ay MITE</h1>
      </header>     
      

     <main className='contents-container'>
     <a href="https://drive.google.com/file/d/1nfMnu2VPNnO-oLzgNUfKAPxxBReyV-vt/view?usp=sharing" target="_blank" rel="noreferrer">
     🔗 Digital movements 🔗 (access upon request)
                </a>

          <iframe
            className="contents"
            src={goodaymite}
            title="YouTube video player of the day"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          ></iframe>
        </main>   

        <footer className="acknowledgement">
        <p>Thank you for visiting my page!</p>
        <p>Copyright &copy; 2025. All Rights Reserved</p>
      </footer>

    </div>
  );
}