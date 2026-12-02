import React from 'react';
import ReactMarkdown from 'react-markdown';
import PropTypes from 'prop-types';
import Header from './Header';
import endpoints from '../constants/endpoints';
import useFetch from '../hooks/useFetch';
import FallbackSpinner from './FallbackSpinner';
import Reveal from './ui/Reveal';
import trackSpotlight from './ui/spotlight';

function Experience({ header, subtitle }) {
  const data = useFetch(endpoints.experiences);

  return (
    <div className="page-container">
      <Header title={header} subtitle={subtitle} />
      {data ? (
        <ol className="xp">
          {data.experiences.map((item, index) => {
            const isCurrent = /present/i.test(item.dateText);
            return (
              <Reveal
                as="li"
                key={item.title + item.dateText}
                className={`xp__item${isCurrent ? ' is-current' : ''}`}
                delay={index * 60}
              >
                <div className="xp__meta">
                  <span className="xp__date">{item.dateText}</span>
                  {isCurrent && <span className="xp__now">Now</span>}
                </div>
                <span className="xp__marker" aria-hidden="true" />
                <article className="panel panel--pad spotlight xp__card" onMouseMove={trackSpotlight}>
                  <h2 className="xp__role">{item.title}</h2>
                  <p className="xp__company">
                    <span className="text-accent">{item.subtitle}</span>
                    {item.workType && <span className="xp__type">{item.workType}</span>}
                  </p>
                  <ul className="xp__list">
                    {item.workDescription.map((point) => (
                      <li key={point}>
                        <ReactMarkdown children={point} components={{ p: 'span' }} />
                      </li>
                    ))}
                  </ul>
                  {item.tech?.length > 0 && (
                    <ul className="tags" aria-label="Technologies">
                      {item.tech.map((tech) => <li className="tag" key={tech}>{tech}</li>)}
                    </ul>
                  )}
                </article>
              </Reveal>
            );
          })}
        </ol>
      ) : <FallbackSpinner />}
    </div>
  );
}

Experience.propTypes = {
  header: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
};

Experience.defaultProps = {
  subtitle: '',
};

export default Experience;
