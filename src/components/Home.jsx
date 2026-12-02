import React from 'react';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import Typewriter from 'typewriter-effect';
import ReactMarkdown from 'react-markdown';
import endpoints from '../constants/endpoints';
import useFetch from '../hooks/useFetch';
import Social from './Social';
import FallbackSpinner from './FallbackSpinner';
import CodeCard from './home/CodeCard';
import TechMarquee from './home/TechMarquee';
import CountUp from './ui/CountUp';
import Reveal from './ui/Reveal';
import Icon from './ui/Icon';
import { modKeyLabel } from './ui/platform';

function Home({ onOpenPalette }) {
  const data = useFetch(endpoints.home);
  const navbar = useFetch(endpoints.navbar);
  const skills = useFetch(endpoints.skills);

  if (!data) return <FallbackSpinner />;

  const resume = navbar?.sections?.find((section) => section.type === 'link');
  const [firstName, ...rest] = data.name.split(' ');

  return (
    <div className="home">
      <section className="hero page-container">
        <div className="hero__copy">
          {data.status && (
            <p className="status-pill hero__item" style={{ '--i': 0 }}>
              <span className="status-pill__dot" aria-hidden="true" />
              {data.status}
            </p>
          )}

          <h1 className="hero__name hero__item" style={{ '--i': 1 }}>
            <span className="hero__hello">Hi, I&apos;m</span>
            {firstName}
            {' '}
            <em>{rest.join(' ')}</em>
          </h1>

          <p className="hero__role hero__item" style={{ '--i': 2 }}>{data.role}</p>

          {data.roles?.length > 0 && (
            <div className="hero__typewriter hero__item" style={{ '--i': 3 }}>
              <span className="hero__prompt" aria-hidden="true">&gt;</span>
              <Typewriter
                options={{
                  loop: true,
                  autoStart: true,
                  delay: 45,
                  deleteSpeed: 22,
                  strings: data.roles,
                }}
              />
            </div>
          )}

          <p className="hero__tagline hero__item" style={{ '--i': 4 }}>
            <ReactMarkdown
              children={data.tagline || data.description}
              components={{ p: 'span', strong: 'em' }}
            />
          </p>

          <div className="hero__cta hero__item" style={{ '--i': 5 }}>
            <Link to="/projects" className="button button--accent">
              View my work
              <Icon name="arrowRight" size={17} />
            </Link>
            {resume && (
              <a href={resume.href} className="button button--ghost" target="_blank" rel="noopener noreferrer">
                <Icon name="file" size={17} />
                {resume.title}
              </a>
            )}
          </div>

          <div className="hero__social hero__item" style={{ '--i': 6 }}>
            <Social />
            <button type="button" className="kbd-hint hero__kbd" onClick={onOpenPalette}>
              or press
              <kbd>{modKeyLabel}</kbd>
              <kbd>K</kbd>
            </button>
          </div>
        </div>

        {data.profileCard && (
          <div className="hero__visual">
            <CodeCard card={data.profileCard} />
          </div>
        )}
      </section>

      {data.stats?.length > 0 && (
        <section className="stats page-container" aria-label="At a glance">
          {data.stats.map((stat, index) => (
            <Reveal className="stat" key={stat.label} delay={index * 90}>
              <p className="stat__value">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="stat__label">{stat.label}</p>
            </Reveal>
          ))}
        </section>
      )}

      {skills?.skills?.length > 0 && <TechMarquee skills={skills.skills} />}
    </div>
  );
}

Home.propTypes = {
  onOpenPalette: PropTypes.func,
};

Home.defaultProps = {
  onOpenPalette: () => {},
};

export default Home;
