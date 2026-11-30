// games.js — the single list of every game shown on the site.
//
// To add a new game, copy one { ... } block below, change its values,
// and put its images in games/<id>/images/. Both pages (index.html and
// game.html) read from this list, so you never edit HTML to add a game.
//
// This is a plain script (not a module), so it just creates a global
// variable called GAMES that the other scripts can read.

const GAMES = [
	{
		// id: used in the URL (game.html?id=tower-break) and the folder name.
		id: "tower-break",
		title: "Tower Break",
		// tagline: one short line shown on the home page card.
		tagline: "Smash your way up a medieval tower, one brick at a time.",
		// description: longer text for the game's own page. Each string is one paragraph.
		description: [
			"Tower Break is a brick breaker set inside the walls of a medieval tower. Bounce the ball off your wooden paddle to knock out every brick, then climb to the next floor.",
			"Each level adds another row of bricks and makes the ball a little faster. Watch for rubies hidden in the wall: they are worth eight times as much as a normal brick.",
		],
		tags: ["Godot 4", "GDScript", "2D", "Arcade", "Pixel art"],
		status: "In development",
		controls: [
			{ keys: "← / →", action: "Move the paddle" },
			{ keys: "Esc", action: "Pause / resume" },
		],
		// cover: the big image used on the home page card and at the top of the game page.
		cover: "games/tower-break/images/menu-background.png",
		// screenshots: shown as a gallery on the game page.
		// caption is optional; wide: true makes a wide image take two columns.
		screenshots: [
			{ src: "games/tower-break/images/level-background.png", caption: "The tower wall you play in front of", wide: true },
			{ src: "games/tower-break/images/brick.png", caption: "Brick: 1 point" },
			{ src: "games/tower-break/images/ruby.png", caption: "Ruby: 8 points" },
			{ src: "games/tower-break/images/paddle.png", caption: "Wooden paddle" },
			{ src: "games/tower-break/images/ball.png", caption: "Ball" },
		],
		// playUrl: where the HTML5 (web) export of the game lives.
		// null means "no web build yet", and the page shows a placeholder.
		// After exporting from Godot to games/tower-break/web/, set this to
		// "games/tower-break/web/index.html".
		playUrl: null,
		// playSize: the game's window size, so the embedded game keeps its shape.
		playSize: { width: 1152, height: 648 },
	},
];
