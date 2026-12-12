// Shared by every page, loaded at the end of <body> after the page's French dictionary (window.I18N_FR).
// 1. Language switch: the English text is in the HTML; elements marked data-i18n="key" get the French
//    version of their content from the dictionary, data-i18n-alt / -aria-label / -title / -href / -content / -lang
//    do the same for an attribute. The choice is remembered (localStorage) for the next pages.
// 2. Fade-in: the blocks of each section fade in once, when they scroll into view.

(() => {
    "use strict";
    const root = document.documentElement;

    // ---------- 1. language ----------
    const FR = Object.assign({
        "nav.home": "Accueil",
        "nav.projects": "Projets",
        "nav.links": "Contact",
    }, window.I18N_FR || {});
    const ATTRS = ["alt", "aria-label", "title", "href", "content", "lang"];
    const original = new Map(); // element -> its English content and attributes, read once

    function english(el) {
        if (!original.has(el)) {
            const attrs = {};
            ATTRS.forEach((a) => { if (el.hasAttribute("data-i18n-" + a)) attrs[a] = el.getAttribute(a); });
            original.set(el, { html: el.innerHTML, attrs });
        }
        return original.get(el);
    }

    function setLanguage(lang) {
        const fr = lang === "fr";
        const missing = [];
        const pick = (key, en) => {
            if (!fr) return en;
            if (FR[key] === undefined) { missing.push(key); return en; }
            return FR[key].replace(/ ([?!:;»])/g, "\u00a0$1").replace(/« /g, "«\u00a0"); // French spacing: no line starts with a ":" or a "?"
        };
        document.querySelectorAll("[data-i18n]").forEach((el) => {
            el.innerHTML = pick(el.dataset.i18n, english(el).html);
        });
        ATTRS.forEach((a) => {
            document.querySelectorAll(`[data-i18n-${a}]`).forEach((el) => {
                el.setAttribute(a, pick(el.getAttribute("data-i18n-" + a), english(el).attrs[a]));
            });
        });
        root.lang = lang;
        const toggle = document.querySelector(".lang-toggle");
        if (toggle) {
            toggle.setAttribute("aria-label", fr ? "Switch to English" : "Passer en français");
            toggle.lang = fr ? "en" : "fr";
        }
        if (missing.length) console.warn("No French text for:", missing.join(", "));
    }

    let lang = "en";
    try { lang = localStorage.getItem("lang") === "fr" ? "fr" : "en"; } catch (e) { /* stay in English */ }
    setLanguage(lang);
    root.classList.remove("i18n-wait");

    const toggle = document.querySelector(".lang-toggle");
    if (toggle) {
        toggle.addEventListener("click", () => {
            lang = lang === "fr" ? "en" : "fr";
            try { localStorage.setItem("lang", lang); } catch (e) { /* not remembered, still switched */ }
            setLanguage(lang);
        });
    }

    // ---------- 2. fade-in ----------
    // Blocks marked .reveal-scroll in the HTML, plus every direct child of a <section> in <main>,
    // except the top of the page (a section whose blocks rise in the .reveal cascade) and blocks
    // that already animate or hold blocks that do.
    const auto = [...document.querySelectorAll("main > section > *")].filter((el) =>
        !el.parentElement.querySelector(":scope > .reveal") &&
        !el.matches(".reveal, .reveal-scroll") && !el.closest(".reveal") && !el.querySelector(".reveal, .reveal-scroll"));
    auto.forEach((el) => el.classList.add("reveal-scroll"));

    const blocks = document.querySelectorAll(".reveal-scroll");
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
        blocks.forEach((el) => el.classList.add("in"));
    } else {
        const io = new IntersectionObserver((entries) => {
            let n = 0; // blocks that appear together come in one after the other
            entries.forEach((e) => {
                if (!e.isIntersecting) return;
                e.target.style.setProperty("--stagger", `${Math.min(n++, 5) * 70}ms`);
                e.target.classList.add("in");
                io.unobserve(e.target);
            });
        }, { rootMargin: "0px 0px -40px 0px" });
        blocks.forEach((el) => io.observe(el));
    }
})();
