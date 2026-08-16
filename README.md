# Catch Rob - game #

## Introduction ##
In this game the user needs to click on the Target image as quick as possible.
The Target is randomly displayed in the gameplay area and after being clicked a new Target with different coordinates appears.
The user has 30 seconds to catch as many Targets as possible. 
After the timer runs out the game ends and the result of total clicks, fastest reaction time and average reaction time is displayed in the scoreboard section.

## Tech Stack ##
- HTML5
- CSS
- Vanilla Javascript
- Tailwind
- Nextjs
- Typescript
- [react-countdown](https://www.npmjs.com/package/react-countdown) timer

## Map ##
```bash
├── _test_
│   ├── FinalScore.test.tsx
│   ├── Footer.test.tsx
│   ├── Game.test.tsx
│   ├── GameArea.test.tsx
│   ├── GameEnd.test.tsx
│   ├── GamePlay.test.tsx
│   ├── Header.test.tsx
│   ├── ActionButton.test.tsx
│   ├── HomeScreen.test.tsx
│   ├── Rules.test.tsx
│   ├── Tablo.test.tsx
│   ├── Target.test.tsx
│   └── Timer.test.tsx
├── app
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components
│   ├── FinalScore
│   ├── Footer
│   ├── Game
│   ├── GameArea
│   ├── GameEnd
│   ├── GamePlay
│   ├── Header
│   ├── HomeScreen
│   ├── Rules
│   ├── Tablo
│   ├── Target
│   ├── Timer
│   └── ActionButton
├── data
├── public
│   ├── background.jpg
│   ├── rob.png
│   └── rob_favicon.png
└── types
```