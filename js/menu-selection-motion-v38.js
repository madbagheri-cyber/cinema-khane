/* CINÉVA v38 — persistent animated menu selection surface. */
(()=>{
  'use strict';
  const drawer=document.getElementById('drawer');
  if(!drawer||window.__cinevaMenuMotionV38)return;
  window.__cinevaMenuMotionV38=true;

  const items=()=>drawer.querySelectorAll('.nav-item');
  const prepare=item=>{
    if(!item||!item.matches('#drawer .nav-item'))return;
    if(!item.querySelector(':scope > .cineva-selection-fill')){
      const fill=document.createElement('span');
      fill.className='cineva-selection-fill';
      fill.setAttribute('aria-hidden','true');
      item.insertBefore(fill,item.firstChild);
    }
  };
  const prepareAll=()=>items().forEach(prepare);
  const selectItem=item=>{
    if(!item||!item.matches('#drawer .nav-item'))return;
    prepareAll();
    items().forEach(node=>node.classList.toggle('active',node===item));
  };

  prepareAll();
  document.addEventListener('click',event=>{
    const target=event.target instanceof Element?event.target.closest('#drawer .nav-item'):null;
    if(target)selectItem(target);
  },true);

  /* App tab changes and render cycles may update .active themselves. Keep the
     animated surface attached without interrupting the reverse CSS transition. */
  const observer=new MutationObserver(records=>{
    let needsPrepare=false;
    for(const record of records){
      if(record.type==='childList')needsPrepare=true;
      if(record.type==='attributes'&&record.attributeName==='class')prepare(record.target);
    }
    if(needsPrepare)prepareAll();
  });
  observer.observe(drawer,{subtree:true,childList:true,attributes:true,attributeFilter:['class']});
})();
