import {
  boardFromMoves, fadingCell, nextPlayer, play, winningLine,
} from './ticTacToeGame';

const playAll = (cells) => cells.reduce(play, []);

test('players alternate, starting with X', () => {
  const moves = playAll([0, 4]);
  expect(boardFromMoves(moves)[0]).toBe('X');
  expect(boardFromMoves(moves)[4]).toBe('O');
  expect(nextPlayer(moves)).toBe('X');
});

test('an occupied cell cannot be played', () => {
  const moves = playAll([0]);
  expect(play(moves, 0)).toBe(moves);
});

test("a fourth mark removes that player's oldest one", () => {
  const moves = playAll([0, 1, 3, 2, 7, 5]);
  expect(fadingCell(moves)).toBe(0);
  const board = boardFromMoves(play(moves, 8));
  expect(board[0]).toBe('');
  expect(board[8]).toBe('X');
});

test('detects a win and stops play', () => {
  const moves = playAll([0, 3, 1, 4, 2]);
  expect(winningLine(boardFromMoves(moves))).toEqual([0, 1, 2]);
  expect(play(moves, 8)).toBe(moves);
});
