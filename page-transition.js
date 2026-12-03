(() => {
  document.addEventListener("click", (event) => {
    const link = event.target.closest("a[href]");
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

    const href = link.getAttribute("href");
    if (!href || href.startsWith("#") || !/\.html(?:[#?].*)?$/.test(href)) return;

    const target = new URL(href, window.location.href);
    if (target.origin !== window.location.origin) return;

    event.preventDefault();

    const overlay = document.createElement("div");
    overlay.setAttribute("aria-label", "Loading ConfiCall");
    Object.assign(overlay.style, {
      position: "fixed",
      inset: "0",
      zIndex: "999999",
      background: "#fff"
    });

    const frame = document.createElement("iframe");
    frame.src = "flash.html";
    Object.assign(frame.style, {
      width: "100%",
      height: "100%",
      border: "0",
      display: "block"
    });

    overlay.appendChild(frame);
    document.body.appendChild(overlay);

    window.setTimeout(() => {
      window.location.href = target.href;
    }, 1200);
  });
})();
