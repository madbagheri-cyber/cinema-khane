/* CINÉVA v300 — hide the detail toolbar while the detail modal scrolls,
   then restore it shortly after scrolling settles. */
(()=>{
  const modal=document.getElementById("modal");
  if(!modal)return;
  const dock=modal.querySelector(".detail-dock");
  if(!dock)return;
  let idleTimer=0;
  const reveal=()=>{
    window.clearTimeout(idleTimer);
    dock.classList.remove("is-scrolling");
  };
  modal.addEventListener("scroll",()=>{
    if(!modal.classList.contains("open"))return;
    dock.classList.add("is-scrolling");
    window.clearTimeout(idleTimer);
    idleTimer=window.setTimeout(()=>{
      if(modal.classList.contains("open"))dock.classList.remove("is-scrolling");
    },260);
  },{passive:true});
  modal.addEventListener("pointerdown",reveal,{passive:true});
  modal.addEventListener("focusin",reveal);
  new MutationObserver(()=>{
    if(!modal.classList.contains("open"))reveal();
  }).observe(modal,{attributes:true,attributeFilter:["class"]});
})();
