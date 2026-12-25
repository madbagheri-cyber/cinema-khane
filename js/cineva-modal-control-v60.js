/* CINÉVA v60 — presentation-only modal coordinator; universal-modal-lock owns input/scroll rules. */
(()=>{
 'use strict';
 if(window.__cinevaModalControlV60)return;
 const add=document.getElementById('addModal'),settings=document.getElementById('setPanel');
 const html=document.documentElement,body=document.body;
 if(!add||!settings)return;
 window.__cinevaModalControlV60=true;
 const isOpen=()=>add.classList.contains('open')||settings.classList.contains('open');
 function sync(){
  const active=isOpen();
  html.classList.toggle('cineva-modal-v60-lock',active);
  body.classList.toggle('cineva-modal-v60-lock',active);
  [add,settings].forEach(el=>el.classList.toggle('cineva-modal-v60',el.classList.contains('open')));
  if(active){try{window.__cinevaHandleControl?.hide?.()}catch{}}
 }
 const mo=new MutationObserver(sync);
 [add,settings].forEach(el=>mo.observe(el,{attributes:true,attributeFilter:['class']}));
 sync();
 window.__cinevaModalControlV60Api={sync,isOpen};
})();
