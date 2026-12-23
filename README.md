# Game Over

A games browser: pick a category, browse free-to-play titles and open any of them for details.

**Live demo:** https://game-over-opal.vercel.app

## Features

- Category navigation loaded from the API
- Game cards with image, genre and platform
- Detail view for a single game
- Loading state while each category request runs

## Tech

HTML, CSS, JavaScript ES modules, Bootstrap 5. Data from the [Free-To-Play Games Database](https://rapidapi.com/digiwalls/api/free-to-play-games-database) on RapidAPI.

## Run locally

Open `index.html` with a local server, or use the Live Server extension in VS Code.

The API needs a RapidAPI key. Put your own key in the request headers in `js/home.module.js`.

## Structure

```
js/main.js             entry point
js/home.module.js      category and game fetching
js/detailes.module.js  single game view
js/ui.module.js        rendering helpers
```
