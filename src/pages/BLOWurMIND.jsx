// FREEurMIND.jsx
import React from 'react';
import { Link } from 'react-router-dom';

import logo from '/Users/yitsun/Downloads/yitsun_chen/src/images/TAIWAN01.png';

const FREEurMIND = () => {
  return (
    <div className="page-container">

      <header className="header">
        <h1 className="heading">BLOW ur MIND</h1>
      </header>    

            <div>
                      <div className="X-Scroll-Bar">
                      <Link to="/LIVEnoFEAR" className="TAIWAN-logo-container">
                      <img src={logo} className="TAIWAN-logo" alt="TAIWAN Logo" />
                      </Link>
                      </div>
            </div>                                  

      <main className="contents-container">
      <a href="https://openresearch-repository.anu.edu.au/server/api/core/bitstreams/e2dd8852-2dd2-41db-b645-a7d8c7637c5d/content" target="_blank" rel="noreferrer">
      👂 listen to those yet to be heard 👂
                </a>

      
        <iframe
          className="contents"
          src="https://www.youtube.com/embed/dQw4w9WgXcQ"
          title="YouTube video"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </main>

      <div class="ticker-wrap-right-to-left">
  <div class="ticker-right-to-left">
    <span class="item-collection-1">
      <span class="item">我支持臺灣獨立！ ➜</span>
      <span class="item">川普是被定讞的重罪犯！ ➜</span>
      <span class="item">馬斯克是無藥可救的白痴！ ➜</span>
      <span class="item">網頁更新 - 出爐！ ➜</span>
    </span>
    <span class="item-collection-2">
      <span class="item">習近平必須下臺 - 撤職！ ➜</span>
      <span class="item">聖誕老人來找你算帳！ ➜</span>
      <span class="item">真新聞中心 - 上線 ➜</span>
      <span class="item">你健康我健康大家都健康 - 挺台入衛 ➜</span>
    </span>
  </div>
</div>

<div class="ticker-wrap-left-to-right">
  <div class="ticker-left-to-right">
    <span class="item-collection-3">
      <span class="item">!ECNEDNEPEDNI NAWIAT TROPPUS I ➜</span>
      <span class="item">!NOLEF DETCIVNOC a si PMURT ➜</span>
      <span class="item">!ERUC ON - !TOIDI na si NOLE ➜</span>
      <span class="item">!woN tuO - HCNUAL EGAPBEW DETADPU ➜</span>
    </span>
    <span class="item-collection-4">
      <span class="item">!OG OT - TOG SAH NIPGNIJIX OH OH YEH YEH ➜</span>
      <span class="item">!UOY - RETFA GNIMOC si ATNAS ➜</span>
      <span class="item">!WON tuO - ERTNEC SWEN LAER ➜</span>
      <span class="item">!NAWIAT rof NU - LLA rof HTLAEH ➜</span>
    </span>
  </div>
</div>  

      <footer className="acknowledgement">
        <p>Thank you for visiting my page!</p>
        <p>Copyright &copy; 2025. All Rights Reserved</p>
      </footer>

    </div>
  );
};

export default FREEurMIND;
