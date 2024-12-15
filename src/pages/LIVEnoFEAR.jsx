import React, { useState } from 'react';
import { Link } from 'react-router-dom';


// Navigation items
const navItems = [
  { title: 'GOOD ay MITE', link: '/GOODayMITE' },
  { title: 'EYES on LIFE', link: '/EYESonLIFE' },
  { title: 'CODE is LINK', link: '/CODEisLINK' },
  { title: 'HEAR me TALK', link: '/HEARmeTALK' },
  { title: 'KEEP tw RICH', link: '/KEEPtwRICH' },
  { title: 'OPEN to WORK', link: '/OPENtoWORK' },
  { title: 'MORE Dr CHEN', link: '/MOREDrCHEN' },
  { title: 'BLOW ur MIND', link: '/BLOWurMIND' },
];

// Array of video sources (src URLs)
const videoUrls = [
  'https://www.youtube.com/embed/Geuzrl5h1tY?si=T6lBbLeZFW2LwRfs',
  'https://www.youtube.com/embed/N7RnlUO2DOU?si=8KOT8YUD2jt1dWwp',
  'https://www.youtube.com/embed/Hb1HVBLnU64?si=CrzMLBjy101CVc3D',
];

export default function LIVEnoFEAR() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleMenuToggle = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const today = new Date();
  const videoIndex = today.getDate() % videoUrls.length;

  return (
    <div className="page-container">
      <header className="header">
        <h1 className="heading" id="livenofear" onClick={handleMenuToggle}>
          LIVE no FEAR
        </h1>
      </header>

      <div className="X-Scroll-Bar" id="bar-padding">
        {navItems.map((item, index) => (
          <Link
            key={index}
            to={item.link}
            className={`X-Scroll-Bar-Item ${isMenuOpen ? 'visible' : 'hidden'}`}
            onClick={() => setIsMenuOpen(false)}
          >
            {item.title}
          </Link>
        ))}
      </div>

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


      

      <main className="contents-container">
        <a
          href="https://openresearch-repository.anu.edu.au/server/api/core/bitstreams/e2dd8852-2dd2-41db-b645-a7d8c7637c5d/content"
          target="_blank"
          rel="noreferrer"
        >
          Narrativising AIDS
        </a>

        <iframe
          className="contents"
          src={videoUrls[videoIndex]}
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
}
