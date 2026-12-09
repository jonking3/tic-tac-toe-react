import Square from './Square.jsx'
export default function Board({board, stride, players, winningSquares=[], gameOver=false, onSquareClick}){
  return <div id = "board" style={{"--squares-per-side": cleanStride(stride)}}>
        {
          board.map((playerId, idx)=>
            {
              const isValidPlayer = (playerId != null && playerId >= 0 && playerId < players.length);
              return (<Square
                key={idx}
                glyph={isValidPlayer ? players[playerId].glyph : null}
                playerId={isValidPlayer ? playerId : null}
                onClick={isValidPlayer ? null : () => onSquareClick(idx)}
                highlight={winningSquares != null && winningSquares.includes(idx)}
                gameOver={gameOver}
              />);
            }
          )
        }
      </div>
}

const STRIDE_MIN = 3;
const STRIDE_MAX = 10;

function cleanStride(stride) {
  const nextStride = (stride == null ? STRIDE_MIN : Math.min(Math.max(stride, STRIDE_MIN), STRIDE_MAX));
  //console.log(`stride: ${stride} -> nextStride: ${nextStride}`);
  return nextStride;
}
