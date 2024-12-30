import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

// Navigation items
const navItems = [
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
];

// List of celestial names
const celestialNames = [
  'Vulcan',
  'Kronos',
  'Terra',
  'Romulus',
  'Cardassia Prime',
  'Bajor',
  'Ferenginar',
  'Andoria',
  'Betazed',
  'Risa', 
  'Trill',
  'Wolf 359',
  'Qo\'noS',
  'Delta Vega',
  'Nimbus III',
  'Andromeda',
  'Betelgeuse',
  'Cassiopeia',
  'Deneb',
  'Epsilon',
  'Fomalhaut',
  'Ganymede',
  'Hercules',
  'Io',
  'Juno',
];

const celestialColors = [
  'radial-gradient(circle, #ff4500, #8b0000)', // Lava planet
  'radial-gradient(circle, #00c9ff, #09203f)', // Icy blue
  'radial-gradient(circle, #c2b280, #4a403a)', // Rocky
  'radial-gradient(circle, #ff69b4, #8b008b)', // Gas giant
];


export default function JUMPtoNEXT() {
  const [randomizedNames, setRandomizedNames] = useState([]);
  const [randomizedNavItems, setRandomizedNavItems] = useState([]);

  useEffect(() => {
    const shuffledColors = [...celestialColors].sort(() => Math.random() - 0.5);
    const shuffledNames = [...celestialNames].sort(() => Math.random() - 0.5);
    setRandomizedNames(
      shuffledNames.slice(0, navItems.length).map((name, index) => ({
        name,
        color: shuffledColors[index % shuffledColors.length],
      }))
    );

    const shuffledNavItems = [...navItems].sort(() => Math.random() - 0.5);
    setRandomizedNavItems(shuffledNavItems);
  }, []);

  return (
    <div>

      <main className="contents-container">
        <p>WHERE DO YOU WANNA LAND?</p>
        <div className="star-trek">
          {randomizedNames.map((celestial, index) => (
            <div className="star-box" key={index}>
              <div className="star-box-inner">
                <div
                  className="star-box-front"
                  style={{ background: 'transparent' }}
                >
                  {celestial.name}
                </div>
                <div
                  className="star-box-back"
                  style={{ 
                    background: celestial.color }}
                >
                  <Link to={randomizedNavItems[index]?.link} className="nav-link">
                    {randomizedNavItems[index]?.title}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

