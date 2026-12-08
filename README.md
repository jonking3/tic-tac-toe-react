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
  - ...
  - in an infinite board, where you need 3 to connect, first move has 4 directions to win x 3 winning lines in each direction. second player can never play to win and can't even block enough so should always lose. 3 players can block each other forever

## TODOS (first is ~next priority)
*TODO: AI usage section
* code cleanup
* simplification of win-checker (could be 4 calls with paramaters for search bounds and direction: -,|,/,\)
* make computer go next automatically. they do for all the moves but not at the start of a new game Potentially on variable change (currentPlayerId or gamestate - then if PLAYING and currentPlayer a bot, do the move or a timer or something). Right now I only want players to change while not playing, but it could still be in the dependency array and I don't think it would hurt anything.
  - maybe make computer go next on delay/timer/whatever JS or react has for this -- after state change (this may introduce complexity that requires locking, not sure how this works with react refreshes)
* remove flicker in initial render - I looked into multiple ways to maybe do it
  - (NO) ~module level in App.jsx and get called before the first render (feels wrong and easy to miss)
  - (NO) in something called useLayoutEffect ([react doc for this](https://react.dev/reference/react/useLayoutEffect) recommends not doing this unless you really have to)
  - (NO, LEGACY) in ComponentDidMount, if App were a class instead of a function (old style, so don't)
  - (YES) as a direct style application when rendering board.
* NOTE: --squares-per-side is a variable of 'root:' right now. probably move to board since that is what it is for
* learn React Lifecycle actually
* rename stride -> squaresPerSide (JS side; CSS already uses --squares-per-side) - MAYBE - might not be needed
* squares (at least in 4x4 game get slightly taller when marked +7px? I also thought they were supposed to be squares!?) -- TODO, look at square css styling + my relative sizing charts in App.css
* reorganize/reorder css in a logical order
* make action block (bottom) look nice.
* use TextLine in PlayerCards?
* stats variables - define, update, render
* new game options and navigation to it or always show
  - maybe make player options visible during a game too?
    - change number of players > new game
    - change board size > new game
* strategic mode - win > block (prevent win in 1) > win in 2 > block (prevent win in 2). More exhaustive, especially to generalize to 3 players. Much easier for 2.
* (future project idea) sometime to make a state transition matrix that we can render and visualize the tree of possibilities clustered by winning/losing/tie at optimal play, further divided by number of ways to win for the active player.
* finish relative sizing so that EVERYTHING resizes relative to each other.
* code a const/state WIN_LENGTH in case we want to change it eventually

## DONE (first is most recent)
* make computer go next automatically
* fixed the bot move cascade (bug: didn't pass in the new board)
* new game - change player type (if bot, > shows the ~bot go~ button OR auto go once we decide to do that) // this could also push a new game for simplicity / standardization of user experience
* merge setup and GAME_OVER (only need one state for that)
* render from --squares-per-side
* set css variable from stride/--squares-per-side
* css-variable for the columns/rows so we can change the board size
* make title block (top)
* disable hover-state after game is over. maybe have a .gameover class that gets passed in instead of the empty variants when the square is null
* research relative sizing better - with the goal to move towards completely relative sizing
* highlight winning squares at game over
* after a game
  - if a player wins, the starting player is the one after the winner (the loser in a 2 player game). If player A wins, player B goes first next time
  - if it is a tie, the starting player progresses. So if game 1 is a tie and A went first in game 1, B goes first in game 2.
* add button to transition from ~ game_over state to playing
* add button to make computer go (conditional render if current player is computer)
* make it render basic player cards, starting with certain parameters
  - mode=playing, 2 players, human human

## Commands (from package.json):
```
npm install       # first time install
npm run dev       # dev server + hot reload -> http://localhost:5173
npm run build     # production bundle -> dist/
npm run preview   # serve the built dist/ locally to check it
npm run lint      # oxlint
```

## Notes / TO EXPLORE

*  Layout is (approaching) complete relative / fluid sizing
  - screen with specific aspect ratio spec'ed out in `#container` with, everything below it (trying to be) in `cqmin`/`fr`/etc.
  - if this gets too much text, this might be a poor choice. also may be non-ideal compared to standard patterns of design
  - '1fr' was my original sizing which becomes 'minmax(auto, 1fr)', but that has a minimum size. I'm currently using 'minmax(0, _fr)' to keep it relative but worth considering later.
  - textLine font sizes are manually set with weights
  - small text might need a minimum size. ex: author line is really small
  - modern design probably would consider a drawer / menu that slides out or is on a separate page for the settings.
* Difficult Edges
  - I am actively learning CSS Layout. It does not feel intuitive. TODO more learning
  - React paradigm of prop drilling goes a little bit against some of my intuition of passing objects/pointers/references around. I am used to tracking state and state transitions in robotics. Even my UIs had tiered state machines. This is probably better for abstraction and isolation of state from the UI. TODO more architecture experimentations