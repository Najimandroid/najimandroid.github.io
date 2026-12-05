// Kaboom Monsters page mockup: living background, in the game's sky.
//
// Smoky clouds drift. In each page margin a little level plays itself, with the game's rules:
//   - the cannon (the game's model: a fixed support, a barrel turning around its wheel) aims and fires;
//   - the bomb flies straight, ricochets on the edge of the screen, on the edge of the text column and on
//     indestructible stones, and explodes on the first brick or monster it touches: -2 at the centre, -1 around;
//   - when every monster is down, the bricks left fade out and the next wave comes down from the top.
// Monsters and cannon are the game's 3D models rendered face-on, set a little back in the sky.
// Click in a margin: that side's cannon fires towards the mouse.
(() => {
    "use strict";
    const canvas = document.getElementById("sky");
    const ctx = canvas.getContext("2d");
    const REDUCE = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const COLUMN = 1000;
    const G = 650;
    const SHOT_SPEED = 820;
    const MAX_BOUNCES = 4;
    const DEPTH_ALPHA = 0.82;       // boards sit a little back in the sky
    const rand = (a, b) => a + Math.random() * (b - a);
    const pick = (arr) => arr[(Math.random() * arr.length) | 0];
    const load = (src) => Object.assign(new Image(), { src });
    const ready = (im) => im.complete && im.naturalWidth > 0;
    const easeOutBack = (t) => 1 + 2.70158 * (t - 1) ** 3 + 1.70158 * (t - 1) ** 2;

    const img = {
        puff: load("assets/sprites/T_VFX_Puff.png"),
        ring: load("assets/sprites/T_VFX_Ring.png"),
        dot: load("assets/sprites/T_VFX_SoftDot.png"),
        coin: load("assets/sprites/ICO_Coin.png"),
        support: load("assets/sprites/cannon_support.png"),
        barrel: load("assets/sprites/cannon_barrel.png"),
    };
    // Cannon sprites (same framing, 186x220): the barrel turns around its wheel (CannonModel.JointFraction = 0.2)
    const CANNON = { w: 186, h: 220, pivotX: 92.9, pivotY: 155.1, screenH: 124 };
    const MONSTERS = [
        { im: load("assets/sprites/m_pig.png"), hp: 1 },
        { im: load("assets/sprites/m_bat.png"), hp: 1 },
        { im: load("assets/sprites/m_pig_armored.png"), hp: 2 },
        { im: load("assets/sprites/m_bat_armored.png"), hp: 2 },
    ];
    const BRICK_COLORS = { 1: ["#fff1d6", "#e3c999"], 2: ["#ffcf6b", "#d9a33c"], 3: ["#ff9f3c", "#cf7322"] };

    const tinted = {};
    function tint(image, color) {
        const key = image.src + color;
        if (tinted[key]) return tinted[key];
        if (!ready(image)) return null;
        const c = document.createElement("canvas");
        c.width = image.naturalWidth;
        c.height = image.naturalHeight;
        const x = c.getContext("2d");
        x.drawImage(image, 0, 0);
        x.globalCompositeOperation = "source-in";
        x.fillStyle = color;
        x.fillRect(0, 0, c.width, c.height);
        return (tinted[key] = c);
    }

    let W = 0, H = 0;
    let clouds = [], boards = [];
    const parts = [], texts = [];

    // ---------------------------------------------------------------- clouds
    function newCloud(x) {
        const s = rand(0.6, 1.4);
        const blobs = [];
        for (let i = 0; i < 4; i++) blobs.push({ dx: (i - 1.5) * 30 * s, dy: 0, r: (22 + rand(0, 6)) * s });
        blobs.push({ dx: -16 * s, dy: -20 * s, r: (28 + rand(0, 6)) * s });
        blobs.push({ dx: 20 * s, dy: -26 * s, r: (32 + rand(0, 8)) * s });
        // wisps of smoke around the edge, each drifting on its own
        const wisps = Array.from({ length: 9 }, () => {
            const b = pick(blobs), a = rand(0, Math.PI * 2);
            return { dx: b.dx + Math.cos(a) * b.r * 0.9, dy: b.dy + Math.sin(a) * b.r * 0.7, r: b.r * rand(0.8, 1.3), ph: rand(0, 6) };
        });
        return { x, y: rand(40, H * 0.75), s, speed: rand(6, 16) * s, alpha: rand(0.6, 0.92), blobs, wisps };
    }

    function drawCloud(c, t) {
        const haze = tint(img.dot, "#ffffff");
        if (haze) { // soft smoky rim
            for (const w of c.wisps) {
                const wob = Math.sin(t * 0.6 + w.ph);
                const r = w.r * (1.6 + 0.15 * wob);
                ctx.globalAlpha = c.alpha * (0.45 + 0.1 * wob);
                ctx.drawImage(haze, c.x + w.dx + wob * 4 - r, c.y + w.dy - r, r * 2, r * 2);
            }
        }
        ctx.globalAlpha = c.alpha;
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        for (const b of c.blobs) {
            ctx.moveTo(c.x + b.dx + b.r, c.y + b.dy);
            ctx.arc(c.x + b.dx, c.y + b.dy, b.r, 0, Math.PI * 2);
        }
        ctx.fill();
        ctx.globalAlpha = 1;
    }

    // ---------------------------------------------------------------- levels
    function makeLevel(b) {
        const cells = [];
        // a symmetric layout reads like a designed level
        for (let r = 0; r < b.rows; r++) {
            const row = [];
            for (let c = 0; c < Math.ceil(b.cols / 2); c++) {
                const x = Math.random();
                let e = null;
                if (x < 0.22) e = { kind: "monster", m: pick(MONSTERS) };
                else if (x < 0.55) e = { kind: "brick", lives: 1 + ((Math.random() * 3) | 0) };
                else if (x < 0.6 && r > 1) e = { kind: "stone" };
                row.push(e);
            }
            for (let c = 0; c < b.cols; c++) {
                const src = row[c < b.cols / 2 ? c : b.cols - 1 - c];
                const e = src ? { ...src } : null;
                if (e && e.kind === "monster") e.hp = e.m.hp;
                cells.push({ c, r, e, flash: 0, shake: 0, fade: 1 });
            }
        }
        if (!cells.some((c) => c.e && c.e.kind === "monster")) { // every wave has monsters to beat
            for (const c of cells.filter((c) => c.r < 3).slice(0, 2)) c.e = { kind: "monster", m: MONSTERS[0], hp: 1 };
        }
        b.cells = cells;
        b.state = "enter";
        b.stateT = 0;
        b.offsetY = -(b.rows * b.cell + b.top + 40); // start above the screen: no frame of the new wave in place
    }

    function makeBoards() {
        const old = boards;
        boards = [];
        // the margins are measured on the text column itself, so the ricochet wall is exactly its edge
        const col = document.querySelector(".column").getBoundingClientRect();
        for (const side of [0, 1]) {
            const margin = side === 0 ? col.left : W - col.right;
            if (margin < 220) return;
            const x0 = side === 0 ? 0 : col.right;
            const cell = Math.min(54, Math.max(40, (margin - 60) / 5));
            const cols = Math.max(3, Math.min(5, Math.floor((margin - 50) / cell)));
            const rows = Math.max(4, Math.min(7, Math.floor((H * 0.5) / cell)));
            const b = {
                cell, cols, rows, shots: [],
                // ricochet walls: the edge of the screen and the edge of the text column
                wallL: side === 0 ? 0 : col.right,
                wallR: side === 0 ? col.left : W,
                left: x0 + (margin - cols * cell) / 2,
                top: Math.max(90, H * 0.56 - rows * cell), // the board ends around the middle of the screen
                // the barrel's joint, placed so the fixed support stands on the bottom edge of the screen
                cannon: { x: x0 + margin / 2, y: H - (CANNON.h - CANNON.pivotY) * (CANNON.screenH / CANNON.h) + 2, angle: -Math.PI / 2, aim: -Math.PI / 2, recoil: 0, timer: 1, pending: null, fireIn: 0 },
            };
            b.right = b.left + cols * cell;
            const prev = old[side];
            if (prev && prev.cols === cols && prev.rows === rows) { // same grid: keep the wave in progress, just move it
                Object.assign(b, { cells: prev.cells, state: prev.state, stateT: prev.stateT, offsetY: prev.offsetY });
                b.cell = cell;
            } else {
                makeLevel(b);
            }
            boards.push(b);
        }
    }

    function resize() {
        const dpr = Math.min(2, window.devicePixelRatio || 1);
        W = document.documentElement.clientWidth; // without the scrollbar, like the page layout
        H = innerHeight;
        canvas.width = W * dpr;
        canvas.height = H * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        clouds = Array.from({ length: Math.round(W / 220) }, () => newCloud(rand(-200, W)));
        makeBoards();
    }

    const cellX = (b, c) => b.left + c.c * b.cell + b.cell / 2;
    const cellY = (b, c) => b.top + c.r * b.cell + b.cell / 2 + (b.offsetY || 0);
    const cellAtXY = (b, x, y) => {
        const c = Math.floor((x - b.left) / b.cell), r = Math.floor((y - b.top - (b.offsetY || 0)) / b.cell);
        if (c < 0 || c >= b.cols || r < 0 || r >= b.rows) return null;
        return b.cells[r * b.cols + c];
    };

    // ---------------------------------------------------------------- explosions (the game's 3x3 rule)
    function boom(x, y, big) {
        parts.push({ kind: "ring", x, y, t: 0, life: 0.45, size: big ? 200 : 130 });
        for (let i = 0; i < 6; i++) {
            parts.push({ kind: "puff", x: x + rand(-16, 16), y: y + rand(-16, 16), t: 0, life: rand(0.35, 0.6), size: rand(45, 85) * (big ? 1.3 : 1),
                         color: ["#ff9f1c", "#ffd23f", "#ffffff"][i % 3], vx: rand(-60, 60), vy: rand(-80, 20) });
        }
        if (big) texts.push({ x, y: y - 30, t: 0, life: 0.9 });
    }

    function coins(x, y, n) {
        for (let i = 0; i < n; i++) {
            const a = rand(0, Math.PI * 2), s = rand(160, 360);
            parts.push({ kind: "coin", x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 220, t: 0, life: rand(0.9, 1.4), size: rand(14, 20), spin: rand(0, 6) });
        }
    }

    function debris(x, y, color) {
        for (let i = 0; i < 6; i++) {
            const a = rand(0, Math.PI * 2), s = rand(120, 300);
            parts.push({ kind: "chip", x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 160, t: 0, life: rand(0.6, 1), size: rand(5, 10), color, rot: rand(0, 6) });
        }
    }

    function damage(b, cell, amount) {
        const e = cell.e;
        if (!e || e.kind === "stone") return;
        const x = cellX(b, cell), y = cellY(b, cell);
        if (e.kind === "brick") {
            e.lives -= amount;
            if (e.lives <= 0) { debris(x, y, BRICK_COLORS[1][1]); cell.e = null; }
            else { cell.flash = 0.15; cell.shake = 0.25; }
        } else {
            e.hp -= amount;
            if (e.hp <= 0) { coins(x, y, 8); cell.e = null; }
            else { cell.flash = 0.15; cell.shake = 0.25; }
        }
    }

    function explodeAt(b, cell, big) {
        boom(cellX(b, cell), cellY(b, cell), big);
        for (const other of b.cells) {
            const d = Math.max(Math.abs(other.c - cell.c), Math.abs(other.r - cell.r));
            if (d === 0) damage(b, other, 2);
            else if (d === 1) damage(b, other, 1);
        }
    }

    // ---------------------------------------------------------------- the cannon: aim, fire, ricochet
    const MUZZLE = () => CANNON.pivotY * (CANNON.screenH / CANNON.h); // pivot to the barrel's mouth, on screen
    const AIM_LIMIT = 1.3;           // radians either side of straight up
    const SHOT_R = 10;

    function clampAim(a) {
        const up = -Math.PI / 2;
        return Math.max(up - AIM_LIMIT, Math.min(up + AIM_LIMIT, a));
    }

    function chooseShot(b) {
        const k = b.cannon;
        const targets = b.cells.filter((c) => c.e && c.e.kind === "monster");
        const pool = targets.length ? targets : b.cells.filter((c) => c.e && c.e.kind === "brick");
        if (!pool.length) return null;
        const t = pick(pool);
        let tx = cellX(b, t);
        const ty = cellY(b, t);
        if (Math.random() < 0.35) tx = Math.random() < 0.5 ? 2 * b.wallL - tx : 2 * b.wallR - tx; // a bank shot off a wall
        return clampAim(Math.atan2(ty - k.y, tx - k.x));
    }

    function fire(b) {
        const k = b.cannon;
        const m = MUZZLE();
        k.recoil = 1;
        const x = k.x + Math.cos(k.angle) * m, y = k.y + Math.sin(k.angle) * m;
        b.shots.push({ x, y, vx: Math.cos(k.angle) * SHOT_SPEED, vy: Math.sin(k.angle) * SHOT_SPEED, bounces: 0, t: 0 });
        parts.push({ kind: "puff", x, y, t: 0, life: 0.3, size: 46, color: "#ffffff", vx: 0, vy: -20 });
    }

    function updateShots(b, dt) {
        const steps = 4;
        for (let n = b.shots.length - 1; n >= 0; n--) {
            const s = b.shots[n];
            s.t += dt;
            let alive = true;
            for (let i = 0; i < steps && alive; i++) {
                const px = s.x, py = s.y;
                s.x += s.vx * dt / steps;
                s.y += s.vy * dt / steps;
                // the edge of the screen, the edge of the text column, and the top of the screen
                if (s.x < b.wallL + SHOT_R || s.x > b.wallR - SHOT_R) { s.vx = -s.vx; s.x = px; alive = bounce(s); continue; }
                if (s.y < SHOT_R) { s.vy = -s.vy; s.y = py; alive = bounce(s); continue; }
                if (s.y > H + 30) { alive = false; break; } // missed: out at the bottom
                const cell = b.state === "play" ? cellAtXY(b, s.x, s.y) : null;
                if (cell && cell.e) {
                    if (cell.e.kind === "stone") { // indestructible: ricochet off the side it was hit from
                        const prev = cellAtXY(b, px, py);
                        if (prev && prev.c !== cell.c) s.vx = -s.vx;
                        if (!prev || prev.r !== cell.r) s.vy = -s.vy;
                        s.x = px; s.y = py;
                        alive = bounce(s);
                    } else { // first brick or monster touched: KABOOM
                        explodeAt(b, cell, false);
                        alive = false;
                    }
                }
            }
            if (!alive) b.shots.splice(n, 1);
        }
    }

    function bounce(s) {
        s.bounces++;
        parts.push({ kind: "ring", x: s.x, y: s.y, t: 0, life: 0.2, size: 40 });
        if (s.bounces > MAX_BOUNCES) {
            boom(s.x, s.y, false);
            return false;
        }
        return true;
    }

    // ---------------------------------------------------------------- input: the cannon of that side fires at the mouse
    function boardOfSide(x) {
        return boards.find((b) => x >= b.wallL && x <= b.wallR);
    }

    canvas.addEventListener("pointerdown", (e) => {
        const b = boardOfSide(e.clientX);
        if (!b) return;
        const k = b.cannon;
        k.aim = clampAim(Math.atan2(e.clientY - k.y, e.clientX - k.x));
        k.pending = true;
        k.fireIn = 0.12; // a quick turn, then fire
        k.timer = 1.6;   // and it waits a little before playing on its own again
    });

    canvas.addEventListener("pointermove", (e) => {
        canvas.style.cursor = boardOfSide(e.clientX) ? "crosshair" : "default";
    });

    // ---------------------------------------------------------------- update

    function updateBoard(b, dt) {
        b.stateT += dt;
        const height = b.rows * b.cell + b.top + 40;
        if (b.state === "enter") { // the wave comes down from above the screen
            const k = Math.min(1, b.stateT / 0.9);
            b.offsetY = -height * (1 - easeOutBack(k));
            if (k >= 1) { b.state = "play"; b.offsetY = 0; b.cannon.timer = 0.6; }
        } else if (b.state === "clear") { // bricks left fade out
            for (const c of b.cells) c.fade = Math.max(0, 1 - b.stateT / 0.6);
            if (b.stateT > 0.9) makeLevel(b);
        } else if (b.state === "play") {
            if (!b.cells.some((c) => c.e && c.e.kind === "monster") && !b.shots.length) {
                b.state = "clear";
                b.stateT = 0;
            }
        }

        const k = b.cannon;
        k.recoil = Math.max(0, k.recoil - dt * 4);
        if (b.state === "play" && !b.shots.length) { // plays on its own when nothing is flying
            k.timer -= dt;
            if (k.timer <= 0 && !k.pending) {
                const a = chooseShot(b);
                if (a !== null) { k.aim = a; k.pending = true; k.fireIn = 0.45; }
                k.timer = rand(0.9, 1.6);
            }
        } else if (b.state !== "play" && !k.pending) {
            k.aim = -Math.PI / 2;
        }
        k.angle += (k.aim - k.angle) * Math.min(1, dt * 12);
        if (k.pending) {
            k.fireIn -= dt;
            if (k.fireIn <= 0) { k.pending = false; fire(b); }
        }
        updateShots(b, dt);

        for (const c of b.cells) {
            c.flash = Math.max(0, c.flash - dt);
            c.shake = Math.max(0, c.shake - dt);
        }
    }

    function update(dt) {
        for (const c of clouds) {
            c.x += c.speed * dt;
            if (c.x - 200 * c.s > W) Object.assign(c, newCloud(-220 * c.s), { y: c.y });
        }
        for (const b of boards) updateBoard(b, dt);

        for (let i = parts.length - 1; i >= 0; i--) {
            const p = parts[i];
            p.t += dt;
            if (p.kind === "coin" || p.kind === "chip") {
                p.vy += G * 0.9 * dt;
                p.x += p.vx * dt;
                p.y += p.vy * dt;
                if (p.spin !== undefined) p.spin += dt * 10;
                if (p.rot !== undefined) p.rot += dt * 8;
            } else if (p.kind === "puff") {
                p.x += p.vx * dt;
                p.y += p.vy * dt;
            }
            if (p.t > p.life) parts.splice(i, 1);
        }
        for (let i = texts.length - 1; i >= 0; i--) {
            texts[i].t += dt;
            if (texts[i].t > texts[i].life) texts.splice(i, 1);
        }
    }

    // ---------------------------------------------------------------- draw
    function roundRect(x, y, w, h, r) {
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.arcTo(x + w, y, x + w, y + h, r);
        ctx.arcTo(x + w, y + h, x, y + h, r);
        ctx.arcTo(x, y + h, x, y, r);
        ctx.arcTo(x, y, x + w, y, r);
        ctx.closePath();
    }

    function drawCell(b, cell, t) {
        const e = cell.e;
        if (!e) return;
        const size = b.cell - 6;
        const sx = cell.shake > 0 ? Math.sin(t * 80) * 3 : 0;
        ctx.save();
        ctx.globalAlpha = DEPTH_ALPHA * cell.fade;
        ctx.translate(cellX(b, cell) + sx, cellY(b, cell));
        // a small soft shadow sets monsters and bricks apart from the sky
        ctx.shadowColor = "rgba(18, 32, 80, 0.38)";
        ctx.shadowBlur = 10;
        ctx.shadowOffsetY = 4;
        if (e.kind === "brick" || e.kind === "stone") {
            const [top, bottom] = e.kind === "stone" ? ["#a7b3c9", "#6f7b92"] : BRICK_COLORS[e.lives];
            roundRect(-size / 2, -size / 2, size, size, 8);
            ctx.fillStyle = bottom;
            ctx.fill();
            ctx.shadowColor = "transparent"; // the shadow only once, under the whole brick
            roundRect(-size / 2, -size / 2, size, size - 5, 8);
            ctx.fillStyle = top;
            ctx.fill();
            ctx.lineWidth = 2;
            ctx.strokeStyle = "rgba(60, 40, 20, 0.35)";
            roundRect(-size / 2, -size / 2, size, size, 8);
            ctx.stroke(); // no number: the colour alone tells how many lives are left
        } else if (ready(e.m.im)) {
            const im = e.m.im;
            const k = size / Math.max(im.width, im.height);
            ctx.drawImage(im, -im.width * k / 2, -im.height * k / 2, im.width * k, im.height * k);
        }
        ctx.shadowColor = "transparent";
        if (cell.flash > 0) { // white hit flash
            ctx.globalAlpha = cell.flash / 0.15 * 0.7;
            ctx.fillStyle = "#ffffff";
            roundRect(-size / 2, -size / 2, size, size, 8);
            ctx.fill();
        }
        ctx.restore();
    }

    function drawCannon(k) {
        if (!ready(img.support) || !ready(img.barrel)) return;
        const s = CANNON.screenH / CANNON.h;
        const w = CANNON.w * s, h = CANNON.h * s;
        const px = CANNON.pivotX * s, py = CANNON.pivotY * s;
        ctx.save();
        ctx.globalAlpha = DEPTH_ALPHA + 0.1;
        // the support never moves: its pivot sits on the barrel's joint, at the bottom of the screen
        ctx.drawImage(img.support, k.x - px, k.y - py, w, h);
        ctx.translate(k.x, k.y);
        ctx.rotate(k.angle + Math.PI / 2);
        const kick = k.recoil * 6;
        ctx.drawImage(img.barrel, -px, -py + kick, w, h);
        ctx.restore();
    }

    function drawBomb(x, y, r, t, spin) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(spin);
        ctx.strokeStyle = "#c8a46a";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(0, -r);
        ctx.quadraticCurveTo(r * 0.4, -r * 1.5, r * 0.1, -r * 1.8);
        ctx.stroke();
        const flick = 0.6 + 0.4 * Math.sin(t * 20);
        const spark = tint(img.dot, "#ffd23f");
        if (spark) ctx.drawImage(spark, r * 0.1 - 14 * flick, -r * 1.8 - 14 * flick, 28 * flick, 28 * flick);
        const g = ctx.createRadialGradient(-r * 0.35, -r * 0.35, r * 0.1, 0, 0, r);
        g.addColorStop(0, "#7e78a8");
        g.addColorStop(0.4, "#3c3660");
        g.addColorStop(1, "#16142a");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = "#1a1733";
        ctx.stroke();
        ctx.restore();
    }

    function draw(t) {
        ctx.clearRect(0, 0, W, H);
        for (const c of clouds) drawCloud(c, t);
        for (const b of boards) {
            for (const cell of b.cells) drawCell(b, cell, t);
            for (const s of b.shots) drawBomb(s.x, s.y, SHOT_R, s.t, s.t * 10);
            drawCannon(b.cannon);
        }
        for (const p of parts) {
            const k = p.t / p.life;
            if (p.kind === "ring") {
                const r = tint(img.ring, "#ffd23f");
                if (!r) continue;
                const s = p.size * (0.3 + k);
                ctx.globalAlpha = 0.85 * (1 - k);
                ctx.drawImage(r, p.x - s / 2, p.y - s / 2, s, s);
            } else if (p.kind === "puff") {
                const im = tint(img.puff, p.color);
                if (!im) continue;
                const s = p.size * (0.6 + k * 0.8);
                ctx.globalAlpha = 0.8 * (1 - k);
                ctx.drawImage(im, p.x - s / 2, p.y - s / 2, s, s);
            } else if (p.kind === "coin" && ready(img.coin)) {
                ctx.globalAlpha = Math.min(1, (1 - k) * 2.5);
                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.scale(Math.cos(p.spin), 1);
                ctx.drawImage(img.coin, -p.size / 2, -p.size / 2, p.size, p.size);
                ctx.restore();
            } else if (p.kind === "chip") {
                ctx.globalAlpha = 1 - k;
                ctx.save();
                ctx.translate(p.x, p.y);
                ctx.rotate(p.rot);
                ctx.fillStyle = p.color;
                ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
                ctx.restore();
            }
        }
        ctx.globalAlpha = 1;
        for (const tx of texts) {
            const k = tx.t / tx.life;
            const s = 1 + 0.4 * Math.sin(Math.min(1, k * 3) * Math.PI / 2);
            ctx.save();
            ctx.globalAlpha = 1 - Math.max(0, (k - 0.6) / 0.4);
            ctx.translate(tx.x, tx.y - k * 30);
            ctx.scale(s, s);
            ctx.font = '34px "Lilita One", sans-serif';
            ctx.textAlign = "center";
            ctx.lineWidth = 7;
            ctx.strokeStyle = "#2a1650";
            ctx.strokeText("KABOOM!", 0, 0);
            ctx.fillStyle = "#ff9f1c";
            ctx.fillText("KABOOM!", 0, 0);
            ctx.restore();
        }
    }

    let last = performance.now();
    function tick(now) {
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        update(dt);
        draw(now / 1000);
        requestAnimationFrame(tick);
    }

    window.addEventListener("resize", resize);
    new ResizeObserver(() => { if (document.documentElement.clientWidth !== W) resize(); }).observe(document.documentElement);
    resize();
    if (location.search.includes("debug")) window.KB_DEBUG = { boards: () => boards, step: (dt) => update(dt) };
    if (REDUCE) {
        for (const b of boards) { b.state = "play"; b.offsetY = 0; }
        window.addEventListener("load", () => draw(0)); // a still picture: clouds and boards, nothing moves
    } else {
        requestAnimationFrame(tick);
    }
})();
