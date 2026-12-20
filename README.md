# JavaScript Pomodoro Timer

A simple Pomodoro timer built with plain HTML, CSS and JavaScript. No frameworks, no build step.

## Features
- 25-minute focus sessions, 5-minute short breaks and 15-minute long breaks
- Start, pause and reset controls
- After every 4th focus session the timer suggests a long break
- Counts completed focus sessions (kept in memory, resets when the page reloads)
- Shows the remaining time in the browser tab title
- Responsive layout

## How to run
Open index.html in any modern browser. No installation needed.

## Files
- index.html: the page
- style.css: the layout and colours
- app.js: the timer logic (formatTime and nextMode are plain functions that can be tested with Node)

## Notes
There is no alarm sound yet and the timer pauses accuracy depends on the browser keeping the tab active. Possible next steps: a sound, a notification and saved settings.
