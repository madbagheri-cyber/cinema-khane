/* CINÉVA v282 — legal media source finder.
   This module never extracts protected streams or invents download URLs.
   It opens title-specific searches for providers whose official rights model is documented. */
(() => {
  "use strict";
  const OVERLAY_ID = "cinevaActionOverlay";
  const SOURCES = Object.freeze([
    {
      id: "parsimondo",
      name: "پارسی‌موندو",
      host: "parsimondo.de",
      home: "https://parsimondo.de/fa/",
      searchDomain: "parsimondo.de/fa",
      access: "رایگان، بدون ثبت‌نام و اشتراک",
      mode: "پخش آنلاین از کانال‌های رسمی صاحبان اثر",
      note: "این پلتفرم می‌گوید ویدئوها را فقط از کانال‌های رسمی صاحبان حقوق، تهیه‌کنندگان و شبکه‌ها نمایش می‌دهد. دانلود مستقیم از خود پارسی‌موندو ارائه نمی‌شود و بدون‌سانسور بودن هر عنوان باید در صفحه همان اثر بررسی شود."
    },
    {
      id: "nmedia",
      name: "ندا مدیا",
      host: "nmedia.ir",
      home: "https://nmedia.ir/iranian-movies/",
      searchDomain: "nmedia.ir",
      access: "برخی عنوان‌ها رایگان؛ برخی خرید قانونی",
      mode: "دانلود و پخش در صورت ارائه لینک رایگان",
      note: "ندا مدیا اعلام می‌کند لینک‌ها از فهرست قانونی سکوی فروش همکار می‌آیند. طبق راهنمای سایت، لینک رایگان و پخش آنلاین فقط با اینترنت ایران کار می‌کند؛ بنابراین از آلمان ممکن است در دسترس نباشد. بدون‌سانسور بودن هر عنوان جداگانه باید بررسی شود."
    }
  ]);

  const normalizeDigits = value => String(value || "").replace(/[۰-۹]/g, d => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d))).replace(/[٠-٩]/g, d => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));
  const cleanText = value => String(value || "").replace(/\\s+/g, " ").trim();

  function getContext(button) {
    const title = cleanText(document.getElementById("d-title")?.textContent);
    const meta = cleanText(document.getElementById("d-meta")?.textContent);
    const yearMatch = normalizeDigits(meta).match(/\\b(?:19|20)\\d{2}\\b/);
    const season = button?.dataset?.season ? normalizeDigits(button.dataset.season) : "";
    const episode = button?.dataset?.episode ? normalizeDigits(button.dataset.episode) : "";
    const isEpisode = Boolean(season && episode);
    const queryParts = [title, yearMatch?.[0] || ""];
    if (isEpisode) queryParts.push("Season " + season, "Episode " + episode);
    return { title, year: yearMatch?.[0] || "", season, episode, isEpisode, query: cleanText(queryParts.filter(Boolean).join(" ")) };
  }

  function buildSearchUrl(source, context) {
    const phrase = context.query || context.title;
    const q = 'site:' + source.searchDomain + ' "' + phrase + '"';
    return "https://www.google.com/search?q=" + encodeURIComponent(q);
  }

  function node(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  function makeSourceCard(source, context) {
    const card = node("article", "cineva-download-source");
    const top = node("div", "cineva-download-source-top");
    const name = node("strong", "cineva-download-source-name", source.name);
    const access = node("span", "cineva-download-source-access", source.access);
    top.append(name, access);
    card.append(top, node("p", "cineva-download-source-mode", source.mode), node("p", "cineva-download-source-note", source.note));
    const actions = node("div", "cineva-download-source-actions");
    const search = node("a", "cineva-download-source-link", "جست‌وجوی همین عنوان");
    search.href = buildSearchUrl(source, context);
    search.target = "_blank";
    search.rel = "noopener noreferrer";
    search.setAttribute("aria-label", "جست‌وجوی " + context.query + " در " + source.name);
    const home = node("a", "cineva-download-source-home", "صفحه اصلی منبع");
    home.href = source.home;
    home.target = "_blank";
    home.rel = "noopener noreferrer";
    actions.append(search, home);
    card.append(actions);
    return card;
  }

  function openDownloadFinder(button) {
    const overlay = document.getElementById(OVERLAY_ID);
    const dialog = overlay?.querySelector(".cineva-action-dialog");
    const close = dialog?.querySelector(".cineva-action-close");
    if (!overlay || !dialog || !close) return false;

    const context = getContext(button);
    const title = context.title || "عنوان انتخاب‌شده";
    const content = document.createDocumentFragment();
    const icon = node("div", "cineva-action-dialog-icon cineva-download-dialog-icon", "↓");
    const heading = node("h3", "cineva-download-heading", "جست‌وجوی دانلود قانونی");
    const subtitle = node("p", "cineva-download-subtitle", context.query || title);
    const intro = node("p", "cineva-download-intro", "عنوان دقیق در منابعی جست‌وجو می‌شود که شیوه انتشار قانونی آن‌ها مستند شده است. نتیجه و کیفیت را در صفحه رسمی منبع بررسی کن.");
    const list = node("div", "cineva-download-source-list");
    SOURCES.forEach(source => list.append(makeSourceCard(source, context)));
    const notice = node("p", "cineva-download-notice", "مهم: این منابع تضمین نمی‌کنند که همه نسخه‌ها بدون سانسور باشند. فقط لینک رایگانِ مشخص‌شده در صفحه منبع را انتخاب کن؛ گزینه‌های پولی یا اشتراکی در CINÉVA به‌عنوان دانلود رایگان معرفی نمی‌شوند. هیچ لینک مستقیم یا کیفیتی حدس زده نمی‌شود.");
    const foot = node("p", "cineva-download-foot", "پس از باز شدن نتیجه، تطبیق نام و سال فیلم را کنترل کن. کیفیت‌ها و حجم فایل فقط از اطلاعات واقعی صفحه منبع قابل انتخاب‌اند.");
    content.append(icon, heading, subtitle, intro, list, notice, foot);
    dialog.replaceChildren(close, content);
    overlay.classList.add("is-open");
    overlay.setAttribute("aria-hidden", "false");
    close.focus({ preventScroll: true });
    return true;
  }

  document.addEventListener("click", event => {
    const button = event.target?.closest?.('[data-cineva-action="download"]');
    if (!button) return;
    if (openDownloadFinder(button)) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }, true);

  window.__cinevaDownloadFinder = Object.freeze({
    version: 282,
    sources: SOURCES.map(({ id, name, home, access, mode }) => ({ id, name, home, access, mode })),
    buildSearchUrl
  });
})();
