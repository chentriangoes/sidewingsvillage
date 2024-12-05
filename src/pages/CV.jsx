import React from 'react';
import Career from '../downloads/CV_Yi-Tsun.pdf';

export default function CV() {


  function clickHandler() {
    document.getElementById('message').innerHTML = 'Thank you for downloading!';
    
    // Create a temporary link element
    const link = document.createElement('a');
    link.href = Career; // Set the link to the file
    link.download = 'CV_Yi-Tsun.pdf'; // Set the file name for download
    document.body.appendChild(link); // Append the link to the body
    link.click(); // Programmatically click the link
    document.body.removeChild(link); // Remove the link after the download
  }

  return (
    <div>
      <h1 className="header-style">Curriculum Vitae</h1>
      <div className="contents-container">
      <div className="subheading-style">Dr Yi-Tsun Chen</div>
      <ul className="page-text-style">
        <li>Medical Anthropologist, Neuroscientist, Data Analyst, Full Stack Developer</li>
      </ul>
      <ul className="page-text-style">
        <li>Ph.D. (Medical Anthropology, Health Equity, Gender/Sexualities), MPH (Health Promotion and Disease Control and Prevention)</li>
        <li>MSc (Anatomy and Cell Biology and Neuroscience), BCs (Physiology and Life Sciences)</li>
      </ul>
 
      <section>
        <div className="page-text-style" data-aos="fade-up">
          <h2>
            Please Do Not Hesitate to Press{' '}
            <button className="CV-button" onClick={clickHandler}>
              CV
            </button>{' '}
            for details about Dr Chen <em id="message"></em>
          </h2>
        </div>
      </section>
    </div>
    </div>
  );
}