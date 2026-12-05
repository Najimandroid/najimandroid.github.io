// Fish Fighters page mockup: living background (swimmers in the margins) and seabed walkers (footer).
// Sprite sheets come straight from the game: frames side by side,
// walk = 0..kb-1, knockback = kb, attack = kb+1..frames-1 (see data.js).
//
// Bother a swimmer (click it): it turns to you, plays its attack, then flees off-screen.
// Bother a walker: it is knocked back with a hop, like in battle, then runs off-screen and comes back later.
(() => {
    "use strict";

    const DATA = window.FF_CREATURES || [];
    const REDUCE = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cache = {};
    const load = (src) => cache[src] || (cache[src] = Object.assign(new Image(), { src }));
    const byName = (n) => DATA.find((c) => c.name === n);
    const pick = (arr) => arr[(Math.random() * arr.length) | 0];
    const rand = (a, b) => a + Math.random() * (b - a);

    // Fish sheets face left, enemy sheets face right.
    const facesLeft = (c) => c.kind === "fish";
    const flipFor = (c, dir) => dir > 0 === facesLeft(c);
    const walkCount = (c) => Math.max(1, c.kb);
    const attackCount = (c) => Math.max(0, c.frames - c.kb - 1);
    const fps = (c) => Math.min(10, Math.max(5, 4 + c.speed * 0.25));
    // Bigger sheets hold bigger creatures, but not proportionally: soften the size gap.
    const sizeScale = (c) => Math.pow(150 / c.fh, 0.5);
    const ATTACK_FPS = 10;

    // ---------- sprites ----------
    // Visible box of the walk frames inside a frame cell (cells have empty space around the body).
    function computeBox(c) {
        const n = walkCount(c);
        const cv = document.createElement("canvas");
        cv.width = c.fw * n;
        cv.height = c.fh;
        const ctx = cv.getContext("2d", { willReadFrequently: true });
        ctx.drawImage(c.img, 0, 0, c.fw * n, c.fh, 0, 0, c.fw * n, c.fh);
        const px = ctx.getImageData(0, 0, cv.width, cv.height).data;
        let x0 = c.fw, y0 = c.fh, x1 = 0, y1 = 0;
        for (let y = 0; y < c.fh; y++) {
            for (let x = 0; x < cv.width; x++) {
                if (px[(y * cv.width + x) * 4 + 3] > 20) {
                    const fx = x % c.fw;
                    if (fx < x0) x0 = fx;
                    if (fx > x1) x1 = fx;
                    if (y < y0) y0 = y;
                    if (y > y1) y1 = y;
                }
            }
        }
        if (x1 > x0) c.box = { x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1 };
    }

    DATA.forEach((c) => {
        c.img = load(c.file);
        c.box = { x: 0, y: 0, w: c.fw, h: c.fh };
        // "load" event rather than decode(): decode() can reject while many images load at once.
        const ready = () => { try { computeBox(c); } catch (e) { console.warn("sprite box", c.name, e); } };
        if (c.img.complete && c.img.naturalWidth) ready();
        else c.img.addEventListener("load", ready, { once: true });
    });

    // Depth without transparency: a copy of the image blended towards the water's colour, but fully opaque.
    // It looks the same as a faded sprite on open water, but nothing shows through it (rocks, other fish).
    const WATER = "10, 23, 41";
    const depthCache = {};
    function depthImage(image, keep) {
        const key = image.src + keep;
        if (depthCache[key]) return depthCache[key];
        if (!image.complete || !image.naturalWidth) return null;
        const cv = document.createElement("canvas");
        cv.width = image.naturalWidth;
        cv.height = image.naturalHeight;
        const x = cv.getContext("2d");
        x.drawImage(image, 0, 0);
        x.globalCompositeOperation = "source-atop";
        x.fillStyle = `rgba(${WATER}, ${1 - keep})`;
        x.fillRect(0, 0, cv.width, cv.height);
        return (depthCache[key] = cv);
    }

    // Draws a frame with the visible body (not the cell) centred on x, y. `src` replaces the sheet (its depth copy).
    function drawFrame(ctx, c, frame, x, y, scale, flip, alpha, src) {
        if (!c.img.complete || !c.img.naturalWidth) return;
        const sheet = src || c.img;
        const b = c.box;
        const ox = (b.x + b.w / 2 - c.fw / 2) * scale;
        const oy = (b.y + b.h / 2 - c.fh / 2) * scale;
        const w = c.fw * scale, h = c.fh * scale;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(x - (flip ? -ox : ox), y - oy);
        if (flip) ctx.scale(-1, 1);
        ctx.drawImage(sheet, frame * c.fw, 0, c.fw, c.fh, -w / 2, -h / 2, w, h);
        ctx.restore();
    }

    function fitCanvas(cv, ctx) {
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        const w = cv.clientWidth, h = cv.clientHeight;
        cv.width = Math.round(w * dpr);
        cv.height = Math.round(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        return { w, h };
    }

    function hits(x, y, cx, cy, c, scale) {
        return Math.abs(x - cx) < (c.box.w * scale) / 2 && Math.abs(y - cy) < (c.box.h * scale) / 2;
    }

    // ================= OCEAN (fixed background, visible in the margins) =================
    const ocean = document.getElementById("ocean");
    const octx = ocean.getContext("2d");
    const bubbleImg = load("assets/ui/bubble.png");
    const swimPool = DATA.filter((c) => c.kind === "fish" || ["Jellyfish", "Shrimp", "Armored Shrimp"].includes(c.name));
    const LAYERS = [
        { depth: 0.5, alpha: 0.14 },
        { depth: 0.75, alpha: 0.27 },
        { depth: 1.0, alpha: 0.45 },
    ];
    let OW = 0, OH = 0;
    let swimmers = [];
    const bubbles = [];
    let bubbleTimer = 0;

    function spawnSwimmer(anywhere) {
        const c = pick(swimPool);
        const L = pick(LAYERS);
        const dir = Math.random() < 0.5 ? 1 : -1;
        const scale = L.depth * 0.62 * sizeScale(c);
        const half = (c.fw * scale) / 2;
        const jelly = c.name === "Jellyfish";
        return {
            c, L, dir, scale,
            x: anywhere ? rand(0, OW) : dir > 0 ? -half : OW + half,
            baseY: rand(90, Math.max(120, OH - 90)),
            y: 0,
            t: rand(0, 10),
            speed: (jelly ? 10 : 14 + c.speed * 3) * L.depth * rand(0.8, 1.2),
            bob: jelly ? 22 : 7,
            ft: rand(0, 1),
            state: "swim", // swim -> attack -> flee
            st: 0,
        };
    }

    function swimmerCount() {
        const margin = Math.max(0, (OW - 1000) / 2);
        return margin < 140 ? 4 : Math.min(12, Math.round(OW / 190));
    }

    function sortSwimmers() {
        swimmers.sort((a, b) => a.L.depth - b.L.depth);
    }

    function resizeOcean() {
        ({ w: OW, h: OH } = fitCanvas(ocean, octx));
        const n = swimmerCount();
        while (swimmers.length < n) swimmers.push(spawnSwimmer(true));
        swimmers.length = n;
        sortSwimmers();
    }

    function hitSwimmer(x, y) {
        for (let i = swimmers.length - 1; i >= 0; i--) {
            const s = swimmers[i];
            if (s.L.depth < 0.75 || s.state !== "swim") continue; // only the closer, calm ones react
            if (hits(x, y, s.x, s.y, s.c, s.scale)) return s;
        }
        return null;
    }

    function puff(x, y, n) {
        for (let i = 0; i < n; i++) bubbles.push({ x: x + rand(-14, 14), y: y + rand(-10, 10), r: rand(3, 8), v: rand(40, 80), t: rand(0, 6), a: 0.45 });
    }

    ocean.addEventListener("pointermove", (e) => {
        ocean.style.cursor = hitSwimmer(e.clientX, e.clientY) ? "pointer" : "default";
    });
    ocean.addEventListener("pointerdown", (e) => {
        const s = hitSwimmer(e.clientX, e.clientY);
        if (!s) return;
        s.dir = e.clientX < s.x ? -1 : 1; // turn towards whoever bothered it
        s.fleeDir = -s.dir;
        s.state = attackCount(s.c) > 0 ? "attack" : "flee";
        s.st = 0;
        if (s.state === "flee") { s.dir = s.fleeDir; puff(s.x, s.y, 7); }
    });

    function updateOcean(dt) {
        bubbleTimer -= dt;
        if (!REDUCE && bubbleTimer <= 0) {
            bubbleTimer = rand(0.25, 0.6);
            bubbles.push({ x: rand(0, OW), y: OH + 10, r: rand(2, 7), v: rand(18, 40), t: rand(0, 6), a: 0.35 });
        }
        for (let i = swimmers.length - 1; i >= 0; i--) {
            const s = swimmers[i];
            s.t += dt;
            s.ft += dt;
            s.st += dt;
            if (s.state === "attack") {
                if (s.st >= attackCount(s.c) / ATTACK_FPS) { // attack played once: now flee
                    s.state = "flee";
                    s.st = 0;
                    s.dir = s.fleeDir;
                    puff(s.x, s.y, 7);
                }
            } else {
                s.x += s.dir * s.speed * (s.state === "flee" ? 6 : 1) * dt;
            }
            s.y = s.baseY + Math.sin(s.t * 0.7) * s.bob * s.L.depth;
            const half = (s.c.fw * s.scale) / 2;
            if (s.x < -half - 5 || s.x > OW + half + 5) {
                swimmers[i] = spawnSwimmer(false);
                sortSwimmers();
            }
        }
        for (let i = bubbles.length - 1; i >= 0; i--) {
            const b = bubbles[i];
            b.t += dt;
            b.y -= b.v * dt;
            if (b.y < -20) bubbles.splice(i, 1);
        }
    }

    function swimmerFrame(s) {
        if (s.state === "attack") return s.c.kb + 1 + Math.min(attackCount(s.c) - 1, Math.floor(s.st * ATTACK_FPS));
        const speedUp = s.state === "flee" ? 2 : 1;
        return Math.floor(s.ft * fps(s.c) * speedUp) % walkCount(s.c);
    }

    function drawOcean() {
        octx.clearRect(0, 0, OW, OH);
        for (const s of swimmers) {
            const sheet = depthImage(s.c.img, s.L.alpha);
            if (sheet) drawFrame(octx, s.c, swimmerFrame(s), s.x, s.y, s.scale, flipFor(s.c, s.dir), 1, sheet);
        }
        const bubble = depthImage(bubbleImg, 0.4); // bubbles toned down to the water too
        for (const b of bubbles) {
            const x = b.x + Math.sin(b.t * 2) * 4;
            octx.globalAlpha = b.a;
            if (bubble) octx.drawImage(bubble, x - b.r, b.y - b.r, b.r * 2, b.r * 2);
            octx.globalAlpha = 1;
        }
    }

    // ================= SEABED (footer, creatures walk along the ground) =================
    const seabed = document.getElementById("seabed");
    const sctx = seabed.getContext("2d");
    const walkPool = ["Baby Crab", "Small Snail", "Hermit", "Urchin", "Small Clam", "Mr. Star", "Big Clam"].map(byName).filter(Boolean);
    const KNOCK_TIME = 0.45;
    let SW = 0, SH = 0;
    let walkers = [];

    function makeWalker(c, x) {
        return {
            c, x,
            scale: 0.46 * sizeScale(c),
            dir: Math.random() < 0.5 ? 1 : -1,
            speed: 6 + c.speed * 3,
            ft: rand(0, 1),
            state: "walk", // walk -> knock -> run -> away (off-screen, waiting) -> walk
            st: 0,
            hop: 0,
        };
    }

    function resizeSeabed() {
        ({ w: SW, h: SH } = fitCanvas(seabed, sctx));
        const n = Math.max(3, Math.min(walkPool.length, Math.round(SW / 260)));
        walkers = walkPool.slice(0, n).map((c, i) => makeWalker(c, ((i + 0.5) / n) * SW + rand(-40, 40)));
    }

    function groundY(w) {
        return SH - 58 - (w.c.box.h * w.scale) / 2 - w.hop; // feet on the ground line
    }

    function hitWalker(x, y) {
        return walkers.find((w) => w.state === "walk" && hits(x, y, w.x, groundY(w), w.c, w.scale));
    }

    function localPoint(e) {
        const r = seabed.getBoundingClientRect();
        return [e.clientX - r.left, e.clientY - r.top];
    }

    seabed.addEventListener("pointermove", (e) => {
        seabed.style.cursor = hitWalker(...localPoint(e)) ? "pointer" : "default";
    });
    seabed.addEventListener("pointerdown", (e) => {
        const [x, y] = localPoint(e);
        const w = hitWalker(x, y);
        if (!w) return;
        w.dir = x < w.x ? -1 : 1; // face the click...
        w.away = -w.dir; // ...and get knocked away from it
        w.state = "knock";
        w.st = 0;
    });

    function updateSeabed(dt) {
        for (const w of walkers) {
            w.ft += dt;
            w.st += dt;
            const half = (w.c.fw * w.scale) / 2;
            if (w.state === "knock") {
                // Knockback like in battle: pushed back along a small arc, still facing the attacker.
                const k = Math.min(1, w.st / KNOCK_TIME);
                w.x += w.away * 150 * (1 - k) * dt * 2;
                w.hop = Math.sin(k * Math.PI) * 26;
                if (k >= 1) { w.hop = 0; w.state = "run"; w.st = 0; w.dir = w.away; }
            } else if (w.state === "run") {
                w.x += w.dir * Math.max(90, w.speed * 6) * dt;
                if (w.x < -half || w.x > SW + half) { w.state = "away"; w.st = 0; w.wait = rand(2, 5); }
            } else if (w.state === "away") {
                if (w.st >= w.wait) { // come back calmly from a random edge
                    w.dir = Math.random() < 0.5 ? 1 : -1;
                    w.x = w.dir > 0 ? -half : SW + half;
                    w.state = "walk";
                }
            } else {
                w.x += w.dir * w.speed * dt;
                if (w.x > SW + half) w.x = -half;
                if (w.x < -half) w.x = SW + half;
            }
        }
    }

    function walkerFrame(w) {
        if (w.state === "knock") return w.c.kb;
        const speedUp = w.state === "run" ? 2.5 : 1;
        return Math.floor(w.ft * fps(w.c) * speedUp) % walkCount(w.c);
    }

    function drawSeabed() {
        sctx.clearRect(0, 0, SW, SH);
        for (const w of walkers) {
            if (w.state === "away") continue;
            drawFrame(sctx, w.c, walkerFrame(w), w.x, groundY(w), w.scale, flipFor(w.c, w.dir), 0.92);
        }
    }

    // ================= LOOP =================
    function resizeAll() {
        resizeOcean();
        resizeSeabed();
        if (REDUCE) renderStill();
    }

    function renderStill() {
        updateOcean(0);
        drawOcean();
        drawSeabed();
    }

    let last = performance.now();
    function tick(now) {
        const dt = Math.min(0.05, (now - last) / 1000); // clamp: no jump after a hidden tab
        last = now;
        updateOcean(dt);
        updateSeabed(dt);
        drawOcean();
        drawSeabed();
        requestAnimationFrame(tick);
    }

    window.addEventListener("resize", resizeAll);
    resizeAll();
    if (location.search.includes("debug")) {
        window.FF_DEBUG = {
            swimmers: () => swimmers,
            walkers: () => walkers,
            step: (dt) => { updateOcean(dt); updateSeabed(dt); }, // advance time by hand in tests
        };
    }
    if (REDUCE) {
        // Still picture once the sprites have loaded.
        window.addEventListener("load", renderStill);
    } else {
        requestAnimationFrame(tick);
    }
})();
