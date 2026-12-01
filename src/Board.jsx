import Square from './Square.jsx'
export default function Board({players, board, onSquareClick, winningSquares=[], gameOver=false}){
  return <div id = "board">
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