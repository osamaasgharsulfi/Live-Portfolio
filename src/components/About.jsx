import React from 'react';
import ReactMarkdown from 'react-markdown';
import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import Header from './Header';
import endpoints from '../constants/endpoints';
import useFetch from '../hooks/useFetch';
import FallbackSpinner from './FallbackSpinner';
import Social from './Social';
import Reveal from './ui/Reveal';
import Icon from './ui/Icon';
import trackSpotlight from './ui/spotlight';

function About({ header, subtitle }) {
  const data = useFetch(endpoints.about);
  const experiences = useFetch(endpoints.experiences);
  const education = useFetch(endpoints.education);
  const social = useFetch(endpoints.social);

  const current = experiences?.experiences?.[0];
  const degree = education?.education?.[0];
  const email = social?.social?.find((entry) => entry.network === 'email');

  return (
    <div className="page-container">
      <Header title={header} subtitle={subtitle} />
      {data ? (
        <div className="bento">
          <Reveal className="bento__story">
            <article className="panel panel--pad spotlight" onMouseMove={trackSpotlight}>
              <p className="panel__eyebrow">
                <Icon name="user" size={15} />
                Who I am
              </p>
              <div className="prose">
                <ReactMarkdown children={data.about} />
              </div>
            </article>
          </Reveal>

          <Reveal className="bento__portrait" delay={80}>
            <figure className="panel panel--media">
              <img
                src={`${process.env.PUBLIC_URL}/${data.imageSource}`}
                alt="Osama Asghar — Software Engineer monogram"
                onContextMenu={(event) => event.preventDefault()}
                draggable={false}
              />
            </figure>
          </Reveal>

          {current && (
            <Reveal delay={120}>
              <article className="panel panel--pad spotlight" onMouseMove={trackSpotlight}>
                <p className="panel__eyebrow">
                  <span className="status-pill__dot" aria-hidden="true" />
                  Currently
                </p>
                <h2 className="panel__title">{current.title}</h2>
                <p className="panel__meta">
                  <span className="text-accent">{current.subtitle}</span>
                  {' · '}
                  {current.dateText}
                </p>
                <Link to="/experience" className="panel__link">
                  Full experience
                  <Icon name="arrowRight" size={15} />
                </Link>
              </article>
            </Reveal>
          )}

          {degree && (
            <Reveal delay={160}>
              <article className="panel panel--pad spotlight" onMouseMove={trackSpotlight}>
                <p className="panel__eyebrow">
                  <Icon name="graduation" size={15} />
                  Education
                </p>
                <h2 className="panel__title">{degree.cardTitle}</h2>
                <p className="panel__meta">
                  <span className="text-accent">{degree.cardSubtitle}</span>
                  {' · '}
                  {degree.title}
                </p>
              </article>
            </Reveal>
          )}

          {data.highlights?.length > 0 && (
            <Reveal delay={200}>
              <article className="panel panel--pad spotlight" onMouseMove={trackSpotlight}>
                <p className="panel__eyebrow">
                  <Icon name="layers" size={15} />
                  What I focus on
                </p>
                <ul className="tags tags--lg">
                  {data.highlights.map((item) => <li className="tag" key={item}>{item}</li>)}
                </ul>
              </article>
            </Reveal>
          )}

          <Reveal className="bento__wide" delay={120}>
            <article className="panel panel--pad panel--cta spotlight" onMouseMove={trackSpotlight}>
              <div>
                <h2 className="panel__cta-title">
                  Have a project or role in mind?
                  {' '}
                  <em>Let&apos;s talk.</em>
                </h2>
                <p className="panel__cta-text">
                  I enjoy untangling complex backends and shipping products people rely on.
                </p>
              </div>
              <div className="panel__cta-actions">
                {email && (
                  <a href={email.href} className="button button--accent">
                    <Icon name="mail" size={17} />
                    Say hello
                  </a>
                )}
                <Social />
              </div>
            </article>
          </Reveal>
        </div>
      ) : <FallbackSpinner />}
    </div>
  );
}

About.propTypes = {
  header: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
};

About.defaultProps = {
  subtitle: '',
};

export default About;
