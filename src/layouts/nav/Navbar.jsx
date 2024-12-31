import React from 'react';
import { Link, useLocation } from 'react-router-dom';

// Navigation items
const pageItems = [
  { title: 'GOOD ay MITE', link: '/GOODayMITE' },
  { title: 'STAR in ASIA', link: '/STARinASIA' },
  { title: 'EYES on LIFE', link: '/EYESonLIFE' },
  { title: 'CODE is LINK', link: '/CODEisLINK' },
  { title: 'HEAR me TALK', link: '/HEARmeTALK' },
  { title: 'KEEP tw RICH', link: '/KEEPtwRICH' },
  { title: 'OPEN to WORK', link: '/OPENtoWORK' },
  { title: 'MORE Dr CHEN', link: '/MOREDrCHEN' },
  { title: 'BLOW ur MIND', link: '/BLOWurMIND' },
  { title: 'HOME sa PIEN', link: '/HOMOsaPIEN' },
  { title: 'TAKE it EASY', link: '/TAKEitEASY' },
  { title: 'ROOM of SELF', link: '/ROOMofSELF' },
  { title: 'JUMP to NEXT', link: '/JUMPtoNEXT' },
  { title: 'GIVE xi FIST', link: '/GIVExiFIST' },
];

export default function Navbar() {
  const location = useLocation();

  // Find the title corresponding to the current path
  const currentPage = pageItems.find((item) => item.link === location.pathname);

  return (
    <nav className="navbar">
      <Link to="/JUMPtoNEXT">
        <div className="special-effect-container" id="small-page-logo">
          <div className="special-text-effect" id="colored-special-text-effect">
            <div className="triangle" id="smaller-triangle">點</div>
            <div className="square" id="smaller-square">關</div>
            <div className="circle" id="smaller-circle">陳</div>
            <div className="words" id="smaller-words">
              <span>L</span>
              <span>E</span>
              <span>N</span>
              <span>S</span>
            </div>
            <div className="words" id="smaller-words">
              <span>O</span>
              <span>F</span>
            </div>
            <div className="words" id="smaller-words">
              <span>L</span>
              <span>I</span>
              <span>F</span>
              <span>E</span>
            </div>
          </div>
        </div>
      </Link>
      {/* Dynamically set the h1 content */}
      <h1 className="heading" id="coloredheading">
        {currentPage ? currentPage.title : 'Page Not Found'}
      </h1>
    </nav>
  );
}
