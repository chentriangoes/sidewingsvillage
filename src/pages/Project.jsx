import React, { useState, useEffect, useMemo } from 'react';
import './Project.css';

// Import images
import Lanyu01 from '../images/Lanyu01.jpg';
import Lanyu02 from '../images/Lanyu02.jpeg';
import knight01 from '../images/knight_01.jpg';
import knight02 from '../images/knight_02.jpg';
import knight03 from '../images/knight_03.jpg';
import knight04 from '../images/knight_04.jpg';

// Project Component
export default function Project() {
    // Memoize the projects array
    const projects = useMemo(() => [
      {
        id: 1,
        title: 'Junglr',
        image: Lanyu01,
        link: 'https://project-2-dw.herokuapp.com/',
        code: 'https://github.com/chentriangoes/junglr.',
      },
      {
        id: 2,
        title: 'Day Planner',
        image: knight01,
        link: 'https://chentriangoes.github.io/ScheduledDay/',
        code: 'https://github.com/chentriangoes/ScheduledDay',
      },
      {
        id: 3,
        title: 'Coding Quiz',
        image: knight03,
        link: 'https://chentriangoes.github.io/CodingChallenge/',
        code: 'https://github.com/chentriangoes/CodingChallenge',
      },
      {
        id: 4,
        title: 'Note Taker',
        image: knight02,
        link: 'https://mighty-woodland-73767.herokuapp.com/notes',
        code: 'https://github.com/chentriangoes/NoteTaker',
      },
    {
      id: 5,
      title: 'Text Editor 404',
      image: knight04,
      link: 'https://lit-cliffs-86624.herokuapp.com/',
      code: 'hhttps://github.com/chentriangoes/textEditor',
      },
    {
      id: 6,
      title: 'Cocktail Diversifier',
      image: Lanyu02,
      link: 'https://chentriangoes.github.io/Cocktail_Diversifier/index.html',
      code: 'https://github.com/chentriangoes/Cocktail_Diversifier',
    },
], []);

const [linkStatus, setLinkStatus] = useState({});

useEffect(() => {
  const checkLinks = async () => {
    const status = {};
    await Promise.all(
      projects.map(async (project) => {
        try {
          const response = await fetch(project.link, { method: 'HEAD' });
          status[project.id] = response.ok;
        } catch (error) {
          status[project.id] = false;
        }
      })
    );
    setLinkStatus(status);
  };

  checkLinks();
}, [projects]);

return (
  <div>
    <h1 className="header-style">Coding Project(s)</h1>
    <div className="contents-container">
      {projects.map((project) => (
        <div className="project" key={project.id}>
          <img src={project.image} alt={`Project: ${project.title}`} />
          <div className="project-details">
            <h3>
              {linkStatus[project.id] ? (
                <a href={project.link} target="_blank" rel="noreferrer">
                  {project.title}
                </a>
              ) : (
                <span className="inactive-link">{project.title} (Unavailable)</span>
              )}
            </h3>
            <span
              className="github-link"
              onClick={() => {
                if (linkStatus[project.id]) {
                  window.open(project.code, '_blank');
                }
              }}
            >
              GitHub Code
            </span>
          </div>
        </div>
      ))}
    </div>
  </div>
);
}