// Runs in <head>, before the page is drawn. It marks that scripts run (the fade-in hides what it will
// animate only then) and, when the visitor chose French, keeps the page hidden until js/site.js has put
// the French text in, so the English text never flashes first.
(function () {
    var root = document.documentElement;
    root.classList.add("js");
    try {
        if (localStorage.getItem("lang") === "fr") {
            root.classList.add("i18n-wait");
            root.lang = "fr";
        }
    } catch (e) { /* storage blocked: stay in English */ }
})();
