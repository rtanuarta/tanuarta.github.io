import React, { useState } from 'react';
import Page from '../Components/Page';
import {
  boardFromMoves, fadingCell, nextPlayer, play, winningLine,
} from './ticTacToeGame';
import styles from './TicTacToe.module.scss';

const TicTacToe = () => {
  const [moves, setMoves] = useState([]);

  const board = boardFromMoves(moves);
  const line = winningLine(board);
  const winner = line ? board[line[0]] : null;
  const fading = winner ? null : fadingCell(moves);
  const turn = nextPlayer(moves);

  return (
    <Page title="TicTacToe">
      <div className={styles.game}>
        <p className={styles.status} aria-live="polite">
          {winner ? `${winner} wins!` : `${turn}'s turn`}
        </p>

        <div className={styles.board} role="group" aria-label="Board">
          {board.map((mark, cell) => {
            const row = Math.floor(cell / 3) + 1;
            const col = (cell % 3) + 1;
            return (
              <button
                key={cell}
                type="button"
                className={[
                  styles.cell,
                  mark === 'O' ? styles.o : '',
                  cell === fading ? styles.fading : '',
                  line?.includes(cell) ? styles.win : '',
                ].join(' ')}
                onClick={() => setMoves((m) => play(m, cell))}
                disabled={Boolean(mark) || Boolean(winner)}
                aria-label={`Row ${row}, column ${col}: ${mark || 'empty'}${cell === fading ? ', removed next' : ''}`}
              >
                {mark}
              </button>
            );
          })}
        </div>

        <div className={styles.side}>
          <p className={styles.rules}>
            Each player can have three marks on the board. When you place a fourth,
            your oldest one is removed. The faded mark is the next to go.
          </p>
          <button
            type="button"
            className={styles.reset}
            onClick={() => setMoves([])}
            disabled={moves.length === 0}
          >
            New game
          </button>
        </div>
      </div>
    </Page>
  );
};

export default TicTacToe;
