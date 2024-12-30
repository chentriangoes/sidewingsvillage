// FREEurMIND.jsx
import React from 'react';

const FREEurMIND = () => {
  return (
    <div>                        

      <main className="contents-container" id="youtube-container">
      <p>
      Listen it to learn English
                </p>

        <iframe
          className="contents"
          src="https://www.youtube.com/embed/dQw4w9WgXcQ"
          title="YouTube video"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </main>

    </div>
  );
};

export default FREEurMIND;
