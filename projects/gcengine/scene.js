// GCEngine page: background in the look of the engine's editor viewport.
//
// A small software 3D renderer on a 2D canvas. The camera glides forward over the editor's ground grid
// (thin lines every unit, thick ones every 5, both fading with distance, plus the two axis lines), so the
// scene scrolls from the front to the back. Objects appear far ahead in the page margins, at random but
// never too close to each other: block towers, crates, cones, spheres, a ramp with its ball, and, rarely,
// the cat model of the videos (cat.js). Z is up, as in the engine. Shapes are flat-shaded, far to near.
// data-progress on the canvas freezes the scene (used to render the cover, with data-seed to pick the layout);
// reduced motion also freezes it.
(() => {
    "use strict";
    const canvas = document.getElementById("scene");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const STILL = canvas.dataset.progress !== undefined || matchMedia("(prefers-reduced-motion: reduce)").matches;
    const COVER = canvas.dataset.progress !== undefined;

    // ---------- look ----------
    const SKY_TOP = [11, 9, 30], SKY_LOW = [44, 36, 104];
    const HAZE = [40, 33, 96];              // fog colour, also the far ground
    const GROUND_NEAR = [10, 9, 28];
    const GRID = [196, 186, 255];
    const AXIS_X = [255, 112, 140], AXIS_Y = [110, 226, 160];
    const LIGHT = norm([-0.45, -0.35, 0.82]);
    const AMBIENT = 0.4;
    const C = {
        purple: [103, 74, 224], violet: [146, 112, 255], blue: [74, 122, 255], pink: [232, 90, 150],
        teal: [46, 184, 170], gold: [240, 184, 64],
    };
    const PALETTE = [C.purple, C.violet, C.blue, C.pink, C.teal];

    // ---------- camera and world ----------
    const CAM_Z = 4.2, PITCH = 15 * Math.PI / 180, FOV = 56 * Math.PI / 180;
    const SPEED = 1.0;                      // units per second: a slow glide
    const NEAR = 0.3, FAR = 100, SPAWN_AHEAD = 92;
    const SIDE_MIN = 7.5, SIDE_MAX = 28;    // objects stay in the margins, beside the text column
    const GAP = 3.0;                        // free space kept between two objects
    const CAT_CHANCE = 0.04;                // the cat is a rare spawn
    const cosP = Math.cos(PITCH), sinP = Math.sin(PITCH);

    // ---------- small maths ----------
    function norm(v) { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }
    function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
    function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
    function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
    function mix(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
    function rgb(c, a = 1) { return `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`; }
    function smooth(e0, e1, x) { const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0))); return t * t * (3 - 2 * t); }
    function rotZ(p, a) { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k - p[1] * s, p[0] * s + p[1] * k, p[2]]; }
    let seed = COVER ? +(canvas.dataset.seed || 7) : (Math.random() * 1e9) | 0;
    function rand() { // mulberry32, seeded so the cover is always the same picture
        seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
        let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    const between = (lo, hi) => lo + rand() * (hi - lo);
    const pick = (arr) => arr[(rand() * arr.length) | 0];

    // ---------- meshes, built around their own origin (on the ground) ----------
    // Each face: points, normal, centre and its colour already lit (the light does not move).
    function mesh() {
        const faces = [];
        const add = (pts, color, center) => {
            let n = norm(cross(sub(pts[1], pts[0]), sub(pts[2], pts[0])));
            const c = pts.reduce((s, p) => [s[0] + p[0] / pts.length, s[1] + p[1] / pts.length, s[2] + p[2] / pts.length], [0, 0, 0]);
            if (center && dot(n, sub(c, center)) < 0) n = [-n[0], -n[1], -n[2]]; // outward
            const shade = AMBIENT + (1 - AMBIENT) * Math.max(0, dot(n, LIGHT));
            faces.push({ pts, n, c, color: color.map((v) => Math.min(255, v * shade)) });
        };
        const api = {
            faces,
            box(c, h, color, a = 0) {
                const v = [];
                for (const sz of [-1, 1]) for (const sy of [-1, 1]) for (const sx of [-1, 1]) {
                    const q = rotZ([sx * h[0], sy * h[1], sz * h[2]], a);
                    v.push([c[0] + q[0], c[1] + q[1], c[2] + q[2]]);
                }
                [[0, 1, 3, 2], [4, 5, 7, 6], [0, 1, 5, 4], [2, 3, 7, 6], [0, 2, 6, 4], [1, 3, 7, 5]]
                    .forEach((f) => add(f.map((i) => v[i]), color, c));
                return api;
            },
            cone(b, r, h, color, seg = 14) {
                const top = [b[0], b[1], b[2] + h], center = [b[0], b[1], b[2] + h / 3];
                for (let i = 0; i < seg; i++) {
                    const a0 = (i / seg) * Math.PI * 2, a1 = ((i + 1) / seg) * Math.PI * 2;
                    add([[b[0] + r * Math.cos(a0), b[1] + r * Math.sin(a0), b[2]], [b[0] + r * Math.cos(a1), b[1] + r * Math.sin(a1), b[2]], top], color, center);
                }
                return api;
            },
            sphere(c, r, color, su = 12, sv = 8) {
                const p = (i, j) => {
                    const u = (i / su) * Math.PI * 2, w = (j / sv) * Math.PI;
                    return [c[0] + r * Math.sin(w) * Math.cos(u), c[1] + r * Math.sin(w) * Math.sin(u), c[2] + r * Math.cos(w)];
                };
                for (let j = 0; j < sv; j++) for (let i = 0; i < su; i++) {
                    const q = [p(i, j), p(i + 1, j), p(i + 1, j + 1), p(i, j + 1)];
                    add(j === 0 ? [q[0], q[2], q[3]] : j === sv - 1 ? [q[0], q[1], q[2]] : q, color, c);
                }
                return api;
            },
            ramp(len, wid, hgt, color, a) { // a wedge rising along its local +X
                const P = (x, y, z) => rotZ([x, y, z], a);
                const l = len / 2, w = wid / 2;
                const A = P(-l, -w, 0), B = P(l, -w, 0), Cc = P(l, w, 0), D = P(-l, w, 0), E = P(l, -w, hgt), F = P(l, w, hgt);
                const center = P(l / 3, 0, hgt / 3);
                [[A, B, Cc, D], [A, E, F, D], [B, E, F, Cc], [A, B, E], [D, Cc, F]].forEach((f) => add(f, color, center));
                return api;
            },
            raw(pts, color) { add(pts, color, null); return api; },
        };
        return api;
    }

    // ---------- the kinds of objects; r = radius used for the spacing ----------
    const KINDS = [
        { w: 34, r: 1.1, make() { // a leaning tower of 2 to 5 blocks
            const m = mesh(); let z = 0;
            const n = 2 + ((rand() * 4) | 0), size = between(0.4, 0.62), turn = between(-0.5, 0.5);
            for (let i = 0; i < n; i++) {
                const h = size * between(0.85, 1.05);
                m.box([between(-0.07, 0.07), between(-0.07, 0.07), z + h], [h, h, h], pick(PALETTE), turn + between(-0.25, 0.25));
                z += 2 * h + 0.01;
            }
            return m.faces;
        } },
        { w: 14, r: 0.9, make: () => mesh().cone([0, 0, 0], between(0.45, 0.8), between(1.2, 2), pick([C.pink, C.violet, C.teal])).faces },
        { w: 14, r: 0.9, make() { const r = between(0.45, 0.85); return mesh().sphere([0, 0, r], r, pick([C.gold, C.blue, C.teal])).faces; } },
        { w: 12, r: 1.4, make() { // a 3-2-1 pyramid of crates, like the physics test
            const m = mesh(), c = between(0.3, 0.4), turn = between(-0.6, 0.6);
            for (let row = 0; row < 3; row++) for (let k = 0; k < 3 - row; k++) {
                const q = rotZ([(k - (2 - row) / 2) * (2 * c + 0.03), 0, 0], turn);
                m.box([q[0], q[1], c + row * (2 * c + 0.01)], [c, c, c], PALETTE[(row + k) % PALETTE.length], turn);
            }
            return m.faces;
        } },
        { w: 9, r: 2, make() { // a ramp with its ball waiting at the top
            const a = between(0, Math.PI * 2), m = mesh().ramp(3.2, 1.2, 1.1, C.purple, a);
            const top = rotZ([1.25, 0, 0], a);
            return m.sphere([top[0], top[1], 1.55], 0.45, C.gold).faces;
        } },
        { w: 12, r: 0.8, make() { const h = between(0.4, 0.6); return mesh().box([0, 0, h], [h, h, h], pick(PALETTE), between(0, 1.5)).faces; } },
    ];
    const TOTAL_W = KINDS.reduce((s, k) => s + k.w, 0);

    // The cat model of the videos, reduced (cat.js): length along Y, head towards -Y, feet at z = 0.
    let catFaces = null;
    function makeCat(scale, a) {
        const data = window.GC_CAT;
        if (!data) return null;
        const m = mesh();
        const P = (i) => rotZ([data.v[i * 3] / 1000 * scale, data.v[i * 3 + 1] / 1000 * scale, data.v[i * 3 + 2] / 1000 * scale], a);
        for (let t = 0; t < data.f.length; t += 3) {
            const c = data.c[t / 3];
            m.raw([P(data.f[t]), P(data.f[t + 1]), P(data.f[t + 2])], [(c >> 16) & 255, (c >> 8) & 255, c & 255]);
        }
        return m.faces;
    }

    // ---------- spawning ----------
    const objects = [];                     // { x, y, r, faces }
    let camY = 0;
    const next = { "-1": 0, "1": 0 };       // how far ahead each margin is filled
    function fits(x, y, r) {
        for (const o of objects) if (Math.hypot(o.x - x, o.y - y) < o.r + r + GAP) return false;
        return true;
    }
    function spawn(side, y) {
        const isCat = rand() < CAT_CHANCE && !objects.some((o) => o.cat);
        let kind = null;
        if (!isCat) { let w = rand() * TOTAL_W; kind = KINDS.find((k) => (w -= k.w) < 0) || KINDS[0]; }
        const r = isCat ? 2.4 : kind.r;
        for (let tries = 0; tries < 10; tries++) {
            const x = side * between(SIDE_MIN + r * 0.5, SIDE_MAX), yy = y + between(-1, 1);
            if (!fits(x, yy, r)) continue;
            const faces = isCat ? makeCat(1.5, (rand() < 0.5 ? 0.5 : -0.5) * Math.PI + between(-0.35, 0.35)) : kind.make();
            if (faces) objects.push({ x, y: yy, r, faces, cat: isCat });
            return;
        }
    }
    function fill() {
        for (const side of [-1, 1]) {
            while (next[side] < camY + SPAWN_AHEAD) {
                spawn(side, next[side]);
                next[side] += between(2.4, 4.6);
            }
        }
        for (let i = objects.length - 1; i >= 0; i--) if (objects[i].y < camY - 4) objects.splice(i, 1);
    }

    // ---------- drawing ----------
    let W = 0, H = 0, dpr = 1, f = 1, cx = 0, cy = 0;
    function resize() {
        dpr = COVER ? Math.min(window.devicePixelRatio || 1, 2) : 1; // a soft, fogged background needs no retina pixels
        W = Math.round(innerWidth * dpr); H = Math.round(innerHeight * dpr);
        canvas.width = W; canvas.height = H;
        f = Math.min(H / (2 * Math.tan(FOV / 2)), W / (2 * Math.tan(0.75)));
        cx = W / 2; cy = H * 0.6;
        draw();
    }

    function draw() {
        const cam = [0, camY, CAM_Z];
        const view = (x, y, z) => { y -= cam[1]; z -= cam[2]; x -= cam[0]; return [x, y * cosP - z * sinP, y * sinP + z * cosP]; };
        const proj = (v) => [cx + (f * v[0]) / v[1], cy - (f * v[2]) / v[1]];
        const horizon = cy - f * Math.tan(PITCH);

        // sky and ground
        let g = ctx.createLinearGradient(0, 0, 0, horizon);
        g.addColorStop(0, rgb(SKY_TOP)); g.addColorStop(1, rgb(SKY_LOW));
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, Math.ceil(horizon));
        g = ctx.createLinearGradient(0, horizon, 0, H);
        g.addColorStop(0, rgb(HAZE)); g.addColorStop(0.35, rgb(mix(HAZE, GROUND_NEAR, 0.75))); g.addColorStop(1, rgb(GROUND_NEAR));
        ctx.fillStyle = g; ctx.fillRect(0, Math.floor(horizon), W, H - horizon);

        // grid: segments grouped by colour and opacity, one stroke per group
        const groups = new Map();
        const seg = (ax, ay, bx, by, color, alpha, width) => {
            if (alpha < 0.02) return;
            let va = view(ax, ay, 0), vb = view(bx, by, 0);
            if (va[1] < NEAR && vb[1] < NEAR) return;
            if (va[1] < NEAR) va = mix(va, vb, (NEAR - va[1]) / (vb[1] - va[1]));
            else if (vb[1] < NEAR) vb = mix(vb, va, (NEAR - vb[1]) / (va[1] - vb[1]));
            const q = Math.round(alpha * 20) / 20, key = color === GRID ? `g${q}${width}` : `${color}${q}${width}`;
            let gr = groups.get(key);
            if (!gr) groups.set(key, gr = { color, alpha: q, width, list: [] });
            gr.list.push(proj(va), proj(vb));
        };
        const lineAlpha = (d, thick) => thick ? 0.34 * (1 - smooth(10, 85, d)) : 0.15 * (1 - smooth(5, 30, d));
        for (let y = Math.ceil(camY + 0.5); y <= camY + 88; y++) { // lines along X
            const d = y - camY;
            if (y === 0) seg(-80, 0, 80, 0, AXIS_X, 0.55 * (1 - smooth(20, 90, d)), 1.6);
            else seg(-80, y, 80, y, GRID, lineAlpha(d, y % 5 === 0), y % 5 === 0 ? 1.3 : 1);
        }
        // Lines along Y, cut in pieces so they fade with distance. The pieces are fixed on the grid (no shimmer
        // while moving) and get longer far away, where the fade is slow. Pieces outside the view are skipped.
        const halfView = ((W / 2) / f) * 1.1;
        const start = Math.floor(camY / 2) * 2;
        for (let x = -60; x <= 60; x++) {
            const thick = x % 5 === 0, reach = x === 0 ? 90 : thick ? 85 : 30;
            for (let y = start, step = 2; y < camY + reach; y += step) {
                const want = y - camY < 16 ? 2 : y - camY < 40 ? 4 : 8;
                if (want > step && y % want === 0) step = want;
                const far = y + step - camY;
                if (Math.abs(x) > halfView * (Math.max(0, far) * cosP + CAM_Z * sinP) + 1) continue;
                const d = y + step / 2 - camY;
                if (x === 0) seg(0, y, 0, y + step, AXIS_Y, 0.5 * (1 - smooth(20, 90, d)), 1.6);
                else seg(x, y, x, y + step, GRID, lineAlpha(Math.hypot(d, x * 0.5), thick), thick ? 1.3 : 1);
            }
        }
        ctx.lineCap = "round";
        for (const gr of groups.values()) {
            ctx.strokeStyle = rgb(gr.color, gr.alpha);
            ctx.lineWidth = gr.width * dpr;
            ctx.beginPath();
            for (let i = 0; i < gr.list.length; i += 2) { ctx.moveTo(gr.list[i][0], gr.list[i][1]); ctx.lineTo(gr.list[i + 1][0], gr.list[i + 1][1]); }
            ctx.stroke();
        }

        // objects: back faces culled, far to near (painter's algorithm), fog towards the horizon
        const visible = [];
        for (const o of objects) {
            const depth0 = o.y - camY;
            if (depth0 < -3 || depth0 > FAR) continue;
            const eye = [cam[0] - o.x, cam[1] - o.y, cam[2]];
            for (const face of o.faces) {
                if (dot(face.n, sub(eye, face.c)) <= 0) continue;
                let depth = 0, ok = true;
                const pts = [];
                for (const p of face.pts) {
                    const v = view(p[0] + o.x, p[1] + o.y, p[2]);
                    if (v[1] < NEAR) { ok = false; break; }
                    depth += v[1]; pts.push(proj(v));
                }
                if (ok) visible.push({ pts, depth: depth / face.pts.length, color: face.color });
            }
        }
        visible.sort((a, b) => b.depth - a.depth);
        ctx.lineJoin = "round";
        ctx.lineWidth = 0.8 * dpr;
        for (const v of visible) {
            const c = rgb(mix(v.color, HAZE, Math.pow(smooth(6, 92, v.depth), 0.9) * 0.93));
            ctx.fillStyle = c; ctx.strokeStyle = c;
            ctx.beginPath();
            ctx.moveTo(v.pts[0][0], v.pts[0][1]);
            for (let i = 1; i < v.pts.length; i++) ctx.lineTo(v.pts[i][0], v.pts[i][1]);
            ctx.closePath(); ctx.fill(); ctx.stroke();
        }

        // a soft glow along the horizon, and the far objects fading into it
        g = ctx.createLinearGradient(0, horizon - 60 * dpr, 0, horizon + 40 * dpr);
        g.addColorStop(0, rgb(SKY_LOW, 0)); g.addColorStop(0.6, rgb([92, 78, 190], 0.22)); g.addColorStop(1, rgb(HAZE, 0));
        ctx.fillStyle = g; ctx.fillRect(0, horizon - 60 * dpr, W, 100 * dpr);
    }

    // ---------- start ----------
    fill();
    addEventListener("resize", resize);
    resize();
    if (STILL) return;

    let last = performance.now();
    function frame(now) {
        const dt = Math.min(0.1, (now - last) / 1000);
        last = now;
        camY += SPEED * dt;
        fill();
        draw();
        requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
})();
