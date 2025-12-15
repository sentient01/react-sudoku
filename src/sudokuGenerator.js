// Sudoku Generator and Solver

export const generateSudoku = (difficulty = 'medium') => {
  // Create an empty 9x9 grid
  const grid = Array(9).fill(null).map(() => Array(9).fill(0));
  
  // Fill the grid with a valid solution
  fillGrid(grid);
  
  // Create a copy for the puzzle
  const puzzle = grid.map(row => [...row]);
  
  // Remove numbers to create the puzzle based on difficulty
  const difficultyLevels = {
    'easy': 30,    // Remove 30 cells
    'medium': 40,  // Remove 40 cells
    'hard': 50     // Remove 50 cells
  };
  const cellsToRemove = difficultyLevels[difficulty] || 40;
  removeNumbers(puzzle, cellsToRemove);
  
  return {
    puzzle: puzzle,
    solution: grid
  };
};

const fillGrid = (grid) => {
  const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (grid[row][col] === 0) {
        // Shuffle numbers for randomization
        const shuffled = shuffleArray([...numbers]);
        
        for (let num of shuffled) {
          if (isValid(grid, row, col, num)) {
            grid[row][col] = num;
            
            if (fillGrid(grid)) {
              return true;
            }
            
            grid[row][col] = 0;
          }
        }
        
        return false;
      }
    }
  }
  
  return true;
};

const isValid = (grid, row, col, num) => {
  // Check row
  for (let x = 0; x < 9; x++) {
    if (grid[row][x] === num) {
      return false;
    }
  }
  
  // Check column
  for (let x = 0; x < 9; x++) {
    if (grid[x][col] === num) {
      return false;
    }
  }
  
  // Check 3x3 box
  const startRow = Math.floor(row / 3) * 3;
  const startCol = Math.floor(col / 3) * 3;
  
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      if (grid[startRow + i][startCol + j] === num) {
        return false;
      }
    }
  }
  
  return true;
};

const removeNumbers = (grid, count) => {
  let removed = 0;
  
  while (removed < count) {
    const row = Math.floor(Math.random() * 9);
    const col = Math.floor(Math.random() * 9);
    
    if (grid[row][col] !== 0) {
      grid[row][col] = 0;
      removed++;
    }
  }
};

const shuffleArray = (array) => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

export const checkSolution = (currentGrid, solution) => {
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (currentGrid[row][col] !== solution[row][col]) {
        return false;
      }
    }
  }
  return true;
};
