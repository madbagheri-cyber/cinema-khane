/* CINÉVA v106 — independent main menu controller with directional reveal and animated trigger */
(()=>{
 "use strict";
 const $=id=>document.getElementById(id);
 const burger=$("burger"),drawer=$("drawer"),overlay=$("overlay"),closeButton=$("closeX");
 if(!burger||!drawer||!overlay){console.error("CINEVA v106: main menu elements missing");return;}
 if(window.__cinevaMenuControlsV106)return;
 const saveAttr=(el,name)=>el.hasAttribute(name)?el.getAttribute(name):null;
 const restoreAttr=(el,name,value)=>value===null?el.removeAttribute(name):el.setAttribute(name,value);
 const saveStyle=el=>el.hasAttribute("style")?el.getAttribute("style"):null;
 const restoreStyle=(el,value)=>value===null?el.removeAttribute("style"):el.setAttribute("style",value);
 const moveBack=(el,place)=>{
  if(!place||!place.parent)return;
  if(place.next&&place.next.parentNode===place.parent)place.parent.insertBefore(el,place.next);
  else place.parent.appendChild(el);
 };
 let isOpen=false,isClosing=false,saved=null,portal=null,closeTimer=0;
 const iconAnimations=[];
 function startIconMotion(){
  iconAnimations.splice(0).forEach(animation=>{try{animation.cancel()}catch{}});
  burger.style.setProperty("color","#65e8df","important");
  const paths=burger.querySelectorAll(".burger-menu-lines path");
  paths.forEach(path=>{
   path.getAnimations().forEach(animation=>{try{animation.cancel()}catch{}});
   const isMiddle=path.classList.contains("line-middle");
   const from=isMiddle?6:-6,to=isMiddle?-6:6;
   const animation=path.animate(
    [{transform:`translateX(${from}px)`},{transform:`translateX(${to}px)`}],
    {duration:620,easing:"ease-in-out",iterations:Infinity,direction:"alternate",fill:"both",composite:"replace"}
   );
   iconAnimations.push(animation);
  });
 }
 function openMain(){
  if(isOpen||isClosing)return;
  const rect=burger.getBoundingClientRect();
  if(!rect.width||!rect.height)return;
  isOpen=true;
  const width=Math.min(360,Math.max(180,window.innerWidth*.5));
  const right=Math.max(8,Math.min(window.innerWidth-rect.right,window.innerWidth-width-8));
  const top=Math.max(72,Math.min(rect.bottom+8,window.innerHeight*.16));
  const computed=getComputedStyle(burger);
  const visual={
   width:computed.width,height:computed.height,minWidth:computed.minWidth,
   padding:computed.padding,border:computed.border,borderRadius:computed.borderRadius,
   background:computed.background,color:computed.color,boxShadow:computed.boxShadow,
   display:computed.display,placeItems:computed.placeItems,cursor:computed.cursor,
   opacity:computed.opacity,transition:computed.transition
  };
  saved={
   parent:burger.parentNode,next:burger.nextSibling,style:saveStyle(burger),
   ariaExpanded:saveAttr(burger,"aria-expanded"),ariaLabel:saveAttr(burger,"aria-label"),
   drawerStyle:saveStyle(drawer),overlayStyle:saveStyle(overlay)
  };
  portal=document.createElement("div");
  portal.id="cineva-menu-trigger-portal";
  Object.assign(portal.style,{
   position:"fixed",top:rect.top+"px",left:rect.left+"px",
   width:rect.width+"px",height:rect.height+"px",zIndex:"2147483002",
   pointerEvents:"none",margin:"0",padding:"0",overflow:"visible",
   transform:"none",filter:"none"
  });
  document.body.appendChild(portal);
  portal.appendChild(burger);
  Object.entries(visual).forEach(([key,value])=>burger.style.setProperty(key.replace(/[A-Z]/g,m=>"-"+m.toLowerCase()),value,"important"));
  Object.entries({
   position:"relative",inset:"auto",top:"auto",right:"auto",bottom:"auto",left:"auto",
   zIndex:"1",margin:"0",transform:"none",filter:"none",backdropFilter:"none",
   pointerEvents:"auto",boxSizing:"border-box"
  }).forEach(([key,value])=>burger.style.setProperty(key.replace(/[A-Z]/g,m=>"-"+m.toLowerCase()),value,"important"));
  Object.entries({
   position:"fixed",top:top+"px",right:right+"px",left:"auto",bottom:"auto",
   width:width+"px",maxWidth:"50vw",height:"auto",maxHeight:"78dvh",
   overflowY:"auto",zIndex:"2147483003",display:"flex",opacity:"1",
   visibility:"visible",filter:"none",pointerEvents:"auto",transform:"none"
  }).forEach(([key,value])=>drawer.style.setProperty(key.replace(/[A-Z]/g,m=>"-"+m.toLowerCase()),value,"important"));
  Object.entries({
   position:"fixed",inset:"0",zIndex:"2147482990",display:"block",
   opacity:"1",visibility:"visible",pointerEvents:"auto",
   background:"rgba(3,9,13,.76)",backdropFilter:"blur(8px) saturate(.85)"
  }).forEach(([key,value])=>overlay.style.setProperty(key.replace(/[A-Z]/g,m=>"-"+m.toLowerCase()),value,"important"));
  document.documentElement.classList.add("drawer-scroll-locked");
  burger.classList.add("cineva-menu-trigger-open","menu-motion-active");
  startIconMotion();
  burger.setAttribute("aria-expanded","true");
  burger.setAttribute("aria-label","بستن منوی اصلی");
  drawer.classList.add("open","cineva-menu-opening");
  overlay.classList.add("open","cineva-menu-visible");
 }
 function finishClose(){
  clearTimeout(closeTimer);
  iconAnimations.splice(0).forEach(animation=>{try{animation.cancel()}catch{}});
  burger.querySelectorAll(".burger-menu-lines path").forEach(path=>path.getAnimations().forEach(animation=>{try{animation.cancel()}catch{}}));
  burger.classList.remove("cineva-menu-trigger-open","menu-motion-active");
  drawer.classList.remove("open","cineva-menu-visible","cineva-menu-opening","cineva-menu-closing");
  overlay.classList.remove("open","cineva-menu-visible");
  document.documentElement.classList.remove("drawer-scroll-locked");
  if(saved){
   moveBack(burger,saved);
   restoreStyle(burger,saved.style);
   restoreAttr(burger,"aria-expanded",saved.ariaExpanded);
   restoreAttr(burger,"aria-label",saved.ariaLabel);
   restoreStyle(drawer,saved.drawerStyle);
   restoreStyle(overlay,saved.overlayStyle);
  }
  if(portal){portal.remove();portal=null;}
  saved=null;isClosing=false;isOpen=false;
 }
 function closeMain(){
  if(!isOpen||isClosing)return;
  isClosing=true;
  drawer.classList.remove("cineva-menu-opening","cineva-menu-visible");
  drawer.classList.add("cineva-menu-closing");
  overlay.classList.remove("cineva-menu-visible");
  burger.setAttribute("aria-expanded","false");
  burger.setAttribute("aria-label","باز کردن منوی اصلی");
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
 window.addEventListener("resize",()=>{if(isOpen)finishClose();},{passive:true});
 window.__cinevaMainMenu={open:openMain,close:closeMain,get isOpen(){return isOpen;}};
 window.__cinevaMenuControlsV103={openMain,closeMain,get mainOpen(){return isOpen;}};
 burger.setAttribute("aria-expanded","false");
})();