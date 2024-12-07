import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import './Project.css';
import logo from '/Users/yitsun/Downloads/yitsun_chen/src/images/TAIWAN01.png';

// Import images
import Project01 from '../images/Project01.jpg';
import Project02 from '../images/Project02.jpeg';
import Project03 from '../images/Project03.jpg';
import Project04 from '../images/Project04.jpg';
import Project05 from '../images/Project05.jpg';
import Project06 from '../images/Project06.jpg';

// Project Component
export default function Project() {
  const projects = useMemo(
    () => [
      {
        id: 1,
        title: 'Junglr',
        image: Project01,
        link: 'https://project-2-dw.herokuapp.com/',
        code: 'https://github.com/chentriangoes/junglr',
      },
      {
        id: 2,
        title: 'Day Planner',
        image: Project03,
        link: 'https://chentriangoes.github.io/ScheduledDay/',
        code: 'https://github.com/chentriangoes/ScheduledDay',
      },
      {
        id: 3,
        title: 'Coding Quiz',
        image: Project05,
        link: 'https://chentriangoes.github.io/CodingChallenge/',
        code: 'https://github.com/chentriangoes/CodingChallenge',
      },
      {
        id: 4,
        title: 'Note Taker',
        image: Project04,
        link: 'https://mighty-woodland-73767.herokuapp.com/notes',
        code: 'https://github.com/chentriangoes/NoteTaker',
      },
      {
        id: 5,
        title: 'Text Editor',
        image: Project06,
        link: 'https://lit-cliffs-86624.herokuapp.com/',
        code: 'https://github.com/chentriangoes/textEditor',
      },
      {
        id: 6,
        title: 'Cocktail Diversifier',
        image: Project02,
        link: 'https://chentriangoes.github.io/Cocktail_Diversifier/index.html',
        code: 'https://github.com/chentriangoes/Cocktail_Diversifier',
      },
    ],
    []
  );

  const [linkStatus, setLinkStatus] = useState({});
  const [currentProject, setCurrentProject] = useState(null);

  useEffect(() => {
    const today = new Date().getDay();
    const selectedProject = projects[today % projects.length];
    setCurrentProject(selectedProject);
  }, [projects]);

  useEffect(() => {
    const checkLinks = async () => {
      if (!currentProject) return;
      const status = {};
      try {
        const response = await fetch(currentProject.link, { method: 'HEAD' });
        status[currentProject.id] = response.ok;
      } catch (error) {
        status[currentProject.id] = false;
      }
      setLinkStatus(status);
    };

    checkLinks();
  }, [currentProject]);

  if (!currentProject) return null;

  return (
    <div className="project-page">
      {/* My Logo */}
      <h1 className="header-style">Web-Dev
        <Link to="/home" className="logo-container">
          <img src={logo} className="App-logo" alt="Logo" />
        </Link>
      </h1>

      <div className="contents-container">
        <div className="project">
          <img src={currentProject.image} alt={`Project: ${currentProject.title}`} />
          <div className="project-details">
            <h3>
              {linkStatus[currentProject.id] ? (
                <a href={currentProject.link} target="_blank" rel="noreferrer">
                  {currentProject.title}
                </a>
              ) : (
                <span className="inactive-link">
                  {currentProject.title} (Unavailable)
                </span>
              )}
            </h3>
            <span
              className="github-link"
              onClick={() => {
                if (linkStatus[currentProject.id]) {
                  window.open(currentProject.code, '_blank');
                }
              }}
            >
              GitHub Code
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
