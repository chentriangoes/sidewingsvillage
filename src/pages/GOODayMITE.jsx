import React from 'react';

import goodaymite from '../videos/goodaymite.mp4'


export default function GOODayMITE () {

  return (
    <div>

     <main className='contents-container'>
     <a href="https://drive.google.com/file/d/1nfMnu2VPNnO-oLzgNUfKAPxxBReyV-vt/view?usp=sharing" target="_blank" rel="noreferrer">
     Digital movements - access upon request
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

    </div>
  );
}