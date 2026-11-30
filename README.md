# Game Portfolio

A small website that shows off my games. Plain HTML, CSS and JavaScript: no build step, nothing to install.

## Run it locally

Either double-click `index.html`, or (better, and required once a game has a web build) start the little local server:

```powershell
node serve.js
```

then open <http://localhost:8080>. Stop it with `Ctrl+C`.

## How it's organised

| File | What it does |
| --- | --- |
| `index.html` | Home page. The game cards are added by `js/home.js`. |
| `game.html` | One page for every game. `game.html?id=tower-break` shows Tower Break. |
| `js/games.js` | **The list of games.** Edit this to add or change a game. |
| `js/helpers.js` | Small functions both pages use. |
| `js/home.js` | Builds the home page cards. |
| `js/game-page.js` | Builds a game's page. |
| `css/style.css` | All the styling. Colours are variables at the top. |
| `games/<id>/` | Each game's images (and later its web build). |
| `assets/fonts/` | The Upheaval pixel font, with its readme (must stay together). |
| `serve.js` | Tiny local web server using only Node's built-in modules. |

## Adding a game

1. Make a folder `games/<your-game-id>/images/` and put a cover image and screenshots in it.
2. In `js/games.js`, copy the Tower Break `{ ... }` block, paste it after it (with a comma between), and change the values.
3. Refresh the page.

## Adding a playable web build (Godot 4)

1. In Godot: **Project > Export… > Add… > Web**. Install the export templates if Godot asks.
2. Leave **Thread Support** off. Threaded builds need special server headers that GitHub Pages can't send.
3. Export to `games/<id>/web/index.html` in this repo.
4. In `js/games.js`, set `playUrl: "games/<id>/web/index.html"` for that game.
5. Test with `node serve.js`. Web builds don't run from a double-clicked file.

## License

- **Website code** (`.html`, `.css`, `.js`, `serve.js`): MIT. See [`LICENSE`](LICENSE).
- **Art and game content** (everything in `games/`): © 2026 Bahj, all rights reserved. See [`ART-LICENSE.md`](ART-LICENSE.md).

## Credits

- Tower Break art, sprites and backgrounds: by Bahj.
- Climbproof: designed and directed by Bahj, built with AI assistance. Its build is `games/climbproof/play/index.html`, copied from the itch.io 1.0 zip.
- Climbproof fonts: Pixelify Sans and Rubik (SIL Open Font License), loaded from Google Fonts.
- Font: Upheaval TT by Brian Kent (freeware). See `assets/fonts/upheaval.txt`.
