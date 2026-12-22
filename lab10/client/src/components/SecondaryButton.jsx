import React from 'react';

function SecondaryButton({ text, onClick, className = '' }) {
  return (
    <button className={`secondary-btn ${className}`} onClick={onClick}>
      {text}
    </button>
  );
}

export default SecondaryButton;
