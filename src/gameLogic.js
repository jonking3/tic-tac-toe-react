
export function makeBoard(stride) {
  return new Array(stride * stride).fill(null);
}

export function isValidPlayerId(val, numPlayers) {
  return val != null && val >= 0 && val < numPlayers;
}

export function checkGameFinished(board, stride, numPlayers) {
  //defer for much later: pass in how many in a row we are checking for
  let winningPlayerId = null;
  let lines = [];
  
  const isPlayer    = (val)  => (isValidPlayerId(val, numPlayers));
  const idx         = (r, c) => (r * stride + c);
  const at          = (idx)  => (board[idx]);
  const isBoardFull = ()     => (board.slice(0, stride * stride).every(val => isPlayer(val)));
  const logWinner   = (newWinner, line, oldWinner) => {
                                  if (!isPlayer(newWinner)) {
                                    console.log("logWinner called with no winning player.");
                                  } else if (!isPlayer(oldWinner)) {
                                    console.log(`logWinner - win detected for player ${newWinner}: squares [${line}].`);
                                  } else if (oldWinner === newWinner) {
                                    console.log(`logWinner - additional win detected for player ${newWinner}: squares [${line}].`);
                                  } else /* (oldWinner !== newWinner) */ {
                                    console.error(`logWinner - ERROR - mismatch in winning players. win detected previously for player ${oldWinner} and additional win detected for player ${newWinner}: squares [${line}]!`);
                                  }
                      };
  //Overall strategy:
  //  4 types of checks: horiz, vert, diag \, diag /
  //  check subset of each

  //CHECK 1 - horiz:
  /*
  checking 3 going right,  so only need to START check certain squares
  ┌───┬───┬───┐      ┌───┬───┬───┬───┐
  │ ● │   │   │      │ ● │ ● │   │   │
  ├───┼───┼───┤      ├───┼───┼───┼───┤
  │ ● │   │   │      │ ● │ ● │   │   │
  ├───┼───┼───┤      ├───┼───┼───┼───┤
  │ ● │   │   │      │ ● │ ● │   │   │
  └───┴───┴───┘      ├───┼───┼───┼───┤
                     │ ● │ ● │   │   │
                     └───┴───┴───┴───┘
  */
  for (let r=0; r<=stride-1; r++){        //stride = 3: {0,1,2}  // stride = 4: {0,1,2,3}
    for (let c=0; c<=stride-3; c++){      //stride = 3: {0}    // stride = 4: {0,1}
      const lineIdx = [idx(r,c),idx(r,c+1),idx(r,c+2)];
      const linePID = [at(lineIdx[0]), at(lineIdx[1]), at(lineIdx[2])];
      const playerId = linePID[0];
      //console.log(`playerId:${playerId}, lineIdx:${lineIdx}, linePID:${linePID}`);
      if (isPlayer(playerId) && playerId === linePID[1] && playerId === linePID[2]) {
        logWinner(playerId, lineIdx, winningPlayerId);  //also logs error if multi winner
        winningPlayerId = playerId;
        lines.push(lineIdx);
      }
    }
  }
  
  //CHECK 2 - vert:
  /*
  checking 3 going down,  so only need to START check certain squares
  ┌───┬───┬───┐      ┌───┬───┬───┬───┐
  │ ● │ ● │ ● │      │ ● │ ● │ ● │ ● │
  ├───┼───┼───┤      ├───┼───┼───┼───┤
  │   │   │   │      │ ● │ ● │ ● │ ● │
  ├───┼───┼───┤      ├───┼───┼───┼───┤
  │   │   │   │      │   │   │   │   │
  └───┴───┴───┘      ├───┼───┼───┼───┤
                     │   │   │   │   │
                     └───┴───┴───┴───┘
  */
  for (let r=0; r<=stride-3; r++){        //stride = 3: {0}    // stride = 4: {0,1}
    for (let c=0; c<=stride-1; c++){      //stride = 3: {0,1,2}  // stride = 4: {0,1,2,3}
      const lineIdx = [idx(r,c),idx(r+1,c),idx(r+2,c)];
      const linePID = [at(lineIdx[0]), at(lineIdx[1]), at(lineIdx[2])];
      const playerId = linePID[0];
      if (isPlayer(playerId) && playerId === linePID[1] && playerId === linePID[2]) {
        logWinner(playerId, lineIdx, winningPlayerId);  //also logs error if multi winner
        winningPlayerId = playerId;
        lines.push(lineIdx);
      }
    }
  }

  //CHECK 3 - diag \:
  /*
    checking 3 going diagonal down and right,  so only need to START check certain squares
    ┌───┬───┬───┐      ┌───┬───┬───┬───┐
    │ ● │   │   │      │ ● │ ● │   │   │
    ├───┼───┼───┤      ├───┼───┼───┼───┤
    │   │   │   │      │ ● │ ● │   │   │
    ├───┼───┼───┤      ├───┼───┼───┼───┤
    │   │   │   │      │   │   │   │   │
    └───┴───┴───┘      ├───┼───┼───┼───┤
                       │   │   │   │   │
                       └───┴───┴───┴───┘
  */
  for (let r=0; r<=stride-3; r++){        //stride = 3: {0}  // stride = 4: {0,1}
    for (let c=0; c<=stride-3; c++){      //stride = 3: {0}  // stride = 4: {0,1}
      const lineIdx = [idx(r,c),idx(r+1,c+1),idx(r+2,c+2)];
      const linePID = [at(lineIdx[0]), at(lineIdx[1]), at(lineIdx[2])];
      const playerId = linePID[0];
      if (isPlayer(playerId) && playerId === linePID[1] && playerId === linePID[2]) {
        logWinner(playerId, lineIdx, winningPlayerId);  //also logs error if multi winner
        winningPlayerId = playerId;
        lines.push(lineIdx);
      }
    }
  }
  //CHECK 4 - diag /:
  /*
    checking 3 going diagonal up and right,  so only need to START check certain squares
    ┌───┬───┬───┐      ┌───┬───┬───┬───┐
    │   │   │   │      │   │   │   │   │
    ├───┼───┼───┤      ├───┼───┼───┼───┤
    │   │   │   │      │   │   │   │   │
    ├───┼───┼───┤      ├───┼───┼───┼───┤
    │ ● │   │   │      │ ● │ ● │   │   │
    └───┴───┴───┘      ├───┼───┼───┼───┤
                       │ ● │ ● │   │   │
                       └───┴───┴───┴───┘
  */
  for (let r=2; r<=stride-1; r++){        //stride = 3: {2}  // stride = 4: {2,3}
    for (let c=0; c<= stride-3; c++){      //stride = 3: {0}  // stride = 4: {0,1}
      const lineIdx = [idx(r,c),idx(r-1,c+1),idx(r-2,c+2)];
      const linePID = [at(lineIdx[0]), at(lineIdx[1]), at(lineIdx[2])];
      const playerId = linePID[0];
      if (isPlayer(playerId) && playerId === linePID[1] && playerId === linePID[2]) {
        logWinner(playerId, lineIdx, winningPlayerId);  //also logs error if multi winner
        winningPlayerId = playerId;
        lines.push(lineIdx);
      }
    }
  }
  const result = (winningPlayerId != null ? 'win' : isBoardFull() ? 'tie' : 'playing');
  console.log(`checkGameFinished returned => result:${result}, winner:${winningPlayerId}, lines: ${lines}`);
  return {
    result: result,
    winner: winningPlayerId,
    lines: lines
  }
}

function randomFromArr(arr){
  //console.log(`randomFromArr([${arr}])`);
  //console.log(`\t should pick from 0 to ${arr.length}`);
  const rndIdx = Math.floor(Math.random() * arr.length);
  //console.log(`\t picked val ${arr[rndIdx]} (idx ${rndIdx} in the array presented)`);
  return arr[rndIdx];
}

function getBotMoveRandom(board, numPlayers){
  //console.log(`getBotMoveRandom([${board}], ${numPlayers})`);
  const validMoves = board.map((val, idx) => (isValidPlayerId(val, numPlayers, true) ? null : idx)).filter((idx)=>idx!==null);
  //console.log(`\t valid moves: ${validMoves}`);
  return randomFromArr(validMoves);
}

function getBotMoveStrategic(board, numPlayers, playerIdToMove){
  //console.log(`getBotMoveStrategic([${board}], ${numPlayers}, ${playerIdToMove})`);
  //TODO
  
  //more brute force
  //2 in a row me -> win
  //any 2 in a row them -> block, prioritize something
  //1 in a row 
  return getBotMoveRandom(board, numPlayers);
}

export function getBotMove(board, numPlayers, playerIdToMove, moveRandom){
  //console.log(`getBotMove([${board}], ${numPlayers}, ${playerIdToMove}, ${moveRandom})`);
  return moveRandom ? getBotMoveRandom(board, numPlayers) : getBotMoveStrategic(board, numPlayers, playerIdToMove);
}



