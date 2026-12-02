
(()=>{"use strict";
 const $=id=>document.getElementById(id);
 const trigger=$("header-content-refresh-btn"),panel=$("contentRefreshPanel"),card=panel?.querySelector(".content-refresh-card");
 if(!trigger||!panel||!card||window.__cinevaContentRefresh141)return;
 window.__cinevaContentRefresh141=true;
 const place=()=>{
  const r=trigger.getBoundingClientRect(),w=174;
  const left=Math.max(8,Math.min(window.innerWidth-w-8,r.left+r.width/2-w/2));
  card.style.left=left+"px";
  card.style.top=Math.min(window.innerHeight-105,r.bottom+7)+"px";
 };
 const open=()=>{
  if(panel.classList.contains("open"))return;
  document.querySelectorAll("#drawer.open,#setPanel.open,#addModal.open").forEach(el=>el.classList.remove("open"));
  place();panel.classList.add("open");panel.setAttribute("aria-hidden","false");trigger.classList.add("is-active");
  window.__cinevaUniversalModalLock?.sync();
 };
 const closePanel=()=>{
  if(!panel.classList.contains("open"))return;
  panel.classList.remove("open");panel.setAttribute("aria-hidden","true");trigger.classList.remove("is-active");
  window.__cinevaUniversalModalLock?.sync();
 };
 trigger.addEventListener("click",e=>{e.preventDefault();e.stopPropagation();panel.classList.contains("open")?closePanel():open();});
 window.addEventListener("resize",()=>{if(panel.classList.contains("open"))place();},{passive:true});
 window.addEventListener("scroll",()=>{if(panel.classList.contains("open"))place();},{passive:true,capture:true});
 $("content-refresh-movies")?.addEventListener("click",()=>{closePanel();setTimeout(()=>{if(typeof refreshAllMovies==="function")refreshAllMovies();},80);});
 $("content-refresh-series")?.addEventListener("click",()=>{closePanel();setTimeout(()=>{if(typeof refreshAllSeries==="function")refreshAllSeries();},80);});
})();
