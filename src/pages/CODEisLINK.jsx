import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';

import logo from '/Users/yitsun/Downloads/yitsun_chen/src/images/TAIWAN01.png';

// Import images
import CODEisLINK01 from '../images/CODEisLINK01.jpg';
import CODEisLINK02 from '../images/CODEisLINK02.jpeg';
import CODEisLINK03 from '../images/CODEisLINK03.jpg';
import CODEisLINK04 from '../images/CODEisLINK04.jpg';
import CODEisLINK05 from '../images/CODEisLINK05.jpg';
import CODEisLINK06 from '../images/CODEisLINK06.jpg';

// CODEisLINK Component
export default function CODEisLINK() {
  const CODEisLINKs = useMemo(
    () => [
      {
        id: 1,
        title: 'Junglr',
        image: CODEisLINK01,
        link: 'https://project-2-dw.herokuapp.com/',
        code: 'https://github.com/chentriangoes/junglr',
      },
      {
        id: 2,
        title: 'Day Planner',
        image: CODEisLINK03,
        link: 'https://chentriangoes.github.io/ScheduledDay/',
        code: 'https://github.com/chentriangoes/ScheduledDay',
      },
      {
        id: 3,
        title: 'Coding Quiz',
        image: CODEisLINK05,
        link: 'https://chentriangoes.github.io/CodingChallenge/',
        code: 'https://github.com/chentriangoes/CodingChallenge',
      },
      {
        id: 4,
        title: 'Note Taker',
        image: CODEisLINK04,
        link: 'https://mighty-woodland-73767.herokuapp.com/notes',
        code: 'https://github.com/chentriangoes/NoteTaker',
      },
      {
        id: 5,
        title: 'Text Editor',
        image: CODEisLINK06,
        link: 'https://lit-cliffs-86624.herokuapp.com/',
        code: 'https://github.com/chentriangoes/textEditor',
      },
      {
        id: 6,
        title: 'Cocktail Diversifier',
        image: CODEisLINK02,
        link: 'https://chentriangoes.github.io/Cocktail_Diversifier/index.html',
        code: 'https://github.com/chentriangoes/Cocktail_Diversifier',
      },
    ],
    []
  );

  const [linkStatus, setLinkStatus] = useState({});
  const [currentCODEisLINK, setCurrentCODEisLINK] = useState(null);

  useEffect(() => {
    const today = new Date().getDay();
    const selectedCODEisLINK = CODEisLINKs[today % CODEisLINKs.length];
    setCurrentCODEisLINK(selectedCODEisLINK);
  }, [CODEisLINKs]);

  useEffect(() => {
    const checkLinks = async () => {
      if (!currentCODEisLINK) return;
      const status = {};
      try {
        const response = await fetch(currentCODEisLINK.link, { method: 'HEAD' });
        status[currentCODEisLINK.id] = response.ok;
      } catch (error) {
        status[currentCODEisLINK.id] = false;
      }
      setLinkStatus(status);
    };

    checkLinks();
  }, [currentCODEisLINK]);

  if (!currentCODEisLINK) return null;

  return (
    <div className="page-container">

      <header className="header">
        <h1 className="heading">CODE is LINK</h1>
      </header>

      <div>
                      <div className="X-Scroll-Bar" id="empty">
                      <Link to="/LIVEnoFEAR" className="TAIWAN-logo-container">
                      <img src={logo} className="TAIWAN-logo" alt="TAIWAN Logo" />
                      </Link>
                      </div>
            </div>    
            
      <main className="contents-container">

          <img 
             className="contents"
             src={currentCODEisLINK.image}
             alt={`CODEisLINK: ${currentCODEisLINK.title}`} 
             />

          <div className="CODEisLINK-details">
            
            <h3>
              {linkStatus[currentCODEisLINK.id] ? (
                <a href={currentCODEisLINK.link} target="_blank" rel="noreferrer">
                  {currentCODEisLINK.title}
                </a>
              ) : (
                <span className="inactive-link">
                  {currentCODEisLINK.title} (Unavailable)
                </span>
              )}
            </h3>
            
            <span
              className="github-link"
              onClick={() => {
                if (linkStatus[currentCODEisLINK.id]) {
                  window.open(currentCODEisLINK.code, '_blank');
                }
              }}
            >
              GitHub Code
            </span>

          </div>
    

      </main>
      <footer className="acknowledgement">
        <p>Thank you for visiting my page!</p>
        <p>Copyright &copy; 2025. All Rights Reserved</p>
      </footer>

    </div>
  );
}
