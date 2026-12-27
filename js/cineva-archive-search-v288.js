/* CINÉVA v288 — connected archive search/create flow. */
(function(){
"use strict";
if(window.__cinevaArchiveSearchV288)return;
window.__cinevaArchiveSearchV288=true;
const HOST="cinevaArchivesIsolated";
function addSearch(){
 const host=document.getElementById(HOST),head=host&&host.querySelector(".cai-head");
 if(!head||head.querySelector("[data-v288-search-form]"))return;
 const form=document.createElement("form");
 form.className="v288-search-form";form.dataset.v288SearchForm="1";
 form.innerHTML='<label for="v288-archive-query">جست‌وجو و ساخت آرشیو</label><p>نام آرشیو یا معیار دقیق را بنویس؛ آثار پیدا‌شده با شواهد منبع بررسی می‌شوند.</p><div class="v288-search-row"><input id="v288-archive-query" type="search" maxlength="100" autocomplete="off" placeholder="مثلاً: فیلم‌های کریستوفر نولان" required><button type="submit">جست‌وجو و ساخت آرشیو</button></div><small>نتایج ابتدا پیشنهاد هستند؛ هیچ اثری بدون انتخاب تو وارد کتابخانه شخصی نمی‌شود.</small><div class="v288-search-status" aria-live="polite"></div>';
 head.appendChild(form);
}
async function submit(form){
 const input=form.querySelector("#v288-archive-query"),button=form.querySelector("button[type=submit]"),status=form.querySelector(".v288-search-status");
 const name=String(input&&input.value||"").trim();
 if(!name){input&&input.focus();return;}
 if(typeof window.CinevaArchiveDiscoverByName!=="function"){status.textContent="موتور جست‌وجوی آرشیو بارگذاری نشده است.";return;}
 button.disabled=true;button.textContent="در حال جست‌وجو…";status.textContent="در حال بررسی منابع و تطبیق آثار…";
 try{
  const results=await window.CinevaArchiveDiscoverByName(name,{manual:true,silent:true,createArchive:true});
  if(!Array.isArray(results)){status.textContent="جست‌وجو کامل نشد؛ آرشیو جدیدی ساخته نشد. تنظیمات TMDB و اتصال را بررسی کن.";return;}
  if(!results.length){status.textContent="تطبیق معتبری پیدا نشد؛ آرشیویی ساخته نشد.";return;}
  status.textContent=results.length.toLocaleString("fa-IR")+" پیشنهاد پیدا و در آرشیو ذخیره شد. برای بررسی، فهرست آرشیو را باز کن.";
  if(typeof window.openArchivesPage==="function")window.openArchivesPage();
  if(typeof window.toast==="function")window.toast("آرشیو «"+name+"» ساخته شد؛ پیشنهادها برای بررسی ذخیره شدند.");
 }catch(error){console.error("CINÉVA v288 archive search",error);status.textContent="جست‌وجو یا ذخیره آرشیو ناموفق بود؛ داده‌های قبلی حفظ شدند.";}
 finally{button.disabled=false;button.textContent="جست‌وجو و ساخت آرشیو";}
}
document.addEventListener("submit",function(e){
 if(!e.target.matches("[data-v288-search-form]"))return;
 e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();submit(e.target);
},true);
function ready(){addSearch();}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",ready,{once:true});else ready();
const observer=new MutationObserver(()=>addSearch());
observer.observe(document.documentElement,{childList:true,subtree:true});
})();
