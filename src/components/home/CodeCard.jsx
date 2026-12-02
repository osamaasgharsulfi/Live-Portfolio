import React from 'react';
import PropTypes from 'prop-types';

// Renders home.json -> profileCard as a syntax-highlighted TypeScript object
// inside an editor window.

const renderValue = (value) => {
  if (Array.isArray(value)) {
    return (
      <>
        <span className="tok-punc">[</span>
        {value.map((item, i) => (
          <React.Fragment key={String(item)}>
            {renderValue(item)}
            {i < value.length - 1 && <span className="tok-punc">, </span>}
          </React.Fragment>
        ))}
        <span className="tok-punc">]</span>
      </>
    );
  }
  if (typeof value === 'string') return <span className="tok-str">{`'${value}'`}</span>;
  if (typeof value === 'boolean') return <span className="tok-bool">{String(value)}</span>;
  return <span className="tok-num">{String(value)}</span>;
};

function CodeCard({ card }) {
  const variable = card.variable || 'me';
  const fields = Object.entries(card.fields || {});

  const lines = [
    <>
      <span className="tok-kw">const</span>
      {' '}
      <span className="tok-var">{variable}</span>
      <span className="tok-punc">: </span>
      <span className="tok-type">Developer</span>
      <span className="tok-punc">{' = {'}</span>
    </>,
    ...fields.map(([key, value]) => (
      <>
        {'  '}
        <span className="tok-key">{key}</span>
        <span className="tok-punc">: </span>
        {renderValue(value)}
        <span className="tok-punc">,</span>
      </>
    )),
    <span className="tok-punc">{'};'}</span>,
    null,
    <>
      <span className="tok-kw">export default</span>
      {' '}
      <span className="tok-var">{variable}</span>
      <span className="tok-punc">;</span>
      <span className="code-card__cursor" aria-hidden="true" />
    </>,
  ];

  return (
    <figure className="code-card" aria-label={`Code snippet describing ${variable}`}>
      <div className="code-card__bar">
        <span className="code-card__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="code-card__tab">
          <span className="code-card__lang">TS</span>
          {card.fileName || 'developer.ts'}
        </span>
      </div>
      <pre className="code-card__body">
        <code>
          {lines.map((line, index) => (
            // Lines are static and never reorder, so the index is a stable key.
            // eslint-disable-next-line react/no-array-index-key
            <span className="code-line" key={index}>
              <span className="code-line__no" aria-hidden="true">{index + 1}</span>
              <span className="code-line__content">{line || ' '}</span>
            </span>
          ))}
        </code>
      </pre>
    </figure>
  );
}

CodeCard.propTypes = {
  card: PropTypes.shape({
    fileName: PropTypes.string,
    variable: PropTypes.string,
    fields: PropTypes.objectOf(PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.number,
      PropTypes.bool,
      PropTypes.arrayOf(PropTypes.oneOfType([PropTypes.string, PropTypes.number])),
    ])),
  }).isRequired,
};

export default CodeCard;
