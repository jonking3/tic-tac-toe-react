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
  - Also then get rid of the bot-go button which is currently a fallback
  - maybe make computer go next on delay/timer/whatever JS or react has for this -- after state change (this may introduce complexity that requires locking, not sure how this works with react refreshes)
* learn React Lifecycle actually
* make action block (bottom) look nice.
   - new game button - better style or user design
   - more new game options
     - change number of players > new game
     - change board size > new game
   - design thoughts: maybe make player options visible during a game too?
* use TextLine in PlayerCards?
* stats variables - define, update, render
* strategic mode - win > block (prevent win in 1) > win in 2 > block (prevent win in 2). More exhaustive, especially to generalize to 3 players. Much easier for 2.
* (future project idea) sometime to make a state transition matrix that we can render and visualize the tree of possibilities clustered by winning/losing/tie at optimal play, further divided by number of ways to win for the active player.
* finish relative sizing so that EVERYTHING resizes relative to each other.
* code a const/state WIN_LENGTH in case we want to change it eventually
* reorganize/reorder/block-out css in a logical order

## Open for the pairing interview
TODOs that I'm now leaving unfinished on purpose. ~small to large. I'd be happy with any of them.

* [react] auto-move when a new game starts on a bot — works during play, but the first move needs 1 extra click of a manual bot-go button. `useEffect` on current player + game state. I'd also like to put the move on a timer (new for me) so we can watch moves happen, and eventually a slider (new for me) for the delay.
* [refactor] win-checker simplification — `checkGameFinished` is 4 very similar code blocks (loops that scan different directions) that could use one utility function with a direction vector: horizontal `(0,+1)`, vertical `(+1,0)`, diagonal-down-right `(+1,+1)`, `diagonal-up-right (-1,+1)`. (NOTE: also need the locations to loop through parameterized or write skip conditions if analyzing out of bounds indexes.) Collapsing them also allows win length to be a parameter instead of a hardcoded 3 in the algorithms.
  - verification: (keeping winlength 3) 3x3 board has {3x1 vert + 3x1 horiz + 2x1x1 diag = 8 lines}; 4x4 board has {4x2 vert + 4x2 horiz + 2x2x2 diag = 24 lines}. We can generalize the test if we ever need more than that or winlength-4.
* [ui] settings UI for board size and player count — ui components + react state. save the boardSize and players for the next game and apply at the start of new game.
* [algorithms] `getBotMoveStrategic` — a stub in `gameLogic.js`that currently falls back to random; prioritization notes are in the comments. A win/block/else-random version is plausible (if we do the win-checker simplification refactor first), since both want the same line info. The full version (scoring, search, reinforcement-learned, etc) is a bigger conversation than a session.

## DONE (first is most recent)
* Fixed square resizing bug by changing the board's rows and columns from `1fr` (shorthand for `minmax(auto, 1fr)`) to `minmax(0, 1fr)` so tracks use `0` instead of `auto` for the minimum size (`repeat(var(--squares-per-side), 1fr)` -> `repeat(var(--squares-per-side), minmax(0, 1fr))`).
* moved --squares-per-side to board + as inline style. this removed the initial flicker
* made computer go next automatically (scope: after human turn, still TODO on new game)
* fixed the bot move cascade (bug: didn't pass in the new board)
* on new game - allow change player type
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
  
## AI usage
All code here was written by me. I used Claude Code as a tutor and reviewer:

* CSS layout concepts — grid track sizing, minmax, flex axes, registering and referencing containers, relative sizing/units
* React concepts — props, deriving values in render, useEffect, dependency arrays
* Reorienting my instincts — I come from robotics and tracked state in tiered state machines with MVC at the top, so one-way data flow and prop drilling were the hardest adjustment !!
* Debugging — I ran the app and pasted errors in; Claude only ever read source and lint output (it used stricter linting than me) - I pushed it to discuss what I should think about as opposed to what to fix
