// Tic-tac-toe where each player can have at most three marks on the board:
// placing a fourth removes that player's oldest one.
export const MAX_MARKS = 6;

const LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

// moves: [{ cell: 0-8, player: 'X' | 'O' }], oldest first.
export const boardFromMoves = (moves) => {
  const board = Array(9).fill('');
  moves.forEach(({ cell, player }) => { board[cell] = player; });
  return board;
};

export const nextPlayer = (moves) =>
  moves.length === 0 || moves[moves.length - 1].player === 'O' ? 'X' : 'O';

export const winningLine = (board) =>
  LINES.find(([a, b, c]) => board[a] && board[a] === board[b] && board[a] === board[c]) || null;

// The mark that the next move will remove, if the board is full of marks.
export const fadingCell = (moves) => (moves.length === MAX_MARKS ? moves[0].cell : null);

export const play = (moves, cell) => {
  const board = boardFromMoves(moves);
  if (board[cell] || winningLine(board)) return moves;
  const next = [...moves, { cell, player: nextPlayer(moves) }];
  return next.length > MAX_MARKS ? next.slice(1) : next;
};
