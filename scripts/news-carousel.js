"use strict";

(() => {
  document.querySelectorAll(".news-carousel").forEach((carousel) => {
    const grid = carousel.querySelector(".news-grid");
    const previous = carousel.querySelector("[data-news-prev]");
    const next = carousel.querySelector("[data-news-next]");
    const status = carousel.querySelector("[data-news-status]");
    if (!grid || !previous || !next || !status) return;
    const cards = Array.from(grid.children);
    if (!cards.length) return;

    let columns = 1;
    let page = 0;
    status.setAttribute("aria-live", "polite");
    status.setAttribute("aria-atomic", "true");
    carousel.classList.add("news-carousel--ready");
    grid.classList.add("news-grid--paged");

    function render() {
      page = Math.max(0, Math.min(page, Math.ceil(cards.length / columns) - 1));
      const start = page * columns;
      const end = Math.min(start + columns, cards.length);
      const focused = cards.findIndex((card) => card.contains(document.activeElement));
      cards.forEach((card, index) => { card.hidden = index < start || index >= end; });
      grid.style.setProperty("--news-columns", String(columns));
      previous.disabled = page === 0;
      next.disabled = end === cards.length;
      status.textContent = `${start + 1}–${end} / ${cards.length}`;
      if (focused !== -1 && (focused < start || focused >= end)) {
        cards[start].focus({ preventScroll: true });
      }
    }

    function resize() {
      const focused = cards.findIndex((card) => card.contains(document.activeElement));
      const anchor = focused === -1 ? page * columns : focused;
      const width = grid.getBoundingClientRect().width;
      columns = window.innerWidth <= 640 ? 1 : Math.max(1, Math.min(3, Math.floor((width + 28) / 288)));
      page = Math.floor(anchor / columns);
      render();
    }

    previous.addEventListener("click", () => { page -= 1; render(); });
    next.addEventListener("click", () => { page += 1; render(); });
    if (typeof ResizeObserver !== "undefined") {
      new ResizeObserver(resize).observe(grid);
    }
    window.addEventListener("resize", resize);
    resize();
  });
})();
