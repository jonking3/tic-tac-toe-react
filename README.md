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
* (done) make it render basic player cards, starting with certain parameters
  - mode=playing, 2 players, human human
* (done) update the plan
* (done) add button to make computer go (conditional render if current player is computer) - DONE
* (sorta done) new game/game over states + button to transition - TODO - merge setup and GAME_OVER (only need one state for that)
* commit
* make computer go next automatically. Potentially on variable change (player pointer - contract would be state completely updated before change pointer; while game state = playing. ensure state set to gameover before moving player pointer also - should only change at the start of the next game - or could get moved so loser goes first.)
* maybe make computer go next on delay/timer after state change
* new game options and navigation to this
* css-variable for the columns/rows so we can change the board size
* strategic mode - win > block (prevent win in 1) > win in 2 > block (prevent win in 2). More exhaustive, especially to generalize to 3 players. Much easier for 2.
* idea sometime to make a state transition matrix that we can render and visualize the tree of possibilities clustered by winning/losing/tie at optimal play, further divided by number of ways to win for the active player.


## Commands (from package.json):
```
npm install       # first time install
npm run dev       # dev server + hot reload -> http://localhost:5173
npm run build     # production bundle -> dist/
npm run preview   # serve the built dist/ locally to check it
npm run lint      # oxlint
```