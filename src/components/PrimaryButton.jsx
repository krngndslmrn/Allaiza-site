import React from 'react';

const PrimaryButton = ({ label, onClick, type = 'primary' }) => {
  return (
    <button
      className={`btn btn-${type}`}
      onClick={onClick}
    >
      {label}
    </button>
  );
};

export default PrimaryButton;
