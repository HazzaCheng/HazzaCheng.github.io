(() => {
    const switcher = document.querySelector(".weekly-switch");
    const article = switcher?.closest(".article-content");
    if (!article) return;

    const full = switcher.querySelector('[data-mode="full"]');
    const skim = switcher.querySelector('[data-mode="skim"]');
    const setMode = readingMode => {
        article.classList.toggle("weekly-skim", readingMode === "skim");
        full.setAttribute("aria-pressed", String(readingMode === "full"));
        skim.setAttribute("aria-pressed", String(readingMode === "skim"));
    };
    full.addEventListener("click", () => setMode("full"));
    skim.addEventListener("click", () => setMode("skim"));
    switcher.hidden = false;

    const jump = (heading, focus) => {
        if (!heading) return;
        heading.scrollIntoView({ block: "start" });
        if (focus) {
            heading.tabIndex = -1;
            heading.focus({ preventScroll: true });
        }
    };
    article.querySelectorAll(".weekly-expand").forEach(button => {
        button.addEventListener("click", () => {
            setMode("full");
            jump(document.getElementById(button.dataset.section), true);
        });
    });
    const revealTarget = () => {
        if (!location.hash) return;
        const heading = document.getElementById(decodeURIComponent(location.hash.slice(1)));
        if (heading?.closest(".weekly-depth") && article.classList.contains("weekly-skim")) {
            setMode("full");
            jump(heading, false);
        }
    };
    window.addEventListener("hashchange", revealTarget);
    revealTarget();

    const offlineNav = document.querySelector("[data-weekly-offline-nav]");
    if (!offlineNav) return;
    const links = [...offlineNav.querySelectorAll('a[href^="#s"]')];
    const headings = links.map(link => document.getElementById(link.hash.slice(1)));
    const highlight = () => {
        const active = headings.reduce((current, heading, index) =>
            heading.getBoundingClientRect().top <= 72 ? index : current, 0);
        links.forEach((link, index) => {
            if (index === active) link.setAttribute("aria-current", "location");
            else link.removeAttribute("aria-current");
        });
    };
    let scheduled = false;
    addEventListener("scroll", () => {
        if (scheduled) return;
        scheduled = true;
        requestAnimationFrame(() => { highlight(); scheduled = false; });
    }, { passive: true });
    offlineNav.addEventListener("click", event => {
        if (event.target.closest("a") && matchMedia("(max-width: 760px)").matches) {
            offlineNav.closest("details").open = false;
        }
    });
    highlight();
})();
