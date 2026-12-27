/* CINÉVA v25 — show each original tool page alone in the main content column. */
(()=>{
  'use strict';
  if(window.__cinevaInlineToolPagesV25)return;
  window.__cinevaInlineToolPagesV25=true;
  const $=id=>document.getElementById(id);
  const main=document.querySelector('main');
  if(!main)return;
  const host=document.createElement('section');
  host.id='cinevaInlineToolPage';
  host.hidden=true;
  host.setAttribute('aria-live','polite');
  host.setAttribute('data-cineva-inline-host','true');
  main.insertBefore(host,main.firstChild);

  const ids=['pickModal','peopleModal','statsModal','modal'];
  const records=new Map();
  ids.forEach(id=>{
    const wrapper=$(id);if(!wrapper||!wrapper.parentNode)return;
    const placeholder=document.createComment('cineva-v25-'+id+'-original-position');
    wrapper.parentNode.insertBefore(placeholder,wrapper);
    const box=wrapper.querySelector(':scope > .box');
    records.set(id,{wrapper,box,placeholder,wrapperStyle:wrapper.getAttribute('style'),boxStyle:box?.getAttribute('style')??null});
  });
  let activeId='';
  let mainState=[];
  const isOpen=id=>!!$(id)?.classList.contains('open');
  const isEligible=id=>id==='modal'?(isOpen(id)&&(window.__collMode==='hub'||window.__collMode==='simple-hub')):isOpen(id);
  const important=(el,values)=>{if(!el)return;for(const [name,value] of Object.entries(values))el.style.setProperty(name,value,'important');};
  function setInlineGeometry(id,rec){
    important(rec.wrapper,{
      position:'relative',inset:'auto',top:'auto',right:'auto',bottom:'auto',left:'auto',
      zIndex:'1',display:'block',width:'100%',maxWidth:'none',minWidth:'0',height:'auto',
      minHeight:'0',maxHeight:'none',margin:'0',padding:'0',overflow:'visible',
      opacity:'1',visibility:'visible',pointerEvents:'auto',transform:'none',
      background:'transparent',backdropFilter:'none',transition:'none',
      alignItems:'initial',justifyContent:'initial'
    });
    if(rec.box){
      const max=id==='pickModal'?'720px':(id==='peopleModal'||id==='statsModal')?'980px':'100%';
      important(rec.box,{position:'relative',inset:'auto',width:'100%',maxWidth:max,minWidth:'0',height:'auto',minHeight:'0',maxHeight:'none',margin:'0 auto',overflow:'visible',transform:'none',opacity:'1',visibility:'visible'});
    }
  }
  function hideHomeContent(){
    mainState=[...main.children].filter(node=>node!==host).map(node=>({
      node,
      hidden:node.hidden,
      aria:node.getAttribute('aria-hidden'),
      display:node.style.getPropertyValue('display'),
      displayPriority:node.style.getPropertyPriority('display')
    }));
    mainState.forEach(({node})=>{
      node.hidden=true;
      node.setAttribute('aria-hidden','true');
      // Author rules such as .grid{display:grid} can override the UA [hidden] rule.
      // An important inline override guarantees the library is actually absent.
      node.style.setProperty('display','none','important');
    });
  }
  function restoreHomeContent(){
    mainState.forEach(({node,hidden,aria,display,displayPriority})=>{
      node.hidden=hidden;
      if(aria===null)node.removeAttribute('aria-hidden');else node.setAttribute('aria-hidden',aria);
      if(display)node.style.setProperty('display',display,displayPriority);
      else node.style.removeProperty('display');
    });
    mainState=[];
  }
  function restore(){
    if(!activeId)return;
    const id=activeId,rec=records.get(id);activeId='';
    rec?.wrapper?.classList.remove('open');
    rec?.wrapper?.classList.remove('cineva-archive-hub-mode');
    if(rec?.placeholder?.parentNode&&rec.wrapper)rec.placeholder.parentNode.insertBefore(rec.wrapper,rec.placeholder);
    if(rec?.placeholder?.parentNode)rec.placeholder.remove();
    if(rec?.wrapper){if(rec.wrapperStyle===null)rec.wrapper.removeAttribute('style');else rec.wrapper.setAttribute('style',rec.wrapperStyle);}
    if(rec?.box){if(rec.boxStyle===null)rec.box.removeAttribute('style');else rec.box.setAttribute('style',rec.boxStyle);}
    host.hidden=true;
    restoreHomeContent();
    document.body.classList.remove('cineva-inline-tool-active');
    if(id==='modal'&&typeof window.setArchiveChrome==='function'){try{window.setArchiveChrome(false)}catch{}}
  }
  function activate(id){
    if(activeId===id){return;}
    if(activeId)restore();
    const rec=records.get(id);if(!rec?.wrapper||!isEligible(id))return;
    // Re-create the return anchor every time a page is moved; a previous restore removes its old comment.
    if(!rec.placeholder?.parentNode&&rec.wrapper.parentNode){
      rec.placeholder=document.createComment('cineva-v25-'+id+'-original-position');
      rec.wrapper.parentNode.insertBefore(rec.placeholder,rec.wrapper);
    }
    activeId=id;
    host.appendChild(rec.wrapper);
    setInlineGeometry(id,rec);
    hideHomeContent();
    host.hidden=false;
    document.body.classList.add('cineva-inline-tool-active');
    if(id==='modal')rec.wrapper.classList.add('cineva-archive-hub-mode');
  }
  function sync(){
    const next=ids.find(isEligible)||'';
    if(activeId&&activeId!==next)restore();
    if(!activeId&&next)activate(next);
    else if(activeId==='modal')records.get('modal')?.wrapper?.classList.add('cineva-archive-hub-mode');
  }
  const observer=new MutationObserver(sync);
  ids.forEach(id=>{const el=$(id);if(el)observer.observe(el,{attributes:true,attributeFilter:['class']});});
  document.addEventListener('click',event=>{
    const nav=event.target instanceof Element?event.target.closest('#drawer .nav-item'):null;
    if(!nav)return;
    const destination=nav.id==='pickBtn'?'pickModal':nav.id==='peopleBtn'?'peopleModal':nav.id==='statsBtn'?'statsModal':nav.id==='collectionsBtn'?'modal':'';
    // Close the current page before the destination's click handler runs.
    if(destination!==activeId)restore();
    // Also clear stale open flags left by any earlier/competing page controller.
    ids.forEach(id=>{
      if(id===destination)return;
      records.get(id)?.wrapper?.classList.remove('open');
    });
  },true);
  document.addEventListener('keydown',event=>{
    if(event.key!=='Escape'||!activeId)return;
    if(window.__cinevaMainMenu?.isOpen)return;
    event.preventDefault();
    const rec=records.get(activeId);rec?.wrapper?.classList.remove('open');
    restore();
  },true);
  window.__cinevaInlineToolPages={close:restore,sync,activate,isOpen:()=>!!activeId,get activePage(){return activeId;}};
  sync();
})();
