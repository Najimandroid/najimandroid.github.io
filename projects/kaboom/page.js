// Kaboom Monsters page mockup: lightbox, level editor slideshow, and the ad's moments that seek the video.
(() => {
    "use strict";

    // ---------- lightbox: the whole image, centred in the viewport ----------
    function openLightbox(src, alt) {
        const box = document.createElement("div");
        box.className = "lightbox";
        const im = Object.assign(document.createElement("img"), { src, alt });
        box.appendChild(im);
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
    }

    document.querySelectorAll(".shots img, .whiteboard img").forEach((im) =>
        im.addEventListener("click", () => openLightbox(im.src, im.alt))
    );

    // ---------- level editor slideshow ----------
    const slides = document.getElementById("editorSlides");
    if (slides) {
        const imgs = [...slides.querySelectorAll("img")];
        const dots = [...slides.querySelectorAll(".dots button")];
        let i = 0, timer = null;
        const show = (k) => {
            i = (k + imgs.length) % imgs.length;
            imgs.forEach((im, n) => im.classList.toggle("on", n === i));
            dots.forEach((d, n) => d.classList.toggle("on", n === i));
        };
        const start = () => { clearInterval(timer); timer = setInterval(() => show(i + 1), 3200); };
        dots.forEach((d, n) => d.addEventListener("click", (e) => { e.stopPropagation(); show(n); start(); }));
        slides.addEventListener("click", () => openLightbox(imgs[i].src, imgs[i].alt));
        if (!matchMedia("(prefers-reduced-motion: reduce)").matches) start();
    }

    // ---------- the ad's beats jump to their moment in the video ----------
    const ad = document.getElementById("ad");
    document.querySelectorAll(".beats button").forEach((b) =>
        b.addEventListener("click", () => {
            ad.currentTime = Number(b.dataset.t);
            ad.play().catch(() => {});
            ad.scrollIntoView({ behavior: "smooth", block: "center" });
        })
    );
})();
