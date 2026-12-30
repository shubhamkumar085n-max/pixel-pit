# Pixel Pit

[Play the arcade](https://pixel-pit-nine.vercel.app/) in a desktop or mobile browser.

![Shadow Chase rooftop scene](public/sky.webp)

Pixel Pit is a collection of six games built with HTML, CSS, JavaScript and the Canvas API. Favorites and personal records stay in your browser.

| Game | Goal | Keyboard controls |
| --- | --- | --- |
| Shadow Chase | Jump over spikes and collect coins | Space or ↑ to jump, twice for a double jump |
| Skybound | Fly between floating islands and collect seven crystals | A and D to turn, W and S for speed |
| Hollow Pines | Find five flames and return to camp | WASD or arrow keys to move and aim |
| Mech Clash | Knock out a friend on the same device | Blue uses A, D and F. Red uses ←, → and / |
| Duck Launch | Land the duck in the lifebuoy | Arrows to adjust angle and power, Space to fire |
| Echo Orbit | Coordinate with two echoes to light three pads | WASD or arrow keys |

Press **P** to pause and **R** to restart. On a touchscreen, follow the controls shown for each game.

## Run locally

Open `public/index.html` in a modern browser. The games need no build step or API keys.

To serve the arcade locally with Python 3, run `python -m http.server 8000 --directory public` from the repository root and visit [localhost](http://localhost:8000).

## Project files

- `public/arcade.js` handles the menu, input, game sessions and browser storage.
- `public/games.js` contains all six games and their drawing routines.
- `public/style.css` controls the responsive layout.
- `public/` also holds the HTML, icon and artwork. Use this folder as the static hosting directory.

## Tests

Run `node build/simulation.cjs` for the game simulations. For browser checks, install Google Chrome and Playwright with `npm install --no-save playwright`, then run `node build/check.cjs`. The browser checks save screenshots in `build/`.
