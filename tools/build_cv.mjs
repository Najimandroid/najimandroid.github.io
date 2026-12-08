// Builds the CV PDFs from cv/cv-fr.html and cv/cv-en.html with headless Chrome (or Edge).
// Usage: node tools/build_cv.mjs
// Writes cv/Najim_Bakkali_CV_FR.pdf and cv/Najim_Bakkali_CV_EN.pdf (A4, one page, selectable text).
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const cv = join(dirname(fileURLToPath(import.meta.url)), "..", "cv");
const jobs = [["cv-fr.html", "Najim_Bakkali_CV_FR.pdf"], ["cv-en.html", "Najim_Bakkali_CV_EN.pdf"]];
const browser = [
    process.env.CHROME,
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
].find(p => p && existsSync(p));
if (!browser) { console.error("Chrome or Edge not found: set CHROME to its path."); process.exit(1); }

const profile = mkdtempSync(join(tmpdir(), "cv-chrome-"));
try {
    for (const [src, out] of jobs) {
        if (!existsSync(join(cv, src))) { console.log(`${src}: missing, skipped`); continue; }
        const target = join(cv, out);
        execFileSync(browser, [
            "--headless=new", "--disable-gpu", `--user-data-dir=${profile}`,
            "--no-pdf-header-footer", "--print-to-pdf-no-header",
            `--print-to-pdf=${target}`, pathToFileURL(join(cv, src)).href,
        ], { stdio: "ignore" });
        console.log(`${out}: ${Math.round(statSync(target).size / 1024)} KB`);
    }
} finally {
    rmSync(profile, { recursive: true, force: true });
}
