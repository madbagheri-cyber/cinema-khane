/* CINÉVA v54 — restore the exact dock width/state remembered at hide time */
(()=>{
 'use strict';
 const drawer=document.getElementById('drawer');
 const handle=document.getElementById('cinevaNeonHandle');
 if(!drawer||!handle||window.__cinevaHandle54)return;
 window.__cinevaHandle54=true;
 let start=null;
 let autoHideTimer=0;
 const AUTO_HIDE_KEY='cineva:dockAutoHideSeconds';
 const DEFAULT_AUTO_HIDE_SECONDS=7;
 const readAutoHideSeconds=()=>{
   let value=DEFAULT_AUTO_HIDE_SECONDS;
   try{
     const raw=localStorage.getItem(AUTO_HIDE_KEY);
     if(raw!==null&&raw.trim()!==''){
       const parsed=Number(raw);
       if(Number.isFinite(parsed))value=Math.min(2147483,Math.max(1,Math.floor(parsed)));
     }
   }catch{}
   return value;
 };
 const saveAutoHideSeconds=value=>{
   const seconds=Math.min(2147483,Math.max(1,Math.floor(Number(value)||DEFAULT_AUTO_HIDE_SECONDS)));
   try{localStorage.setItem(AUTO_HIDE_KEY,String(seconds));}catch{}
   return seconds;
 };
 let expandedBeforeHide=drawer.classList.contains('dock-expanded');
 const isExpanded=()=>drawer.classList.contains('dock-expanded');
 const isHidden=()=>drawer.classList.contains('cineva-handle-hidden');
 const setExpandedState=value=>{
   const expanded=!!value;
   drawer.classList.toggle('dock-expanded',expanded);
   document.body.classList.toggle('cineva-dock-expanded',expanded);
   drawer.setAttribute('aria-label',expanded?'پنل باز سینوا':'پنل بسته سینوا');
   drawer.setAttribute('aria-expanded',String(expanded));
 };
 const clearAutoHide=()=>{if(autoHideTimer){clearTimeout(autoHideTimer);autoHideTimer=0;}};
 const scheduleAutoHide=()=>{
   clearAutoHide();
   // The idle countdown belongs to the COMPACT state, not the expanded state.
   // Activity on the page behind the floating dock must never cancel it.
   if(isExpanded()||isHidden())return;
   const delaySeconds=readAutoHideSeconds();
   autoHideTimer=setTimeout(()=>{
     autoHideTimer=0;
     if(!isExpanded()&&!isHidden())setHidden(true);
   },delaySeconds*1000);
 };
 const setHidden=hidden=>{
   const value=!!hidden;
   if(value)clearAutoHide();
   if(value&&!drawer.classList.contains('cineva-handle-hidden'))expandedBeforeHide=isExpanded();
   drawer.classList.toggle('cineva-handle-hidden',value);
   document.body.classList.toggle('cineva-handle-is-hidden',value);
   handle.setAttribute('aria-hidden',String(!value));
   handle.tabIndex=value?0:-1;
   if(value){
     document.body.classList.remove('cineva-search-focused','cineva-kb-lock');
     const input=drawer.querySelector('#q');
     if(document.activeElement===input){try{input.blur()}catch{}}
   }
 };
 const restorePreviousState=()=>{
   setExpandedState(expandedBeforeHide);
   setHidden(false);
   if(!isExpanded())scheduleAutoHide();
 };
 handle.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();restorePreviousState();});
 window.__cinevaHandleControl={hide:()=>setHidden(true),show:()=>restorePreviousState(),isHidden,get isExpanded(){return isExpanded();}};
 // The menu controller is the sole authority for expanded/collapsed state.
 // Its synchronous event avoids races with DOM mutation observers and script order.
 window.addEventListener('cineva:dock-state',e=>{
   if(e.detail&&e.detail.expanded)clearAutoHide();
   else scheduleAutoHide();
 });
 // Only activity originating inside the drawer resets the seven-second idle timer.
 // Page content behind the floating drawer is deliberately ignored.
 const noteDrawerActivity=e=>{
   const target=e.target;
   if(!target||!(target===drawer||drawer.contains(target)))return;
   if(isExpanded()||isHidden())return;
   scheduleAutoHide();
 };
 ['pointerdown','click','keydown','input','change','focusin','wheel','touchstart'].forEach(type=>
   document.addEventListener(type,noteDrawerActivity,{capture:true,passive:true})
 );
 const threshold=34;
 drawer.addEventListener('pointerdown',e=>{
   if(e.pointerType==='mouse'&&e.button!==0)return;
   start={id:e.pointerId,x:e.clientX,y:e.clientY,expanded:isExpanded()};
 },{capture:true,passive:true});
 window.addEventListener('pointerup',e=>{
   if(!start||start.id!==e.pointerId)return;
   const dx=e.clientX-start.x,dy=e.clientY-start.y,wasExpanded=start.expanded;start=null;
   if(Math.abs(dx)<threshold||Math.abs(dx)<Math.abs(dy)*1.25)return;
   if(dx<0&&!wasExpanded&&!drawer.classList.contains('cineva-handle-hidden'))setHidden(true);
 },true);
 window.addEventListener('pointercancel',()=>{start=null},true);
 // Touch fallback for older Android WebViews without Pointer Events.
 if(!('PointerEvent' in window)){
   let touch=null;
   drawer.addEventListener('touchstart',e=>{const t=e.changedTouches[0];if(t)touch={x:t.clientX,y:t.clientY,expanded:isExpanded()};},{capture:true,passive:true});
   drawer.addEventListener('touchend',e=>{
     if(!touch)return;const t=e.changedTouches[0],s=touch;touch=null;if(!t)return;
     const dx=t.clientX-s.x,dy=t.clientY-s.y;
     if(dx< -threshold&&Math.abs(dx)>Math.abs(dy)*1.25&&!s.expanded)setHidden(true);
   },{capture:true,passive:true});
   drawer.addEventListener('touchcancel',()=>{touch=null},{capture:true,passive:true});
 }
 // Seconds-only appearance setting. Persisted independently so it survives reloads.
 const autoHideInput=document.getElementById('dock-auto-hide-seconds');
 if(autoHideInput){
   autoHideInput.value=String(readAutoHideSeconds());
   const commitAutoHideSetting=()=>{
     const raw=autoHideInput.value.trim();
     const parsed=Number(raw);
     if(!raw||!Number.isFinite(parsed)){
       autoHideInput.value=String(readAutoHideSeconds());
       return;
     }
     const seconds=saveAutoHideSeconds(parsed);
     autoHideInput.value=String(seconds);
     // Apply the new duration immediately if the dock is currently counting down.
     if(!isExpanded()&&!isHidden())scheduleAutoHide();
   };
   autoHideInput.addEventListener('change',commitAutoHideSetting);
   autoHideInput.addEventListener('keydown',e=>{
     if(e.key==='Enter'){e.preventDefault();autoHideInput.blur();commitAutoHideSetting();}
   });
 }
 // Start the countdown immediately when the dock is initially compact.
 setHidden(false);
 if(!isExpanded())scheduleAutoHide();
})();
