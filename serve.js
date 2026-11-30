// serve.js — a tiny web server for testing the site on your own computer.
//
// Run it with:   node serve.js
// Then open:     http://localhost:8080
//
// Why not just double-click index.html? That works for now. But a Godot web
// export won't run from a file:// address; it has to be served over http://.
// This uses only Node's built-in modules, so there's nothing to install.

const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = 8080;
const ROOT = __dirname;   // the folder this file is in

// Tells the browser what kind of file it's getting, based on the extension.
const TYPES = {
	".html": "text/html; charset=utf-8",
	".css": "text/css; charset=utf-8",
	".js": "text/javascript; charset=utf-8",
	".json": "application/json",
	".png": "image/png",
	".jpg": "image/jpeg",
	".gif": "image/gif",
	".svg": "image/svg+xml",
	".ttf": "font/ttf",
	".txt": "text/plain; charset=utf-8",
	".wasm": "application/wasm",   // Godot web exports need this one
	".pck": "application/octet-stream",
};

http.createServer((req, res) => {
	// "/game.html?id=tower-break" -> "/game.html" (drop the ?query part).
	let urlPath = decodeURIComponent(req.url.split("?")[0]);
	if (urlPath.endsWith("/")) {
		urlPath += "index.html";
	}

	// Turn the URL into a file path, and refuse anything outside this folder
	// (e.g. "/../../secret.txt").
	const filePath = path.join(ROOT, urlPath);
	if (!filePath.startsWith(ROOT + path.sep)) {
		res.writeHead(403);
		res.end("Forbidden");
		return;
	}

	fs.readFile(filePath, (err, data) => {
		if (err) {
			res.writeHead(404, { "Content-Type": "text/plain" });
			res.end("Not found: " + urlPath);
			return;
		}
		const type = TYPES[path.extname(filePath).toLowerCase()] || "application/octet-stream";
		res.writeHead(200, { "Content-Type": type });
		res.end(data);
	});
}).listen(PORT, () => {
	console.log("Serving " + ROOT + " at http://localhost:" + PORT);
	console.log("Press Ctrl+C to stop.");
});
