// GCEngine page: the gallery (main view, thumbnails, arrows, keyboard, swipe) and a lightbox for its screenshots.

(() => {
    "use strict";
    // One item of .gallery-main is shown at a time, picked by its thumbnail or the arrows.
    // A video that is hidden is paused; the silent physics clip plays in a loop while it is shown.
    const gallery = document.getElementById("gallery");
    if (!gallery) return;
    const items = [...gallery.querySelectorAll(".gallery-main > img, .gallery-main > video")];
    const thumbs = [...gallery.querySelectorAll(".gallery-thumbs button")];
    let index = 0;

    function show(i) {
        index = (i + items.length) % items.length;
        items.forEach((item, k) => {
            item.hidden = k !== index;
            if (item.tagName === "VIDEO" && k !== index) item.pause();
        });
        const current = items[index];
        if (current.tagName === "VIDEO" && current.muted) current.play().catch(() => {});
        thumbs.forEach((t, k) => t.classList.toggle("active", k === index));
    }

    thumbs.forEach((t, k) => t.addEventListener("click", () => show(k)));
    gallery.querySelector(".prev").addEventListener("click", () => show(index - 1));
    gallery.querySelector(".next").addEventListener("click", () => show(index + 1));

    // Arrow keys and swipes change item, except on a video (they seek there).
    gallery.tabIndex = 0;
    gallery.addEventListener("keydown", (e) => {
        if (e.target.tagName === "VIDEO") return;
        if (e.key === "ArrowLeft") show(index - 1);
        if (e.key === "ArrowRight") show(index + 1);
    });
    let startX = null;
    gallery.addEventListener("touchstart", (e) => (startX = e.target.tagName === "VIDEO" ? null : e.touches[0].clientX), { passive: true });
    gallery.addEventListener("touchend", (e) => {
        if (startX === null) return;
        const dx = e.changedTouches[0].clientX - startX;
        if (Math.abs(dx) > 40) show(index + (dx < 0 ? 1 : -1));
        startX = null;
    });
})();

(() => {
    "use strict";
    // Click a screenshot to see it full size; click anywhere or press Escape to close.
    document.querySelectorAll(".gallery-main > img").forEach((img) =>
        img.addEventListener("click", () => {
            const box = document.createElement("div");
            box.className = "lightbox";
            const big = document.createElement("img");
            Object.assign(big, { src: img.src, alt: img.alt });
            box.appendChild(big);
            const close = () => {
                box.remove();
                document.body.classList.remove("no-scroll");
                document.removeEventListener("keydown", onKey);
            };
            const onKey = (e) => { if (e.key === "Escape") close(); };
            box.addEventListener("click", close);
            document.addEventListener("keydown", onKey);
            document.body.classList.add("no-scroll");
            document.body.appendChild(box);
        })
    );
})();
