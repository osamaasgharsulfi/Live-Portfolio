import React from 'react';
import PropTypes from 'prop-types';
import Header from './Header';
import endpoints from '../constants/endpoints';
import useFetch from '../hooks/useFetch';
import ProjectCard from './projects/ProjectCard';
import FallbackSpinner from './FallbackSpinner';
import Reveal from './ui/Reveal';

function Projects({ header, subtitle }) {
  const data = useFetch(endpoints.projects);

  return (
    <div className="page-container">
      <Header title={header} subtitle={subtitle} />
      {data ? (
        <div className="projects-grid">
          {data.projects?.map((project, index) => (
            <Reveal key={project.title} delay={(index % 2) * 100}>
              <ProjectCard project={project} index={index} />
            </Reveal>
          ))}
        </div>
      ) : <FallbackSpinner />}
    </div>
  );
}

Projects.propTypes = {
  header: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
};

Projects.defaultProps = {
  subtitle: '',
};

export default Projects;
