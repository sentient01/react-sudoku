import React from 'react';
import './Cell.css';

const Cell = ({ value, isInitial, isSelected, isHighlighted, onClick }) => {
  const getCellClassName = () => {
    let className = 'cell';
    if (isInitial) className += ' initial';
    if (isSelected) className += ' selected';
    if (isHighlighted) className += ' highlighted';
    return className;
  };

  return (
    <div className={getCellClassName()} onClick={onClick}>
      {value !== 0 ? value : ''}
    </div>
  );
};

export default Cell;
