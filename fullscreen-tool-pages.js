
(()=> {
 "use strict";
 const $=id=>document.getElementById(id);
 const body=document.body;
 const pages=["pickModal","peopleModal","modal"];
 const clearMode=()=>{
  body.classList.remove("cineva-tool-page-mode");
  pages.forEach(id=>$(id)?.classList.remove("cineva-tool-page"));
 };
 const openMode=id=>{
  pages.forEach(key=>$(key)?.classList.remove("cineva-tool-page"));
  const page=$(id);if(!page)return;
  body.classList.add("cineva-tool-page-mode");
  page.classList.add("cineva-tool-page");
  if(typeof closeDrawer==="function")closeDrawer();
 };
 const bind=(buttonId,pageId)=>{
  const button=$(buttonId),old=button?.onclick;
  if(!button||typeof old!=="function")return;
  button.onclick=function(event){
   openMode(pageId);
   return old.call(this,event);
  };
 };
 bind("pickBtn","pickModal");
 bind("peopleBtn","peopleModal");
 bind("statsBtn","peopleModal");
 bind("collectionsBtn","modal");
 const observer=new MutationObserver(()=>{
  const active=pages.some(id=>{
   const el=$(id);return el?.classList.contains("open")&&el.classList.contains("cineva-tool-page");
  });
  if(body.classList.contains("cineva-tool-page-mode")&&!active)clearMode();
 });
 pages.forEach(id=>{const el=$(id);if(el)observer.observe(el,{attributes:true,attributeFilter:["class"]});});
 window.__cinevaToolPages145={open:openMode,close:clearMode};
})();
