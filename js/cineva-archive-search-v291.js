/* CINÉVA v291 — deterministic mount for explicit, evidence-first archive proposal approval. */
(function(){
"use strict";
if(window.__cinevaArchiveSearchV291)return;
window.__cinevaArchiveSearchV289=true;

function createFlow(deps){
 deps=deps||{};
 var state={name:"",results:[],busy:false,committed:false};
 return {
  async search(rawName){
   var name=String(rawName||"").trim();
   if(!name)return {ok:false,reason:"empty-name"};
   if(state.busy)return {ok:false,reason:"busy"};
   if(typeof deps.discover!=="function")return {ok:false,reason:"discovery-unavailable"};
   state.name=name;state.results=[];state.committed=false;state.busy=true;
   try{
    var results=await deps.discover(name,{manual:true,silent:true,previewOnly:true,createArchive:false});
    if(!Array.isArray(results))return {ok:false,reason:"discovery-failed"};
    state.results=results.filter(function(item){return item&&String(item.title||item.titleFa||"").trim();});
    return {ok:true,results:state.results.slice()};
   }catch(error){return {ok:false,reason:"discovery-failed",error:error};}
   finally{state.busy=false;}
  },
  async confirm(indices){
   if(state.busy)return {ok:false,reason:"busy"};
   if(!state.name||!state.results.length)return {ok:false,reason:"no-results"};
   if(typeof deps.commit!=="function")return {ok:false,reason:"commit-unavailable"};
   var chosen=new Set(Array.from(indices||[]).map(function(x){return Number(x);}).filter(function(x){return Number.isInteger(x)&&x>=0&&x<state.results.length;}));
   var selected=state.results.filter(function(_,index){return chosen.has(index);});
   if(!selected.length)return {ok:false,reason:"no-selection"};
   state.busy=true;
   try{
    var saved=await deps.commit(state.name,selected);
    state.committed=true;
    return {ok:true,selectedCount:selected.length,saved:saved};
   }catch(error){return {ok:false,reason:"commit-failed",error:error};}
   finally{state.busy=false;}
  },
  getState(){return {name:state.name,results:state.results.slice(),busy:state.busy,committed:state.committed};}
 };
}

window.CinevaArchiveSearchV291=Object.freeze({createFlow:createFlow,mount:addSearch});

function addSearch(){
 var host=document.getElementById("cinevaArchivesIsolated"),head=host&&host.querySelector(".cai-heading");
 if(!head||head.querySelector("[data-v289-search-form]"))return;
 var form=document.createElement("form");
 form.className="v289-search-form";form.dataset.v289SearchForm="1";
 form.innerHTML='<label for="v289-archive-query">جست‌وجو و ساخت آرشیو</label><p>نام آرشیو یا معیار دقیق را وارد کن. ابتدا نتایج و شواهد منبع نمایش داده می‌شوند؛ هیچ تغییری تا تأیید انتخاب‌ها ذخیره نمی‌شود.</p><div class="v289-search-row"><input id="v289-archive-query" type="search" maxlength="100" autocomplete="off" placeholder="مثلاً: فیلم‌های کریستوفر نولان" required><button type="submit">جست‌وجو</button></div><div class="v289-search-status" aria-live="polite"></div><div class="v289-search-results" data-v289-results hidden></div><button type="button" class="v289-confirm" data-v289-confirm hidden disabled>تأیید انتخاب‌ها و ساخت آرشیو</button>';
 var flow=createFlow({
  discover:function(name,options){if(typeof window.CinevaArchiveDiscoverByName!=="function")throw new Error("Archive discovery engine unavailable");return window.CinevaArchiveDiscoverByName(name,options);},
  commit:function(name,selected){if(typeof window.CinevaArchiveCommitSelectedProposals!=="function")throw new Error("Archive commit API unavailable");return window.CinevaArchiveCommitSelectedProposals(name,selected);}
 });
 var status=form.querySelector(".v289-search-status"),resultsHost=form.querySelector("[data-v289-results]"),confirmButton=form.querySelector("[data-v289-confirm]");
 function selectedIndices(){return Array.from(form.querySelectorAll("[data-v289-index]:checked")).map(function(input){return Number(input.dataset.v289Index);});}
 function updateSelection(){
  var count=selectedIndices().length;
  confirmButton.disabled=count===0;
  confirmButton.textContent=count?count.toLocaleString("fa-IR")+" انتخاب · تأیید و ساخت آرشیو":"تأیید انتخاب‌ها و ساخت آرشیو";
  var countNode=form.querySelector("[data-v289-selected-count]");
  if(countNode)countNode.textContent=count.toLocaleString("fa-IR")+" عنوان انتخاب شده";
 }
 function renderResults(items){
  resultsHost.replaceChildren();
  if(!items.length){resultsHost.hidden=true;confirmButton.hidden=true;return;}
  var tools=document.createElement("div");tools.className="v289-results-tools";
  var allLabel=document.createElement("label"),all=document.createElement("input");all.type="checkbox";all.dataset.v289SelectAll="1";
  allLabel.appendChild(all);allLabel.appendChild(document.createTextNode(" انتخاب همه"));
  var count=document.createElement("span");count.dataset.v289SelectedCount="1";count.textContent="۰ عنوان انتخاب شده";
  tools.append(allLabel,count);resultsHost.appendChild(tools);
  items.forEach(function(item,index){
   var card=document.createElement("article");card.className="v289-result-card";
   var pick=document.createElement("input");pick.type="checkbox";pick.dataset.v289Index=String(index);pick.setAttribute("aria-label","انتخاب "+String(item.title||item.titleFa||""));
   var body=document.createElement("div");body.className="v289-result-body";
   var title=document.createElement("strong");title.textContent=String(item.titleFa||item.title||"بدون عنوان");
   var meta=document.createElement("small");meta.textContent=[item.year||"",item.mediaType||(item.kind==="series"?"سریال":"فیلم"),item.confidence||"بدون درجه اطمینان"].filter(Boolean).join(" · ");
   var evidence=document.createElement("p");evidence.textContent=String(item.evidence||"شواهد منبع ارائه نشده است.");
   var source=document.createElement("small");source.className="v289-source";source.textContent="منبع: "+String(item.source||"نامشخص")+" · "+String(item.relationType||"رابطه نامشخص");
   body.append(title,meta,evidence,source);
   card.append(pick,body);
   if(typeof item.poster==="string"&&/^https:\/\//i.test(item.poster)){var poster=document.createElement("img");poster.loading="lazy";poster.alt="";poster.src=item.poster;card.appendChild(poster);}
   resultsHost.appendChild(card);
  });
  resultsHost.hidden=false;confirmButton.hidden=false;updateSelection();
 }
 form.addEventListener("submit",async function(event){
  event.preventDefault();
  var input=form.querySelector("#v289-archive-query"),button=form.querySelector("button[type=submit]"),name=String(input.value||"").trim();
  if(!name){input.focus();return;}
  button.disabled=true;confirmButton.hidden=true;resultsHost.hidden=true;resultsHost.replaceChildren();status.textContent="در حال بررسی منابع و شواهد…";
  var outcome=await flow.search(name);
  button.disabled=false;
  if(!outcome.ok){status.textContent=outcome.reason==="discovery-unavailable"?"موتور جست‌وجو در دسترس نیست.":"جست‌وجو کامل نشد؛ تنظیمات TMDB و اتصال را بررسی کن.";return;}
  if(!outcome.results.length){status.textContent="تطبیق معتبری پیدا نشد؛ هیچ آرشیو یا عضویتی ساخته نشد.";return;}
  renderResults(outcome.results);
  status.textContent=outcome.results.length.toLocaleString("fa-IR")+" پیشنهاد پیدا شد. موارد دلخواهت را انتخاب کن؛ هنوز هیچ داده‌ای ذخیره نشده است.";
 });
 form.addEventListener("change",function(event){
  if(event.target.matches("[data-v289-select-all]")){
   form.querySelectorAll("[data-v289-index]").forEach(function(input){input.checked=event.target.checked;});
   updateSelection();
  }else if(event.target.matches("[data-v289-index]")){
   var all=form.querySelector("[data-v289-select-all]");if(all)all.checked=selectedIndices().length===flow.getState().results.length;
   updateSelection();
  }
 });
 confirmButton.addEventListener("click",async function(){
  var indices=selectedIndices();if(!indices.length)return;
  confirmButton.disabled=true;status.textContent="در حال ثبت فقط انتخاب‌های تو…";
  var outcome=await flow.confirm(indices);
  if(!outcome.ok){status.textContent=outcome.reason==="no-selection"?"حداقل یک عنوان را انتخاب کن.":"ثبت انتخاب‌ها ناموفق بود؛ داده‌های قبلی حفظ شدند.";updateSelection();return;}
  var saved=outcome.saved||{};
  var members=Number(saved.addedMembers||0),proposals=Number(saved.addedProposals||0);
  status.textContent="آرشیو «"+flow.getState().name+"» ثبت شد: "+members.toLocaleString("fa-IR")+" عضو از کتابخانه و "+proposals.toLocaleString("fa-IR")+" پیشنهاد بیرونی. پیشنهادهای بیرونی به کتابخانه شخصی اضافه نشده‌اند.";
  resultsHost.replaceChildren();resultsHost.hidden=true;confirmButton.hidden=true;
  if(typeof window.openArchivesPage==="function")window.openArchivesPage();
  if(typeof window.toast==="function")window.toast("فقط انتخاب‌های تأییدشده در آرشیو ثبت شدند.");
 });
 head.appendChild(form);
}
function ready(){addSearch();}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",ready,{once:true});else ready();
if(typeof MutationObserver==="function"){
 var observer=new MutationObserver(addSearch);
 observer.observe(document.documentElement,{childList:true,subtree:true});
}
})();
