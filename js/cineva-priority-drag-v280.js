/* CINÉVA v280 — touch/mouse priority reordering in every watchlist density. */
(() => {
 "use strict";
 const ITEM_SELECTOR=".card[data-id], .cineva-title-list-item[data-title-open]";
 const GRIP_SELECTOR="[data-cineva-priority-grip]";
 let observer=null,drag=null;
 const api=()=>window.__cinevaPriorityAPI||null;
 const grid=()=>document.getElementById("grid");
 function syncGrips(){
  const controller=api(),host=grid();if(!host)return;
  const enabled=!!controller&&controller.isWatchlist()&&controller.canReorder();
  host.querySelectorAll(ITEM_SELECTOR).forEach(item=>{
   let grip=item.querySelector(":scope > "+GRIP_SELECTOR);
   if(!enabled){if(grip)grip.remove();return;} if(grip)return;
   grip=document.createElement("span");grip.className="cineva-priority-grip";
   grip.dataset.cinevaPriorityGrip="";grip.dataset.stop="";
   grip.setAttribute("role","img");
   grip.setAttribute("aria-label","برای تغییر اولویت، این دستگیره را نگه دار و جابه‌جا کن");
   grip.title="نگه دار و جابه‌جا کن تا اولویت تغییر کند";grip.textContent="⠿";item.appendChild(grip);
  });
 }
 function begin(event){
  const grip=event.target.closest(GRIP_SELECTOR);if(!grip||event.button>0)return;
  const controller=api(),item=grip.closest(ITEM_SELECTOR),host=item&&item.closest("#grid");
  if(!controller||!controller.isWatchlist()||!item||!host)return;
  if(!controller.canReorder()){event.preventDefault();return;}
  event.preventDefault();drag={grip,item,host,pointerId:event.pointerId,moved:false};
  item.classList.add("cineva-priority-dragging");document.body.classList.add("cineva-priority-drag-active");
  try{grip.setPointerCapture(event.pointerId);}catch{}
 }
 function move(event){
  if(!drag||event.pointerId!==drag.pointerId)return;event.preventDefault();
  const siblings=[...drag.host.querySelectorAll(ITEM_SELECTOR)].filter(item=>item!==drag.item);
  if(!siblings.length)return;let target=null,best=Infinity;
  for(const item of siblings){
   const r=item.getBoundingClientRect();
   const dx=(event.clientX-(r.left+r.width/2))/Math.max(r.width,1);
   const dy=(event.clientY-(r.top+r.height/2))/Math.max(r.height,1);
   const distance=dx*dx+dy*dy;if(distance<best){best=distance;target=item;}
  }
  if(!target)return;const r=target.getBoundingClientRect();
  const dx=(event.clientX-(r.left+r.width/2))/Math.max(r.width,1);
  const dy=(event.clientY-(r.top+r.height/2))/Math.max(r.height,1);
  const after=Math.abs(dx)>Math.abs(dy)?dx>0:dy>0;
  const anchor=after?target.nextElementSibling:target;if(anchor===drag.item)return;
  drag.host.insertBefore(drag.item,anchor||null);drag.moved=true;
  if(event.clientY<76)window.scrollBy(0,-12);
  else if(event.clientY>window.innerHeight-76)window.scrollBy(0,12);
 }
 function finish(event){
  if(!drag||(event&&event.pointerId!==drag.pointerId))return;const current=drag;
  current.item.classList.remove("cineva-priority-dragging");
  document.body.classList.remove("cineva-priority-drag-active");drag=null;
  if(current.moved){
   const ids=[...current.host.querySelectorAll(ITEM_SELECTOR)].map(item=>Number(item.dataset.id||item.dataset.titleOpen));
   api()?.setOrder(ids);
  }
  syncGrips();
 }
 document.addEventListener("pointerdown",begin,true);
 document.addEventListener("pointermove",move,{passive:false});
 document.addEventListener("pointerup",finish);document.addEventListener("pointercancel",finish);
 document.addEventListener("click",event=>{
  if(!event.target.closest(GRIP_SELECTOR))return;event.preventDefault();event.stopPropagation();
 },true);
 function boot(){
  const host=grid();if(!host)return;if(observer)observer.disconnect();
  observer=new MutationObserver(syncGrips);observer.observe(host,{childList:true,subtree:true});syncGrips();
 }
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot,{once:true});else boot();
})();
