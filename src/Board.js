import React from 'react';
import Cell from './Cell';
import './Board.css';

const Board = ({ grid, initialGrid, selectedCell, highlightedNumber, onCellClick }) => {
  return (
    <div className="board">
      {grid.map((row, rowIndex) => (
        <div key={rowIndex} className={`board-row ${(rowIndex + 1) % 3 === 0 && rowIndex !== 8 ? 'thick-border-bottom' : ''}`}>
          {row.map((value, colIndex) => {
            const isInitial = initialGrid[rowIndex][colIndex] !== 0;
            const isSelected = selectedCell && selectedCell.row === rowIndex && selectedCell.col === colIndex;
            const isHighlighted = highlightedNumber !== null && value === highlightedNumber && value !== 0;
            
            return (
              <div 
                key={colIndex} 
                className={`cell-wrapper ${(colIndex + 1) % 3 === 0 && colIndex !== 8 ? 'thick-border-right' : ''}`}
              >
                <Cell
                  value={value}
                  isInitial={isInitial}
                  isSelected={isSelected}
                  isHighlighted={isHighlighted}
                  onClick={() => onCellClick(rowIndex, colIndex)}
                />
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};

export default Board;
