// FAQ answers slide open and closed instead of jumping (2026-12-10). <details> stays the source of truth:
// without this script, or with reduced motion, it opens and closes as usual.
(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ease = "cubic-bezier(.2, .7, .2, 1)";
  for (const d of document.querySelectorAll(".faq-list details")) {
    const summary = d.querySelector("summary");
    const body = d.querySelector(":scope > p");
    if (!summary || !body) continue;
    let anim = null;
    summary.addEventListener("click", (e) => {
      e.preventDefault();
      if (anim) anim.cancel();
      const opening = !d.open;
      if (opening) d.open = true;
      const h = body.scrollHeight;
      const pad = getComputedStyle(body).paddingBottom;
      const shut = { height: "0px", paddingBottom: "0px", opacity: 0, transform: "translateY(-4px)" };
      const shown = { height: `${h}px`, paddingBottom: pad, opacity: 1, transform: "none" };
      const from = opening ? shut : shown;
      const to = opening ? shown : shut;
      anim = body.animate([from, to], { duration: opening ? 340 : 260, easing: ease });
      anim.onfinish = () => { anim = null; if (!opening) d.open = false; };
      anim.oncancel = () => { anim = null; };
    });
  }
})();
