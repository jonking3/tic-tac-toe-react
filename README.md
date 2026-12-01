# TIC TAC TOE - REACT
Tic-tac-toe with variable board size and 2-3 players (human or computer). Built to learn React and CSS.

## Decisions
* built a visual raw html and css - to learn some html/css
* used vite > React > Javascript (no React compiler - that does extra stuff I don't want right now) > Oxlint
* wrote the css mostly generically to try to make it resize to try out different board sizes and numbers of players
* hypothesis (optimal draw):
  - 2 player, 3x3 board = draw
  - 2 player, 4x4 board = first player win
  - 3 player, 4x4 board = draw
  -
  - in an infinite board, where you need 3 to connect, first move has 4 directions to win x 3 winning lines in each direction. second player can never play to win and can't even block enough so should always lose. 3 players can block each other forever

## TODOS
* disable hover-state after game is over. maybe have a .gameover class that gets passed in instead of the empty variants when the square is null
* merge new game/game over states 
* merge setup and GAME_OVER (only need one state for that)
* make title block (top) and action block (bottom) look nice
* css-variable for the columns/rows so we can change the board size
* make computer go next automatically. Potentially on variable change (player pointer - contract would be state completely updated before change pointer; while game state = playing. ensure state set to gameover before moving player pointer also - should only change at the start of the next game.)
  - maybe make computer go next on delay/timer after state change (this may introduce complexity that requires locking, not sure how this works with react refreshes)
* new game options and navigation to it or always show
  - maybe make player options visible during a game too?
    - change number of players > new game
    - change board size > new game
    - change player type (if bot, > shows the ~bot go~ button OR auto go once we decide to do that) // this could also push a new game for simplicity / standardization of user experience
* strategic mode - win > block (prevent win in 1) > win in 2 > block (prevent win in 2). More exhaustive, especially to generalize to 3 players. Much easier for 2.
* (future project idea) sometime to make a state transition matrix that we can render and visualize the tree of possibilities clustered by winning/losing/tie at optimal play, further divided by number of ways to win for the active player.

## DONE
* make it render basic player cards, starting with certain parameters
  - mode=playing, 2 players, human human
* add button to make computer go (conditional render if current player is computer)
* add button to transition from ~ game_over state to playing
* after a game
  - if a player wins, the starting player is the one after the winner (the loser in a 2 player game). If player A wins, player B goes first next time
  - if it is a tie, the starting player progresses. So if game 1 is a tie and A went first in game 1, B goes first in game 2.
* highlight winning squares at game over


## Commands (from package.json):
```
npm install       # first time install
npm run dev       # dev server + hot reload -> http://localhost:5173
npm run build     # production bundle -> dist/
npm run preview   # serve the built dist/ locally to check it
npm run lint      # oxlint
```