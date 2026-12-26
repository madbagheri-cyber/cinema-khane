/* CINÉVA v287 — explicit archive search/create and reliable isolated archive routing. */
(function(){
"use strict";
if(window.__cinevaArchiveSearchIsolationV287)return;
window.__cinevaArchiveSearchIsolationV287=true;
function host(){return document.getElementById("cinevaArchivesIsolated");}
function installSearch(){
 const h=host(),head=h&&h.querySelector(".cai-head");
 if(!head||head.querySelector("[data-v287-search-form]"))return;
 head.insertAdjacentHTML("beforeend",'<form class="v287-search-form" data-v287-search-form><label for="v287-archive-query">جست‌وجو و ساخت آرشیو</label><p>نام آرشیو یا معیار دقیق را وارد کن؛ آثار پیدا‌شده ابتدا فقط به‌صورت پیشنهاد ذخیره می‌شوند.</p><div class="v287-search-row"><input id="v287-archive-query" name="archiveQuery" type="search" maxlength="100" autocomplete="off" placeholder="مثلاً: فیلم‌های کریستوفر نولان" required><button type="submit" data-v287="discover-create">جست‌وجو و ساخت آرشیو</button></div><small>هیچ فیلم یا سریالی بدون تأیید تو به کتابخانه شخصی اضافه نمی‌شود.</small><div class="v287-search-status" aria-live="polite"></div></form>');
}
function isolate(){
 document.body.classList.add("cineva-archives-isolated-active");
 const h=host();if(h){h.hidden=false;h.style.display="";}
 installSearch();
}
async function runSearch(form){
 const input=form.querySelector("#v287-archive-query"),button=form.querySelector("button[type=submit]"),status=form.querySelector(".v287-search-status");
 const raw=String(input&&input.value||"").trim();
 if(!raw){input&&input.focus();return;}
 if(typeof window.CinevaArchiveDiscoverByName!=="function"){status.textContent="موتور جست‌وجوی آرشیو در دسترس نیست.";return;}
 const name=typeof cleanArchiveName==="function"?cleanArchiveName(raw):raw;
 if(!name){status.textContent="نام آرشیو معتبر نیست.";return;}
 button.disabled=true;button.textContent="در حال جست‌وجو…";status.textContent="در حال بررسی منابع و تطبیق آثار…";
 try{
  const result=await window.CinevaArchiveDiscoverByName(name,{manual:true,silent:true});
  if(!Array.isArray(result)){status.textContent="جست‌وجو کامل نشد؛ آرشیویی ساخته نشد. تنظیمات دسترسی TMDB و اتصال را بررسی کن.";if(typeof openArchivesPage==="function")openArchivesPage();return;}
  if(!result.length){status.textContent="تطبیق معتبری پیدا نشد؛ آرشیویی ساخته نشد.";if(typeof openArchivesPage==="function")openArchivesPage();return;}
  if(typeof ensureArchiveName!=="function"||typeof saveMeta!=="function"||typeof persist!=="function")throw new Error("archive persistence unavailable");
  if(meta.deletedArchives&&meta.deletedArchives[name]&&typeof archiveCanRevive==="function")archiveCanRevive(name,"explicit-discovery");
  ensureArchiveName(name);saveMeta();persist();
  if(typeof openCollectionView==="function")openCollectionView(name);
  status.textContent=result.length.toLocaleString("fa-IR")+" پیشنهاد پیدا شد؛ آرشیو ساخته شد.";
  if(typeof toast==="function")toast("آرشیو «"+name+"» ساخته شد؛ پیشنهادها برای بررسی تو ذخیره شدند.");
 }catch(error){
  console.error("CINÉVA v287 archive search",error);
  status.textContent="ساخت آرشیو کامل نشد؛ اطلاعات قبلی تغییر داده نشد.";
  if(typeof openArchivesPage==="function")openArchivesPage();
 }finally{
  button.disabled=false;button.textContent="جست‌وجو و ساخت آرشیو";
 }
}
document.addEventListener("click",function(e){
 const nav=e.target.closest&&e.target.closest("#collectionsBtn, .nav-item[data-tab='collections']");
 if(nav){
  e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
  if(typeof window.openArchivesPage==="function")window.openArchivesPage();
  requestAnimationFrame(isolate);
  return;
 }
 const action=e.target.closest&&e.target.closest('[data-v287="discover-create"]');
 if(action){e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();const form=action.closest("form");if(form)runSearch(form);}
},true);
document.addEventListener("submit",function(e){
 if(!e.target.matches("[data-v287-search-form]"))return;
 e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();runSearch(e.target);
},true);
const previousOpen=window.openArchivesPage;
if(typeof previousOpen==="function"){
 window.openArchivesPage=function(){
  const result=previousOpen.apply(this,arguments);
  isolate();
  return result;
 };
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",installSearch,{once:true});
else installSearch();
})();
