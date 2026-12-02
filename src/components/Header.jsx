import React from 'react';
import PropTypes from 'prop-types';

// Page heading with a terminal-style path above it, e.g. "~/projects".
function Header({ title, subtitle }) {
  const slug = title.toLowerCase().replace(/\s+/g, '-');
  return (
    <header className="section-header">
      <p className="section-header__path">
        <span className="section-header__prompt">$</span>
        {' cd '}
        <span className="section-header__slug">{`~/${slug}`}</span>
        <span className="section-header__caret" aria-hidden="true" />
      </p>
      <h1 className="section-header__title">
        {title}
        <span className="section-header__dot">.</span>
      </h1>
      {subtitle && <p className="section-header__subtitle">{subtitle}</p>}
    </header>
  );
}

Header.propTypes = {
  title: PropTypes.string.isRequired,
  subtitle: PropTypes.string,
};

Header.defaultProps = {
  subtitle: '',
};

export default Header;
