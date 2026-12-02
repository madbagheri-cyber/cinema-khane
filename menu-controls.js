/* CINÉVA v149 — side-anchored drawer fully fits below header */
(()=>{
 "use strict";
 const $=id=>document.getElementById(id);
 const burger=$("burger"),drawer=$("drawer"),overlay=$("overlay"),closeButton=$("closeX");
 if(!burger||!drawer||!overlay){console.error("CINEVA v149: main menu elements missing");return;}
 if(window.__cinevaMenuControlsV107)return;
 const saveStyle=el=>el.hasAttribute("style")?el.getAttribute("style"):null;
 const restoreStyle=(el,value)=>value===null?el.removeAttribute("style"):el.setAttribute("style",value);
 let isOpen=false,isClosing=false,saved=null,closeTimer=0;
 const header=()=>document.querySelector("header");
 function headerBottom(){
  const h=header();
  if(!h)return 0;
  const r=h.getBoundingClientRect();
  return Math.max(0,Math.ceil(r.bottom));
 }
 function positionLayers(){
  if(!isOpen)return;
  const top=headerBottom();
  const rect=burger.getBoundingClientRect();
  const width=Math.min(280,Math.max(180,window.innerWidth-28));
  const available=Math.max(180,window.innerHeight-top-8);
  const right=Math.max(14,Math.min(window.innerWidth-rect.right,window.innerWidth-width-14));
  Object.entries({
   position:"fixed",top:top+"px",right:right+"px",left:"auto",bottom:"8px",
   width:width+"px",maxWidth:"calc(100vw - 28px)",
   height:"auto",maxHeight:available+"px",minHeight:"0",
   padding:window.innerWidth<=480?"16px 14px":"18px 16px",
   borderRadius:"20px",
   overflowY:"auto",overflowX:"hidden",zIndex:"2147483100",display:"flex",
   opacity:"1",visibility:"visible",filter:"none",pointerEvents:"auto"
  }).forEach(([key,value])=>drawer.style.setProperty(key.replace(/[A-Z]/g,m=>"-"+m.toLowerCase()),value,"important"));
  Object.entries({
   position:"fixed",top:top+"px",right:"0",bottom:"0",left:"0",
   zIndex:"2147483050",display:"block",opacity:"1",visibility:"visible",
   pointerEvents:"auto",background:"transparent",
   backdropFilter:"none",WebkitBackdropFilter:"none"
  }).forEach(([key,value])=>overlay.style.setProperty(key.replace(/[A-Z]/g,m=>"-"+m.toLowerCase()),value,"important"));
  burger.style.setProperty("z-index","2147483205","important");
  burger.style.setProperty("pointer-events","auto","important");
 }

 function openMain(){
  if(isOpen||isClosing)return;
  isOpen=true;
  saved={drawerStyle:saveStyle(drawer),overlayStyle:saveStyle(overlay),burgerStyle:saveStyle(burger)};
  burger.classList.add("cineva-menu-trigger-open","menu-motion-active");
  burger.style.setProperty("color","#65e8df","important");
  burger.setAttribute("aria-expanded","true");
  burger.setAttribute("aria-label","بستن منوی اصلی");
  drawer.classList.add("open","cineva-menu-opening");
  overlay.classList.add("open","cineva-menu-visible");
  positionLayers();
  requestAnimationFrame(positionLayers);
 }
 function finishClose(){
  clearTimeout(closeTimer);
  drawer.classList.remove("open","cineva-menu-visible","cineva-menu-opening","cineva-menu-closing");
  overlay.classList.remove("open","cineva-menu-visible");
  burger.classList.remove("cineva-menu-trigger-open","menu-motion-active");
  burger.setAttribute("aria-expanded","false");
  burger.setAttribute("aria-label","باز کردن منوی اصلی");
  if(saved){
   restoreStyle(drawer,saved.drawerStyle);
   restoreStyle(overlay,saved.overlayStyle);
   restoreStyle(burger,saved.burgerStyle);
  }
  saved=null;isClosing=false;isOpen=false;
 }
 function closeMain(){
  if(!isOpen||isClosing)return;
  isClosing=true;
  drawer.classList.remove("cineva-menu-opening","cineva-menu-visible");
  drawer.classList.add("cineva-menu-closing");
  overlay.classList.remove("cineva-menu-visible");
  closeTimer=setTimeout(finishClose,370);
 }
 function toggleMain(e){
  if(e){e.preventDefault();e.stopPropagation();}
  if(isClosing)return;
  isOpen?closeMain():openMain();
 }
 burger.addEventListener("click",toggleMain,true);
 if(closeButton)closeButton.addEventListener("click",e=>{e.preventDefault();e.stopPropagation();closeMain();},true);
 overlay.addEventListener("click",e=>{if(e.target===overlay){e.preventDefault();e.stopPropagation();closeMain();}},true);
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&isOpen)closeMain();},true);
 window.addEventListener("resize",positionLayers,{passive:true});
 window.addEventListener("scroll",()=>{if(isOpen)positionLayers();},{passive:true});
 window.__cinevaMainMenu={open:openMain,close:closeMain,get isOpen(){return isOpen;}};
 window.__cinevaMenuControlsV107={openMain,closeMain,get mainOpen(){return isOpen;}};
 burger.setAttribute("aria-expanded","false");
})();