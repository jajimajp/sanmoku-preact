import { useState } from 'https://esm.sh/preact/hooks';

const lines = [
  [[0, 0], [0, 1], [0, 2]],
  [[1, 0], [1, 1], [1, 2]],
  [[2, 0], [2, 1], [2, 2]],

  [[0, 0], [1, 0], [2, 0]],
  [[0, 1], [1, 1], [2, 1]],
  [[0, 2], [1, 2], [2, 2]],

  [[0, 0], [1, 1], [2, 2]],
  [[0, 2], [1, 1], [2, 0]],
];

/**
 * @param {number[][]} board
 * @param {[number, number]} point
 */
function getSquare(board, point) {
  return board[point[0]][point[1]];
}

function hasEmptySquare(board) {
  for (const row of board) {
    for (const col of row) {
      if (col === undefined) {
        return true;
      }
    }
  }

  return false;
}

const Player = Object.freeze({
  O: "o",
  X: "x",
});

// returns undefined if the game is not finished.
function getWinner(board) {
  for (const player of Object.values(Player)) {
    for (const line of lines) {
      const s0 = getSquare(board, line[0]);
      const s1 = getSquare(board, line[1]);
      const s2 = getSquare(board, line[2]);
      if (s0 === player && s0 === s1 && s0 === s2) {
        return player;
      }
    }
  }
  return undefined;
}

export function useGame() {
  const [gameState, setGameState] = useState({
    turn: Player.O,
    board: [
      [undefined, undefined, undefined],
      [undefined, undefined, undefined],
      [undefined, undefined, undefined],
    ],
  });
  const { turn, board } = gameState;
  const winner = getWinner(board);
  const isFinished =
    (winner !== undefined) || !hasEmptySquare(board);

  /** @param {[number, number]} point */
  const mark = (point) => {
    if (isFinished) {
      return;
    }
    if (getSquare(board, point) !== undefined) {
      return;
    }

    setGameState(({ turn, board }) => {
      const newBoard = board.map((row) => [...row]);
      newBoard[point[0]][point[1]] = turn;
      return {
        turn: (turn === Player.O) ? Player.X : Player.O,
        board: newBoard,
      };
    });
  }

  return { turn, board, isFinished, winner, mark };
}
