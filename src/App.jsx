import { useState, useEffect } from 'react'
import './App.css'
import Board from './Board.jsx'
import {checkGameFinished, getBotMove} from './gameLogic.js'
import PlayerCards from './PlayerCards.jsx'

//constants/enums
const GameState = {
  NEWGAME: 'New Game Setup',
  PLAYING: 'Playing',
  GAMEOVER: 'Game Over'
};
const PlayerType = {
  HUMAN: 'human',
  RANDOM: 'computer-random',
  STRATEGIC: 'computer-strategic'
};

//initial state
const STRIDE_MIN = 3;
const STRIDE_MAX = 10;
const INITIAL_STRIDE = 4;
const INITIAL_STATE = {
  gameState: GameState.PLAYING,
  numPlayers: 3,
  players: [
    { type: PlayerType.HUMAN, glyph: "X" },
    { type: PlayerType.HUMAN, glyph:"O" },
    { type: PlayerType.HUMAN, glyph: "△" }],
  board: new Array(INITIAL_STRIDE*INITIAL_STRIDE).fill(null),
  stride: INITIAL_STRIDE,
  currPlayerId: 0,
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
  const [currPlayerId, setCurrPlayerId] = useState(INITIAL_STATE.currPlayerId);
  const [startingPlayerId, setStartingPlayerId] = useState(0);
  const [lastGameWinnerId, setLastGameWinnerId] = useState(null);
  const [winningSquares, setWinningSquares] = useState([]);
  
  console.log(`App(): stride = ${stride}, board.length = ${board.length}`);
  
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
    setBoard(new Array(stride*stride).fill(null));
    console.log(`newGame(): stride = ${stride}, board.length = ${board.length}`);
    
    //set next player for next game (both currPlayerId and currPlayerId)
    const lastPlayer = (result.result === 'win') ? result.winner : startingPlayerId;
    const nextPlayerId = (lastPlayer+1)%numPlayers;
    setStartingPlayerId(nextPlayerId);
    setCurrPlayerId(nextPlayerId);      //when not playing, switching player is safe
    setWinningSquares([]);
    setGameState(GameState.PLAYING);  //must be last (once it switches to playing, all the state variables are live)
  }
  
  function doBotMove(){
    const pid = currPlayerId;
    const player = players[pid]
    console.log("hi");
    if (gameState !== GameState.PLAYING) {return;}
    if (player.type === PlayerType.HUMAN) {return;}

    const idx = getBotMove(board, numPlayers, pid, player.type === PlayerType.RANDOM);
    console.log(`Player ID ${pid} Type ${player.type} Glyph ${player.glyph} chose to move in square idx ${idx}`);
    doMove(pid, idx);
  }
  
  function doMove(playerId, boardIdx){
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
      
      setGameState(GameState.GAMEOVER);
    } else  {
      //set next player for next move
      const nextPlayerId = (playerId+1)%numPlayers
      setCurrPlayerId(nextPlayerId);
      if (players[nextPlayerId].type !== PlayerType.HUMAN) {
        doBotMove(board, nextPlayerId); 
      }
    }
  }
  
  function handleSquareClick(i) {
    const pid = currPlayerId;
    
    if (gameState !== GameState.PLAYING) return;
    if (players[pid]?.type !== PlayerType.HUMAN) {doBotMove(); return;} //{return;}
    if (board[i] !== null) return;
    
    doMove(pid, i);
  }
  
  const activePlayers = players.slice(0,numPlayers);
  const extraInfo = (gameState === GameState.PLAYING) ? `${players[currPlayerId].glyph}'s turn` : (lastGameWinnerId == null) ? 'TIE' : `${players[lastGameWinnerId].glyph} WINS!`;
  const title = `Tic Tac Toe - ${gameState} - ${extraInfo}`;
  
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
        <PlayerCards players={activePlayers} turnId={currPlayerId} />
        <div className="gap"></div>
        <div id="actions-bar">
        {(gameState === GameState.GAMEOVER) && 
          <button onClick={newGame}>New Game</button>
        }
        {(gameState === GameState.PLAYING && players[currPlayerId].type !== PlayerType.HUMAN) &&
          <button onClick={doBotMove}>Computer GO</button>}
        </div>
      </div>
    </>
  )
 
}

export default App
