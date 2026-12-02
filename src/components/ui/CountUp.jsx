import React, { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';

// Counts from 0 to `value` once the number scrolls into view.
function CountUp({ value, suffix, duration }) {
  const ref = useRef(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setCurrent(value);
      return undefined;
    }
    let frame = 0;
    let start = 0;
    const step = (now) => {
      if (!start) start = now;
      const progress = Math.min((now - start) / duration, 1);
      setCurrent(Math.round((1 - (1 - progress) ** 3) * value));
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        frame = requestAnimationFrame(step);
        observer.disconnect();
      }
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, duration]);

  return (
    <span ref={ref}>
      <span aria-hidden="true">
        {current}
        {suffix}
      </span>
      <span className="visually-hidden">{`${value}${suffix}`}</span>
    </span>
  );
}

CountUp.propTypes = {
  value: PropTypes.number.isRequired,
  suffix: PropTypes.string,
  duration: PropTypes.number,
};

CountUp.defaultProps = {
  suffix: '',
  duration: 1400,
};

export default CountUp;
