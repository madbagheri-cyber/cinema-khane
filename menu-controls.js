/* CINÉVA v158-test04 — منوی اصلی بدون پرش و بدون دست‌کاری اسکرول صفحه */
(()=>{
 "use strict";
 const $=id=>document.getElementById(id);
 const burger=$("burger"),drawer=$("drawer"),overlay=$("overlay"),closeButton=$("closeX");
 if(!burger||!drawer||!overlay){console.error("CINEVA: main menu elements missing");return;}
 if(window.__cinevaMenuControlsV158)return;
 const saveStyle=el=>el.hasAttribute("style")?el.getAttribute("style"):null;
 const restoreStyle=(el,value)=>value===null?el.removeAttribute("style"):el.setAttribute("style",value);
 let isOpen=false,isClosing=false,saved=null,closeTimer=0;
 const header=()=>document.querySelector("header");
 function positionLayers(){
  if(!isOpen)return;
  const h=header(),hr=h?h.getBoundingClientRect():null;
  const top=Math.max(0,Math.ceil(hr?hr.bottom:0));
  const viewportH=window.visualViewport?.height||window.innerHeight;
  const rect=burger.getBoundingClientRect();
  const width=Math.min(280,Math.max(180,window.innerWidth-28));
  const right=Math.max(14,Math.min(window.innerWidth-rect.right,window.innerWidth-width-14));
  const height=Math.max(180,viewportH-top-8);
  drawer.style.setProperty("position","fixed","important");
  drawer.style.setProperty("top",top+"px","important");
  drawer.style.setProperty("right",right+"px","important");
  drawer.style.setProperty("left","auto","important");
  drawer.style.setProperty("bottom","8px","important");
  drawer.style.setProperty("width",width+"px","important");
  drawer.style.setProperty("max-width","calc(100vw - 28px)","important");
  drawer.style.setProperty("height","auto","important");
  drawer.style.setProperty("max-height",height+"px","important");
  drawer.style.setProperty("min-height","0","important");
  drawer.style.setProperty("overflow-y","auto","important");
  drawer.style.setProperty("overflow-x","hidden","important");
  drawer.style.setProperty("z-index","2147483100","important");
  drawer.style.setProperty("display","flex","important");
  drawer.style.setProperty("opacity","1","important");
  drawer.style.setProperty("visibility","visible","important");
  drawer.style.setProperty("pointer-events","auto","important");
  overlay.style.setProperty("position","fixed","important");
  overlay.style.setProperty("top",top+"px","important");
  overlay.style.setProperty("right","0","important");
  overlay.style.setProperty("bottom","0","important");
  overlay.style.setProperty("left","0","important");
  overlay.style.setProperty("z-index","2147483050","important");
  overlay.style.setProperty("display","block","important");
  overlay.style.setProperty("opacity","1","important");
  overlay.style.setProperty("visibility","visible","important");
  overlay.style.setProperty("pointer-events","auto","important");
  overlay.style.setProperty("background","transparent","important");
  overlay.style.setProperty("backdrop-filter","none","important");
  overlay.style.setProperty("-webkit-backdrop-filter","none","important");
  burger.style.setProperty("z-index","2147483205","important");
  burger.style.setProperty("pointer-events","auto","important");
 }
 function openMain(){
  if(isOpen||isClosing)return;
  isOpen=true;
  saved={drawer:saveStyle(drawer),overlay:saveStyle(overlay),burger:saveStyle(burger)};
  burger.classList.add("cineva-menu-trigger-open","menu-motion-active");
  burger.style.setProperty("color","#65e8df","important");
  burger.setAttribute("aria-expanded","true");
  burger.setAttribute("aria-label","بستن منوی اصلی");
  positionLayers();
  drawer.classList.add("open","cineva-menu-visible");
  overlay.classList.add("open","cineva-menu-visible");
 }
 function finishClose(){
  clearTimeout(closeTimer);
  drawer.classList.remove("open","cineva-menu-visible","cineva-menu-opening","cineva-menu-closing");
  overlay.classList.remove("open","cineva-menu-visible");
  burger.classList.remove("cineva-menu-trigger-open","menu-motion-active");
  burger.setAttribute("aria-expanded","false");
  burger.setAttribute("aria-label","باز کردن منوی اصلی");
  if(saved){restoreStyle(drawer,saved.drawer);restoreStyle(overlay,saved.overlay);restoreStyle(burger,saved.burger);}
  saved=null;isClosing=false;isOpen=false;
 }
 function closeMain(){
  if(!isOpen||isClosing)return;
  isClosing=true;
  drawer.classList.remove("open","cineva-menu-visible","cineva-menu-opening","cineva-menu-closing");
  overlay.classList.remove("open","cineva-menu-visible");
  ["opacity","visibility","pointer-events"].forEach(k=>drawer.style.removeProperty(k));
  overlay.style.setProperty("opacity","0","important");
  overlay.style.setProperty("visibility","hidden","important");
  overlay.style.setProperty("pointer-events","none","important");
  closeTimer=setTimeout(finishClose,360);
 }
 function toggleMain(e){if(e){e.preventDefault();e.stopPropagation();}if(isClosing)return;isOpen?closeMain():openMain();}
 burger.addEventListener("click",toggleMain,true);
 closeButton?.addEventListener("click",e=>{e.preventDefault();e.stopPropagation();closeMain();},true);
 overlay.addEventListener("click",e=>{if(e.target===overlay){e.preventDefault();e.stopPropagation();closeMain();}},true);
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&isOpen)closeMain();},true);
 window.addEventListener("resize",()=>{if(isOpen&&!isClosing)positionLayers();},{passive:true});
 window.__cinevaMainMenu={open:openMain,close:closeMain,get isOpen(){return isOpen;}};
 window.__cinevaMenuControlsV107={openMain,closeMain,get mainOpen(){return isOpen;}};
 window.__cinevaMenuControlsV158=true;
 burger.setAttribute("aria-expanded","false");
})();
