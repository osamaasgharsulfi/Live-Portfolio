import React, { useContext } from 'react';
import PropTypes from 'prop-types';
import AppContext from '../AppContext';
import Icon from './ui/Icon';

function ThemeToggler({ onClick }) {
  const { darkMode } = useContext(AppContext);
  const isDark = darkMode.value;
  const label = isDark ? 'Switch to light theme' : 'Switch to dark theme';

  return (
    <button
      type="button"
      className={`icon-btn theme-toggle${isDark ? ' is-dark' : ''}`}
      onClick={() => {
        darkMode.toggle();
        onClick();
      }}
      aria-label={label}
      title={label}
    >
      <Icon name="sun" size={17} className="theme-toggle__sun" />
      <Icon name="moon" size={17} className="theme-toggle__moon" />
    </button>
  );
}

ThemeToggler.propTypes = {
  onClick: PropTypes.func,
};
ThemeToggler.defaultProps = {
  onClick: () => {},
};

export default ThemeToggler;
