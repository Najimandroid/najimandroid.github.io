// Runs in <head>, before the page is drawn. It marks that scripts run (the fade-in hides what it will
// animate only then) and, when the visitor chose French, keeps the page hidden until js/site.js has put
// the French text in, so the English text never flashes first.
// A link can choose the language: ?lang=fr or ?lang=en (the CVs use it). It is remembered like a click on the
// EN / FR switch, then removed from the address so that a reload keeps the visitor's later choice.
(function () {
    var root = document.documentElement;
    root.classList.add("js");
    var asked = /[?&]lang=(fr|en)\b/.exec(location.search);
    try {
        if (asked) {
            localStorage.setItem("lang", asked[1]);
            var query = new URLSearchParams(location.search);
            query.delete("lang");
            history.replaceState(null, "", location.pathname + (query.toString() ? "?" + query : "") + location.hash);
        }
        if (localStorage.getItem("lang") === "fr") {
            root.classList.add("i18n-wait");
            root.lang = "fr";
        }
    } catch (e) { /* storage blocked: stay in English */ }
})();
