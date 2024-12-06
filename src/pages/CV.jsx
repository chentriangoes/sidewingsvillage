import React, { useState } from 'react';
import Career from '../downloads/CV_Yi-Tsun.pdf';
import portraitGif from '/Users/yitsun/Downloads/yitsun_chen/src/images/portrait-sketch-1.gif'
import './CV.css';

// Import the GIF

export default function CV() {
  const [downloaded, setDownloaded] = useState(false); // Track if the CV has been downloaded

  // Function to handle the CV download
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = Career;
    link.download = 'CV_Yi-Tsun.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setDownloaded(true); // Set download state to true once the CV is downloaded
  };

  return (
    <div>
      <h1 className="header-style">More</h1>
      <div className="contents-container">
        <div className="subheading-style">
          {/* Use a div with onClick handler */}
                    {/* Display a message if the CV has been downloaded */}
                    {downloaded && <p>Thank you and have fun!</p>}
          <div
            className="cv-link"
            onClick={handleDownload} // Trigger the download on click
            role="button" // Improves accessibility (keyboard navigation)
            tabIndex={0} // Make it focusable with keyboard (for accessibility)
            onKeyPress={(e) => { if (e.key === 'Enter') handleDownload(); }} // Trigger download on Enter key
          >
            About Dr. CHEN
            {/* Show a GIF when hovered */}
            <img 
              src={portraitGif} 
              alt="Download CV" 
              className="cv-link-gif"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
