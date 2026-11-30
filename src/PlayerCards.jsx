export default function PlayerCards({players, turnId}) {
  return (
    <div id="player-cards">
    {players.map(
      (player, id) => {
        const isMyTurn = (id===turnId ? ' my-turn' : '');
        const classNames=`player-card player-${id}${isMyTurn}`;
        return (<div className={classNames} key={id}>
            <h1>{player.glyph}</h1>
            <br/>{player.type}
          </div>);
      }
    )}
    </div>
  );
}