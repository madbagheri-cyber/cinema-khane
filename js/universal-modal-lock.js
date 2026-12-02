
(()=> {
 "use strict";
 if(window.__cinevaUniversalModalLock139)return;
 window.__cinevaUniversalModalLock139=true;
 const $=id=>document.getElementById(id);
 const html=document.documentElement,body=document.body,siteHeader=document.querySelector("header");
 const drawer=$("drawer"),settings=$("setPanel"),add=$("addModal"),refresh=$("contentRefreshPanel");
 if(!drawer||!settings||!add||!body)return;
 let locked=false,scrollY=0,bodyStyle=null,syncQueued=false;
 const active=()=>add.classList.contains("open")?"add":settings.classList.contains("open")?"settings":drawer.classList.contains("open")?"menu":refresh?.classList.contains("open")?"refresh":null;
 const saveBodyStyle=()=>({
  position:body.style.position,top:body.style.top,left:body.style.left,right:body.style.right,
  width:body.style.width,overflow:body.style.overflow
 });
 function lock(){
  if(locked)return;
  locked=true;scrollY=window.scrollY||window.pageYOffset||0;bodyStyle=saveBodyStyle();
  html.classList.add("cineva-global-locked");
  body.classList.add("cineva-global-locked");
  if(siteHeader){siteHeader.classList.add("cineva-header-pinned");html.style.setProperty("--cineva-header-height",Math.ceil(siteHeader.getBoundingClientRect().height)+"px");}
  body.style.setProperty("--cineva-lock-top",(-scrollY)+"px");
  body.style.position="fixed";body.style.top=(-scrollY)+"px";
  body.style.left="0";body.style.right="0";body.style.width="100%";body.style.overflow="hidden";
 }
 function unlock(){
  if(!locked)return;
  locked=false;
  html.classList.remove("cineva-global-locked");
  body.classList.remove("cineva-global-locked");
  siteHeader?.classList.remove("cineva-header-pinned");html.style.removeProperty("--cineva-header-height");
  body.style.removeProperty("--cineva-lock-top");
  if(bodyStyle){
   body.style.position=bodyStyle.position;body.style.top=bodyStyle.top;
   body.style.left=bodyStyle.left;body.style.right=bodyStyle.right;
   body.style.width=bodyStyle.width;body.style.overflow=bodyStyle.overflow;
  }
  bodyStyle=null;
  window.scrollTo(0,scrollY);
 }
 function closeLayer(which){
  if(which==="menu"){
   const api=window.__cinevaMainMenu||window.__cinevaMenuControlsV107;
   if(api&&typeof api.close==="function")api.close();
   else {drawer.classList.remove("open");$("overlay")?.classList.remove("open");}
  }else if(which==="settings"){
   settings.classList.remove("open","v114-settings-opening");
   $("settingsBtn")?.classList.remove("v114-settings-active");
  }else if(which==="add"){
   add.classList.remove("open");
  }else if(which==="refresh"){
   refresh?.classList.remove("open");$("contentRefreshPanel")?.setAttribute("aria-hidden","true");$("header-content-refresh-btn")?.classList.remove("is-active");
  }
 }
 function sync(){
  syncQueued=false;
  const layer=active();
  if(layer)lock();else unlock();
  if(layer==="add"){
   if(settings.classList.contains("open"))closeLayer("settings");
   if(drawer.classList.contains("open"))closeLayer("menu");
  }else if(layer==="settings"){
   if(add.classList.contains("open"))closeLayer("add");
   if(drawer.classList.contains("open"))closeLayer("menu");
  }else if(layer==="menu"){
   if(add.classList.contains("open"))closeLayer("add");
   if(settings.classList.contains("open"))closeLayer("settings");
  }
 }
 function queueSync(){
  if(syncQueued)return;
  syncQueued=true;
  queueMicrotask(sync);
 }
 const observer=new MutationObserver(queueSync);
 [drawer,settings,add,refresh].filter(Boolean).forEach(el=>observer.observe(el,{attributes:true,attributeFilter:["class"]}));
 queueSync();
 function inside(which,event){
  const target=event?.target;
  if(!(target instanceof Element))return false;
  if(which==="menu")return !!target.closest("#drawer");
  if(which==="settings"){
   /* v156: the dedicated bounds-based controller owns outside taps. */
   return true;
  }
  if(which==="add")return !!target.closest("#addModal .box");
  if(which==="refresh")return !!target.closest("#contentRefreshPanel .content-refresh-card");
  return false;
 }
 window.addEventListener("pointerdown",event=>{
  const layer=active();
  if(!layer||inside(layer,event))return;
  event.preventDefault();
  event.stopPropagation();
  event.stopImmediatePropagation();
  closeLayer(layer);
  queueSync();
 },true);
 window.addEventListener("touchmove",event=>{
  const layer=active();
  if(!layer)return;
  const target=event.target;
  const allowed=layer==="menu"?target instanceof Element&&!!target.closest("#drawer"):
    layer==="settings"?target instanceof Element&&!!target.closest("#setPanel .set-box"): 
    layer==="add"?target instanceof Element&&!!target.closest("#addModal .box"):
    target instanceof Element&&!!target.closest("#contentRefreshPanel .content-refresh-card");
  if(!allowed){event.preventDefault();return;}
 },{capture:true,passive:false});
 window.addEventListener("wheel",event=>{
  const layer=active();
  if(!layer)return;
  const target=event.target;
  const allowed=layer==="menu"?target instanceof Element&&!!target.closest("#drawer"):
    layer==="settings"?target instanceof Element&&!!target.closest("#setPanel .set-box"): 
    target instanceof Element&&!!target.closest("#addModal .box");
  if(!allowed){event.preventDefault();return;}
 },{capture:true,passive:false});
 window.addEventListener("keydown",event=>{
  if(event.key!=="Escape")return;
  const layer=active();if(!layer)return;
  event.preventDefault();event.stopPropagation();event.stopImmediatePropagation();
  closeLayer(layer);queueSync();
 },true);
 window.__cinevaUniversalModalLock={sync,active,closeLayer,get locked(){return locked;}};
})();
