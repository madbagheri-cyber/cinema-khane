
(()=> {
 "use strict";
 const panel=document.getElementById("setPanel");
 const box=panel?.querySelector(".set-box");
 const trigger=document.getElementById("settingsBtn");
 if(!panel||!box||panel.dataset.v156InteractionRepair)return;
 panel.dataset.v156InteractionRepair="1";
 const pathHas=(event,node)=>{
  const path=typeof event.composedPath==="function"?event.composedPath():[];
  return path.includes(node);
 };
 const isInside=(event)=>{
  const target=event.target;
  if(trigger && (target===trigger || trigger.contains(target) || pathHas(event,trigger)))return true;
  const r=box.getBoundingClientRect();
  const x=Number(event.clientX),y=Number(event.clientY);
  if(Number.isFinite(x)&&Number.isFinite(y)&&r.width>0&&r.height>0 &&
     x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom)return true;
  return !!(target && typeof box.contains==="function" && box.contains(target)) || pathHas(event,box);
 };
 const close=()=>{
  if(!panel.classList.contains("open"))return;
  panel.classList.remove("open","v114-settings-opening");
  trigger?.classList.remove("v114-settings-active");
  try{window.__cinevaUniversalModalLock?.sync();}catch{}
  try{if(typeof window.v67SyncSettingsLock==="function")window.v67SyncSettingsLock();}catch{}
 };
 window.addEventListener("pointerdown",event=>{
  if(window.__cinevaModalControlV60)return;
  if(!panel.classList.contains("open")||isInside(event))return;
  close();
 },{capture:true,passive:true});
 window.addEventListener("keydown",event=>{
  if(event.key==="Escape"&&panel.classList.contains("open"))close();
 },true);
 window.__cinevaSettingsInteraction156={close,isInside};
})();
