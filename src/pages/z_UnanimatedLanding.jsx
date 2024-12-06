import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import "./Landing.css";
import portraitSketch from '../images/portrait-sketch.gif'; // Animated GIF
import portraitStatic from '../images/portrait-static.PNG'; // Static Image

const navItems = [
  { title: 'More', link: '/CV' },
  { title: 'Health in Partnership', link: '/work' },
  { title: 'Coding Project(s)', link: '/coding' },
  { title: 'Contact Dr Chen', link: '/contact' },
  { title: 'About TAIWAN', link: '/home' },
];

export default function Landing() {
  const [isGifVisible, setIsGifVisible] = useState(true);
  const [showContent, setShowContent] = useState(false); // Controls visibility of navigation buttons

  useEffect(() => {
    // Stop the GIF after 10 seconds and show static image
    const gifTimeout = setTimeout(() => {
      setIsGifVisible(false);

      // Show the navigation buttons after 1-second delay
      const contentTimeout = setTimeout(() => {
        setShowContent(true);
      }, 1000);

      return () => clearTimeout(contentTimeout);
    }, 10000); // 10,000ms = 10 seconds

    return () => clearTimeout(gifTimeout);
  }, []);

  return (
    <div
      className="main-container"
      style={{
        backgroundImage: `url(${isGifVisible ? portraitSketch : portraitStatic})`,
      }}
    >
      {showContent && (
        <div className="buttons-container">
          {navItems.map((item, index) => (
            <Link key={index} to={item.link} className="nav-button">
              {item.title}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

