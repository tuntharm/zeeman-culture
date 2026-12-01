(() => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const galleries = [];
  for (const gallery of document.querySelectorAll("[data-case-gallery]")) {
    const track = gallery.querySelector(".case-track");
    const frames = [...track.querySelectorAll(".case-frame")];
    if (frames.length < 2) continue;
    const controls = gallery.querySelector(".case-gallery-controls");
    const prev = controls.querySelector("[data-case-prev]");
    const next = controls.querySelector("[data-case-next]");
    function update() {
      controls.hidden =
        track.clientWidth === 0 || track.scrollWidth <= track.clientWidth + 2;
      if (controls.hidden) return;
      const bounds = track.getBoundingClientRect();
      const visible = frames
        .map((frame, index) => ({ rect: frame.getBoundingClientRect(), index }))
        .filter(
          ({ rect }) =>
            rect.left >= bounds.left - 2 && rect.right <= bounds.right + 2,
        );
      if (visible.length) {
        const first = visible[0].index + 1;
        const last = visible.at(-1).index + 1;
        controls.querySelector("[data-case-position]").textContent =
          (first === last ? first : first + "–" + last) +
          " of " +
          frames.length;
      }
      prev.disabled = track.scrollLeft <= 2;
      next.disabled =
        track.scrollLeft >= track.scrollWidth - track.clientWidth - 2;
    }
    // WebKit can snap to the last image during the first image/font layout.
    // A gesture on this visible track enables snapping without resetting history.
    function enableSnap() {
      if (track.clientWidth && track.scrollWidth > track.clientWidth + 2)
        track.dataset.snapReady = "";
    }
    for (const event of ["pointerdown", "keydown", "wheel"])
      track.addEventListener(event, enableSnap, { passive: true });
    function step(direction) {
      enableSnap();
      const width = frames[1].offsetLeft - frames[0].offsetLeft;
      track.scrollBy({
        left: direction * width,
        behavior: reduced.matches ? "instant" : "smooth",
      });
    }
    prev.addEventListener("click", () => step(-1));
    next.addEventListener("click", () => step(1));
    track.addEventListener("scroll", update, { passive: true });
    new ResizeObserver(update).observe(track);
    galleries.push(update);
    update();
  }
  function updateActivity() {
    const active = location.hash === "#instagram" ? "instagram" : "offline";
    for (const link of document.querySelectorAll("[data-activity-link]")) {
      if (link.dataset.activityLink === active)
        link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
    for (const update of galleries) update();
  }
  window.addEventListener("hashchange", updateActivity);
  updateActivity();
})();
