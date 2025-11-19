import React, { useState } from 'react';
import './OceanTheme.css';

// --- Helper: Determine winner and winning cells ---
// PUBLIC_INTERFACE
export function calculateWinner(squares) {
  /**
   * Evaluates the current board and returns
   *   { winner: "X"|"O", line: [index,...] } if win,
   *   { draw: true } if full board and no winner,
   *   null if ongoing
   */
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // cols
    [0, 4, 8], [2, 4, 6], // diags
  ];

  for (let i = 0; i < lines.length; ++i) {
    const [a, b, c] = lines[i];
    if (
      squares[a] &&
      squares[a] === squares[b] &&
      squares[a] === squares[c]
    ) {
      return { winner: squares[a], line: [a, b, c] };
    }
  }

  // Draw if all filled and no winner
  if (squares.every(Boolean)) {
    return { draw: true };
  }

  return null;
}

// --- Square (Cell) Component ---
/**
 * props:
 *   value: string "X"|"O"|undefined
 *   onClick: function
 *   isWinning: bool (optional)
 *   disabled: bool (optional)
 *   ariaLabel: string (optional)
 */
function Square({ value, onClick, isWinning, disabled, ariaLabel }) {
  return (
    <button
      className={
        'ttt-square' +
        (value === 'X' ? ' ttt-x' : value === 'O' ? ' ttt-o' : '') +
        (isWinning ? ' ttt-square--win' : '')
      }
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      tabIndex={0}
    >
      {value || ''}
    </button>
  );
}

// --- Board Component ---
/**
 * props:
 *   squares: array of 9 X/O/undefined
 *   onSquareClick: function(index)
 *   winningLine: array of indices (optionally)
 *   isGameOver: bool
 */
function Board({ squares, onSquareClick, winningLine = [], isGameOver }) {
  const renderSquare = (i) => (
    <Square
      key={'sq-' + i}
      value={squares[i]}
      onClick={() => onSquareClick(i)}
      isWinning={winningLine.includes(i)}
      disabled={!!squares[i] || isGameOver}
      ariaLabel={`Cell ${i % 3 + 1}, row ${Math.floor(i / 3) + 1}` + (squares[i] ? `, filled by ${squares[i]}` : '')}
    />
  );

  return (
    <div className="ttt-board" role="grid" aria-label="Tic Tac Toe board">
      {Array.from({ length: 9 }, (_, i) => renderSquare(i))}
    </div>
  );
}

// --- StatusBar Component ---
/**
 * props:
 *   next: string "X"|"O"
 *   winner: string (optional)
 *   draw: bool (optional)
 */
function StatusBar({ next, winner, draw }) {
  if (winner)
    return (
      <div className="ttt-statusbar ttt-status--win">
        <span>
          Winner:{' '}
          <span className={winner === 'X' ? 'ttt-status--x' : 'ttt-status--o'}>
            {winner}
          </span>
          {' '}🎉
        </span>
      </div>
    );
  if (draw)
    return (
      <div className="ttt-statusbar ttt-status--draw">
        <span>Draw game! 🤝</span>
      </div>
    );
  return (
    <div className="ttt-statusbar">
      <span>
        Next:{' '}
        <span className={next === 'X' ? 'ttt-status--x' : 'ttt-status--o'}>
          {next}
        </span>
      </span>
    </div>
  );
}

// --- Controls Component ---
/**
 * props:
 *   onRestart: function
 *   isGameOver: bool
 *   winner: string|undefined
 *   draw: bool
 */
function Controls({ onRestart, isGameOver, winner, draw }) {
  let btnText = 'New Game';
  if (isGameOver) {
    if (winner) btnText = 'Play Again';
    else if (draw) btnText = 'Restart';
  } else {
    btnText = 'Restart';
  }

  return (
    <div className="ttt-controls">
      <button
        className="ttt-control-btn"
        onClick={onRestart}
        aria-label="Restart or start a new Tic Tac Toe game"
      >
        {btnText}
      </button>
    </div>
  );
}

// --- App Component (Main) ---
// PUBLIC_INTERFACE
function App() {
  // Game state: squares[9], true - X to move
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  // Calculate winner/draw
  const winnerInfo = calculateWinner(squares);
  const winner = winnerInfo && winnerInfo.winner;
  const draw = winnerInfo && winnerInfo.draw;
  const winningLine = (winnerInfo && winnerInfo.line) || [];

  // Place mark if valid move
  const handleSquareClick = (idx) => {
    if (squares[idx] || winner || draw) return;
    const next = squares.slice();
    next[idx] = xIsNext ? 'X' : 'O';
    setSquares(next);
    setXIsNext(!xIsNext);
  };

  // PUBLIC_INTERFACE
  const restartGame = () => {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  };

  return (
    <div className="ttt-app-root" tabIndex={-1}>
      <main>
        <section className="ttt-board__wrap" aria-label="Tic Tac Toe Area">
          <h1 style={{ fontSize: '2.1rem', margin: '8px 0 5px 0', letterSpacing: '.02em', color: 'var(--ocean-primary)', fontWeight: 700 }}>
            Tic Tac Toe
          </h1>
          <StatusBar
            next={xIsNext ? 'X' : 'O'}
            winner={winner}
            draw={draw}
          />
          <Board
            squares={squares}
            onSquareClick={handleSquareClick}
            winningLine={winningLine}
            isGameOver={!!winner || !!draw}
          />
          <Controls
            onRestart={restartGame}
            isGameOver={!!winner || !!draw}
            winner={winner}
            draw={draw}
          />
        </section>
        <footer className="ttt-footer">
          <span>
            Ocean Professional Theme ·{' '}
            <a
              href="https://github.com/"
              style={{ color: 'var(--ocean-primary)', textDecoration: 'underline', opacity: 0.9 }}
              target="_blank"
              rel="noopener noreferrer"
            >
              Source
            </a>
          </span>
        </footer>
      </main>
    </div>
  );
}

export default App;
