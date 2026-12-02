
/* نسخه ۱۳۶: بستن خودکار پنجره‌های تنظیمات و افزودن با لمس/کلیک بیرون از محتوای همان پنجره */
(()=>{
  if(window.__v136OutsideCloseBound)return;
  window.__v136OutsideCloseBound=true;
  const closeSettings=()=>{
    const panel=document.getElementById("setPanel");
    if(!panel?.classList.contains("open"))return;
    panel.classList.remove("open","v114-settings-opening");
    document.getElementById("settingsBtn")?.classList.remove("v114-settings-active");
    try{if(typeof v67SyncSettingsLock==="function")v67SyncSettingsLock();}catch{}
  };
  const closeAdd=()=>{
    const modal=document.getElementById("addModal");
    if(!modal?.classList.contains("open"))return;
    modal.classList.remove("open");
  };
  document.addEventListener("click",event=>{
    const target=event.target;
    if(!(target instanceof Element))return;
    /* v156: settings outside-close is handled once by the bounds-based controller. */
    const add=document.getElementById("addModal");
    const bulk=document.getElementById("bulkModal");
    if(bulk?.classList.contains("open"))return;
    if(add?.classList.contains("open") &&
       !target.closest("#addModal .box") &&
       !target.closest("#addBtn")){
      closeAdd();
    }
  },true);
  document.addEventListener("keydown",event=>{
    if(event.key==="Escape"){closeSettings();closeAdd();}
  });
})();
