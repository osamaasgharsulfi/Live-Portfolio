import React, {
  useContext, useEffect, useRef, useState,
} from 'react';
import PropTypes from 'prop-types';
import { Navbar, Nav } from 'react-bootstrap';
import { withRouter } from 'react-router';
import { Link, NavLink } from 'react-router-dom';
import AppContext from '../AppContext';
import endpoints from '../constants/endpoints';
import useFetch from '../hooks/useFetch';
import ThemeToggler from './ThemeToggler';
import Icon from './ui/Icon';
import { modKeyLabel } from './ui/platform';

// Spoken keyword -> route. Navigation goes through the router so it works with
// the HashRouter + GitHub Pages sub-path (window.location.href = '/about' did not).
const VOICE_ROUTES = [
  { words: ['home'], path: '/', name: 'home' },
  { words: ['about'], path: '/about', name: 'about' },
  { words: ['skill'], path: '/skills', name: 'skills' },
  { words: ['experience', 'career'], path: '/experience', name: 'experience' },
  { words: ['project', 'portfolio'], path: '/projects', name: 'projects' },
];

const SpeechRecognition = typeof window !== 'undefined'
  ? (window.SpeechRecognition || window.webkitSpeechRecognition)
  : undefined;

const speak = (message) => {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.speak(new SpeechSynthesisUtterance(message));
};

function NavBar({ history, location, onOpenPalette }) {
  const { darkMode } = useContext(AppContext);
  const data = useFetch(endpoints.navbar);
  const home = useFetch(endpoints.home);
  const [expanded, setExpanded] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const recognitionRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => () => recognitionRef.current?.abort(), []);

  // Collapse the mobile menu whenever the route changes (back/forward, palette, voice).
  useEffect(() => { setExpanded(false); }, [location.pathname]);

  const close = () => setExpanded(false);

  const processCommand = (command) => {
    if (/\bdark\b/.test(command)) {
      darkMode.enable();
      speak('Dark mode on');
      return;
    }
    if (/\blight\b/.test(command)) {
      darkMode.disable();
      speak('Light mode on');
      return;
    }
    const match = VOICE_ROUTES.find((route) => route.words.some((word) => command.includes(word)));
    if (match) {
      history.push(match.path);
      speak(`Going to ${match.name} page`);
    } else {
      speak('Sorry, this page does not exist.');
    }
  };

  const handleMicClick = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => setIsListening(false);
    recognition.onresult = (event) => {
      processCommand(event.results[0][0].transcript.toLowerCase());
    };
    recognitionRef.current = recognition;
    recognition.start();
  };

  const sections = data?.sections || [];
  const [firstName, ...rest] = (home?.name || '').split(' ');

  return (
    <Navbar
      fixed="top"
      expand="md"
      className={`site-nav${scrolled ? ' is-scrolled' : ''}${expanded ? ' is-open' : ''}`}
      expanded={expanded}
      onToggle={setExpanded}
    >
      <div className="site-nav__inner">
        <Navbar.Brand as={Link} to="/" className="site-nav__brand" onClick={close}>
          {data?.logo && (
            <span className="site-nav__mark">
              <img src={`${process.env.PUBLIC_URL}/${data.logo.source}`} alt="" />
            </span>
          )}
          {home && (
            <span className="site-nav__name">
              {firstName}
              {' '}
              <em>{rest.join(' ')}</em>
            </span>
          )}
        </Navbar.Brand>

        <div className="site-nav__mobile-tools">
          <button
            type="button"
            className="icon-btn"
            onClick={() => { close(); onOpenPalette(); }}
            aria-label="Open command palette"
          >
            <Icon name="search" size={17} />
          </button>
          <Navbar.Toggle aria-controls="site-nav-collapse" className="site-nav__toggle" aria-label="Toggle navigation">
            <span />
            <span />
          </Navbar.Toggle>
        </div>

        <Navbar.Collapse id="site-nav-collapse">
          <Nav className="site-nav__links">
            {sections.map((section) => (section.type === 'link' ? (
              <a
                key={section.title}
                href={section.href}
                target="_blank"
                rel="noopener noreferrer"
                className="site-nav__link site-nav__link--external"
                onClick={close}
              >
                {section.title}
                <Icon name="arrowUpRight" size={14} />
              </a>
            ) : (
              <NavLink
                key={section.title}
                exact={section.href === '/'}
                to={section.href}
                className="site-nav__link"
                activeClassName="is-active"
                onClick={close}
              >
                {section.title}
              </NavLink>
            )))}
          </Nav>

          <div className="site-nav__tools">
            <button
              type="button"
              className="cmdk-trigger"
              onClick={() => { close(); onOpenPalette(); }}
              aria-label="Open command palette"
            >
              <Icon name="search" size={15} />
              <span className="cmdk-trigger__text">Search</span>
              <kbd>{modKeyLabel}</kbd>
              <kbd>K</kbd>
            </button>

            {SpeechRecognition && (
              <button
                type="button"
                onClick={handleMicClick}
                className={`icon-btn mic-btn${isListening ? ' is-listening' : ''}`}
                aria-label={isListening ? 'Stop voice navigation' : 'Start voice navigation'}
                aria-pressed={isListening}
              >
                <Icon name="mic" size={17} />
                <span className="nav-tip" role="tooltip">
                  {isListening
                    ? 'Listening… try “projects” or “dark mode”'
                    : 'Voice navigation — say “projects”, “about” or “light mode”'}
                </span>
              </button>
            )}

            <ThemeToggler onClick={close} />
          </div>
        </Navbar.Collapse>
      </div>
    </Navbar>
  );
}

NavBar.propTypes = {
  history: PropTypes.shape({ push: PropTypes.func.isRequired }).isRequired,
  location: PropTypes.shape({ pathname: PropTypes.string.isRequired }).isRequired,
  onOpenPalette: PropTypes.func.isRequired,
};

const NavBarWithRouter = withRouter(NavBar);
export default NavBarWithRouter;
