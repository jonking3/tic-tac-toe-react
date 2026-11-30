export default function Square({glyph=null, playerId=null, onClick=null}){
  const className = (playerId == null || playerId < 0) ? 'square' : `square player-${playerId}`;
return <div className={className} onClick={onClick}>{glyph ?? ''}</div>;
}