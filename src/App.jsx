import { useState, useEffect } from 'react'
import './App.css'
import Board from './Board.jsx'
import PlayerCards from './PlayerCards.jsx'
import {checkGameFinished, getBotMove} from './gameLogic.js'
import {GameState, PlayerType} from './Types.js'

//initial state
const STRIDE_MIN = 3;
const STRIDE_MAX = 10;
const INITIAL_STRIDE = 4;
const INITIAL_STATE = {
  gameState: GameState.IDLE,
  numPlayers: 3,
  players: [  //HUMAN, RANDOM, STRATEGIC
    { type: PlayerType.RANDOM, glyph: "X" },
    { type: PlayerType.RANDOM, glyph:"O" },
    { type: PlayerType.RANDOM, glyph: "△" }],
  board: new Array(INITIAL_STRIDE*INITIAL_STRIDE).fill(null),
  stride: INITIAL_STRIDE,
  currentPlayerId: 0,
}

function TextLine({text, flex=1}){
  return (<div className="text-line" style={{flex}}><span>{text}</span></div>); 
}

function App() {
  const [gameState, setGameState] = useState(INITIAL_STATE.gameState);
  const [numPlayers, setNumPlayers] = useState(INITIAL_STATE.numPlayers);
  const [players, setPlayers] = useState(INITIAL_STATE.players);
  const [stride, setStride] = useState(INITIAL_STATE.stride);
  const [board, setBoard] = useState(INITIAL_STATE.board);
  const [currentPlayerId, setCurrentPlayerId] = useState(INITIAL_STATE.currentPlayerId);
  const [startingPlayerId, setStartingPlayerId] = useState(0);
  const [lastGameWinnerId, setLastGameWinnerId] = useState(null);
  const [winningSquares, setWinningSquares] = useState([]);
  
  console.log(`App(): stride = ${stride}, board.length = ${board.length}`);
  
  //update css-var when the stride changes
  useEffect(() => {    
    const cleanStride = Math.min(Math.max(stride, STRIDE_MIN), STRIDE_MAX);
    root.style.setProperty('--squares-per-side', cleanStride);
    if (stride !== cleanStride){
      console.log(`useEffect when start and when stride set: stride = ${stride}, stride changed to ${cleanStride}, board.length = ${board.length}`);
      setStride(cleanStride);
    } else {
      console.log(`useEffect when start and when stride set: stride = ${stride}, board.length = ${board.length}`);    
    }
  }, [stride]);
  
  function newGame(){
    const result = checkGameFinished(board, stride, numPlayers);
    const nextBoard = new Array(stride*stride).fill(null)
    setBoard(nextBoard);
    console.log(`newGame(): stride = ${stride}, board.length = ${board.length}`);
    
    //set next player for next game (both startingPlayerId and currentPlayerId) - at the start, lines is [] so don't move to the next player. (for the first game start on X - could use a game counter or reading from the stats when implemented)
    const lastPlayerId = (result.result === 'win') ? result.winner : startingPlayerId;
    const nextPlayerId = (result.lines == null || result.lines.length === 0) ? lastPlayerId : (lastPlayerId+1)%numPlayers;
    setStartingPlayerId(nextPlayerId);
    setCurrentPlayerId(nextPlayerId);  //when not playing, switching player is safe
    setWinningSquares([]);
    setGameState(GameState.PLAYING);   //must be last (once it switches to playing, all the state variables are live next time around) --NOTE: I think this is wrong because state updates happen after this all resolves
    
    const autoMoveAtStartOfGameBecauseNextPlayerIsABot = (players[nextPlayerId].type !== PlayerType.HUMAN);
    console.log(`NEW GAME {lastPlayerId: ${lastPlayerId}, nextPlayerId: ${nextPlayerId}, autoMoveForBot: ${autoMoveAtStartOfGameBecauseNextPlayerIsABot}}`);
    
    //do initial move - NEVER fires the state is still IDLE, I think
    if (autoMoveAtStartOfGameBecauseNextPlayerIsABot) {
      doBotMove(nextBoard, nextPlayerId); 
    }
  }
  function doCurrentBotMove(){
    doBotMove(board, currentPlayerId); //protected in there
  }
  function doBotMove(board, playerId){
    const player = players[playerId]
    if (gameState !== GameState.PLAYING) {return;}
    if (player.type === PlayerType.HUMAN) {return;}

    const idx = getBotMove(board, numPlayers, playerId, player.type === PlayerType.RANDOM);
    console.log(`Player ID ${playerId} Type ${player.type} Glyph ${player.glyph} chose to move in square idx ${idx}`);
    doMove(board, playerId, idx);
  }
  
  function doMove(board, playerId, boardIdx){
    const next = board.map((val,i)=>i===boardIdx?playerId:val);
    setBoard(next);
    const result = checkGameFinished(next, stride, numPlayers);   //ONE PLACE TO CHECK GAME FINISHED
    //{result: 'win' || 'tie' || 'playing', winner, lines}
    if(result.result === 'win' || result.result === 'tie') {
      setLastGameWinnerId(result.winner);
      const tempWinningSquares = result.lines.flat();
      console.log(`winning squares: ${tempWinningSquares}`);
      setWinningSquares(tempWinningSquares);
      //TODO - update stats
      
      setGameState(GameState.IDLE);
    } else  {
      //set next player for next move
      const nextPlayerId = (playerId+1)%numPlayers
      setCurrentPlayerId(nextPlayerId);
      if (players[nextPlayerId].type !== PlayerType.HUMAN) {
        doBotMove(next, nextPlayerId); 
      }
    }
  }
  
  function handleSquareClick(i) {
    const pid = currentPlayerId;
    
    if (gameState !== GameState.PLAYING) return;
    if (players[pid]?.type !== PlayerType.HUMAN) {doCurrentBotMove(); return;} //{return;}
    if (board[i] !== null) return;
    
    doMove(board, pid, i);
  }
  
  function handlePlayerTypeChange(playerId, playerType){
    console.log(`handlePlayerTypeChange - playerId: ${playerId}, playerType: ${playerType}, gameState: ${gameState}`);
    if (gameState === GameState.PLAYING) return;
    const nextPlayers = players.map((val, i) => i === playerId ? {...val, type: playerType} : val);
    setPlayers(nextPlayers);
  }
  
  const activePlayers = players.slice(0,numPlayers);
  const extraInfo = (gameState === GameState.PLAYING) ?`${players[currentPlayerId].glyph}'s turn` : 
  (winningSquares == null || winningSquares.length === 0) ? 'READY TO PLAY' :
  (lastGameWinnerId == null) ? 'TIE' : `${players[lastGameWinnerId].glyph} WINS!`;
  //const title = `Tic Tac Toe - ${gameState} - ${extraInfo}`;
  
  return (
    activePlayers && activePlayers.length> 0 &&
    <>
      <div id="container">
        <div id = "header">
          <TextLine flex={3} text="Tic Tac Toe"/>
          <TextLine flex={0.8} text="by J.King"/>
          <TextLine flex={0.8} text={gameState}/>
          <TextLine flex={1} text={extraInfo}/>
        </div>
        <div className="gap"></div>
        <Board players={activePlayers} board={board} onSquareClick={handleSquareClick} winningSquares={winningSquares} gameOver={gameState !== GameState.PLAYING}/>
        <div className="gap"></div>
        <PlayerCards players={activePlayers} turnId={currentPlayerId} isEditable={gameState !== GameState.PLAYING} onPlayerTypeChange={handlePlayerTypeChange}/>
        <div className="gap"></div>
        <div id="actions-bar">
        {(gameState !== GameState.PLAYING) && 
          <button onClick={newGame}>New Game</button>
        }
        {(gameState === GameState.PLAYING && players[currentPlayerId].type !== PlayerType.HUMAN) &&
          <button onClick={doCurrentBotMove}>Computer GO</button>}
        </div>
      </div>
    </>
  )
 
}

export default App
