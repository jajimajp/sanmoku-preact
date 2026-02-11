import { h, render, Fragment } from 'https://esm.sh/preact';
import htm from 'https://esm.sh/htm';
import { useGame } from './game.js';

const html = htm.bind(h);

function App(props) {
  return html`
    <${Fragment}>
      <h1>三目並べ</h1>
      <${Board} />
    <//>
  `;
}


function Board() {
  const {
    turn, board, isFinished, winner, mark
  } = useGame();

  return html`
    <${Fragment}>
      <div class="statusline">
        ${!isFinished && html`<span>${turn} の番</span>`}
        ${winner !== undefined &&
            html`<span>${winner} の勝ち</span>`}
        ${isFinished && winner === undefined &&
            html`<span>終了</span>`}
      </div>
      <table>
        <tbody>
          ${board.map((row, rowIdx) => html`
            <tr key=${rowIdx}>
            ${row.map((col, colIdx) => html`
              <td
                key=${colIdx}
                onClick=${() => mark([rowIdx, colIdx])}
              >
                ${col === "o" && html`<${O} />`}
                ${col === "x" && html`<${X} />`}
                ${col === undefined && html`
                  <svg viewBox="0 0 100 100" role="img">
                  </svg>
                `}
              </td>
            `)}
            </tr>
          `)}
        </tbody>
      </table>
    <//>
  `;
}

function O() {
  return html`
    <svg viewBox="0 0 100 100" role="img">
      <circle
        cx="50" cy="50" r="35"
        stroke="#b13bff"
        stroke-width="12"
        fill="none"
      />
    </svg>
  `;
}

function X() {
  return html`
    <svg viewBox="0 0 100 100" role="img">
      <line x1="20" y1="20"
            x2="80" y2="80"
            stroke="#ffcc00"
            stroke-width="12" />
      <line x1="20" y1="80"
            x2="80" y2="20"
            stroke="#ffcc00"
            stroke-width="12" />
    </svg>
  `;
}

render(
  html`<${App} />`,
  document.body
);

