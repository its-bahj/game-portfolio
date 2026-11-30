// home.js — builds one card per game on the home page (index.html).

// Find the empty <section id="game-list"> in index.html.
const list = document.getElementById("game-list");

for (const game of GAMES) {
	// Each card is a link to that game's page, e.g. game.html?id=tower-break.
	// encodeURIComponent makes the id safe to put in a URL.
	const card = document.createElement("a");
	card.className = "game-card";
	card.href = "game.html?id=" + encodeURIComponent(game.id);

	// Cover image at the top of the card.
	const img = document.createElement("img");
	// Only pixel-art games get the "keep pixels sharp" style (see .pixel-art in style.css).
	if (game.pixelArt) {
		img.className = "pixel-art";
	}
	// coverInset: true adds a border around the card image (see .inset in style.css).
	// classList.add adds a class without removing ones already there.
	if (game.coverInset) {
		img.classList.add("inset");
	}
	// coverWhole: true shows the entire cover image instead of cropping it (see .whole in style.css).
	if (game.coverWhole) {
		img.classList.add("whole");
	}
	img.src = game.cover;
	img.alt = game.title + " cover art";
	card.appendChild(img);

	// Text part of the card: title, one-line tagline, and tags.
	const body = document.createElement("div");
	body.className = "game-card-body";

	// makeElement and makeTagList come from js/helpers.js.
	body.appendChild(makeElement("h2", game.title));
	body.appendChild(makeElement("p", game.tagline));
	body.appendChild(makeTagList(game.tags));
	card.appendChild(body);

	list.appendChild(card);
}
