/* CINÉVA v97 — isolated, independent header menu controllers */
(()=>{
 "use strict";
 const $=id=>document.getElementById(id);
 const burger=$("burger"),drawer=$("drawer"),overlay=$("overlay"),closeButton=$("closeX");
 const refreshToggle=$("quickRefreshToggle"),refreshPop=$("quickRefreshPop");
 const movieButton=$("quick-refresh-movies"),seriesButton=$("series-refresh-top");
 if(!burger||!drawer||!overlay||!refreshToggle||!refreshPop){
  console.error("CINEVA v97: menu controls could not initialize; required elements missing");
  return;
 }
 if(window.__cinevaMenuControlsV97)return;

 const saveAttr=(el,name)=>el.hasAttribute(name)?el.getAttribute(name):null;
 const restoreAttr=(el,name,value)=>value===null?el.removeAttribute(name):el.setAttribute(name,value);
 const saveStyle=el=>el.hasAttribute("style")?el.getAttribute("style"):null;
 const restoreStyle=(el,value)=>value===null?el.removeAttribute("style"):el.setAttribute("style",value);
 const saveClass=el=>el.getAttribute("class");
 const restoreClass=(el,value)=>value===null?el.removeAttribute("class"):el.setAttribute("class",value);
 const moveBack=(el,place)=>{
  if(!place||!place.parent)return;
  if(place.next&&place.next.parentNode===place.parent)place.parent.insertBefore(el,place.next);
  else place.parent.appendChild(el);
 };
 let mainOpen=false,mainSaved=null,mainPortal=null,refreshTriggerSaved=null,refreshTriggerPortal=null;
 let refreshOpen=false,refreshSaved=null;

 function openMain(){
  if(mainOpen)return;
  const rect=burger.getBoundingClientRect();
  if(!rect.width||!rect.height)return;
  mainOpen=true;
  const width=Math.min(380,Math.max(260,window.innerWidth*.92));
  const right=Math.max(8,Math.min(window.innerWidth-rect.right,window.innerWidth-width-8));
  const computed=getComputedStyle(burger);
  const visual={
   width:computed.width,height:computed.height,minWidth:computed.minWidth,
   padding:computed.padding,border:computed.border,borderRadius:computed.borderRadius,
   background:computed.background,color:computed.color,boxShadow:computed.boxShadow,
   display:computed.display,placeItems:computed.placeItems,cursor:computed.cursor,
   opacity:computed.opacity,transition:computed.transition
  };
  mainSaved={
   parent:burger.parentNode,next:burger.nextSibling,style:saveStyle(burger),
   ariaExpanded:saveAttr(burger,"aria-expanded"),ariaLabel:saveAttr(burger,"aria-label"),
   drawerStyle:saveStyle(drawer),overlayStyle:saveStyle(overlay)
  };
  mainPortal=document.createElement("div");
  mainPortal.id="cineva-menu-trigger-portal";
  Object.assign(mainPortal.style,{
   position:"fixed",top:rect.top+"px",left:rect.left+"px",
   width:rect.width+"px",height:rect.height+"px",
   zIndex:"2147483002",pointerEvents:"none",margin:"0",padding:"0",
   overflow:"visible",transform:"none",filter:"none"
  });
  document.body.appendChild(mainPortal);
  mainPortal.appendChild(burger);
  // Keep the refresh trigger independently reachable above the main-menu backdrop.
  const refreshRect=refreshToggle.getBoundingClientRect();
  const refreshComputed=getComputedStyle(refreshToggle);
  const refreshVisual={
   width:refreshComputed.width,height:refreshComputed.height,minWidth:refreshComputed.minWidth,
   padding:refreshComputed.padding,border:refreshComputed.border,borderRadius:refreshComputed.borderRadius,
   background:refreshComputed.background,color:refreshComputed.color,boxShadow:refreshComputed.boxShadow,
   display:refreshComputed.display,placeItems:refreshComputed.placeItems,cursor:refreshComputed.cursor,
   opacity:refreshComputed.opacity,transition:refreshComputed.transition
  };
  refreshTriggerSaved={parent:refreshToggle.parentNode,next:refreshToggle.nextSibling,style:saveStyle(refreshToggle)};
  refreshTriggerPortal=document.createElement("div");
  refreshTriggerPortal.id="cineva-refresh-trigger-portal";
  Object.assign(refreshTriggerPortal.style,{
   position:"fixed",top:refreshRect.top+"px",left:refreshRect.left+"px",
   width:refreshRect.width+"px",height:refreshRect.height+"px",
   zIndex:"2147483001",pointerEvents:"none",margin:"0",padding:"0",
   overflow:"visible",transform:"none",filter:"none"
  });
  document.body.appendChild(refreshTriggerPortal);
  refreshTriggerPortal.appendChild(refreshToggle);
  Object.entries(refreshVisual).forEach(([key,value])=>refreshToggle.style.setProperty(key.replace(/[A-Z]/g,m=>"-"+m.toLowerCase()),value,"important"));
  Object.entries({
   position:"relative",inset:"auto",top:"auto",right:"auto",bottom:"auto",left:"auto",
   zIndex:"1",margin:"0",transform:"none",filter:"none",backdropFilter:"none",
   pointerEvents:"auto",boxSizing:"border-box"
  }).forEach(([key,value])=>refreshToggle.style.setProperty(key.replace(/[A-Z]/g,m=>"-"+m.toLowerCase()),value,"important"));
  Object.entries(visual).forEach(([key,value])=>burger.style.setProperty(key.replace(/[A-Z]/g,m=>"-"+m.toLowerCase()),value,"important"));
  Object.entries({
   position:"relative",inset:"auto",top:"auto",right:"auto",bottom:"auto",left:"auto",
   zIndex:"1",margin:"0",transform:"none",filter:"none",backdropFilter:"none",
   pointerEvents:"auto",boxSizing:"border-box"
  }).forEach(([key,value])=>burger.style.setProperty(key.replace(/[A-Z]/g,m=>"-"+m.toLowerCase()),value,"important"));

  const drawerTop=Math.max(8,rect.bottom+8);
  Object.entries({
   position:"fixed",top:drawerTop+"px",right:right+"px",left:"auto",bottom:"auto",
   width:width+"px",maxWidth:"calc(100vw - 16px)",height:"auto",
   maxHeight:"calc(100dvh - "+Math.max(8,rect.bottom+18)+"px)",
   overflowY:"auto",zIndex:"2147483003",display:"flex",opacity:"1",
   visibility:"visible",clipPath:"none",transform:"translateY(0) scale(1)",
   filter:"none",pointerEvents:"auto"
  }).forEach(([key,value])=>drawer.style.setProperty(key.replace(/[A-Z]/g,m=>"-"+m.toLowerCase()),value,"important"));
  Object.entries({
   position:"fixed",inset:"0",zIndex:"2147482990",display:"block",
   opacity:"1",visibility:"visible",pointerEvents:"auto",
   background:"rgba(3,9,13,.76)",
   backdropFilter:"blur(19px) saturate(.62)"
  }).forEach(([key,value])=>overlay.style.setProperty(key.replace(/[A-Z]/g,m=>"-"+m.toLowerCase()),value,"important"));

  document.documentElement.classList.add("drawer-scroll-locked");
  burger.classList.add("cineva-menu-trigger-open","menu-motion-active");
  burger.setAttribute("aria-expanded","true");
  burger.setAttribute("aria-label","بستن منوی اصلی");
  drawer.classList.add("open","cineva-menu-visible");
  overlay.classList.add("open","cineva-menu-visible");
 }
 function closeMain(){
  if(!mainOpen)return;
  mainOpen=false;
  drawer.classList.remove("open","cineva-menu-visible");
  overlay.classList.remove("open","cineva-menu-visible");
  burger.classList.remove("cineva-menu-trigger-open","menu-motion-active");
  document.documentElement.classList.remove("drawer-scroll-locked");
  if(mainSaved){
   moveBack(burger,mainSaved);
   restoreStyle(burger,mainSaved.style);
   restoreAttr(burger,"aria-expanded",mainSaved.ariaExpanded);
   restoreAttr(burger,"aria-label",mainSaved.ariaLabel);
   if(refreshTriggerSaved){
    moveBack(refreshToggle,refreshTriggerSaved);
    restoreStyle(refreshToggle,refreshTriggerSaved.style);
   }
   if(refreshTriggerPortal){refreshTriggerPortal.remove();refreshTriggerPortal=null;}
   refreshTriggerSaved=null;
   restoreStyle(drawer,mainSaved.drawerStyle);
   restoreStyle(overlay,mainSaved.overlayStyle);
  }
  if(mainPortal){mainPortal.remove();mainPortal=null;}
  mainSaved=null;
 }

 function openRefresh(){
  if(refreshOpen)return;
  const rect=refreshToggle.getBoundingClientRect();
  if(!rect.width||!rect.height)return;
  refreshOpen=true;
  refreshSaved={
   parent:refreshPop.parentNode,next:refreshPop.nextSibling,
   style:saveStyle(refreshPop),className:saveClass(refreshPop),
   ariaHidden:saveAttr(refreshPop,"aria-hidden"),
   toggleClass:saveClass(refreshToggle),
   toggleExpanded:saveAttr(refreshToggle,"aria-expanded"),
   toggleLabel:saveAttr(refreshToggle,"aria-label")
  };
  document.body.appendChild(refreshPop);
  const right=Math.max(8,window.innerWidth-rect.right);
  Object.entries({
   position:"fixed",top:Math.max(rect.bottom+7,8)+"px",
   right:right+"px",left:"auto",bottom:"auto",
   width:Math.min(156,window.innerWidth-16)+"px",
   zIndex:"2147483100",display:"flex",opacity:"1",
   visibility:"visible",pointerEvents:"auto",transform:"none"
  }).forEach(([key,value])=>refreshPop.style.setProperty(key.replace(/[A-Z]/g,m=>"-"+m.toLowerCase()),value,"important"));
  refreshPop.classList.add("open");
  refreshPop.setAttribute("aria-hidden","false");
  refreshToggle.classList.add("is-menu-open");
  refreshToggle.setAttribute("aria-expanded","true");
  refreshToggle.setAttribute("aria-label","بستن گزینه‌های بروزرسانی");
 }
 function closeRefresh(){
  if(!refreshOpen)return;
  refreshOpen=false;
  refreshPop.classList.remove("open");
  if(refreshSaved){
   moveBack(refreshPop,refreshSaved);
   restoreStyle(refreshPop,refreshSaved.style);
   restoreClass(refreshPop,refreshSaved.className);
   restoreAttr(refreshPop,"aria-hidden",refreshSaved.ariaHidden);
   restoreClass(refreshToggle,refreshSaved.toggleClass);
   restoreAttr(refreshToggle,"aria-expanded",refreshSaved.toggleExpanded);
   restoreAttr(refreshToggle,"aria-label",refreshSaved.toggleLabel);
  }
  refreshSaved=null;
 }
 function toggleMain(e){if(e){e.preventDefault();e.stopPropagation();}mainOpen?closeMain():openMain();}
 function toggleRefresh(e){if(e){e.preventDefault();e.stopPropagation();}refreshOpen?closeRefresh():openRefresh();}

 burger.addEventListener("click",toggleMain,true);
 if(closeButton)closeButton.addEventListener("click",e=>{e.preventDefault();e.stopPropagation();closeMain();},true);
 overlay.addEventListener("click",e=>{
  if(e.target===overlay){e.preventDefault();e.stopPropagation();closeMain();}
 },true);
 refreshToggle.addEventListener("click",toggleRefresh,true);
 document.addEventListener("click",e=>{
  const target=e.target instanceof Element?e.target:null;
  if(!target||!refreshOpen||refreshPop.contains(target)||refreshToggle.contains(target))return;
  // Main-menu interactions must not dismiss or otherwise mutate the refresh menu.
  if(target.closest("#burger,#drawer,#overlay"))return;
  closeRefresh();
 },true);
 if(movieButton)movieButton.addEventListener("click",e=>{
  e.preventDefault();e.stopPropagation();closeRefresh();
  if(typeof refreshAllMovies==="function")refreshAllMovies();
 },true);
 if(seriesButton)seriesButton.addEventListener("click",e=>{
  e.preventDefault();e.stopPropagation();closeRefresh();
  if(typeof refreshAllSeries==="function")refreshAllSeries(seriesButton);
 },true);
 document.addEventListener("keydown",e=>{
  if(e.key==="Escape"){if(mainOpen)closeMain();if(refreshOpen)closeRefresh();}
 },true);
 window.addEventListener("resize",()=>{if(mainOpen)closeMain();if(refreshOpen)closeRefresh();},{passive:true});
 window.__cinevaMainMenu={open:openMain,close:closeMain,get isOpen(){return mainOpen;}};
 window.__cinevaMenuControlsV97={openMain,closeMain,openRefresh,closeRefresh,get mainOpen(){return mainOpen;},get refreshOpen(){return refreshOpen;}};
 burger.setAttribute("aria-expanded","false");
})();
