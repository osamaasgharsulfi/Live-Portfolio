import React from 'react';
import PropTypes from 'prop-types';

// Infinite, edge-faded logo strip. Each row is rendered twice back-to-back and
// translated by -50%, which makes the loop seamless.
function MarqueeRow({ items, reverse }) {
  return (
    <div className={`marquee__row${reverse ? ' marquee__row--reverse' : ''}`}>
      <div className="marquee__track">
        {[0, 1].map((copy) => (
          <ul className="marquee__group" key={copy} aria-hidden={copy === 1}>
            {items.map((item) => (
              <li className="marquee__item" key={item.title}>
                <span className="skill-icon">
                  <img src={`${process.env.PUBLIC_URL}/${item.icon}`} alt="" loading="lazy" />
                </span>
                {item.title}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

MarqueeRow.propTypes = {
  items: PropTypes.arrayOf(PropTypes.shape({
    icon: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
  })).isRequired,
  reverse: PropTypes.bool,
};

MarqueeRow.defaultProps = {
  reverse: false,
};

function TechMarquee({ skills }) {
  const seen = new Set();
  const items = skills
    .flatMap((group) => group.items)
    .filter((item) => !seen.has(item.title) && seen.add(item.title));
  const half = Math.ceil(items.length / 2);
  const rows = items.length >= 10 ? [items.slice(0, half), items.slice(half)] : [items];

  return (
    <section className="marquee" aria-label="Technologies I work with">
      {rows.map((row, index) => (
        <MarqueeRow key={row[0].title} items={row} reverse={index % 2 === 1} />
      ))}
    </section>
  );
}

TechMarquee.propTypes = {
  skills: PropTypes.arrayOf(PropTypes.shape({
    items: PropTypes.arrayOf(PropTypes.shape({
      icon: PropTypes.string,
      title: PropTypes.string,
    })),
  })).isRequired,
};

export default TechMarquee;
