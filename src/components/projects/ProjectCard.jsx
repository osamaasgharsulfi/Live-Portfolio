import React from 'react';
import PropTypes from 'prop-types';
import ReactMarkdown from 'react-markdown';
import Icon from '../ui/Icon';
import trackSpotlight from '../ui/spotlight';

function ProjectCard({ project, index }) {
  // "PVS – Performance of Veterinary Services (WOAH)" -> short name + full name.
  const [name, ...rest] = project.title.split(/\s[–—-]\s/);
  const fullName = rest.join(' – ');
  const links = project.links || [];

  return (
    <article className="project-card spotlight" onMouseMove={trackSpotlight}>
      <div className="project-card__media">
        {project.image && (
          <img
            src={`${process.env.PUBLIC_URL}/${project.image}`}
            alt={`${project.title} preview`}
            loading="lazy"
          />
        )}
        <span className="project-card__index">{String(index + 1).padStart(2, '0')}</span>
      </div>

      <div className="project-card__body">
        {project.category && <p className="project-card__category">{project.category}</p>}
        <h2 className="project-card__title">
          {name}
          {fullName && <span className="project-card__fullname">{fullName}</span>}
        </h2>
        <div className="project-card__text">
          <ReactMarkdown children={project.bodyText} />
        </div>

        {project.highlights?.length > 0 && (
          <details className="project-card__details">
            <summary>
              Key contributions
              <span className="project-card__count">{project.highlights.length}</span>
            </summary>
            <ul>
              {project.highlights.map((point) => (
                <li key={point}>
                  <ReactMarkdown children={point} components={{ p: 'span' }} />
                </li>
              ))}
            </ul>
          </details>
        )}

        <div className="project-card__footer">
          {project.tags?.length > 0 && (
            <ul className="tags" aria-label="Tech stack">
              {project.tags.map((tag) => <li className="tag" key={tag}>{tag}</li>)}
            </ul>
          )}
          {links.length > 0 && (
            <div className="project-card__links">
              {links.map((link) => (
                <a
                  key={link.href}
                  className="button button--small"
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.text}
                  <Icon name="arrowUpRight" size={15} />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

ProjectCard.propTypes = {
  project: PropTypes.shape({
    title: PropTypes.string.isRequired,
    bodyText: PropTypes.string.isRequired,
    category: PropTypes.string,
    image: PropTypes.string,
    highlights: PropTypes.arrayOf(PropTypes.string),
    links: PropTypes.arrayOf(PropTypes.shape({
      text: PropTypes.string.isRequired,
      href: PropTypes.string.isRequired,
    })),
    tags: PropTypes.arrayOf(PropTypes.string),
  }).isRequired,
  index: PropTypes.number.isRequired,
};

export default ProjectCard;
