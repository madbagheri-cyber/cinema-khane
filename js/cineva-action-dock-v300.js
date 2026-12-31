/* CINÉVA v300 — viewport-level detail toolbar.
   Reparenting escapes the modal's backdrop-filter containing block so the
   fixed toolbar remains anchored to the viewport while the modal scrolls. */
(()=>{
  const modal=document.getElementById("modal");
  if(!modal)return;
  const dock=modal.querySelector(".detail-dock");
  if(!dock)return;
  dock.setAttribute("role","toolbar");
  dock.setAttribute("aria-label","عملیات جزئیات اثر");
  dock.setAttribute("aria-controls","modal");
  document.body.appendChild(dock);
  let idleTimer=0;
  const reveal=()=>{
    window.clearTimeout(idleTimer);
    dock.classList.remove("is-scrolling");
  };
  const syncModalVisibility=()=>{
    const open=modal.classList.contains("open");
    dock.classList.toggle("is-modal-closed",!open);
    if(!open)reveal();
  };
  modal.addEventListener("scroll",()=>{
    if(!modal.classList.contains("open"))return;
    dock.classList.add("is-scrolling");
    window.clearTimeout(idleTimer);
    idleTimer=window.setTimeout(()=>{
      if(modal.classList.contains("open"))dock.classList.remove("is-scrolling");
    },260);
  },{passive:true});
  dock.addEventListener("pointerdown",reveal,{passive:true});
  dock.addEventListener("focusin",reveal);
  new MutationObserver(syncModalVisibility).observe(modal,{attributes:true,attributeFilter:["class"]});
  syncModalVisibility();
})();
