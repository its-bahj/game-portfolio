// helpers.js — small functions used by more than one page.

// Turns ["Godot 4", "2D"] into <ul class="tags"><li>Godot 4</li><li>2D</li></ul>.
// We use textContent (not innerHTML) everywhere so text is always shown as
// plain text and can never be run as HTML by accident.
function makeTagList(tags) {
	const ul = document.createElement("ul");
	ul.className = "tags";
	for (const tag of tags) {
		const li = document.createElement("li");
		li.textContent = tag;
		ul.appendChild(li);
	}
	return ul;
}

// Shortcut for "make an element and give it some text".
// Example: makeElement("h2", "Controls") -> <h2>Controls</h2>
function makeElement(tagName, text) {
	const el = document.createElement(tagName);
	if (text !== undefined) {
		el.textContent = text;
	}
	return el;
}
