/* CINÉVA v34 — stable dock expand, search focus, no keyboard jump */
(()=>{
  'use strict';
  const drawer=document.getElementById('drawer');
  if(!drawer||window.__cinevaDockV34)return;
  window.__cinevaDockV34=true;
  // Allow re-init if an older guard was set
  window.__cinevaDockV27=true;

  let gesture=null,suppressClickUntil=0,scrollLockY=0,searchFocusTimer=0;

  const expanded=()=>drawer.classList.contains('dock-expanded');
  const searchInput=()=>drawer.querySelector('#q');

  const setExpanded=value=>{
    const open=!!value;
    drawer.classList.toggle('dock-expanded',open);
    document.body.classList.toggle('cineva-dock-expanded',open);
    drawer.setAttribute('aria-label',open?'پنل باز سینوا':'پنل بسته سینوا');
    drawer.setAttribute('aria-expanded',String(open));
    // Publish the real state transition synchronously for the auto-hide controller.
    window.dispatchEvent(new CustomEvent('cineva:dock-state',{detail:{expanded:open}}));
  };

  const setSearchFocused=on=>{
    document.body.classList.toggle('cineva-search-focused',!!on);
    if(on){
      // Freeze page scroll so keyboard open does not jump the layout
      scrollLockY=window.scrollY||window.pageYOffset||0;
      document.documentElement.style.scrollBehavior='auto';
      document.body.classList.add('cineva-kb-lock');
    }else{
      document.body.classList.remove('cineva-kb-lock');
      document.documentElement.style.scrollBehavior='';
    }
  };

  const inDrawer=target=>target instanceof Element&&!!target.closest('#drawer');

  const focusSearchNow=()=>{
    const input=searchInput();
    if(!input)return;
    const y=window.scrollY||window.pageYOffset||0;
    try{input.focus({preventScroll:true});}catch{try{input.focus();}catch{}}
    try{
      const end=(input.value||'').length;
      input.setSelectionRange(end,end);
    }catch{}
    // Kill any browser scroll-into-view jump
    window.scrollTo(0,y);
    if(document.body.classList.contains('cineva-kb-lock')){
      window.scrollTo(0,scrollLockY);
    }
  };

  // ---- Horizontal swipe anywhere on the panel ----
  // Right swipe => wide open (labels visible). Left swipe => collapse.
  function onPointerDown(e){
    if(e.pointerType==='mouse'&&e.button!==0)return;
    if(!inDrawer(e.target))return;
    // Gesture tracking intentionally starts on every point of the drawer.
    // A tap remains a tap; only a deliberate horizontal movement changes dock state.
    gesture={id:e.pointerId,x:e.clientX,y:e.clientY,wasOpen:expanded(),handled:false};
  }
  function onPointerMove(e){
    if(!gesture||gesture.id!==e.pointerId||gesture.handled)return;
    const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;
    if(Math.abs(dx)<8||Math.abs(dx)<Math.abs(dy)*1.05)return;
    // dx>0 = finger moves right => open wide
    const shouldOpen=dx>0;
    const shouldClose=dx<0&&gesture.wasOpen;
    if(shouldOpen){
      gesture.handled=true;
      suppressClickUntil=Date.now()+380;
      setExpanded(true);
      if(e.cancelable)e.preventDefault();
    }else if(shouldClose){
      // Do not collapse while search keyboard is up
      if(document.body.classList.contains('cineva-search-focused'))return;
      if(document.activeElement===searchInput())return;
      gesture.handled=true;
      suppressClickUntil=Date.now()+380;
      setExpanded(false);
      if(e.cancelable)e.preventDefault();
    }
  }
  function onPointerEnd(e){if(gesture&&gesture.id===e.pointerId)gesture=null;}
  drawer.addEventListener('pointerdown',onPointerDown,{capture:true,passive:true});

  // Tool destinations (tonight, people, statistics, archives) must preserve
  // the current compact/expanded dock state. Opening their content is independent
  // from changing the dock width.
  window.addEventListener('pointermove',onPointerMove,{capture:true,passive:false});
  window.addEventListener('pointerup',onPointerEnd,true);
  window.addEventListener('pointercancel',onPointerEnd,true);
  window.addEventListener('lostpointercapture',onPointerEnd,true);

  if(!('PointerEvent' in window)){
    let touch=null;
    drawer.addEventListener('touchstart',e=>{
      const t=e.changedTouches[0];
      if(!t||!inDrawer(e.target))return;
      // Touch fallback also tracks gestures from every point of the drawer.
      touch={x:t.clientX,y:t.clientY,wasOpen:expanded(),handled:false};
    },{capture:true,passive:true});
    window.addEventListener('touchmove',e=>{
      if(!touch||touch.handled)return;
      const t=e.changedTouches[0];if(!t)return;
      const dx=t.clientX-touch.x,dy=t.clientY-touch.y;
      if(Math.abs(dx)<8||Math.abs(dx)<Math.abs(dy)*1.05)return;
      if(dx>0){
        touch.handled=true;suppressClickUntil=Date.now()+380;setExpanded(true);
        if(e.cancelable)e.preventDefault();
      }else if(dx<0&&touch.wasOpen){
        if(document.body.classList.contains('cineva-search-focused'))return;
        touch.handled=true;suppressClickUntil=Date.now()+380;setExpanded(false);
        if(e.cancelable)e.preventDefault();
      }
    },{capture:true,passive:false});
    const endTouch=()=>{touch=null;};
    window.addEventListener('touchend',endTouch,true);
    window.addEventListener('touchcancel',endTouch,true);
  }

  // Empty area of collapsed dock still expands on tap
  document.addEventListener('click',e=>{
    const target=e.target;
    if(!inDrawer(target))return;
    if(Date.now()<suppressClickUntil){
      e.preventDefault();e.stopImmediatePropagation();suppressClickUntil=0;return;
    }
    if(target.closest('.cineva-dock-search'))return;
    if(target.closest('.nav-item,.dock-action,.cineva-brand'))return;
    if(!expanded()){
      e.preventDefault();e.stopImmediatePropagation();setExpanded(true);
    }
  },true);

  // ---- Search icon: always expand wide + focus + keyboard ----
  const searchLabel=drawer.querySelector('.cineva-dock-search');
  const activateSearch=e=>{
    if(e){
      e.preventDefault();
      e.stopPropagation();
      try{e.stopImmediatePropagation();}catch{}
    }
    // Expand FIRST in the same user gesture (critical for labels + keyboard)
    setExpanded(true);
    setSearchFocused(true);
    // Focus immediately in the gesture; no delayed refocus (those caused jumps)
    focusSearchNow();
    clearTimeout(searchFocusTimer);
    // One gentle follow-up only if focus was stolen by layout
    searchFocusTimer=setTimeout(()=>{
      if(document.activeElement!==searchInput()){
        focusSearchNow();
      }
    },60);
  };

  if(searchLabel){
    // Use pointerdown so expand+focus share the original user activation
    searchLabel.addEventListener('pointerdown',e=>{
      if(e.pointerType==='mouse'&&e.button!==0)return;
      activateSearch(e);
    },true);
    searchLabel.addEventListener('click',activateSearch,true);
  }

  const inputEl=searchInput();
  if(inputEl){
    inputEl.addEventListener('focus',()=>{
      setExpanded(true);
      setSearchFocused(true);
      const y=window.scrollY||0;
      window.scrollTo(0,y);
    });
    inputEl.addEventListener('blur',()=>{
      setTimeout(()=>{
        if(document.activeElement!==searchInput()){
          setSearchFocused(false);
        }
      },200);
    });
  }

  // Outside tap collapses, but never while search keyboard is up
  document.addEventListener('pointerdown',e=>{
    if(!expanded())return;
    if(!(e.target instanceof Element))return;
    if(e.target.closest('#drawer'))return;
    if(document.body.classList.contains('cineva-search-focused'))return;
    if(document.activeElement===searchInput())return;
    setExpanded(false);
  },true);

  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&expanded()){
      setSearchFocused(false);
      try{searchInput()?.blur();}catch{}
      setExpanded(false);
    }
  });

  // Stop visualViewport resize from scrolling the page while searching
  const lockScroll=()=>{
    if(!document.body.classList.contains('cineva-kb-lock'))return;
    window.scrollTo(0,scrollLockY);
  };
  window.addEventListener('scroll',lockScroll,{passive:true});
  if(window.visualViewport){
    window.visualViewport.addEventListener('resize',lockScroll,{passive:true});
    window.visualViewport.addEventListener('scroll',lockScroll,{passive:true});
  }

  window.__cinevaMainMenu={
    open:()=>setExpanded(true),
    close:()=>{setSearchFocused(false);setExpanded(false);},
    get isOpen(){return expanded();}
  };
  window.__cinevaMenuControlsV108=window.__cinevaMainMenu;
  drawer.setAttribute('aria-expanded','false');
  setExpanded(false);
})();
