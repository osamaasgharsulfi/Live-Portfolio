import React from 'react';
import PropTypes from 'prop-types';
import endpoints from '../../constants/endpoints';
import useFetch from '../../hooks/useFetch';
import { modKeyLabel } from './platform';

function Footer({ onOpenPalette }) {
  const home = useFetch(endpoints.home);
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="page-container site-footer__inner">
        <p className="site-footer__copy">
          {`© ${year} ${home?.name || ''}`}
          <span className="site-footer__sep">·</span>
          Designed &amp; built with React
        </p>
        <button type="button" className="kbd-hint" onClick={onOpenPalette}>
          Press
          <kbd>{modKeyLabel}</kbd>
          <kbd>K</kbd>
          to jump anywhere
        </button>
      </div>
    </footer>
  );
}

Footer.propTypes = {
  onOpenPalette: PropTypes.func.isRequired,
};

export default Footer;
