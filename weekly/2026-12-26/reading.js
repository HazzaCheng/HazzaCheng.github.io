(() => {
    const switcher = document.querySelector(".weekly-switch");
    const article = switcher?.closest(".article-content");
    if (!article) return;

    const buttons = switcher.querySelectorAll("button");
    const setMode = skim => {
        article.classList.toggle("weekly-skim", skim);
        buttons[0].setAttribute("aria-pressed", String(!skim));
        buttons[1].setAttribute("aria-pressed", String(skim));
    };
    buttons[0].addEventListener("click", () => setMode(false));
    buttons[1].addEventListener("click", () => setMode(true));
    article.querySelectorAll(".weekly-expand").forEach(button => {
        button.addEventListener("click", () => {
            setMode(false);
            const heading = document.getElementById(button.dataset.section);
            heading.scrollIntoView({ block: "start" });
            heading.tabIndex = -1;
            heading.focus({ preventScroll: true });
        });
    });
    switcher.hidden = false;

    const lab = document.getElementById("music-lab");
    const get = name => lab.querySelector("#music-" + name);
    const share = get("p");
    const draw = () => {
        const p = Number(share.value) / 100;
        const dpo = p * 2.71 + (1 - p) * 10.98;
        const grpo = p * 2.51 + (1 - p) * 11.53;
        get("share").textContent = share.value + "%";
        for (const [key, value] of [["a", dpo], ["b", grpo]]) {
            get(key).textContent = value.toFixed(3) + "%";
            get("t" + key).style.width = (100 * value / 12) + "%";
        }
        const lead = Math.abs(dpo - grpo).toFixed(4).replace(/0$/, "");
        get("delta").textContent = (dpo > grpo ? "DPO" : "GRPO") + " 领先 " + lead + " 个百分点";
    };
    share.addEventListener("input", draw);
    draw();
    lab.hidden = false;
    const revealExperiment = () => {
        if (location.hash === "#music-lab") {
            setMode(false);
            lab.scrollIntoView({ block: "start" });
        }
    };
    window.addEventListener("hashchange", revealExperiment);
    revealExperiment();
})();
