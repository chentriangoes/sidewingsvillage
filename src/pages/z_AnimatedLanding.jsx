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

const messages = [
  "I am Dr. Yi-Tsun Chen, a Medical Anthropologist who had once given up my comfortable career development for more money but made a stupid choice of loaning for my overseas studies.",
  "If you'd like to know why I was so stupid, help yourself to click",
  "Or in the event of your doubts on my capabilities and skills, you could just check my",
  "A couple of useful digital tools for the management of your life or works are available on",
  "Feel free to interact with me via",
  "Just in case you'd have misidentified me as a Chinese, you shall look more into",
  "Are you ready for exploring and navigating my world more? It's your time to pick one you need the most from Dr Chen."
];

export default function Landing() {
  const [visibleMessages, setVisibleMessages] = useState([messages[0]]); // Start with the first message
  const [isGifVisible, setIsGifVisible] = useState(true);
  const [showContent, setShowContent] = useState(false); // Control when messages/buttons appear

  useEffect(() => {
    let messageIndex = 0; 

    // Stop the GIF after 50 seconds and show static image
    const gifTimeout = setTimeout(() => {
      setIsGifVisible(false);

      // Start showing messages and buttons after 1 second (total 51 seconds delay)
      const contentTimeout = setTimeout(() => {
        setShowContent(true);

        const messageInterval = setInterval(() => {
          if (messageIndex < messages.length) {
            // Add the current message to the visibleMessages array
            setVisibleMessages((prev) => [...prev, messages[messageIndex]]);
            messageIndex++;
          } else {
            clearInterval(messageInterval); // Stop the interval when all messages are displayed
          }
        }, 4000); // Adjust timing (4 seconds per message)
      }, 1000); // 1-second delay after the static image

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
        <>
          {/* Talking Messages */}
          <div className="talking-container">
            {visibleMessages.map((message, index) => {
              // Map buttons directly to specific messages based on the index
              const button = (() => {
                switch (index) {
                  case 1: return navItems[0]; // More
                  case 2: return navItems[1]; // Health in Partnership
                  case 3: return navItems[2]; // Coding Project(s)
                  case 4: return navItems[3]; // Contact Dr Chen
                  case 5: return navItems[4]; // About Taiwan
                  default: return null;
                }
              })();

              return (
                <p key={index} className="talking-text">
                  {message}
                  {button && (
                    <Link to={button.link} className="nav-button">
                      {button.title}
                    </Link>
                  )}
                </p>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}