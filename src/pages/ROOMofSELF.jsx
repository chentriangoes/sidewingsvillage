import React, { useState, useEffect } from 'react';
import './ROOMofSELF.css';
import FireWorks from '../videos/fireworks.mp4';

const ROOMofSELF = () => {
  const [isJanuaryFirst, setIsJanuaryFirst] = useState(false); // Tracks if today is January 1st
  const [timeRemaining, setTimeRemaining] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const nextYear = new Date().getFullYear() + 1;

  useEffect(() => {
    const updateCountdownAndVisibility = () => {
      const now = new Date();
      const januaryFirst = new Date(now.getFullYear(), 0, 1); // January 1st of the current year
      const nextYearStart = new Date(nextYear, 0, 1); // January 1st of the next year
      const isTodayJanuaryFirst = now >= januaryFirst && now < januaryFirst.getTime() + 24 * 60 * 60 * 1000;

      setIsJanuaryFirst(isTodayJanuaryFirst); // Update visibility for January 1st

      const difference = nextYearStart - now;
      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / (1000 * 60)) % 60);
      const seconds = Math.floor((difference / 1000) % 60);

      setTimeRemaining({ days, hours, minutes, seconds });
    };

    const timer = setInterval(updateCountdownAndVisibility, 1000);
    return () => clearInterval(timer); // Cleanup timer on component unmount
  }, [nextYear]);

  return (
    <main className="contents-container">
      {/* Video positioned behind the text-container */}
      {isJanuaryFirst && (
        <video
          className="fullscreen-video"
          src={FireWorks}
          autoPlay
          loop
          playsInline
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            zIndex: 0, // Behind the text-container
          }}
        ></video>
      )}

      {isJanuaryFirst && (
        <div
          className="text-container"
          style={{
            position: 'relative',
            zIndex: 1, // Ensures text-container is above the video
          }}
        >
          <div>Hello, world!</div>
          <div>HAPPY NEW YEAR</div>
          <div>This is Yi-Tsun's website</div>
          <div>Your are my very first group of VISITORS</div>
          <div>Thank you for celebrating the end of 2024 with everybody here</div>
          <div>Please share your feedback to me</div>
          <div>So that I can improve it</div>
          <div>Let's embrace another shit year</div>
          <div>Only we could act up together again idots, like ELON MUSK,</div>
          <div>Human being aka HOMOSAPIEN can have a bright future</div>
        </div>
      )}

      {!isJanuaryFirst && (
        <div className="countdown-container">
          <h2>Countdown to New Year of {nextYear}:</h2>
          <div className="countdown">
            <span>{timeRemaining.days}d</span>
            <span>{timeRemaining.hours}h</span>
            <span>{timeRemaining.minutes}m</span>
            <span>{timeRemaining.seconds}s</span>
          </div>
        </div>
      )}
                <iframe
          className="contents"
          src="https://www.youtube.com/embed/Fl7uOVJqE_0?si=uDbdrNPiGdcGBgnn"
          title="YouTube video"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
    </main>
  );
};

export default ROOMofSELF;
