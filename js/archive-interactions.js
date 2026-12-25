
(()=>{
 const modal=document.getElementById("modal");if(!modal)return;
 const decorate=()=>{
  modal.querySelectorAll(".af6-library-section,.af6-recommend-section").forEach(section=>{
   const heading=section.querySelector(".af6-section-heading");if(!heading||heading.querySelector(".af14-section-toggle"))return;
   const title=heading.querySelector("h2");if(!title)return;
   const btn=document.createElement("button");btn.type="button";btn.className="af14-section-toggle";btn.setAttribute("aria-expanded","true");btn.innerHTML=title.outerHTML+` <span class="af14-section-chevron">⌄</span>`;title.replaceWith(btn);
   const key=section.classList.contains("af6-library-section")?"library":"recommendations";
   const saved=localStorage.getItem("cinema-af14-collapse:"+(window.__collKey||"")+":"+key);
   if(saved==="1"){section.classList.add("af14-collapsed");btn.setAttribute("aria-expanded","false");}
  });
  const lib=modal.querySelector(".af6-library-section"),heading=lib?.querySelector(".af6-section-heading");if(heading&&!heading.querySelector(".af14-library-mode")){
   const controls=document.createElement("div");controls.className="af14-library-mode";controls.innerHTML=`<button type="button" data-af14-lib-mode="large" class="active" title="نمایش بزرگ">▦</button><button type="button" data-af14-lib-mode="list" title="نمایش لیستی">☰</button>`;heading.appendChild(controls);
   const grid=lib.querySelector(".af6-library-grid"),savedMode=localStorage.getItem("cinema-af14-libmode")||"large";if(savedMode==="list"){grid?.classList.add("af14-list-view");controls.querySelectorAll("button").forEach(b=>b.classList.toggle("active",b.dataset.af14LibMode===savedMode));}
  }
 };
 decorate();
 const observer=new MutationObserver(records=>{
  let relevant=false;
  for(const record of records){
   for(const node of record.addedNodes){
    if(node.nodeType!==1)continue;
    if(node.matches?.('.af6-library-section,.af6-recommend-section') || node.querySelector?.('.af6-library-section,.af6-recommend-section')){relevant=true;break;}
   }
   if(relevant)break;
  }
  if(relevant)requestAnimationFrame(decorate);
 });
 observer.observe(modal,{childList:true,subtree:true});
 modal.addEventListener("click",e=>{
  const toggle=e.target.closest(".af14-section-toggle");if(toggle){const section=toggle.closest(".af6-section"),collapsed=section.classList.toggle("af14-collapsed");toggle.setAttribute("aria-expanded",String(!collapsed));const key=section.classList.contains("af6-library-section")?"library":"recommendations";localStorage.setItem("cinema-af14-collapse:"+(window.__collKey||"")+":"+key,collapsed?"1":"0");return;}
  const mode=e.target.closest("[data-af14-lib-mode]");if(mode){const grid=modal.querySelector(".af6-library-grid"),v=mode.dataset.af14LibMode;grid?.classList.toggle("af14-list-view",v==="list");mode.parentElement.querySelectorAll("button").forEach(b=>b.classList.toggle("active",b===mode));localStorage.setItem("cinema-af14-libmode",v);return;}
 });
})();

/* v26 reliability patch: isolate destructive controls from competing delegated click handlers. */
if(!window.__v26DeleteCapture){window.__v26DeleteCapture=true;document.addEventListener("click",function(e){
  const quick=e.target.closest("[data-remove-library-item]");
  if(quick){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();const id=quick.getAttribute("data-remove-library-item");removeLibraryTitle(id,true);return;}
  const detailDelete=e.target.closest("#d-del");
  if(detailDelete){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();const m=data.find(x=>Number(x.id)===Number(detailId));if(!m)return;if(!confirm(`«${m.titleFa||m.title}» از لیست فیلم‌ها و سریال‌های شما حذف شود؟`))return;const id=m.id;if(removeLibraryTitle(id,false)){history.replaceState(null,"",location.pathname);toast("از لیست فیلم‌ها و سریال‌ها حذف شد");}return;}
},true);}

/* Click-through from title details to the exact archive view */
if (!window.__archiveNameLinkListenerV44) {
  window.__archiveNameLinkListenerV44 = true;
  document.addEventListener("click", e => {
    const link = e.target.closest("[data-open-archive-name]");
    if (!link) return;
    e.preventDefault(); e.stopPropagation();
    const name = link.dataset.openArchiveName;
    if (name && typeof openCollectionView === "function") openCollectionView(name);
  }, true);
}
