import {PlayerType} from './Types.js'

export default function PlayerCards({players, turnId, isEditable, onPlayerTypeChange}) {
  //console.log(`playercards - checking PlayerType values: ${Object.values(PlayerType)}`);
  return (
    <div id="player-cards">
    {players.map(
      (player, playerId) => {
        const isMyTurn = (playerId===turnId ? ' my-turn' : '');
        const classNames=`player-card player-${playerId}${isMyTurn}`;
        return (
          <div className={classNames} key={playerId}>
            <h1>{player.glyph}</h1>
            {isEditable ?
              (
                <>
                  <select 
                    value={player.type}
                    onChange={(e) => onPlayerTypeChange(playerId, e.target.value)}
                  >
                    {Object.values(PlayerType).map((val, i) => (
                      <option key={i} value={val}>{val}</option>
                    ))}
                  </select>
                </>
              )
            :
              (
                <>
                  <br/>{player.type}
                </>
              )
            }
          </div>);
      }
    )}
    </div>
  );
}