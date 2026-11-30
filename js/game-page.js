// game-page.js — fills game.html with one game's details.

const page = document.getElementById("game-page");

// Read "?id=tower-break" from the address bar.
// URLSearchParams is a built-in browser helper for reading those ?key=value parts.
const id = new URLSearchParams(window.location.search).get("id");

// Look through GAMES (from js/games.js) for the one whose id matches.
// .find() returns the first match, or undefined if there is none.
const game = GAMES.find((g) => g.id === id);

if (game) {
	showGame(game);
} else {
	// Someone typed a wrong id, or opened game.html with no id at all.
	document.title = "Game not found | My Games";
	page.appendChild(makeElement("h1", "Game not found"));
	const back = makeElement("a", "See all games");
	back.href = "index.html";
	page.appendChild(back);
}

function showGame(game) {
	// Text in the browser tab.
	document.title = game.title + " | My Games";

	// --- Hero: cover image with the title on top of it ---
	const hero = makeElement("section");
	hero.className = "hero";
	const cover = makeElement("img");
	if (game.pixelArt) {
		cover.className = "pixel-art";
	}
	cover.src = game.cover;
	cover.alt = "";  // empty alt = decorative image; the title next to it already says what it is
	hero.appendChild(cover);
	const heroText = makeElement("div");
	heroText.className = "hero-text";
	heroText.appendChild(makeElement("h1", game.title));
	heroText.appendChild(makeElement("p", game.tagline));
	hero.appendChild(heroText);
	page.appendChild(hero);

	// --- Status + tags ---
	const meta = makeElement("div");
	meta.className = "game-meta";
	const status = makeElement("span", game.status);
	status.className = "status";
	meta.appendChild(status);
	meta.appendChild(makeTagList(game.tags));
	page.appendChild(meta);

	// --- Play in browser (or a placeholder until there's a web build) ---
	page.appendChild(makePlaySection(game));

	// --- Links to the game elsewhere (itch.io, stores, source code) ---
	// "game.links &&" skips this for games that don't have a links list at all.
	if (game.links && game.links.length > 0) {
		const links = makeElement("div");
		links.className = "game-links";
		for (const item of game.links) {
			const a = makeElement("a", item.label + " ↗");  // ↗ hints that it leaves this site
			a.href = item.url;
			a.target = "_blank";   // open in a new tab so your site stays open
			a.rel = "noopener";    // security: the new tab can't control this page
			links.appendChild(a);
		}
		page.appendChild(links);
	}

	// --- About: one <p> per paragraph in the description list ---
	const about = makeElement("section");
	about.appendChild(makeElement("h2", "About"));
	for (const paragraph of game.description) {
		about.appendChild(makeElement("p", paragraph));
	}
	// Optional credits line (e.g. who made what), shown in smaller text.
	if (game.credits) {
		const credits = makeElement("p", game.credits);
		credits.className = "credits";
		about.appendChild(credits);
	}
	page.appendChild(about);

	// --- Controls table ---
	if (game.controls.length > 0) {
		const controls = makeElement("section");
		controls.appendChild(makeElement("h2", "Controls"));
		const table = makeElement("table");
		table.className = "controls";
		for (const control of game.controls) {
			const row = makeElement("tr");
			const keys = makeElement("td");
			keys.appendChild(makeElement("kbd", control.keys));  // <kbd> = "keyboard input"
			row.appendChild(keys);
			row.appendChild(makeElement("td", control.action));
			table.appendChild(row);
		}
		controls.appendChild(table);
		page.appendChild(controls);
	}

	// --- Screenshot gallery ---
	if (game.screenshots.length > 0) {
		const gallery = makeElement("section");
		gallery.appendChild(makeElement("h2", "Screenshots & art"));
		const grid = makeElement("div");
		grid.className = "gallery";
		for (const shot of game.screenshots) {
			// <figure> + <figcaption> is the HTML way to put a caption under an image.
			const figure = makeElement("figure");
			// wide: true in games.js makes the image span two columns (see .wide in style.css).
			if (shot.wide) {
				figure.classList.add("wide");
			}
			const img = makeElement("img");
			if (game.pixelArt) {
				img.className = "pixel-art";
			}
			img.src = shot.src;
			img.alt = shot.caption || game.title + " screenshot";
			img.loading = "lazy";  // only download the image when it's about to scroll into view
			figure.appendChild(img);
			if (shot.caption) {
				figure.appendChild(makeElement("figcaption", shot.caption));
			}
			grid.appendChild(figure);
		}
		gallery.appendChild(grid);
		page.appendChild(gallery);
	}
}

function makePlaySection(game) {
	const section = makeElement("section");
	section.appendChild(makeElement("h2", "Play"));

	// The frame keeps the game's width:height shape (aspect-ratio in CSS).
	const frame = makeElement("div");
	frame.className = "play-frame";
	frame.style.aspectRatio = game.playSize.width + " / " + game.playSize.height;

	if (game.playUrl && game.playEmbed === false) {
		// This game wants the whole window, so the button is a plain link to it.
		// The cover image sits behind the button so the box isn't empty.
		frame.classList.add("play-link");
		frame.style.backgroundImage = "url('" + game.cover + "')";
		const link = makeElement("a", "▶ Play in browser");
		link.className = "play-button";
		link.href = game.playUrl;
		frame.appendChild(link);
	} else if (game.playUrl) {
		// We don't load the game straight away: a Godot web build is several MB,
		// so the visitor clicks a button first. Then an <iframe> (a page inside
		// the page) loads the exported game's index.html.
		const button = makeElement("button", "▶ Play in browser");
		button.className = "play-button";
		button.addEventListener("click", () => {
			const iframe = makeElement("iframe");
			iframe.src = game.playUrl;
			iframe.title = game.title;
			iframe.allow = "fullscreen; autoplay; gamepad";
			frame.replaceChildren(iframe);  // swap the button for the game
			iframe.focus();                 // so the keyboard controls the game right away
		});
		frame.appendChild(button);
	} else {
		frame.classList.add("play-placeholder");
		frame.appendChild(makeElement("p", "A playable web version is coming soon."));
	}

	section.appendChild(frame);
	return section;
}
