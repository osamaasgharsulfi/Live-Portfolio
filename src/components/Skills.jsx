import React from 'react';
import PropTypes from 'prop-types';
import Header from './Header';
import endpoints from '../constants/endpoints';
import useFetch from '../hooks/useFetch';
import FallbackSpinner from './FallbackSpinner';
import Reveal from './ui/Reveal';
import trackSpotlight from './ui/spotlight';

function Skills({ header, subtitle }) {
  const data = useFetch(endpoints.skills);

  return (
    <div className="page-container">
      <Header title={header} subtitle={subtitle || data?.intro} />
      {data ? (
        <div className="skills-grid">
          {data.skills?.map((group, index) => (
            <Reveal key={group.title} delay={index * 80}>
              <article className="panel panel--pad spotlight skill-card" onMouseMove={trackSpotlight}>
                <div className="skill-card__head">
                  <span className="skill-card__index">{String(index + 1).padStart(2, '0')}</span>
                  <h2 className="skill-card__title">{group.title}</h2>
                  <span className="skill-card__count">{`${group.items.length} tools`}</span>
                </div>
                <ul className="skill-chips">
                  {group.items.map((item) => (
                    <li className="skill-chip" key={item.title}>
                      <span className="skill-icon">
                        <img src={`${process.env.PUBLIC_URL}/${item.icon}`} alt="" loading="lazy" />
                      </span>
                      {item.title}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      ) : <FallbackSpinner />}
    </div>
  );
}

Skills.propTypes = {
  header: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
};

Skills.defaultProps = {
  subtitle: '',
};

export default Skills;
