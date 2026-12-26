/* CINÉVA v279 — watchlist page identity only. No library data or feature logic is changed. */
(() => {
  "use strict";
  const TITLE_ID = "title";
  const PAGE_CLASS = "cineva-watchlist-view";
  const WATCHLIST_TITLE = "قرار است تماشا کنم";

  function syncWatchlistPage(title) {
    if (!title) return;
    const raw = title.textContent || "";
    const normalized = raw.replace(/\s+/g, " ").trim();
    const isWatchlist = normalized.startsWith(WATCHLIST_TITLE);
    const main = document.querySelector("main");
    if (main) main.classList.toggle(PAGE_CLASS, isWatchlist);

    // Remove the old flag glyph only from this page's visible heading.
    if (isWatchlist && normalized.includes("⚑")) {
      title.textContent = normalized.replace(/\s*⚑\s*/g, " ").replace(/\s+/g, " ").trim();
    }
  }

  function install() {
    const title = document.getElementById(TITLE_ID);
    if (!title) return;
    syncWatchlistPage(title);
    if (title.dataset.cinevaWatchlistObserver === "279") return;
    const observer = new MutationObserver(() => syncWatchlistPage(title));
    observer.observe(title, { childList: true, characterData: true, subtree: true });
    title.dataset.cinevaWatchlistObserver = "279";
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", install, { once: true });
  } else {
    install();
  }
})();
