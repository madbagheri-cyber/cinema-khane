/* CINÉVA v48 — smooth refresh dock state machine with sequential option and icon motion. */
(()=>{
 "use strict";
 const $=id=>document.getElementById(id);
 const group=$("cinevaRefreshGroup"),trigger=$("header-content-refresh-btn"),panel=$("contentRefreshPanel"),drawer=$("drawer");
 if(!group||!trigger||!panel||window.__cinevaRefreshInlineV48)return;
 window.__cinevaRefreshInlineV48=true;
 let closeTimer=0,dockOpenTimer=0,selectionTimer=0;
 const CLOSE_FADE_MS=740;
 const isOpen=()=>group.classList.contains("is-open");
 const isClosing=()=>group.classList.contains("is-closing");
 const clearClose=()=>{clearTimeout(closeTimer);closeTimer=0;};
 const clearDockOpen=()=>{clearTimeout(dockOpenTimer);dockOpenTimer=0;};
 const syncLock=()=>window.__cinevaUniversalModalLock?.sync();
 const open=()=>{
  const reopening=isOpen()&&isClosing();
  if(isOpen()&&!reopening)return;
  clearClose();
  document.querySelectorAll("#setPanel.open,#addModal.open").forEach(el=>el.classList.remove("open"));
  group.classList.remove("is-closing");
  group.classList.add("is-open");
  panel.setAttribute("aria-hidden","false");
  trigger.setAttribute("aria-expanded","true");
  trigger.classList.add("is-active");
  drawer?.classList.add("dock-refreshing");
  syncLock();
 };
 const close=()=>{
  if(!isOpen()||isClosing())return;
  clearClose();
  group.classList.add("is-closing");
  panel.setAttribute("aria-hidden","true");
  trigger.setAttribute("aria-expanded","false");
  trigger.classList.remove("is-active");
  // Wait for the second option's delayed fade to finish before collapsing the grid.
  closeTimer=setTimeout(()=>{
   group.classList.remove("is-open","is-closing");
   drawer?.classList.remove("dock-refreshing");
   syncLock();
   closeTimer=0;
  },CLOSE_FADE_MS);
 };
 const openAfterDockExpansion=()=>{
  clearDockOpen();
  window.__cinevaMainMenu?.open();
  dockOpenTimer=setTimeout(()=>{
   dockOpenTimer=0;
   if(!isOpen()||isClosing())open();
  },340);
 };
 trigger.addEventListener("click",e=>{
  e.preventDefault();e.stopPropagation();
  if(!drawer?.classList.contains("dock-expanded")){
   openAfterDockExpansion();
   return;
  }
  isOpen()&&!isClosing()?close():open();
 });
 // If the horizontal dock is narrowed, use the same ordered close sequence.
 if(drawer&&"MutationObserver" in window){
  const observer=new MutationObserver(()=>{
   if(!drawer.classList.contains("dock-expanded")&&isOpen())close();
  });
  observer.observe(drawer,{attributes:true,attributeFilter:["class"]});
 }
 document.addEventListener("pointerdown",e=>{
  if(!isOpen()||isClosing()||!(e.target instanceof Element)||group.contains(e.target))return;
  close();
 },true);
 document.addEventListener("keydown",e=>{
  if(e.key==="Escape"&&isOpen()){
   e.preventDefault();close();
   setTimeout(()=>trigger.focus({preventScroll:true}),CLOSE_FADE_MS+30);
  }
 },true);
 const choose=(id,action)=>$(id)?.addEventListener("click",e=>{
  e.preventDefault();e.stopPropagation();
  const button=$(id);
  if(button.classList.contains("is-selected"))return;
  clearTimeout(selectionTimer);
  group.querySelectorAll(".content-refresh-option").forEach(el=>el.classList.remove("is-selected"));
  button.classList.add("is-selected");
  selectionTimer=setTimeout(()=>{
   close();
   selectionTimer=setTimeout(()=>{
    button.classList.remove("is-selected");
    if(typeof window[action]==="function")window[action]();
    selectionTimer=0;
   },CLOSE_FADE_MS+760);
  },850);
 });
 choose("content-refresh-movies","refreshAllMovies");
 choose("content-refresh-series","refreshAllSeries");
 window.__cinevaRefreshInline={open,close,get isOpen(){return isOpen();}};
})();
