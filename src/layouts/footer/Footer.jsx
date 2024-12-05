import React from 'react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHome } from "@fortawesome/free-solid-svg-icons"; // Import home icon
import { faGithub, faFacebook, faYoutube } from '@fortawesome/free-brands-svg-icons';
import { Link } from 'react-router-dom'; // For navigation to home page

import logo from '../../images/logo.jpg'

export default function Footer() {
  console.log("Rendering Footer");//debug
  return (
    <footer /*className="footer"*/>

        {/* Flex container for logo and navigation */}
            <div className="footer-container">
        {/* Logo */}
       <img src={logo} className="App-logo" alt="logo" />
        
         {/* Home icon */}
        <Link to="/home">
          <FontAwesomeIcon className="socialicon" icon={faHome} size="3x" />
        </Link>
        </div>

       {/* Social icons */}
        <p className="social">
            <FontAwesomeIcon className="socialicon" icon={faGithub} size="3x" onClick={() => window.open("https://github.com/chentriangoes")}/>
            <FontAwesomeIcon className="socialicon" icon={faFacebook} size="3x" onClick={() => window.open("https://www.facebook.com/Rockoozi")}/>
            <FontAwesomeIcon className="socialicon" icon={faYoutube} size="3x" onClick={() => window.open("https://www.youtube.com/user/chentriangle")}/>
        </p>
      <p className='flex items-center justify-center'>Copyright &copy; 2025. All Rights Reserved</p>
    </footer>
  )
}
