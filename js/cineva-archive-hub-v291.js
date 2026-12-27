/* CINÉVA v291: deterministic archive-search mounting; existing archive behavior preserved. */
/* CINÉVA v285 — archive manager, horizontal archive rows and identity-led discovery. */
(function(){
"use strict";
if(window.__cinevaArchiveHubV285)return;
window.__cinevaArchiveHubV285=true;
var state={mode:"list",query:"",scrollY:0,openedFrom:null};
var originalOpen=window.openArchivesPage;
function safe(v){return typeof esc==="function"?esc(String(v==null?"":v)):String(v==null?"":v).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function summaryList(){try{return collectArchiveSummariesFast()||[];}catch(e){console.error("v285 archive summaries",e);return [];}}
function postersFor(row){return (row.posters||[]).filter(Boolean).slice(0,5);}
function image(p){return p?(typeof imgSrc==="function"?imgSrc(p):p):"";}
function card(row){
 var posters=postersFor(row),custom=typeof collectionCoverGet==="function"?collectionCoverGet(row.name):"",hero=custom||posters[0]||"",pct=row.count?Math.round(row.watched/row.count*100):0;
 var mini=posters.filter(function(p){return p!==hero;}).slice(0,4).map(function(p){return '<img loading="lazy" decoding="async" referrerpolicy="no-referrer" src="'+safe(image(p))+'" alt="">';}).join("");
 var heroHtml=hero?'<img class="v285-hero-img" loading="lazy" decoding="async" referrerpolicy="no-referrer" src="'+safe(image(hero))+'" alt="کاور '+safe(row.name)+'">':'<div class="v285-hero-placeholder">✦<small>CINÉVA COLLECTION</small></div>';
 return '<article class="v285-archive-row" role="button" tabindex="0" data-v285-open="'+safe(row.name)+'" data-v285-search="'+safe((normName(row.name)||row.name).toLowerCase())+'">'+
 '<div class="v285-cover">'+heroHtml+'</div>'+
 '<div class="v285-info"><div class="v285-name-line"><div><small>PERSONAL COLLECTION</small><h2>'+safe(row.name)+'</h2></div><b class="v285-count">'+Number(row.count||0).toLocaleString("fa-IR")+' اثر</b></div>'+
 '<div class="v285-meta"><span>'+Number(row.watched||0).toLocaleString("fa-IR")+' تماشا شده</span><span>'+Number(row.suggestions||0).toLocaleString("fa-IR")+' پیشنهاد</span><span>'+pct.toLocaleString("fa-IR")+'٪ تکمیل</span></div>'+
 '<div class="v285-progress"><i style="width:'+pct+'%"></i></div>'+
 '<div class="v285-poster-strip">'+(mini||'<span>کاور آثار این آرشیو پس از افزودن عنوان نمایش داده می‌شود.</span>')+'</div></div>'+
 '<span class="v285-open-hint" aria-hidden="true">‹</span></article>';
}
function setMode(mode){state.mode=mode;render();}
function applySearch(){
 var host=document.getElementById("cinevaArchivesIsolated");if(!host)return;
 var q=(host.querySelector("#cai-search")?.value||"").trim().toLowerCase(),visible=0;
 host.querySelectorAll("[data-v285-search]").forEach(function(el){var ok=!q||String(el.dataset.v285Search||"").includes(q);el.hidden=!ok;if(ok)visible++;});
 var empty=host.querySelector("#v285-empty-search");if(empty)empty.hidden=visible>0;
 state.query=q;
}
function render(){
 var host=ensureIsolatedArchivesHost();if(!host)return;
 var list=summaryList(),sub=host.querySelector("#cai-sub");
 if(sub)sub.textContent=list.length.toLocaleString("fa-IR")+" آرشیو · "+list.reduce(function(n,x){return n+Number(x.count||0);},0).toLocaleString("fa-IR")+" عنوان در کتابخانه";
 var head=host.querySelector(".cai-head"),toolbar=host.querySelector(".cai-toolbar"),grid=host.querySelector("#cai-grid");
 if(!grid)return;
 if(state.mode==="manage"){
  if(head)head.classList.add("v285-manage-head");
  if(toolbar)toolbar.innerHTML='<label class="cai-search-wrap" for="cai-search"><span>⌕</span><input id="cai-search" type="search" autocomplete="off" placeholder="جستجو در آرشیوها…" aria-label="جستجو در آرشیوها"></label><span class="v285-selected-count" id="v285-selected-count">۰ آرشیو انتخاب شده</span>';
  grid.className="cai-grid v285-manage-grid";
  grid.innerHTML=list.map(function(r){return '<article class="v285-manage-row" data-v285-search="'+safe((normName(r.name)||r.name).toLowerCase())+'"><label class="v285-check"><input type="checkbox" data-v285-pick="'+safe(r.name)+'"><span></span></label>'+card(r).replace('class="v285-archive-row"','class="v285-archive-row v285-manage-card"')+'<div class="v285-row-actions"><button type="button" data-v285-discover="'+safe(r.name)+'">کشف آثار مرتبط</button><button type="button" class="danger" data-v285-delete="'+safe(r.name)+'">حذف</button></div></article>';}).join("")||'<div class="cai-empty"><h2>هنوز آرشیویی ساخته نشده است</h2><p>می‌توانی اولین آرشیو را همین‌جا بسازی.</p></div>';
  if(toolbar)toolbar.insertAdjacentHTML("beforeend",'<div class="v285-manage-tools"><button type="button" data-v285="back">بازگشت</button><button type="button" data-v285="select-all">انتخاب همه</button><button type="button" data-v285="create">＋ ساخت آرشیو</button><button type="button" class="danger" data-v285="delete-selected">حذف انتخاب‌شده‌ها</button></div>');
 }else{
  if(head)head.classList.remove("v285-manage-head");
  if(toolbar)toolbar.innerHTML='<label class="cai-search-wrap" for="cai-search"><span>⌕</span><input id="cai-search" type="search" autocomplete="off" placeholder="جستجو در نام آرشیوها…" aria-label="جستجو در آرشیوها"></label><span class="cai-toolbar-hint">برای ورود، روی هر نقطه از ردیف آرشیو بزن.</span>';
  grid.className="cai-grid v285-list-grid";
  grid.innerHTML=list.map(card).join("")||'<section class="cai-empty"><div class="cai-empty-mark">✦</div><h2>هنوز آرشیوی نداری</h2><p>یک آرشیو شخصی بساز یا ارتباط آثار کتابخانه را بررسی کن.</p><div class="cai-empty-actions"><button type="button" class="cai-btn cai-btn-primary" data-v285="create">＋ ساخت اولین آرشیو</button></div></section>';
  if(toolbar)toolbar.insertAdjacentHTML("beforeend",'<button type="button" class="cai-btn cai-btn-primary" data-v285="manage">مدیریت آرشیو</button>');
 }
 if(!host.querySelector("#v285-empty-search"))grid.insertAdjacentHTML("afterend",'<div id="v285-empty-search" class="cai-no-results" hidden>موردی پیدا نشد.</div>');
 var search=host.querySelector("#cai-search");if(search){search.value=state.query||"";applySearch();}
 updateSelected();
}
function updateSelected(){
 var host=document.getElementById("cinevaArchivesIsolated");if(!host)return;
 var n=host.querySelectorAll("[data-v285-pick]:checked").length,el=host.querySelector("#v285-selected-count");
 if(el)el.textContent=n.toLocaleString("fa-IR")+" آرشیو انتخاب شده";
}
function createManual(){
 var raw=window.prompt("نام آرشیو جدید را وارد کن:");if(raw===null)return;
 var name=cleanArchiveName(raw);if(!name){toast("نام آرشیو معتبر نیست");return;}
 if(meta.deletedArchives&&meta.deletedArchives[name])archiveCanRevive(name,"manual-create");
 ensureArchiveName(name);saveMeta();persist();state.mode="list";state.query="";render();toast("آرشیو «"+name+"» ساخته شد");
}
function deleteNames(names){
 var unique=[...new Set(names.map(cleanArchiveName).filter(Boolean))];if(!unique.length){toast("ابتدا آرشیو موردنظر را انتخاب کن");return;}
 var message=unique.length===1?"آرشیو «"+unique[0]+"» حذف شود؟":"تعداد "+unique.length.toLocaleString("fa-IR")+" آرشیو حذف شوند؟";
 if(!window.confirm(message+"\nآثار کتابخانه و تمام اطلاعات شخصی آن‌ها حفظ می‌شوند."))return;
 unique.forEach(function(n){deleteArchiveCompletely(n);});
 saveMeta();persist();render();toast(unique.length.toLocaleString("fa-IR")+" آرشیو حذف شد؛ اطلاعات آثار حفظ شدند.");
}
function openArchive(name){
 state.scrollY=window.scrollY||0;state.query=document.getElementById("cai-search")?.value||state.query;
 state.openedFrom="archives";
 var host=document.getElementById("cinevaArchivesIsolated");if(host){host.hidden=true;host.style.display="none";}
 document.body.classList.remove("cineva-archives-isolated-active");
 document.body.classList.add("cineva-archive-detail-active");
 window.__collMode="simple-hub";
 if(typeof openCollectionView==="function")openCollectionView(name);
 requestAnimationFrame(function(){
  var bar=document.querySelector(".af6-page .af6-topbar");if(bar){bar.classList.add("v285-sticky-back");var b=bar.querySelector("#smart-back");if(b){b.innerHTML='‹ <span>بازگشت به فهرست آرشیوها</span>';b.setAttribute("aria-label","بازگشت به فهرست آرشیوها");}}
 });
 window.setTimeout(function(){
  if(state.openedFrom==="archives"&&String(window.__collKey||"")===String(name||""))autoDiscoverOnOpen(name);
 },500);
}
function backToList(){
 var modal=document.getElementById("modal");if(modal)modal.classList.remove("open","archive-view","archive-manage-view");
 document.body.classList.remove("cineva-archive-detail-active");
 document.getElementById("cinevaArchivesIsolated")?.removeAttribute("hidden");
 var host=document.getElementById("cinevaArchivesIsolated");if(host){host.hidden=false;host.style.display="";}
 document.body.classList.add("cineva-archives-isolated-active");window.__collMode="simple-hub";window.__collKey="";state.openedFrom=null;
 render();try{window.CinevaArchiveSearchV291?.mount?.();}catch(error){console.warn("v291 archive search mount",error);}requestAnimationFrame(function(){window.scrollTo(0,state.scrollY||0);});
}
function archiveDiscoveryCacheKey(name){
 var normalized=String(name||"").normalize("NFKC").trim().toLocaleLowerCase();
 return "cineva:archive-discovery:v286:"+encodeURIComponent(normalized);
}
function autoDiscoverOnOpen(name){
 if(!name||typeof discoverByArchiveName!=="function")return;
 var key=archiveDiscoveryCacheKey(name),last=0;
 try{last=Number(localStorage.getItem(key)||0);}catch(e){}
 if(last&&Date.now()-last<24*60*60*1000)return;
 discoverByArchiveName(name,{automatic:true,silent:true});
}
function clickHandler(e){
 var host=document.getElementById("cinevaArchivesIsolated");if(!host||!host.contains(e.target))return;
 var action=e.target.closest("[data-v285]");if(action){e.preventDefault();e.stopImmediatePropagation();var a=action.dataset.v285;
  if(a==="manage"){setMode("manage");return;}if(a==="back"){setMode("list");return;}if(a==="create"){createManual();return;}
  if(a==="select-all"){var boxes=[...host.querySelectorAll("[data-v285-pick]")],all=boxes.length&&boxes.every(function(x){return x.checked;});boxes.forEach(function(x){x.checked=!all;});updateSelected();return;}
  if(a==="delete-selected"){deleteNames([...host.querySelectorAll("[data-v285-pick]:checked")].map(function(x){return x.dataset.v285Pick;}));return;}
 }
 var box=e.target.closest("[data-v285-pick]");if(box){e.stopImmediatePropagation();return;}
 var del=e.target.closest("[data-v285-delete]");if(del){e.preventDefault();e.stopImmediatePropagation();deleteNames([del.dataset.v285Delete]);return;}
 var discover=e.target.closest("[data-v285-discover]");if(discover){e.preventDefault();e.stopImmediatePropagation();discoverByArchiveName(discover.dataset.v285Discover);return;}
 var row=e.target.closest("[data-v285-open]");if(row){e.preventDefault();e.stopImmediatePropagation();openArchive(row.dataset.v285Open);return;}
}
function keyHandler(e){var row=e.target.closest?.("[data-v285-open]");if(row&&(e.key==="Enter"||e.key===" ")){e.preventDefault();openArchive(row.dataset.v285Open);}}
function installHostHandlers(){
 var host=ensureIsolatedArchivesHost();if(!host||host.dataset.v285Bound)return;host.dataset.v285Bound="1";
 host.addEventListener("click",clickHandler,true);
 host.addEventListener("change",function(e){if(e.target.matches("[data-v285-pick]"))updateSelected();},true);
 host.addEventListener("input",function(e){if(e.target.id==="cai-search")applySearch();},true);
 host.addEventListener("keydown",keyHandler,true);
}
function openPage(){
 try{window.__cinevaInlineToolPages?.close?.();}catch(e){}
 ["modal","editor","addModal","peopleModal","pickModal","shotMgrModal","bulkModal"].forEach(function(id){var el=document.getElementById(id);if(el)el.classList.remove("open");});
 var modal=document.getElementById("modal");if(modal)modal.classList.remove("cineva-archive-hub-mode","archive-view","archive-manage-view");
 window.__collMode="simple-hub";window.__collKey="";if(typeof detailId!=="undefined")detailId=null;
 var host=ensureIsolatedArchivesHost();installHostHandlers();host.hidden=false;host.style.display="";document.body.classList.add("cineva-archives-isolated-active");render();try{window.CinevaArchiveSearchV291?.mount?.();}catch(error){console.warn("v291 archive search mount",error);}
}
function parseIntent(name){
 var n=String(name||"").trim();
 var directorPhrase=/^(?:فیلم(?:‌| )های|فیلم‌های|آثار)\s*/i.test(n);
 var compact=n.replace(/^(فیلم|فیلم‌های|فیلم های|آثار|مجموعه|آرشیو)\s*(از|های|:)?\s*/i,"").replace(/\s*(فیلم‌ها|فیلم ها|آثار|مجموعه)$/i,"").trim();
 var lower=compact.toLowerCase();
 if(/مارول|marvel/i.test(lower))return {type:"company",query:"Marvel Studios",queries:["Marvel Studios","Marvel Entertainment","Marvel Animation","Marvel Enterprises"]};
 if(/نولان|nolan/i.test(lower))return {type:"director",query:"Christopher Nolan",media:directorPhrase?"movie":"all"};
 if(directorPhrase)return {type:"director",query:compact,media:"movie"};
 return {type:"collection",query:compact};
}
async function discoverByArchiveName(name,options){
 options=options||{};
 var key=typeof tmKey==="function"?tmKey():"";if(!key){if(!options.silent)toast("کلید دسترسی TMDB در تنظیمات برنامه موجود نیست؛ جستجوی نام‌محور انجام نشد.");return false;}
 var intent=parseIntent(name),results=[],progress=typeof jobStart==="function";
 function chooseOne(rows,label){
  if(!rows.length)return null;
  if(rows.length===1)return rows[0];
  if(Number.isFinite(rows[0]?.score)&&Number.isFinite(rows[1]?.score)&&rows[0].score-rows[1].score>=10)return rows[0];
  var list=rows.slice(0,4).map(function(x,i){return (i+1)+") "+label(x);}).join("\n");
  var answer=window.prompt("چند تطبیق معتبر برای «"+name+"» پیدا شد. لطفاً محدوده درست را انتخاب کن:\n"+list+"\nشماره گزینه را وارد کن؛ لغو یعنی فعلاً هیچ‌کدام انتخاب نشود.");
  var index=Number(answer)-1;
  return Number.isInteger(index)&&index>=0&&index<Math.min(rows.length,4)?rows[index]:null;
 }
 if(progress)jobStart("coll","کشف آثار آرشیو",name);
 try{
  if(intent.type==="director"){
   var personQuery=intent.query;
   var people=await shotsGet("https://api.themoviedb.org/3/search/person?api_key="+key+"&language=en-US&query="+encodeURIComponent(personQuery),12000);
   var person=(people?.results||[]).filter(function(p){return /christopher nolan/i.test(p.name||"")||((p.known_for_department==="Directing"||/direct/i.test(p.known_for_department||""))&&titleMatchScore(p.name||"",personQuery)>=82);}).sort(function(a,b){return Number(b.popularity||0)-Number(a.popularity||0);})[0];
   if(!person&&!/nolan/i.test(personQuery)){
    try{
     var wdPerson=await shotsGet("https://www.wikidata.org/w/api.php?action=wbsearchentities&search="+encodeURIComponent(personQuery)+"&language=fa&uselang=en&format=json&origin=*",9000);
     var hit=(wdPerson?.search||[]).filter(function(x){return /film director|director|کارگردان/i.test(x.description||"")&&titleMatchScore(x.label||"",personQuery)>=78;})[0];
     if(hit?.id){
      var entity=await shotsGet("https://www.wikidata.org/wiki/Special:EntityData/"+hit.id+".json",9000);
      var labels=entity?.entities?.[hit.id]?.labels||{},english=labels.en?.value||hit.label;
      var fallback=await shotsGet("https://api.themoviedb.org/3/search/person?api_key="+key+"&language=en-US&query="+encodeURIComponent(english),10000);
      person=(fallback?.results||[]).filter(function(p){return titleMatchScore(p.name||"",english)>=88&&(p.known_for_department==="Directing"||/direct/i.test(p.known_for_department||""));}).sort(function(a,b){return Number(b.popularity||0)-Number(a.popularity||0);})[0];
     }
    }catch(personError){console.warn("Wikidata director identity fallback",personError);}
   }
   if(person){
    var credits=await shotsGet("https://api.themoviedb.org/3/person/"+person.id+"/combined_credits?api_key="+key+"&language=en-US",12000);
    (credits?.crew||[]).filter(function(x){return String(x.job||"").toLowerCase()==="director"&&x.id&&(intent.media!=="movie"||x.media_type==="movie");}).forEach(function(x){
     results.push({title:x.title||x.name,year:String(x.release_date||x.first_air_date||"").slice(0,4),poster:x.poster_path?"https://image.tmdb.org/t/p/w342"+x.poster_path:"",tmdbId:x.id,id:x.id,kind:x.media_type==="tv"?"series":"movie",mediaType:x.media_type==="tv"?"سریال":"فیلم",source:"tmdb-person-director",relationType:"director-filmography",confidence:"verified",evidence:"اعتبار کارگردانی در crew منبع TMDB برای "+person.name,personId:person.id,personName:person.name});});
   }
  }else if(intent.type==="company"){
   for(var q of intent.queries){
    var found=await shotsGet("https://api.themoviedb.org/3/search/company?api_key="+key+"&query="+encodeURIComponent(q),10000);
    var companies=(found?.results||[]).filter(function(x){return /marvel/i.test(x.name||"")&&String(x.name||"").toLowerCase().includes(q.toLowerCase().split(" ")[1]||"marvel");}).slice(0,3);
    for(var co of companies){
     for(var page=1;page<=3;page++){
      var credits=await shotsGet("https://api.themoviedb.org/3/company/"+co.id+"/movies?api_key="+key+"&page="+page,10000);
      var rows=credits?.results||[];
      rows.forEach(function(x){if(!x.id)return;results.push({title:x.title||x.original_title,year:String(x.release_date||"").slice(0,4),poster:x.poster_path?"https://image.tmdb.org/t/p/w342"+x.poster_path:"",tmdbId:x.id,id:x.id,kind:"movie",mediaType:"فیلم",source:"tmdb-company",relationType:"official-production",confidence:"probable",evidence:"در فهرست آثار شرکت "+co.name+" در TMDB؛ این رابطه تولیدی است، نه الزاماً داستانی.",companyId:co.id,companyName:co.name});});
      if(!credits?.total_pages||page>=Math.min(3,credits.total_pages)||!rows.length)break;
     }
    }
   }
   // TMDB topic tags broaden Marvel proposals beyond Marvel-owned production companies.
   for(var keywordQuery of ["Marvel Comics","Marvel"]){
    var keywordSearch=await shotsGet("https://api.themoviedb.org/3/search/keyword?api_key="+key+"&query="+encodeURIComponent(keywordQuery),9000);
    var keyword=(keywordSearch?.results||[]).map(function(x){return {x:x,score:titleMatchScore(x.name||"",keywordQuery)};}).filter(function(x){return /marvel/i.test(x.x.name||"")&&x.score>=82;}).sort(function(a,b){return b.score-a.score;})[0]?.x;
    if(keyword?.id){
     for(var page=1;page<=3;page++){
      var keywordMovies=await shotsGet("https://api.themoviedb.org/3/keyword/"+keyword.id+"/movies?api_key="+key+"&page="+page,9000);
      var keywordRows=keywordMovies?.results||[];
      keywordRows.forEach(function(x){if(!x.id)return;results.push({title:x.title||x.original_title,year:String(x.release_date||"").slice(0,4),poster:x.poster_path?"https://image.tmdb.org/t/p/w342"+x.poster_path:"",tmdbId:x.id,id:x.id,kind:"movie",mediaType:"فیلم",source:"tmdb-keyword",relationType:"franchise-membership",confidence:"tentative",evidence:"برچسب موضوعی «"+keyword.name+"» در TMDB؛ ارتباط نیازمند بررسی کاربر است.",keywordId:keyword.id,keywordName:keyword.name});});
      if(!keywordMovies?.total_pages||page>=Math.min(3,keywordMovies.total_pages)||!keywordRows.length)break;
     }
    }
   }
  }else{
   var foundCollection=await shotsGet("https://api.themoviedb.org/3/search/collection?api_key="+key+"&language=en-US&query="+encodeURIComponent(intent.query),12000);
   var ranked=(foundCollection?.results||[]).map(function(x){return {x:x,score:titleMatchScore(x.name||"",intent.query)};}).filter(function(x){return x.score>=88;}).sort(function(a,b){return b.score-a.score;});
   var chosenCollection=chooseOne(ranked,function(x){return (x.x.name||"")+" · تطبیق "+x.score+"٪";});
   for(var match of (chosenCollection?[chosenCollection]:[])){
    var detail=await shotsGet("https://api.themoviedb.org/3/collection/"+match.x.id+"?api_key="+key+"&language=en-US",10000);
    var all=[...(detail?.parts||[])];
    all.forEach(function(x){results.push({title:x.title||x.original_title,year:String(x.release_date||"").slice(0,4),poster:x.poster_path?"https://image.tmdb.org/t/p/w342"+x.poster_path:"",tmdbId:x.id,id:x.id,collectionId:String(match.x.id),collectionName:detail.name||match.x.name,kind:"movie",source:"tmdb-collection",relationType:"direct-story",confidence:"verified",evidence:"عضویت در مجموعه رسمی TMDB با تطبیق دقیق نام آرشیو"});});
   }
   try{
    var wdSearches=await Promise.all(["en","fa"].map(function(language){return shotsGet("https://www.wikidata.org/w/api.php?action=wbsearchentities&search="+encodeURIComponent(intent.query)+"&language="+language+"&uselang="+language+"&format=json&origin=*",10000).catch(function(){return null;});}));
    var wdMap=new Map();wdSearches.forEach(function(response){(response?.search||[]).forEach(function(x){if(x.id&&!wdMap.has(x.id))wdMap.set(x.id,x);});});
    var wdRanked=[...wdMap.values()].map(function(x){return {x:x,score:titleMatchScore(x.label||"",intent.query)};}).filter(function(x){return x.score>=90&&/franchise|film series|television series|fictional universe|media franchise|book series|فرنچایز|مجموعه فیلم|مجموعه تلویزیونی/i.test(x.x.description||"");}).sort(function(a,b){return b.score-a.score;});
    var entityChoice=chooseOne(wdRanked,function(x){return x.x.label+" · "+(x.x.description||"")+" · "+x.score+"٪";});
    var entity=entityChoice?.x;
    if(entity?.id&&/^Q\d+$/.test(entity.id)){
     var sparql='SELECT ?item ?itemLabel ?itemDescription ?date WHERE { ?item wdt:P179 wd:'+entity.id+'. OPTIONAL { ?item wdt:P577 ?date. } SERVICE wikibase:label { bd:serviceParam wikibase:language "en,fa". } } LIMIT 100';
     var wdRows=await shotsGet("https://query.wikidata.org/sparql?format=json&query="+encodeURIComponent(sparql),12000);
     (wdRows?.results?.bindings||[]).forEach(function(b){
      var desc=b.itemDescription?.value||"",title=b.itemLabel?.value||"",qid=b.item?.value?.split("/").pop()||"";
      if(!title||!/^Q\d+$/.test(qid))return;
      results.push({title:title,year:String(b.date?.value||"").slice(0,4),qid:qid,kind:/television|tv series|animated series/i.test(desc)?"series":"movie",mediaType:/television|tv series|animated series/i.test(desc)?"سریال":"فیلم",source:"wikidata-franchise",relationType:"franchise-membership",confidence:"probable",evidence:"عضویت Wikidata P179 در "+entity.label+"؛ برای بررسی کاربر، نه افزودن خودکار.",franchiseQid:entity.id});
     });
    }
   }catch(wdError){console.warn("Wikidata archive-name discovery",wdError);}
  }
  var seen=new Set();results=results.filter(function(x){var title=String(x.title||x.titleFa||"").trim(),year=String(x.year||""),identity=x.tmdbId||x.id||x.qid||((title+"|"+year).toLowerCase()),k=String(identity)+"|"+x.kind;if(!title||seen.has(k))return false;seen.add(k);return true;});
  if(!options.previewOnly){
   if(results.length&&options.createArchive){
    if(meta.deletedArchives&&meta.deletedArchives[name]&&typeof archiveCanRevive==="function")archiveCanRevive(name,"explicit-discovery");
    if(typeof ensureArchiveName==="function")ensureArchiveName(name);
    if(typeof archiveRecord==="function")archiveRecord(name).history.push({action:"created-from-search",at:Date.now(),source:"explicit-name-search",proposalCount:results.length});
    saveMeta();persist();
   }
   if(results.length&&typeof archiveExtrasStore==="function"){archiveExtrasStore(name,results);saveMeta();persist();}
  }
  if(!options.previewOnly){try{localStorage.setItem(archiveDiscoveryCacheKey(name),String(Date.now()));}catch(cacheError){console.warn("archive discovery cache",cacheError);}}
  if(progress)jobDone("coll",results.length+" پیشنهاد با شواهد منبع پیدا شد؛ هیچ عنوانی خودکار به کتابخانه اضافه نشد.",4500);
  if(!options.silent)toast(results.length?results.length+" اثر مرتبط برای بررسی پیدا شد":"با این نام، تطبیق معتبر در TMDB پیدا نشد.");
  if(!options.previewOnly&&typeof openCollectionView==="function"){
   var page=document.querySelector(".af6-page"),pageScroll=page?page.scrollTop:0,windowScroll=window.scrollY||0;
   openCollectionView(name);
   requestAnimationFrame(function(){
    var current=document.querySelector(".af6-page");if(current)current.scrollTop=pageScroll;
    if(windowScroll)window.scrollTo(0,windowScroll);
    var bar=document.querySelector(".af6-page .af6-topbar");if(bar){bar.classList.add("v285-sticky-back");var b=bar.querySelector("#smart-back");if(b){b.innerHTML='‹ <span>بازگشت به فهرست آرشیوها</span>';b.setAttribute("aria-label","بازگشت به فهرست آرشیوها");}}
   });
  }
  return results;
 }catch(err){console.warn("archive name discovery",err);if(progress)jobDone("coll","جستجوی آرشیو کامل نشد",3500);if(!options.silent)toast("جستجوی منابع با خطا روبه‌رو شد.");return null;}
}
function commitSelectedProposals(name,selected){
 name=typeof cleanArchiveName==="function"?cleanArchiveName(name):String(name||"").trim();
 if(!name||!Array.isArray(selected))throw new Error("نام آرشیو یا فهرست انتخاب‌ها معتبر نیست");
 var unique=[],seen=new Set();
 selected.forEach(function(item){
  if(!item||!String(item.title||item.titleFa||"").trim())return;
  var title=String(item.title||item.titleFa).trim(),year=String(item.year||""),identity=String(item.tmdbId||item.id||item.qid||title+"|"+year)+"|"+String(item.kind||"movie");
  if(!seen.has(identity)){seen.add(identity);unique.push(item);}
 });
 if(!unique.length)return {archiveName:name,addedMembers:0,addedProposals:0,skipped:0};
 if(meta.deletedArchives&&meta.deletedArchives[name]&&typeof archiveCanRevive==="function")archiveCanRevive(name,"explicit-discovery");
 if(typeof ensureArchiveName!=="function"||typeof archiveExtrasStore!=="function")throw new Error("ذخیره‌ساز آرشیو در دسترس نیست");
 ensureArchiveName(name);
 var addedMembers=0,external=[],addedProposals=0;
 unique.forEach(function(item){
  var title=String(item.title||item.titleFa||"").trim(),year=String(item.year||"");
  var existing=Array.isArray(data)?data.find(function(m){return typeof isSameLibraryTitle==="function"&&isSameLibraryTitle(title,item.titleFa||"",year,m.title,m.titleFa,m.year);}):null;
  if(existing){
   var already=typeof collectionHasItem==="function"&&collectionHasItem(name,existing);
   if(!already&&typeof putInArchive==="function"){if(putInArchive(existing,name,true))addedMembers++;else external.push(item);}
  }else external.push(item);
 });
 if(external.length){
  archiveExtrasStore(name,external);
  if(typeof archiveStoredSuggestions==="function"){
   var stored=archiveStoredSuggestions(name);
   addedProposals=external.filter(function(item){var title=String(item.title||item.titleFa||"").trim(),year=String(item.year||"");return stored.some(function(saved){return String(saved.title||saved.titleFa||"").trim()===title&&String(saved.year||"")===year;});}).length;
  }else addedProposals=external.length;
 }
 if(typeof archiveRecord==="function")archiveRecord(name).history.push({action:"explicit-selection-committed",at:Date.now(),selected:unique.length,addedMembers:addedMembers,addedProposals:addedProposals,source:"manual-archive-search"});
 saveMeta();persist();
 return {archiveName:name,addedMembers:addedMembers,addedProposals:addedProposals,skipped:unique.length-addedMembers-addedProposals};
}
window.CinevaArchiveDiscoverByName=discoverByArchiveName;
window.CinevaArchiveCommitSelectedProposals=commitSelectedProposals;
window.openArchivesPage=openPage;
document.addEventListener("click",function(e){
 var back=e.target.closest?.("#smart-back");
 if(back&&state.openedFrom==="archives"&&!document.body.classList.contains("cineva-archives-isolated-active")){
  e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();backToList();return;
 }
 if(state.openedFrom==="archives"&&!e.target.closest?.(".af6-page"))state.openedFrom=null;
},true);
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",installHostHandlers,{once:true});else installHostHandlers();
})();
