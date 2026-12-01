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
		tagline: "Smash your way out of a medieval tower, one brick at a time.",
		// description: longer text for the game's own page. Each string is one paragraph.
		description: [
			"Tower Break is a brick breaker set inside the walls of a medieval tower. Bounce the ball off your wooden paddle to knock out every brick, then climb to the next floor.",
			"Each level adds another row of bricks and makes the ball a little faster. Watch for rubies hidden in the wall: they are worth eight times as much as a normal brick.",
		],
		tags: ["Godot 4", "GDScript", "2D", "Arcade", "Pixel art"],
		// pixelArt: true keeps tiny sprites crisp when they're scaled up. Leave it out for smooth art.
		pixelArt: true,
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
	{
		id: "climbproof",
		title: "Climbproof",
		tagline: "Every floor is a trap. Build the tower they can't climb.",
		description: [
			"Climbers swarm in from both sides and scale your tower's walls to reach the beacon on top. Every floor is a trap brick that hurts whoever climbs past it: flame, ice, spikes, oil, tesla coils, bounce pads, ledge guns, poison and void.",
			"After each wave you draft one of three cards to build new bricks, level up old ones, add floors or power up a whole brick type. Find the combos: oil under flame triples fire damage, chilled climbers take double tesla damage, and ice above spikes makes climbers slip back onto them.",
			"Beat the Warlord at wave 30 to win, then keep going in endless mode. It's a single HTML file: plain JavaScript and Canvas, with every sprite drawn in code and every sound synthesized.",
		],
		// credits: optional line shown under the description.
		credits: "Designed and directed by Bahj, built with AI assistance.",
		tags: ["HTML5", "JavaScript", "Canvas", "Tower defense", "Roguelike"],
		status: "Prototype · v1.0",
		controls: [
			{ keys: "Click / tap", action: "Pick cards and choose a floor to build on" },
			{ keys: "1 / 2 / 3", action: "Pick a card" },
			{ keys: "Space", action: "Start the next wave" },
			{ keys: "Esc", action: "Cancel building" },
			{ keys: "M", action: "Mute / unmute" },
		],
		cover: "games/climbproof/images/action.png",
		// thumb: optional separate image for the home-page card. Without it, the card uses cover.
		// This one is cropped to the card's inset shape (about 2.29:1) so nothing gets cut off.
		thumb: "games/climbproof/images/thumb.png",
		// coverInset: true leaves a border around the home-page card image, like Tower Break's
		// (whose PNG already has one built in, so it doesn't need this).
		coverInset: true,
		screenshots: [
			{ src: "games/climbproof/images/action.gif", caption: "A wave in action", wide: true },
			{ src: "games/climbproof/images/draft.png", caption: "Drafting a card after a wave", wide: true },
			{ src: "games/climbproof/images/victory.png", caption: "Victory at wave 30", wide: true },
			{ src: "games/climbproof/images/itch-cover.png", caption: "Cover art" },
			{ src: "games/climbproof/images/phone-action.png", caption: "Phone layout" },
			{ src: "games/climbproof/images/phone-warning.png", caption: "New climber warning on phone" },
		],
		// links: optional buttons to other places the game lives (stores, itch.io, source code).
		links: [
			{ label: "itch.io page", url: "https://bahj.itch.io/climbproof" },
		],
		playUrl: "games/climbproof/play/index.html",
		// playEmbed: false opens the game as its own full page instead of inside this page.
		// Climbproof has its own header, help section and phone layout, so it needs the whole window.
		playEmbed: false,
		playSize: { width: 900, height: 600 },
	},
];
