import React, { useState, useEffect } from 'react';
import Board from './Board';
import { generateSudoku, checkSolution } from './sudokuGenerator';
import { playClickSound } from './soundUtils';
import './App.css';

function App() {
  const [gameData, setGameData] = useState(null);
  const [currentGrid, setCurrentGrid] = useState(null);
  const [selectedCell, setSelectedCell] = useState(null);
  const [highlightedNumber, setHighlightedNumber] = useState(null);
  const [isGameWon, setIsGameWon] = useState(false);
  const [moveHistory, setMoveHistory] = useState([]);
  const [checkMessage, setCheckMessage] = useState(null);
  const [difficulty, setDifficulty] = useState('medium');

  useEffect(() => {
    startNewGame();
  }, [difficulty]);

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (selectedCell && !isGameWon) {
        const key = e.key;
        
        // Check if it's a number key (1-9)
        if (/^[1-9]$/.test(key)) {
          const num = parseInt(key);
          handleNumberInput(num);
        } else if (key === 'Backspace' || key === 'Delete' || key === '0') {
          handleNumberInput(0);
        }
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [selectedCell, currentGrid, isGameWon]);

  const startNewGame = () => {
    const data = generateSudoku(difficulty);
    setGameData(data);
    setCurrentGrid(data.puzzle.map(row => [...row]));
    setSelectedCell(null);
    setHighlightedNumber(null);
    setIsGameWon(false);
    setMoveHistory([]);
    setCheckMessage(null);
  };

  const handleCellClick = (row, col) => {
    if (isGameWon) return;
    
    // Play click sound
    playClickSound();
    
    // Check if the cell is an initial (fixed) cell
    if (gameData.puzzle[row][col] !== 0) {
      // If clicking on a filled cell, highlight all cells with that number
      const number = gameData.puzzle[row][col];
      setHighlightedNumber(number);
      setSelectedCell({ row, col });
    } else {
      // Check if clicking on a user-filled cell
      if (currentGrid[row][col] !== 0) {
        // Highlight all cells with that number
        setHighlightedNumber(currentGrid[row][col]);
      } else {
        // Clear highlighting if clicking on an empty cell
        setHighlightedNumber(null);
      }
      setSelectedCell({ row, col });
    }
  };

  const handleNumberInput = (num) => {
    if (!selectedCell || isGameWon) return;
    
    const { row, col } = selectedCell;
    
    // Don't allow editing initial cells
    if (gameData.puzzle[row][col] !== 0) {
      return;
    }
    
    // Save current state to history before making a change
    const oldValue = currentGrid[row][col];
    if (oldValue !== num) {
      setMoveHistory([...moveHistory, { row, col, oldValue, newValue: num }]);
    }
    
    // Update the grid
    const newGrid = currentGrid.map(r => [...r]);
    newGrid[row][col] = num;
    setCurrentGrid(newGrid);
    
    // Update highlighted number if placing a number
    if (num !== 0) {
      setHighlightedNumber(num);
    } else {
      setHighlightedNumber(null);
    }
    
    // Check if the game is won
    if (checkSolution(newGrid, gameData.solution)) {
      setIsGameWon(true);
      setHighlightedNumber(null);
    }
  };

  const handleUndo = () => {
    if (moveHistory.length === 0 || isGameWon) return;
    
    // Get the last move
    const lastMove = moveHistory[moveHistory.length - 1];
    
    // Revert the move
    const newGrid = currentGrid.map(r => [...r]);
    newGrid[lastMove.row][lastMove.col] = lastMove.oldValue;
    setCurrentGrid(newGrid);
    
    // Remove the last move from history
    setMoveHistory(moveHistory.slice(0, -1));
    
    // Update highlighting
    if (lastMove.oldValue !== 0) {
      setHighlightedNumber(lastMove.oldValue);
    } else {
      setHighlightedNumber(null);
    }
  };

  const handleNumberButtonClick = (num) => {
    if (selectedCell && !isGameWon) {
      handleNumberInput(num);
    }
  };

  const countNumberOccurrences = (num) => {
    let count = 0;
    for (let row = 0; row < 9; row++) {
      for (let col = 0; col < 9; col++) {
        if (currentGrid[row][col] === num) {
          count++;
        }
      }
    }
    return count;
  };

  const handleCheckEntries = () => {
    if (isGameWon) return;
    
    let hasErrors = false;
    
    for (let row = 0; row < 9; row++) {
      for (let col = 0; col < 9; col++) {
        const currentValue = currentGrid[row][col];
        const correctValue = gameData.solution[row][col];
        
        // Only check user-entered values (not initial/empty cells)
        if (currentValue !== 0 && gameData.puzzle[row][col] === 0) {
          if (currentValue !== correctValue) {
            hasErrors = true;
            break;
          }
        }
      }
      if (hasErrors) break;
    }
    
    if (hasErrors) {
      setCheckMessage({ type: 'error', text: '❌ Some entries are incorrect. Keep trying!' });
    } else {
      setCheckMessage({ type: 'success', text: '✓ All entries are correct so far! Keep going!' });
    }
    
    // Clear message after 3 seconds
    setTimeout(() => {
      setCheckMessage(null);
    }, 3000);
  };

  if (!gameData || !currentGrid) {
    return <div className="app">Loading...</div>;
  }

  return (
    <div className="app">
      <div className="game-container">
        <h1>Sudoku</h1>
        
        <div className="difficulty-selector">
          <label>Difficulty:</label>
          <button
            className={`difficulty-btn ${difficulty === 'easy' ? 'active' : ''}`}
            onClick={() => setDifficulty('easy')}
          >
            Easy
          </button>
          <button
            className={`difficulty-btn ${difficulty === 'medium' ? 'active' : ''}`}
            onClick={() => setDifficulty('medium')}
          >
            Medium
          </button>
          <button
            className={`difficulty-btn ${difficulty === 'hard' ? 'active' : ''}`}
            onClick={() => setDifficulty('hard')}
          >
            Hard
          </button>
        </div>
        
        {isGameWon && (
          <div className="win-message">
            🎉 Congratulations! You solved the puzzle! 🎉
          </div>
        )}
        
        <Board
          grid={currentGrid}
          initialGrid={gameData.puzzle}
          selectedCell={selectedCell}
          highlightedNumber={highlightedNumber}
          onCellClick={handleCellClick}
        />
        
        <div className="number-pad">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => {
            const count = countNumberOccurrences(num);
            const isComplete = count >= 9;
            return (
              <button
                key={num}
                className={`number-btn ${isComplete ? 'hidden' : ''}`}
                onClick={() => handleNumberButtonClick(num)}
                disabled={!selectedCell || isGameWon}
              >
                {num}
              </button>
            );
          })}
        </div>
        
        {checkMessage && (
          <div className={`check-message ${checkMessage.type}`}>
            {checkMessage.text}
          </div>
        )}
        
        <div className="controls">
          <button className="undo-btn" onClick={handleUndo} disabled={moveHistory.length === 0 || isGameWon}>
            ↶ Undo
          </button>
          <button className="check-btn" onClick={handleCheckEntries} disabled={isGameWon}>
            ✓ Check
          </button>
          <button className="new-game-btn" onClick={startNewGame}>
            New Game
          </button>
        </div>
        
        <div className="instructions">
          <h3>How to Play:</h3>
          <ul>
            <li>Click on an empty cell to select it</li>
            <li>Type a number (1-9) or click a number button to fill the cell</li>
            <li>Press Backspace or 0 to clear a cell</li>
            <li>Click on a filled cell to highlight all cells with that number</li>
            <li>Numbers fade out when all 9 occurrences are placed</li>
            <li>Use the Undo button to revert your last move</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;
