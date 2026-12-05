// Fish Fighters page mockup: image gallery (main view, thumbnails, arrows, keyboard, swipe),
// a lightbox for the tool images, and the margin rocks resting on the seabed at the end of the page.

// Rocks are fixed at the bottom of the screen; once the seabed scrolls into view they stand on the sand instead,
// with their foot buried behind it (the seabed is drawn above them).
(() => {
    "use strict";
    const seabed = document.querySelector(".seabed");
    const rocks = document.querySelectorAll(".side");
    if (!seabed || !rocks.length) return;
    const SAND_LINE = 70; // the sand's surface, in px above the bottom of the seabed
    const BURIED = 12;    // how deep the rocks' foot goes into the sand
    function place() {
        const sand = seabed.getBoundingClientRect().bottom - SAND_LINE + BURIED;
        const lift = Math.max(0, innerHeight - sand);
        rocks.forEach((r) => (r.style.bottom = `${lift}px`));
    }
    addEventListener("scroll", place, { passive: true });
    addEventListener("resize", place);
    place();
})();
(() => {
    "use strict";
    // Click a tool image or loop to see it full size; click anywhere or press Escape to close.
    document.querySelectorAll(".tool-media img, .tool-media video, .gallery-main img, .sketches img").forEach((media) =>
        media.addEventListener("click", () => {
            const box = document.createElement("div");
            box.className = "lightbox";
            let big;
            if (media.tagName === "VIDEO") {
                big = document.createElement("video");
                Object.assign(big, { src: media.currentSrc || media.src, autoplay: true, loop: true, muted: true, playsInline: true });
            } else {
                big = document.createElement("img");
                Object.assign(big, { src: media.src, alt: media.alt });
            }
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

(() => {
    "use strict";
    const gallery = document.getElementById("gallery");
    if (!gallery) return;
    const main = gallery.querySelector(".gallery-main img");
    const thumbs = [...gallery.querySelectorAll(".gallery-thumbs img")];
    let index = 0;

    function show(i) {
        index = (i + thumbs.length) % thumbs.length;
        main.src = thumbs[index].src;
        main.alt = thumbs[index].alt;
        thumbs.forEach((t, k) => t.classList.toggle("active", k === index));
    }

    thumbs.forEach((t, k) => t.addEventListener("click", () => show(k)));
    gallery.querySelector(".prev").addEventListener("click", () => show(index - 1));
    gallery.querySelector(".next").addEventListener("click", () => show(index + 1));

    gallery.tabIndex = 0;
    gallery.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft") show(index - 1);
        if (e.key === "ArrowRight") show(index + 1);
    });

    let startX = null;
    gallery.addEventListener("touchstart", (e) => (startX = e.touches[0].clientX), { passive: true });
    gallery.addEventListener("touchend", (e) => {
        if (startX === null) return;
        const dx = e.changedTouches[0].clientX - startX;
        if (Math.abs(dx) > 40) show(index + (dx < 0 ? 1 : -1));
        startX = null;
    });
})();
