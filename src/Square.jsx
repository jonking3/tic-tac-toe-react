export default function Square({glyph=null, playerId=null, onClick=null, highlight=false}){
  const className = 'square' + ((playerId == null || playerId < 0) ? '' : ` player-${playerId}`) + ((highlight) ? ' highlight' : '');
return <div className={className} onClick={onClick}>{glyph ?? ''}</div>;
}