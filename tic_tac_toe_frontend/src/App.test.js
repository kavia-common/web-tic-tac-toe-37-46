import { render, screen, fireEvent } from '@testing-library/react';
import App, { calculateWinner } from './App';

test('renders heading and sees board', () => {
  render(<App />);
  expect(screen.getByText(/tic tac toe/i)).toBeInTheDocument();
  // There should be 9 squares
  expect(screen.getAllByRole('button', { name: /cell/i })).toHaveLength(9);
});

test('alternates moves on click and X starts', () => {
  render(<App />);
  const buttons = screen.getAllByRole('button', { name: /cell/i });
  fireEvent.click(buttons[0]); // X
  fireEvent.click(buttons[1]); // O
  expect(buttons[0]).toHaveTextContent('X');
  expect(buttons[1]).toHaveTextContent('O');
  expect(screen.getByText(/next/i)).toHaveTextContent('Next: X' || 'O');
});

test('prevents overwriting filled cell', () => {
  render(<App />);
  const buttons = screen.getAllByRole('button', { name: /cell/i });
  fireEvent.click(buttons[0]);
  fireEvent.click(buttons[0]);
  // Should still be only one X
  expect(buttons[0]).toHaveTextContent('X');
});

test('detects win and highlights winner', () => {
  render(<App />);
  const buttons = screen.getAllByRole('button', { name: /cell/i });
  // X makes 0, 1, 2
  fireEvent.click(buttons[0]); // X
  fireEvent.click(buttons[3]); // O
  fireEvent.click(buttons[1]); // X
  fireEvent.click(buttons[4]); // O
  fireEvent.click(buttons[2]); // X wins
  expect(screen.getByText(/winner/i)).toBeInTheDocument();
  // Winning squares should have 'ttt-square--win'
  expect(buttons[0].className).toMatch(/ttt-square--win/);
  expect(buttons[1].className).toMatch(/ttt-square--win/);
  expect(buttons[2].className).toMatch(/ttt-square--win/);
});

test('reset/new game button clears the board', () => {
  render(<App />);
  const btns = screen.getAllByRole('button', { name: /cell/i });
  fireEvent.click(btns[0]); // X
  const controlBtn = screen.getByRole('button', { name: /restart|new game|play again/i });
  fireEvent.click(controlBtn);
  btns.forEach(cell => expect(cell).toHaveTextContent(''));
});

test('calculateWinner helper detects winner', () => {
  // X wins
  expect(calculateWinner(["X", "X", "X", null, null, null, null, null, null])).toEqual({ winner: "X", line: [0, 1, 2] });
  // O wins
  expect(calculateWinner([null, null, null, "O", "O", "O", null, null, null])).toEqual({ winner: "O", line: [3, 4, 5] });
  // Draw
  expect(calculateWinner(["O", "X", "X", "X", "X", "O", "O", "O", "X"])).toEqual({ draw: true });
  // In progress
  expect(calculateWinner([null, null, null, null, null, null, null, null, null])).toBeNull();
});
