# React Sudoku Game

A fully-featured, interactive Sudoku game built with React. Play classic Sudoku puzzles with a beautiful, modern interface and helpful features to enhance your gaming experience.

![Sudoku Game](https://img.shields.io/badge/React-18.2.0-blue) ![License](https://img.shields.io/badge/license-MIT-green)

## Features

### Core Gameplay
- 🎲 **Solvable Puzzle Generation** - Automatically generates valid, solvable Sudoku puzzles
- 🖱️ **Interactive Input** - Click cells to select and type numbers 1-9 to fill them
- 🔢 **Smart Number Pad** - On-screen buttons for number input that fade when all 9 instances are placed
- ✨ **Number Highlighting** - Click any filled cell to highlight all cells with the same number
- 🏆 **Win Detection** - Automatically detects when you've solved the puzzle and celebrates your success

### Difficulty Levels
- **Easy** - Perfect for beginners (30 cells removed)
- **Medium** - A balanced challenge (40 cells removed)
- **Hard** - For experienced players (50 cells removed)

### Helpful Tools
- 🔄 **Undo Button** - Revert your last move with a single click
- ✅ **Check Entries** - Verify if your entries are correct without revealing which cells are wrong
- 🔊 **Audio Feedback** - Pleasant click sounds for enhanced interactivity
- ⌨️ **Keyboard Support** - Use number keys 1-9 and Backspace to play efficiently

## Screenshots

The game features:
- Clean, modern UI with gradient backgrounds
- Clear visual distinction between initial and user-entered numbers
- Smooth animations and transitions
- Responsive design

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/react-sudoku.git
cd react-sudoku
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to play!

### Building for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## How to Play

1. **Select a Difficulty** - Choose Easy, Medium, or Hard at the top of the game
2. **Click a Cell** - Select any empty cell on the board
3. **Enter a Number** - Type 1-9 on your keyboard or click a number button
4. **Highlight Numbers** - Click any filled cell to see all instances of that number
5. **Check Progress** - Use the Check button to verify your entries are correct
6. **Undo Mistakes** - Click Undo to revert your last move
7. **Complete the Puzzle** - Fill all cells correctly to win!

### Rules of Sudoku
- Each row must contain the numbers 1-9 without repetition
- Each column must contain the numbers 1-9 without repetition
- Each 3x3 box must contain the numbers 1-9 without repetition

## Project Structure

```
react-sudoku/
├── public/
│   └── index.html
├── src/
│   ├── App.js                 # Main game component
│   ├── App.css                # Main styling
│   ├── Board.js               # Game board component
│   ├── Board.css              # Board styling
│   ├── Cell.js                # Individual cell component
│   ├── Cell.css               # Cell styling
│   ├── sudokuGenerator.js     # Puzzle generation logic
│   ├── soundUtils.js          # Audio functionality
│   ├── index.js               # React entry point
│   └── index.css              # Global styles
├── package.json
└── README.md
```

## Technologies Used

- **React** - UI framework
- **CSS3** - Styling and animations
- **Web Audio API** - Sound effects
- **Create React App** - Build tooling

## Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests
- Improve documentation

## License

This project is **free to use and modify**. You can use it for personal projects, learning purposes, or as a base for your own Sudoku game.

Feel free to:
- Use the code in your own projects
- Modify and customize it to your needs
- Share it with others
- Build upon it for commercial or non-commercial purposes

No attribution required, but always appreciated! 😊

## Acknowledgments

- Sudoku puzzle generation algorithm inspired by classic backtracking techniques
- Built with React and modern web technologies
- Designed for an optimal user experience

## Contact

Have questions or suggestions? Feel free to open an issue or reach out!

---

**Enjoy playing Sudoku!** 🎮
