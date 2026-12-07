"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const source = fs.readFileSync(path.join(__dirname, "../scripts/news-carousel.js"), "utf8");

function setup(width, viewport, count = 7) {
  const document = { activeElement: null };
  const classes = () => ({ add() {} });
  const cards = Array.from({ length: count }, () => ({
    hidden: false,
    contains(element) { return element === this; },
    focus() { document.activeElement = this; }
  }));
  const grid = {
    children: cards, classList: classes(),
    style: { setProperty(key, value) { this[key] = value; } },
    getBoundingClientRect: () => ({ width })
  };
  const button = () => ({ addEventListener(type, handler) { this[type] = handler; } });
  const previous = button();
  const next = button();
  const status = { setAttribute(key, value) { this[key] = value; } };
  const elements = { ".news-grid": grid, "[data-news-prev]": previous, "[data-news-next]": next, "[data-news-status]": status };
  const carousel = { classList: classes(), querySelector: (selector) => elements[selector] };
  document.querySelectorAll = () => [carousel];
  const window = { innerWidth: viewport, addEventListener(type, handler) { this[type] = handler; } };
  vm.runInNewContext(source, { document, window });
  return {
    cards, grid, previous, next, status, document,
    resize(newWidth, newViewport) { width = newWidth; window.innerWidth = newViewport; window.resize(); },
    visible() { return cards.map((card, index) => card.hidden ? null : index).filter((index) => index !== null); }
  };
}

const desktop = setup(900, 1200);
assert.deepEqual(desktop.visible(), [0, 1, 2]);
assert.equal(desktop.previous.disabled, true);
assert.equal(desktop.next.disabled, false);
assert.equal(desktop.status["aria-live"], "polite");
desktop.next.click();
assert.deepEqual(desktop.visible(), [3, 4, 5]);
desktop.next.click();
assert.deepEqual(desktop.visible(), [6]);
assert.equal(desktop.next.disabled, true);
assert.equal(desktop.status.textContent, "7–7 / 7");
desktop.next.click();
assert.deepEqual(desktop.visible(), [6], "end is clamped");
desktop.previous.click();
assert.deepEqual(desktop.visible(), [3, 4, 5]);
desktop.resize(550, 800);
assert.deepEqual(desktop.visible(), [2, 3], "resize keeps the former first card visible");
desktop.document.activeElement = desktop.cards[3];
desktop.resize(180, 375);
assert.deepEqual(desktop.visible(), [3], "resize preserves focused card");
desktop.next.click();
assert.equal(desktop.document.activeElement, desktop.cards[4], "hidden card cannot retain focus");
assert.deepEqual(desktop.visible(), [4]);
desktop.resize(1200, 1400);
assert.deepEqual(desktop.visible(), [3, 4, 5]);
assert.equal(desktop.grid.style["--news-columns"], "3", "columns capped at three");
assert.equal(setup(548, 900).visible().length, 2);
assert.equal(setup(547, 900).visible().length, 1);
assert.equal(setup(600, 640).visible().length, 1, "mobile always shows one whole card");
const single = setup(900, 1200, 1);
assert.equal(single.previous.disabled, true);
assert.equal(single.next.disabled, true);
assert.doesNotThrow(() => setup(900, 1200, 0));
console.log("News carousel: paging, responsive columns, bounds, live status and focus passed");
