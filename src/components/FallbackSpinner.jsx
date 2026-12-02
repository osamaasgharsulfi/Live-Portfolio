import React from 'react';

function FallbackSpinner() {
  return (
    <div className="fallback-spinner" role="status">
      <span className="fallback-spinner__dot" />
      <span className="fallback-spinner__dot" />
      <span className="fallback-spinner__dot" />
      <span className="visually-hidden">Loading…</span>
    </div>
  );
}

export default FallbackSpinner;
