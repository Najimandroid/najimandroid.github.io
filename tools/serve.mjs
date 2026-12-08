// Local preview server for the portfolio, with HTTP Range support so videos can be seeked
// (without it, browsers can't jump forward or back in a video; GitHub Pages supports Range).
// Same role as tools/serve.py, for machines with Node but no Python.
//
// Usage: node tools/serve.mjs [port] [folder]   (defaults: 8765, the repository root)
// Binds to 127.0.0.1 only.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const port = Number(process.argv[2]) || 8765;
const root = path.resolve(process.argv[3] || path.join(path.dirname(fileURLToPath(import.meta.url)), ".."));
const TYPES = {
    ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".mjs": "text/javascript",
    ".json": "application/json", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp",
    ".svg": "image/svg+xml", ".mp4": "video/mp4", ".pdf": "application/pdf", ".ttf": "font/ttf", ".txt": "text/plain",
};

http.createServer((req, res) => {
    let file;
    try {
        file = path.join(root, decodeURIComponent(new URL(req.url, "http://localhost").pathname));
    } catch {
        res.writeHead(400).end();
        return;
    }
    if (!file.startsWith(root)) { res.writeHead(403).end(); return; }
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
    if (!fs.existsSync(file)) { res.writeHead(404, { "Content-Type": "text/plain" }).end("404"); return; }

    const size = fs.statSync(file).size;
    const headers = {
        "Content-Type": TYPES[path.extname(file).toLowerCase()] || "application/octet-stream",
        "Accept-Ranges": "bytes",
        "Cache-Control": "no-store",
    };
    const range = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || "");
    if (!range) {
        res.writeHead(200, { ...headers, "Content-Length": size });
        if (req.method === "HEAD") res.end(); else fs.createReadStream(file).pipe(res);
        return;
    }
    let start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
    let end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
    if (start > end || start >= size) {
        res.writeHead(416, { "Content-Range": `bytes */${size}` }).end();
        return;
    }
    res.writeHead(206, { ...headers, "Content-Range": `bytes ${start}-${end}/${size}`, "Content-Length": end - start + 1 });
    if (req.method === "HEAD") res.end(); else fs.createReadStream(file, { start, end }).pipe(res);
}).listen(port, "127.0.0.1", () => console.log(`Portfolio on http://127.0.0.1:${port}/ (serving ${root})`));
