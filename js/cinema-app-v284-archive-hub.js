
/* ================= فهرست‌های آماده ================= */
const GENRES = ["اکشن","ماجراجویی","انیمیشن","کمدی","جنایی","مستند","درام","خانوادگی","فانتزی",
  "تاریخی","ترسناک","موزیکال","معمایی","عاشقانه","علمی-تخیلی","هیجان‌انگیز","جنگی","وسترن","بیوگرافی",
  "ورزشی","نوآر","ابرقهرمانی","بقا","معمایی-جنایی","کوتاه"];

const COUNTRIES = ["آمریکا","انگلیس","فرانسه","آلمان","ایتالیا","اسپانیا","ژاپن","کره جنوبی","چین","هند",
  "ایران","ترکیه","روسیه","کانادا","استرالیا","سوئد","دانمارک","نروژ","برزیل","مکزیک","آرژانتین","هلند","بلژیک","لهستان","ایرلند","نیوزیلند","اسرائیل","مصر","عربستان","امارات"];

const LANG = { fa:"فارسی", en:"انگلیسی", ko:"کره‌ای", ja:"ژاپنی", fr:"فرانسوی", es:"اسپانیایی", de:"آلمانی", it:"ایتالیایی", tr:"ترکی", hi:"هندی", zh:"چینی", ru:"روسی", ar:"عربی" };
const CODES = { US:"آمریکا", GB:"انگلیس", UK:"انگلیس", FR:"فرانسه", DE:"آلمان", IT:"ایتالیا", ES:"اسپانیا",
  JP:"ژاپن", KR:"کره جنوبی", CN:"چین", IN:"هند", IR:"ایران", TR:"ترکیه", RU:"روسیه", CA:"کانادا",
  AU:"استرالیا", SE:"سوئد", DK:"دانمارک", NO:"نروژ", BR:"برزیل", MX:"مکزیک", AR:"آرژانتین",
  NL:"هلند", BE:"بلژیک", PL:"لهستان", IE:"ایرلند", NZ:"نیوزیلند", IL:"اسرائیل", EG:"مصر",
  TH:"تایلند", ID:"اندونزی", PH:"فیلیپین", ZA:"آفریقای جنوبی", CH:"سوئیس", AT:"اتریش",
  FI:"فنلاند", PT:"پرتغال", GR:"یونان", CZ:"چک", HU:"مجارستان", RO:"رومانی", UA:"اوکراین",
  HK:"هنگ‌کنگ", TW:"تایوان", SG:"سنگاپور", AE:"امارات", SA:"عربستان", IQ:"عراق", AF:"افغانستان" };

/* ================= داده‌ی اولیه ================= */
const SEED = [
  { id:1, kind:"movie", title:"تلقین", year:2010, genres:["علمی-تخیلی","اکشن","هیجان‌انگیز"], country:"آمریکا",
    rate:8.8, myRate:9.5, progress:100, status:"watched", added:Date.now()-86400000*210,
    poster:"https://upload.wikimedia.org/wikipedia/en/2/2e/Inception_%282010%29_theatrical_poster.jpg",
    director:"کریستوفر نولان", actors:"لئوناردو دی‌کاپریو، جوزف گوردون‌لویت", tags:["ذهن"], collection:"فیلم‌های نولان",
    date:"1404/03/12", withWhom:"تنها", quote:"ایده‌ها مثل ویروس سرسخت‌اند.", note:"بار سوم هم حیرت‌آور بود.",
    desc:"دام کاب دزدی حرفه‌ای است که با ورود به رؤیای افراد اسرارشان را می‌دزدد؛ اما این بار مأموریت او برعکس است: کاشتن یک ایده." },
  { id:2, kind:"movie", title:"پدرخوانده", year:1972, genres:["درام","جنایی"], country:"آمریکا",
    rate:9.2, myRate:10, progress:100, status:"watched", added:Date.now()-86400000*180,
    poster:"https://upload.wikimedia.org/wikipedia/en/1/1c/Godfather_ver1.jpg",
    director:"فرانسیس فورد کوپولا", actors:"مارلون براندو، آل پاچینو", tags:["مافیا"],
    collection:"سه‌گانه‌ی پدرخوانده", date:"1403/11/02", withWhom:"با برادرم", quote:"پیشنهادی می‌کنم که نمی‌تواند رد کند.", note:"",
    desc:"روایت صعود خانواده‌ی کورلیونه در دنیای مافیای آمریکا و انتقال قدرت از پدر به پسر." },
  { id:3, kind:"movie", title:"بین ستاره‌ای", year:2014, genres:["علمی-تخیلی","ماجراجویی","درام"], country:"آمریکا",
    rate:8.7, myRate:9, progress:65, status:"watching", added:Date.now()-86400000*95,
    poster:"https://upload.wikimedia.org/wikipedia/en/b/bc/Interstellar_film_poster.jpg",
    director:"کریستوفر نولان", actors:"متیو مک‌کانهی، آن هاتاوی", tags:["فضا"], collection:"فیلم‌های نولان",
    date:"", withWhom:"", quote:"", note:"رسیدم به صحنه‌ی سیاره‌ی آبی.",
    desc:"زمین در حال نابودی است و کوپر با عبور از کرم‌چاله‌ای نزدیک زحل می‌رود تا خانه‌ای تازه برای بشریت پیدا کند." },
  { id:4, kind:"series", title:"چرنوبیل", year:2019, genres:["درام","تاریخی"], country:"آمریکا",
    rate:9.4, myRate:9, progress:60, status:"watching", added:Date.now()-86400000*70,
    poster:"https://upload.wikimedia.org/wikipedia/en/0/07/Chernobyl_%28miniseries%29.png",
    director:"یوهان رنک", actors:"جرد هریس، استلان اسکارسگارد", tags:["فاجعه"], collection:"",
    date:"", withWhom:"", quote:"", note:"", season:1, episode:3, totalSeasons:1, totalEpisodes:5,
    desc:"بازسازی حادثه‌ی نیروگاه هسته‌ای چرنوبیل در ۱۹۸۶ و بهای انسانی تلاش برای مهار فاجعه." },
  { id:5, kind:"series", title:"شکست", year:2008, genres:["درام","جنایی","هیجان‌انگیز"], country:"آمریکا",
    rate:9.5, myRate:9.5, progress:25, status:"watching", added:Date.now()-86400000*45,
    poster:"https://upload.wikimedia.org/wikipedia/en/6/64/Breaking_Bad_season_1.png",
    director:"وینس گیلیگان", actors:"برایان کرانستون، آرون پاول", tags:["شیمی"], collection:"",
    date:"", withWhom:"", quote:"", note:"", season:2, episode:4, totalSeasons:5, totalEpisodes:13,
    desc:"معلم شیمی دبیرستان پس از تشخیص سرطان، برای تأمین آینده‌ی خانواده‌اش به تولید متامفتامین روی می‌آورد." },
  { id:6, kind:"movie", title:"اوپنهایمر", year:2023, genres:["بیوگرافی","درام","تاریخی"], country:"آمریکا",
    rate:8.3, myRate:8.5, progress:80, status:"watching", added:Date.now()-86400000*30,
    poster:"https://upload.wikimedia.org/wikipedia/en/4/4a/Oppenheimer_%28film%29.jpg",
    director:"کریستوفر نولان", actors:"کیلیان مورفی، امیلی بلانت", tags:["علم"], collection:"فیلم‌های نولان",
    date:"", withWhom:"", quote:"", note:"",
    desc:"زندگی جی. رابرت اوپنهایمر، فیزیکدانی که پروژه‌ی منهتن را رهبری کرد و با پیامدهای اخلاقی کارش دست‌وپنجه نرم کرد." },
  { id:7, kind:"movie", title:"انگل", year:2019, genres:["درام","هیجان‌انگیز"], country:"کره جنوبی",
    rate:8.5, myRate:0, progress:0, status:"watchlist", added:Date.now()-86400000*20,
    poster:"https://upload.wikimedia.org/wikipedia/en/5/53/Parasite_%282019%29_theatrical_poster.jpg",
    director:"بونگ جون هو", actors:"سونگ کانگ هو، چو یو جونگ", tags:["طبقاتی"], collection:"",
    date:"", withWhom:"", quote:"", note:"",
    desc:"خانواده‌ی بی‌کار کیم به‌تدریج در زندگی خانواده‌ی ثروتمند پارک نفوذ می‌کنند؛ روایتی از شکاف طبقاتی که به تراژدی می‌رسد." },
  { id:8, kind:"series", title:"بازی مرکب", year:2021, genres:["هیجان‌انگیز","درام","بقا"], country:"کره جنوبی",
    rate:8.0, myRate:0, progress:0, status:"watchlist", added:Date.now()-86400000*14,
    poster:"https://upload.wikimedia.org/wikipedia/en/0/09/Squid_Game_logo.png",
    director:"هوانگ دونگ هیوک", actors:"لی جونگ جه، پارک هه سو", tags:["کره‌ای"], collection:"",
    date:"", withWhom:"", quote:"", note:"",
    season:1, episode:1, totalSeasons:2, totalEpisodes:9,
    desc:"صدها نفر با مشکل مالی در مجموعه‌ای از بازی‌های کودکان شرکت می‌کنند تا جایزه‌ای کلان ببرند؛ بهای باخت مرگ است." },
  { id:9, kind:"movie", title:"دیون: بخش دوم", year:2024, genres:["علمی-تخیلی","ماجراجویی"], country:"آمریکا",
    rate:8.5, myRate:0, progress:0, status:"watchlist", added:Date.now()-86400000*9,
    poster:"https://upload.wikimedia.org/wikipedia/en/5/52/Dune_Part_Two_poster.jpeg",
    director:"دنی ویلنوو", actors:"تیموتی شالامه، زندیا", tags:["اقتباس"], collection:"",
    date:"", withWhom:"", quote:"", note:"",
    desc:"پل آترایدس در مسیر انتقام، میان عشق و تقدیرِ پیش‌گویی‌شده‌ای که می‌تواند کهکشان را در آتش ببرد یکی را انتخاب می‌کند." },
  { id:10, kind:"movie", title:"مرد عنکبوتی: در سراسر دنیای عنکبوتی", year:2023, genres:["انیمیشن","اکشن","ابرقهرمانی"], country:"آمریکا",
    rate:8.4, myRate:0, progress:0, status:"watchlist", added:Date.now()-86400000*4,
    poster:"https://upload.wikimedia.org/wikipedia/en/b/b4/Spider-Man-_Across_the_Spider-Verse_poster.jpg",
    director:"خواکیم دوس سانتوس", actors:"شامیک مور، هیلر استاینفلد", tags:["چندجهانی"], collection:"",
    date:"", withWhom:"", quote:"", note:"",
    desc:"مایلز مورالز در چندجهانی با تیمی از مردان عنکبوتی متحد می‌شود اما با قانونی تازه درباره‌ی سرنوشت قهرمان‌ها روبه‌رو می‌شود." }
];

const STATUS = {
  watched:{ label:"تماشا شده", cls:"watched", icon:"✓" },
  watching:{ label:"در حال تماشا", cls:"watching", icon:"▶" },
  watchlist:{ label:"قرار است تماشا کنم", cls:"watchlist", icon:"⚑" }
};
const HEAD = {
  all:{ t:"ویترین تماشا", s:"روایت تماشای تو؛ از ادامه‌ی آثار نیمه‌تمام تا انتخاب بعدی." },
  watched:{ t:"تماشا شده", s:"فیلم‌ها و سریال‌هایی که تا انتها دیده‌ام." },
  watching:{ t:"در حال تماشا", s:"این‌ها را این روزها نیمه‌کاره گذاشته‌ام." },
  watchlist:{ t:"قرار است تماشا کنم", s:"نوبت این‌هاست که بعداً تماشا شوند." },
  fav:{ t:"محبوب‌ها", s:"فیلم‌ها و سریال‌هایی که عاشقشان هستم." },
  issues:{ t:"عنوان‌های ناقص", s:"این‌ها از لیست اصلی حذف نمی‌شوند؛ فقط کمبود اطلاعات‌شان اینجا دیده می‌شود." }
};
const tabOk = m => {
  if (tab === "all") return true;
  if (tab === "fav") return !!m.fav;
  // با شمارنده و لیست ناقص‌ها یکسان: فقط hard issue
  if (tab === "issues") return typeof hasHardIssues === "function" ? hasHardIssues(m) : detectIssues(m).some(x => !x.soft);
  return m.status === tab;
};
const GRAD = [
  "linear-gradient(160deg,#ffc12b,#ff6b35)","linear-gradient(160deg,#4cc9f0,#023e8a)",
  "linear-gradient(160deg,#b07dff,#3a0ca3)","linear-gradient(160deg,#38d39f,#0f6e56)",
  "linear-gradient(160deg,#ff5d8f,#7209b7)","linear-gradient(160deg,#8ecae6,#33415c)"
];

/* ================= ذخیره ================= */
const KEY = "cinephile-v5";
const tmKey = () => localStorage.getItem(KEY+":tmdb") || "";
const omdbKey = () => localStorage.getItem(KEY+":omdb") || "";
function loadData(){
  try{ const d = JSON.parse(localStorage.getItem(KEY) || "null"); if (Array.isArray(d)) return d; }
  catch{ try{ localStorage.setItem(KEY+":corrupt"+Date.now(), localStorage.getItem(KEY)); }catch{} }
  try{ const m = JSON.parse(localStorage.getItem(KEY+":mirror") || "null"); if (m && Array.isArray(m.data)) return m.data; }catch{}
  return null;
}
let data = loadData() || SEED;
const ttl = m => esc(m.title) + (m.titleFa ? `<span class="fa-sub">${esc(m.titleFa)}</span>` : "");
const https = u => String(u || "").replace(/^http:\/\//i, "https://");
data.forEach(m => { if (m.poster) m.poster = https(m.poster); });
let photos = {}; try{ photos = JSON.parse(localStorage.getItem(KEY+":photos") || "{}") || {}; }catch{}
let sched = []; try{ sched = JSON.parse(localStorage.getItem(KEY+":sched") || "[]") || []; }catch{}
let cloud = {}; try{ cloud = JSON.parse(localStorage.getItem(KEY+":cloud") || "{}") || {}; }catch{}
let cloudT, cloudBusy = false;
let meta = {}; try{ meta = JSON.parse(localStorage.getItem(KEY+":meta") || "{}") || {}; }catch{}
const saveMeta = () => { try{ localStorage.setItem(KEY+":meta", JSON.stringify(meta)); }catch{} };
try{ navigator.storage?.persist?.(); }catch{}
Object.keys(photos).forEach(k => photos[k] = https(photos[k]));
/* PWA identity and icons are defined only by ./manifest.webmanifest.
   Do not inject a second Blob manifest here: it overrides the approved app name and logo. */
let settings = JSON.parse(localStorage.getItem(KEY + ":settings") || "null") || { theme:"dark" };
const pack = withImg => { const o = { app:"cinephile", v:2, savedAt:new Date().toISOString(), data, photos, settings:{ theme:settings.theme }, sched };
  if (withImg){ o.images = {}; [...data.map(m => m.poster), ...Object.values(photos)].forEach(k => { if (k && imgMem.has(k)) o.images[k] = imgMem.get(k); }); }
  return o; };
let snapT;
const persist = (options={}) => {
  try{ localStorage.setItem(KEY, JSON.stringify(data)); localStorage.setItem(KEY+":mirror", JSON.stringify(pack())); localStorage.setItem(KEY+":sched", JSON.stringify(sched)); }
  catch{ toast("⚠ حافظه پر است! همین حالا بکاپ بگیر"); }
  meta.changes = (meta.changes||0) + 1; meta.sinceFile = (meta.sinceFile||0) + 1; saveMeta();
  clearTimeout(cloudT); cloudT = setTimeout(cloudPush, 5000);
  if (window.gdSchedule) window.gdSchedule();
  clearTimeout(snapT);
  if(options.deferSnapshot){
    snapT = setTimeout(() => {
      const saveSnapshot=()=>snapSave("خودکار");
      if("requestIdleCallback" in window) requestIdleCallback(saveSnapshot,{timeout:4500});
      else setTimeout(saveSnapshot,500);
    },4000);
  }else{
    snapT = setTimeout(() => { snapSave("خودکار"); if(!options.skipImageCache)cacheImages(); }, 1500);
  }
  paintBackupDot();
};

/* v248: update the episode UI immediately; serialize the archive while idle. */
let episodePersistQueued = false;
let episodePersistIdleId = 0;
let episodePersistTimer = 0;
function flushEpisodePersist(){
  if(!episodePersistQueued)return;
  episodePersistQueued = false;
  if(episodePersistIdleId && "cancelIdleCallback" in window) cancelIdleCallback(episodePersistIdleId);
  episodePersistIdleId = 0;
  clearTimeout(episodePersistTimer); episodePersistTimer = 0;
  persist({deferSnapshot:true,skipImageCache:true});
}
function queueEpisodePersist(){
  episodePersistQueued = true;
  clearTimeout(episodePersistTimer);
  if(episodePersistIdleId && "cancelIdleCallback" in window) cancelIdleCallback(episodePersistIdleId);
  episodePersistIdleId = 0;
  const scheduleIdle = () => {
    episodePersistTimer = 0;
    const run = () => { episodePersistIdleId = 0; episodePersistTimer = 0; flushEpisodePersist(); };
    if("requestIdleCallback" in window) episodePersistIdleId = requestIdleCallback(run,{timeout:1200});
    else episodePersistTimer = setTimeout(run,600);
  };
  // episodePersistDebounce: wait for a short quiet period so rapid taps never trigger repeated large JSON writes.
  episodePersistTimer = setTimeout(scheduleIdle,320);
}
window.addEventListener("pagehide",flushEpisodePersist,{capture:true});

const BK_SLOTS = 3;
const idb = () => new Promise((ok,no) => { const r = indexedDB.open("cine-bk",3);
  r.onupgradeneeded = () => {
    const db = r.result;
    if (!db.objectStoreNames.contains("s")) db.createObjectStore("s",{keyPath:"t"});
    if (!db.objectStoreNames.contains("img")) db.createObjectStore("img",{keyPath:"k"});
    if (!db.objectStoreNames.contains("kv")) db.createObjectStore("kv",{keyPath:"k"});
  };
  r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
async function idbKvGet(k){
  try{ const db = await idb(); return await new Promise(ok => { const q = db.transaction("kv").objectStore("kv").get(k); q.onsuccess = () => ok(q.result?.v); q.onerror = () => ok(null); }); }catch{ return null; }
}
async function idbKvSet(k,v){
  try{ const db = await idb(); db.transaction("kv","readwrite").objectStore("kv").put({ k, v }); }catch{}
}
async function idbKvDel(k){
  try{ const db = await idb(); db.transaction("kv","readwrite").objectStore("kv").delete(k); }catch{}
}
async function idbKvSetReliable(k,v){
  try{const db=await idb();return await new Promise(resolve=>{const tx=db.transaction("kv","readwrite");tx.objectStore("kv").put({k,v});tx.oncomplete=()=>resolve(true);tx.onerror=tx.onabort=()=>resolve(false);});}catch{return false;}
}
const MANUAL_ARCHIVE_STORE_KEY="manualArchivesV2";
async function restoreManualArchiveStore(){
  // IndexedDB snapshot is merged once per app session, not on every archive-page visit.
  if(window.__cinevaManualArchiveStoreRestored)return false;
  if(window.__cinevaManualArchiveRestorePromise)return window.__cinevaManualArchiveRestorePromise;
  window.__cinevaManualArchiveRestorePromise=(async()=>{
    let snap=await idbKvGet(MANUAL_ARCHIVE_STORE_KEY);
    if(!snap){try{snap=JSON.parse(localStorage.getItem(KEY+":manualArchivesV2")||"null");}catch{}}
    if(!snap||!Array.isArray(snap.archives)){window.__cinevaManualArchiveStoreRestored=true;return false;}
    meta.manualCollections=meta.manualCollections||[];meta.collectionMemberships=meta.collectionMemberships||{};meta.manualCollectionExternal=meta.manualCollectionExternal||{};meta.collectionCovers=meta.collectionCovers||{};
    let changed=false;
    // Build an ID index once; avoid scanning the whole library for every restored member.
    const knownIds=new Set(data.map(x=>Number(x.id)));
    snap.archives.forEach(a=>{if(!a||!a.name)return;const n=cleanArchiveName(a.name);if(!n)return;if(!meta.manualCollections.includes(n)){meta.manualCollections.push(n);changed=true;}if(Array.isArray(a.memberIds)){const before=meta.collectionMemberships[n]||[];const ids=[...new Set([...before.map(Number),...a.memberIds.map(Number)])];if(ids.length!==before.length){meta.collectionMemberships[n]=ids;changed=true;}a.members?.forEach(m=>{const id=Number(m?.id);if(m&&m.id!=null&&!knownIds.has(id)){data.push({...m});knownIds.add(id);changed=true;}});}if(Array.isArray(a.external)&&a.external.length){const existing=meta.manualCollectionExternal[n]||[];const map=new Map(existing.map(x=>[normName(x.title)+"|"+(x.year||""),x]));let extChanged=false;a.external.forEach(x=>{if(x&&x.title){const key=normName(x.title)+"|"+(x.year||"");if(!map.has(key)){map.set(key,x);extChanged=true;}}});if(extChanged){meta.manualCollectionExternal[n]=[...map.values()];changed=true;}}if(a.cover&&!meta.collectionCovers[n]){meta.collectionCovers[n]=a.cover;changed=true;}});
    if(changed)saveMeta();window.__cinevaManualArchiveStoreRestored=true;return changed;
  })();
  try{return await window.__cinevaManualArchiveRestorePromise;}catch(error){window.__cinevaManualArchiveRestorePromise=null;throw error;}
}
async function persistManualArchiveStore(){
  const names=[...new Set((meta.manualCollections||[]).map(cleanArchiveName).filter(Boolean))];
  const archives=names.map(name=>{const ids=collectionIdsGet(name);const members=ids.map(id=>data.find(m=>Number(m.id)===Number(id))).filter(Boolean).map(m=>({...m}));return {name,memberIds:ids,members,external:[...(meta.manualCollectionExternal?.[name]||[])].map(x=>({...x})),cover:meta.collectionCovers?.[name]||""};});
  const snap={version:2,savedAt:Date.now(),archives};
  const ok=await idbKvSetReliable(MANUAL_ARCHIVE_STORE_KEY,snap);
  try{localStorage.setItem(KEY+":"+MANUAL_ARCHIVE_STORE_KEY,JSON.stringify(snap));}catch{}
  return ok;
}

/* عکس‌ها یک‌بار گرفته و داخل خود برنامه ذخیره می‌شوند؛ دیگر به زنده‌بودن لینک وابسته نیست */
const imgMem = new Map(), imgFail = new Set();
const imgSrc = p => !p ? "" : imgMem.has(p) ? imgMem.get(p) : /^idb:/.test(p) ? "" : https(p);
async function imgPut(k, d){ imgMem.set(k, d); try{ const db = await idb(); db.transaction("img","readwrite").objectStore("img").put({ k, d }); }catch{} }
async function loadImgs(){ try{ const db = await idb(); await new Promise(ok => { const q = db.transaction("img").objectStore("img").getAll(); q.onsuccess = () => { q.result.forEach(x => imgMem.set(x.k, x.d)); ok(); }; q.onerror = ok; }); }catch{} }
let cachePauseUntil = 0;
const pauseImageCacheDuringScroll = () => {
  cachePauseUntil = Math.max(cachePauseUntil, performance.now() + 500);
};
window.addEventListener("scroll", pauseImageCacheDuringScroll, { passive:true, capture:true });
function runImageCacheWhenIdle(task){
  const schedule = () => {
    const run = deadline => {
      if(document.hidden || performance.now() < cachePauseUntil){
        window.setTimeout(schedule, document.hidden ? 1000 : 140);
        return;
      }
      if(deadline && !deadline.didTimeout && deadline.timeRemaining() < 5){
        window.setTimeout(schedule, 80);
        return;
      }
      task();
    };
    if(typeof window.requestIdleCallback === "function"){
      window.requestIdleCallback(run, { timeout:900 });
    }else{
      window.setTimeout(() => run({ didTimeout:true, timeRemaining:()=>50 }), 180);
    }
  };
  schedule();
}
const waitForImageCacheIdle = () => new Promise(resolve => runImageCacheWhenIdle(resolve));
const loadCanvas = src => new Promise((ok,no) => { const im = new Image(); im.crossOrigin = "anonymous";
  im.onload = () => runImageCacheWhenIdle(() => {
    try{ const sc = Math.min(1, 360/im.width), c = document.createElement("canvas"); c.width = Math.round(im.width*sc); c.height = Math.round(im.height*sc);
      c.getContext("2d").drawImage(im,0,0,c.width,c.height); ok(c.toDataURL("image/jpeg",.8)); }
    catch(e){ no(e); }
  });
  im.onerror = no; im.src = src; });
async function fetchImg(u){
  try{ return await loadCanvas(https(u)); }catch{}
  try{ return await loadCanvas("https://images.weserv.nl/?url=" + encodeURIComponent(https(u).replace(/^https?:\/\//,""))); }catch{}
  return null;
}
let caching = false;
async function cacheImages(){
  if (caching) return;
  caching = true;
  try{
    const urls = [...new Set([...data.map(m => m.poster), ...Object.values(photos)]
      .filter(u => u && /^https?:/i.test(u) && !imgMem.has(u) && !imgFail.has(u)))];
    for (const u of urls){
      await waitForImageCacheIdle();
      if(imgMem.has(u) || imgFail.has(u)) continue;
      const d = await fetchImg(u);
      if(d) await imgPut(u,d);
      else imgFail.add(u);
    }
    // Caching only populates IndexedDB/in-memory sources for future renders.
    // Rebuilding the visible page here is unnecessary and can interrupt scrolling.
  } finally {
    caching = false;
  }
}
async function snapSave(label){
  /* حداکثر ۱۰ نسخه چرخشی داخل IndexedDB — قدیمی‌ها پاک می‌شوند */
  const json = JSON.stringify(pack()), n = data.length, t = Date.now();
  try{
    const db = await idb(), st = db.transaction("s","readwrite").objectStore("s");
    st.put({ t, n, label: label||"خودکار", json, slot: (meta.snapI||0) % BK_SLOTS });
    meta.snapI = ((meta.snapI||0) + 1) % BK_SLOTS; saveMeta();
    st.getAll().onsuccess = e => {
      const all = (e.target.result||[]).sort((a,b)=>b.t-a.t);
      all.slice(BK_SLOTS).forEach(x => st.delete(x.t));
    };
  }catch{}
  /* نوشتن در پوشهٔ انتخاب‌شده (همان ۱۰ فایل ثابت) */
  try{ await folderBackupWrite(label||"خودکار"); }catch(err){ console.warn("folder bk", err); }
}

/* ---- پوشه بکاپ چرخشی (۳ فایل با نام زمان) ---- */
let bkDirHandle = null;
let bkFallbackFiles = [];
async function ensureBkPermission(handle, interactive){
  const h = handle || bkDirHandle;
  if (!h) return false;
  try{
    /* درخواست دسترسی باید پیش از اولین await و در همان تعامل کاربر اجرا شود؛
       در غیر این صورت بعضی مرورگرها مجوز پوشه را بی‌صدا رد می‌کنند. */
    if (interactive && h.requestPermission){
      const p = await h.requestPermission({ mode:"readwrite" });
      if (p === "granted"){ meta.bkNeedPerm = false; saveMeta(); return true; }
      meta.bkNeedPerm = true; saveMeta(); return false;
    }
    if (h.queryPermission){
      const p = await h.queryPermission({ mode:"readwrite" });
      if (p === "granted"){ meta.bkNeedPerm = false; return true; }
      meta.bkNeedPerm = true;
      return false;
    }
    return true;
  }catch{ meta.bkNeedPerm = true; return false; }
}
let bkGestureArmed = false;
function armBkPermissionGesture(){
  if (bkGestureArmed || !bkDirHandle) return;
  bkGestureArmed = true;
  const run = async () => {
    document.removeEventListener("pointerdown", run, true);
    bkGestureArmed = false;
    if (!bkDirHandle) return;
    const ok = await ensureBkPermission(bkDirHandle, true);
    if (ok){
      try{ await folderBackupWrite("پس از تأیید دسترسی"); }catch{}
      try{ fillSettings(); }catch{}
      toast("دسترسی پوشه بکاپ فعال شد");
    } else {
      armBkPermissionGesture();
    }
  };
  document.addEventListener("pointerdown", run, true);
}
async function folderBackupInit(){
  try{
    const h = await idbKvGet("bkDir");
    if (!h) return;
    bkDirHandle = h;
    if (h.queryPermission){
      const p = await h.queryPermission({ mode:"readwrite" });
      if (p === "granted"){ meta.bkNeedPerm = false; }
      else {
        meta.bkNeedPerm = true;
        armBkPermissionGesture();
      }
    }
  }catch{ bkDirHandle = null; }
}
async function folderBackupPick(){
  if (!window.showDirectoryPicker){
    /* در WebView و بعضی مرورگرهای موبایل، File System Access API وجود ندارد.
       انتخاب پوشه با input استاندارد فقط برای خواندن فایل‌هاست؛ ذخیره در این
       محیط از مسیر دانلود فایل پشتیبان انجام می‌شود و ادعای دسترسی نوشتن نمی‌کنیم. */
    const input = document.createElement("input");
    input.type = "file"; input.multiple = true; input.accept = ".json,application/json,text/json";
    input.setAttribute("webkitdirectory", ""); input.setAttribute("directory", ""); input.className = "sr";
    const cleanup = () => { try{ input.remove(); }catch{} };
    input.addEventListener("change", () => {
      bkFallbackFiles = Array.from(input.files || []).filter(f => /\.json$/i.test(f.name));
      cleanup();
      toast(bkFallbackFiles.length
        ? `پوشه برای بازیابی خوانده شد · ${bkFallbackFiles.length.toLocaleString("fa-IR")} فایل بکاپ پیدا شد؛ ذخیرهٔ جدید به‌صورت دانلود انجام می‌شود.`
        : "پوشه انتخاب شد، اما فایل JSON بکاپی در آن پیدا نشد.");
      try{ fillSettings(); }catch{}
    });
    input.addEventListener("cancel", cleanup, { once:true });
    document.body.appendChild(input);
    try{ input.click(); }catch(e){ cleanup(); toast("بازکردن انتخاب‌گر پوشه در این محیط ممکن نشد"); }
    return;
  }
  try{
    const dir = await window.showDirectoryPicker({ id:"cinema-backup", mode:"readwrite", startIn:"documents" });
    bkDirHandle = dir;
    bkFallbackFiles = [];
    await idbKvSet("bkDir", dir);
    meta.bkNeedPerm = false; saveMeta();
    await folderBackupWrite("اتصال پوشه");
    toast("پوشه بکاپ آماده است — فقط ۳ نسخهٔ زمان‌دار");
    try{ fillSettings(); }catch{}
  }catch(e){ if (e && e.name !== "AbortError") toast("انتخاب پوشه ممکن نشد"); }
}
function downloadBackupFile(label){
  try{
    const blob = new Blob([JSON.stringify(pack(true), null, 2)], { type:"application/json" });
    const url = URL.createObjectURL(blob), a = document.createElement("a");
    a.href = url; a.download = `cinema-backup-${new Date().toISOString().slice(0,10)}.json`;
    a.style.display = "none"; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    markFile();
    toast(label || "فایل بکاپ دانلود شد ✓ — آن را در محل امن نگه دار");
    return true;
  }catch(e){ console.warn("backup download",e); toast("ساخت فایل بکاپ ممکن نشد"); return false; }
}
function bkTimeName(d){
  const p = n => String(n).padStart(2,"0");
  const x = d || new Date();
  return `cinema-${x.getFullYear()}-${p(x.getMonth()+1)}-${p(x.getDate())}_${p(x.getHours())}-${p(x.getMinutes())}-${p(x.getSeconds())}.json`;
}
async function folderBackupPrune(){
  if (!bkDirHandle || !bkDirHandle.values) return;
  try{
    const files = [];
    for await (const e of bkDirHandle.values()){
      if (e.kind === "file" && /^cinema-.*\.json$/i.test(e.name)) files.push(e.name);
    }
    files.sort();
    while (files.length > BK_SLOTS){
      const old = files.shift();
      try{ await bkDirHandle.removeEntry(old); }catch{}
    }
  }catch(e){ console.warn("prune", e); }
}
async function folderBackupWrite(label){
  if (!bkDirHandle) return false;
  const ok = await ensureBkPermission(bkDirHandle, false);
  if (!ok){
    armBkPermissionGesture();
    return false;
  }
  try{
    const name = bkTimeName(new Date());
    const fh = await bkDirHandle.getFileHandle(name, { create:true });
    const w = await fh.createWritable();
    const payload = JSON.stringify(Object.assign(pack(), { backupLabel: label||"", backupAt: Date.now(), backupFile: name }), null, 0);
    await w.write(payload);
    await w.close();
    await folderBackupPrune();
    meta.file = Date.now(); meta.sinceFile = 0; meta.bkNeedPerm = false; meta.lastBkFile = name; saveMeta(); paintBackupDot();
    return true;
  }catch(e){
    console.warn(e);
    if (e && (e.name === "NotAllowedError" || e.name === "SecurityError")){
      meta.bkNeedPerm = true; saveMeta();
      armBkPermissionGesture();
    }
    return false;
  }
}


/* —— بایگانی تلگرام: پیشنهاد پس از افزودن + ارسال دستی —— */
function tgCfg(){
  let on = localStorage.getItem(KEY+":tgOn");
  if (on == null && meta.tgOn != null) on = meta.tgOn ? "1" : "0";
  return {
    on: on !== "0",
    token: localStorage.getItem(KEY+":tgToken") || meta.tgToken || "",
    chat: localStorage.getItem(KEY+":tgChat") || meta.tgChat || ""
  };
}
function saveTgCfg(partial){
  const cur = tgCfg();
  const next = Object.assign({}, cur, partial || {});
  try{
    localStorage.setItem(KEY+":tgOn", next.on ? "1" : "0");
    localStorage.setItem(KEY+":tgToken", String(next.token||"").trim());
    localStorage.setItem(KEY+":tgChat", String(next.chat||"").trim());
  }catch{}
  meta.tgOn = !!next.on;
  meta.tgToken = String(next.token||"").trim();
  meta.tgChat = String(next.chat||"").trim();
  try{ saveMeta(); }catch{}
  try{ idbKvSet("tgCfg", { on: next.on, token: next.token, chat: next.chat, t: Date.now() }); }catch{}
  try{ if ($("tg-status")) $("tg-status").textContent = tgStatusText(); }catch{}
}
async function loadTgCfgFromIdb(){
  try{
    const v = await idbKvGet("tgCfg");
    if (!v || typeof v !== "object") return;
    if (v.token && !localStorage.getItem(KEY+":tgToken")) localStorage.setItem(KEY+":tgToken", v.token);
    if (v.chat && !localStorage.getItem(KEY+":tgChat")) localStorage.setItem(KEY+":tgChat", v.chat);
    if (v.on != null && localStorage.getItem(KEY+":tgOn") == null) localStorage.setItem(KEY+":tgOn", v.on ? "1" : "0");
    if (v.token) meta.tgToken = v.token;
    if (v.chat) meta.tgChat = v.chat;
    if (v.on != null) meta.tgOn = !!v.on;
  }catch{}
}
function tgStatusText(){
  const c = tgCfg();
  if (!c.token || !c.chat) return "برای ارسال، توکن ربات و شناسهٔ کانال یا گروه را ذخیره کنید.";
  const last = meta.tgSentAt ? new Date(meta.tgSentAt).toLocaleString("fa-IR") : "هنوز ارسال نشده";
  return "آخرین ارسال موفق: " + last + (c.on ? " · تنظیمات ذخیره شده و ماندگار است" : " · پیشنهاد پس از افزودن غیرفعال است");
}
async function telegramBackupSend(reason){
  const c = tgCfg();
  if (!c.token || !c.chat){
    toast("ابتدا توکن و شناسهٔ تلگرام را در تنظیمات وارد کنید");
    return false;
  }
  const name = bkTimeName(new Date());
  const body = JSON.stringify(Object.assign(pack(), { backupLabel: "telegram-"+(reason||"manual"), backupAt: Date.now() }));
  const blob = new Blob([body], { type: "application/json" });
  const caption = "نسخهٔ پشتیبان آرشیو سینما — " + data.length.toLocaleString("fa-IR") + " عنوان — " + new Date().toLocaleString("fa-IR");
  try{
    const fd = new FormData();
    fd.append("chat_id", c.chat);
    fd.append("caption", caption);
    fd.append("document", blob, name);
    const r = await fetch("https://api.telegram.org/bot" + c.token + "/sendDocument", { method: "POST", body: fd });
    let j = null; try{ j = await r.json(); }catch{}
    if (r.ok && j && j.ok){
      meta.tgSentAt = Date.now(); meta.tgLastErr = "";
      try{
        saveTgCfg({
          on: $("tg-on") ? $("tg-on").checked : tgCfg().on,
          token: ($("tg-token") && $("tg-token").value.trim()) || tgCfg().token,
          chat: ($("tg-chat") && $("tg-chat").value.trim()) || tgCfg().chat
        });
      }catch{ saveMeta(); }
      try{ if ($("tg-status")) $("tg-status").textContent = tgStatusText(); }catch{}
      toast("نسخهٔ پشتیبان به تلگرام ارسال شد");
      return true;
    }
    throw new Error((j && j.description) || ("HTTP "+r.status));
  }catch(e){
    console.warn("telegram backup", e);
    meta.tgLastErr = String(e.message||e); saveMeta();
    try{
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = name;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    }catch{}
    toast("ارسال به تلگرام ممکن نشد؛ فایل برای ارسال دستی ذخیره شد");
    try{ if ($("tg-status")) $("tg-status").textContent = tgStatusText() + (meta.tgLastErr ? " · " + meta.tgLastErr : ""); }catch{}
    return false;
  }
}
function offerTelegramBackup(contextTitle){
  const c = tgCfg();
  if (!c.on) return;
  if (!c.token || !c.chat) return; /* بدون تنظیم، پیشنهاد نشان داده نشود */
  const id = "tg-offer";
  /* اگر پیشنهاد قبلی باز است، عوضش کن */
  jobDismiss(id);
  const j = {
    id, title: "بایگانی در تلگرام",
    msg: contextTitle
      ? ("عنوان «" + contextTitle + "» به آرشیو افزوده شد. در صورت تمایل، نسخهٔ کامل پشتیبان همین حالا به کانال یا گروه شما ارسال می‌شود.")
      : "تغییرات آرشیو ثبت شد. در صورت تمایل می‌توانید نسخهٔ پشتیبان را به تلگرام بفرستید.",
    pct: 100, done: true, dismissed: false, el: null, offer: true
  };
  jobMap.set(id, j);
  jobRenderCard(j);
  const el = j.el;
  if (!el) return;
  el.classList.add("offer");
  const hint = el.querySelector(".job-hint");
  if (hint) hint.textContent = "برای انصراف به راست بکشید یا رد کنید";
  const bar = el.querySelector(".job-bar");
  if (bar) bar.style.display = "none";
  let actions = el.querySelector(".job-actions");
  if (!actions){
    actions = document.createElement("div");
    actions.className = "job-actions";
    el.appendChild(actions);
  }
  actions.innerHTML = `<button type="button" class="btn btn-primary btn-mini" data-tg-yes>ارسال پشتیبان</button>
    <button type="button" class="btn btn-ghost btn-mini" data-tg-no>فعلاً نه</button>`;
  actions.onclick = async e => {
    if (e.target.closest("[data-tg-yes]")){
      actions.querySelectorAll("button").forEach(b => b.disabled = true);
      el.querySelector(".job-msg").textContent = "در حال ارسال نسخهٔ پشتیبان…";
      await telegramBackupSend("offer");
      jobDone(id, "ارسال انجام شد یا فایل آماده شد", 2200);
    } else if (e.target.closest("[data-tg-no]")){
      jobDismiss(id);
    }
  };
}

async function folderBackupFilesOpen(){
  const overlay=document.createElement("div"); overlay.className="bkfb-overlay"; overlay.id="bkfb-overlay";
  overlay.innerHTML=`<section class="bkfb-panel" role="dialog" aria-modal="true" aria-labelledby="bkfb-title"><header class="bkfb-head"><div><b id="bkfb-title">فایل‌های بکاپ</b><small>فایل پشتیبان را از تلگرام یا حافظه گوشی انتخاب کن. اگر در تلگرام دیده نمی‌شود، از منوی فایل «ذخیره در دانلودها» را بزن.</small></div><button class="bkfb-close" type="button" aria-label="بستن">×</button></header><div class="bkfb-list" id="bkfb-list"><div class="bkfb-empty">در حال آماده‌سازی…</div></div><footer class="bkfb-foot"><label class="bkfb-file-label">انتخاب فایل از تلگرام یا گوشی<input type="file" id="bkfb-phone-input" accept="*/*"></label><button type="button" data-bkfb-folder>انتخاب پوشه</button><button type="button" data-bkfb-refresh>بازخوانی فهرست</button><button type="button" data-bkfb-close>بستن</button></footer><input type="file" id="bkfb-folder-input" class="sr" accept="*/*" multiple webkitdirectory directory></section>`;
  document.body.appendChild(overlay);
  const close=()=>overlay.remove();
  const phoneInput=overlay.querySelector("#bkfb-phone-input");
  const folderInput=overlay.querySelector("#bkfb-folder-input");
  const entriesById=new Map();
  const list=overlay.querySelector("#bkfb-list");
  const restoreSelectedFile=file=>{
    if(!file)return;
    const reader=new FileReader();
    reader.onload=()=>{const text=String(reader.result||"");if(!text.trim()){toast("فایل انتخاب‌شده خالی است");return;}close();restoreText(text);};
    reader.onerror=()=>toast("خواندن فایل انتخابی ناموفق بود؛ فایل را از تلگرام در حافظه گوشی ذخیره و دوباره انتخاب کن");
    try{reader.readAsText(file,"UTF-8");}catch(error){toast("بازکردن فایل انتخابی ممکن نشد");}
  };
  phoneInput.addEventListener("change",()=>{const f=phoneInput.files&&phoneInput.files[0];phoneInput.value="";restoreSelectedFile(f);});
  folderInput.addEventListener("change",async()=>{
    const files=Array.from(folderInput.files||[]).filter(f=>/\.json$/i.test(f.name));
    bkFallbackFiles=files;
    const rows=[];
    for(const file of files){try{const txt=await file.text();const j=JSON.parse(txt);if(Array.isArray(j?.data))rows.push({name:file.webkitRelativePath||file.name,modified:file.lastModified,size:file.size,text:txt,count:j.data.length});}catch{}}
    renderEntries(rows);
    if(!rows.length)toast("در پوشه انتخاب‌شده فایل بکاپ معتبر پیدا نشد");
  });
  const renderEntries=rows=>{
    entriesById.clear();
    if(!rows.length){list.innerHTML='<div class="bkfb-empty">فایل بکاپی پیدا نشد. می‌توانی مستقیماً از گوشی یک فایل JSON انتخاب کنی؛ نیازی به انتخاب قبلی پوشه نیست.</div>';return;}
    list.innerHTML=rows.map((x,i)=>{
      entriesById.set(String(i),x.text);
      return `<article class="bkfb-item"><div class="bkfb-info"><b dir="ltr">${esc(x.name)}</b><small>${new Date(x.modified||Date.now()).toLocaleString("fa-IR")} · ${Number(x.count||0).toLocaleString("fa-IR")} عنوان · ${(Number(x.size||0)/1024).toFixed(1)} KB</small></div><button type="button" class="bkfb-restore" data-bkfb-restore="${i}">بازیابی</button></article>`;
    }).join("");
  };
  overlay.addEventListener("click",e=>{
    if(e.target===overlay||e.target.closest(".bkfb-close")||e.target.closest("[data-bkfb-close]")){close();return;}
    if(e.target.closest("[data-bkfb-folder]")){try{folderInput.click();}catch{toast("بازکردن انتخاب‌گر پوشه ممکن نشد");}return;}
    if(e.target.closest("[data-bkfb-refresh]")){loadList();return;}
    const btn=e.target.closest("[data-bkfb-restore]");
    if(btn){const txt=entriesById.get(String(btn.dataset.bkfbRestore));if(typeof txt==="string"){close();restoreText(txt);}return;}
  });
  async function loadList(){
    if(!list)return;
    list.innerHTML='<div class="bkfb-empty">در حال خواندن فایل‌ها…</div>';
    if(!bkDirHandle){
      const fallbackRows=[];
      for(const file of bkFallbackFiles){try{const txt=await file.text();const j=JSON.parse(txt);if(Array.isArray(j?.data))fallbackRows.push({name:file.webkitRelativePath||file.name,modified:file.lastModified,size:file.size,text:txt,count:j.data.length});}catch{}}
      renderEntries(fallbackRows);
      return;
    }
    try{
      const granted=await ensureBkPermission(bkDirHandle,true);
      if(!granted){list.innerHTML='<div class="bkfb-empty">اجازهٔ خواندن پوشه داده نشد. دوباره «بازخوانی فهرست» را بزن و دسترسی را تأیید کن؛ یا از گوشی فایل بکاپ انتخاب کن.</div>';return;}
      const rows=[];
      for await(const [name,handle] of bkDirHandle.entries()){
        if(handle.kind!=="file"||!/^cinema-.*\.json$/i.test(name))continue;
        try{const file=await handle.getFile();const txt=await file.text();const j=JSON.parse(txt);if(!Array.isArray(j?.data))continue;rows.push({name,modified:file.lastModified,size:file.size,text:txt,count:j.data.length});}catch{}
      }
      rows.sort((a,b)=>b.modified-a.modified);
      renderEntries(rows);
    }catch(err){
      console.warn("backup folder list",err);
      list.innerHTML='<div class="bkfb-empty">خواندن پوشه انجام نشد. دوباره دسترسی را تأیید کن یا فایل بکاپ را مستقیماً از گوشی انتخاب کن.</div>';
    }
  }
  loadList();
}

async function folderBackupClear(){
  bkDirHandle = null; meta.bkNeedPerm = false; await idbKvDel("bkDir"); saveMeta();
  toast("پوشه بکاپ قطع شد"); try{ fillSettings(); }catch{}
}
function folderBackupStatusHTML(){
  if (!window.showDirectoryPicker){
    if ($("bk-folder-now")) $("bk-folder-now").textContent = "دانلود بکاپ";
    const found = bkFallbackFiles.length ? `<br>پوشهٔ انتخاب‌شده برای بازیابی آماده است · ${bkFallbackFiles.length.toLocaleString("fa-IR")} فایل` : "";
    return `<b>📁 پشتیبان‌گیری در این محیط</b><br>انتخاب پوشه برای خواندن فایل‌های قبلی در دسترس است؛ اما نوشتن مستقیم در پوشه پشتیبانی نمی‌شود. دکمهٔ «ذخیره اکنون» فایل بکاپ را دانلود می‌کند.${found}`;
  }
  if (bkDirHandle){
    const need = meta.bkNeedPerm ? `<br><span style="color:var(--accent)">برای فعال‌ماندن ذخیره، یک‌بار روی صفحه ضربه بزنید یا دکمهٔ زیر را بزنید.</span>
      <div class="actions" style="margin-top:8px"><button type="button" class="btn btn-primary btn-mini" id="bk-perm-btn">تأیید دسترسی پوشه</button></div>` : "";
    const last = meta.lastBkFile ? `<br>آخرین فایل: <code dir="ltr">${esc(meta.lastBkFile)}</code>` : "";
    return `<b>📁 پوشه بکاپ فعال است</b><br>حداکثر <b>۳</b> فایل با نام تاریخ و ساعت نگهداری می‌شود.${last}${need}`;
  }
  return `<b>📁 پوشه بکاپ وصل نیست</b><br>یک‌بار پوشه را انتخاب کنید. بعد از آن تا حد امکان بدون انتخاب دوباره ذخیره می‌شود.`;
}

async function snapList(){
  try{ const db = await idb(); return await new Promise(ok => { const q = db.transaction("s").objectStore("s").getAll(); q.onsuccess = () => ok(q.result.sort((a,b)=>b.t-a.t)); q.onerror = () => ok([]); }); }catch{ return []; }
}
const bkOk = () => !!(meta.file && (Date.now()-meta.file) < 7*864e5 && (meta.sinceFile||0) < 10) || !!(cloud.token && meta.cloud && !meta.cloudErr && (Date.now()-meta.cloud) < 2*864e5);
function paintBackupDot(){ const d = $("bk-dot"); if (d) d.textContent = bkOk() ? "✓" : "⚠"; }
function markFile(){ meta.file = Date.now(); meta.sinceFile = 0; saveMeta(); paintBackupDot(); render(); }
const dkey = m => (String(m.title) + "|" + String(m.year)).toLowerCase();
function mergeData(inc){
  const have = new Set(data.map(dkey)), ids = new Set(data.map(m => m.id));
  const extra = inc.filter(m => !have.has(dkey(m))).map(m => { if (ids.has(m.id)) m = { ...m, id: Date.now() + Math.floor(Math.random()*1e6) }; ids.add(m.id); return m; });
  return data.concat(extra);
}
async function applyPack(j, merge){
  await snapSave("قبل از بازیابی");
  if (merge){ data = mergeData(j.data); photos = Object.assign({}, j.photos || {}, photos);
    if (Array.isArray(j.sched)){ const sid = new Set(sched.map(x => x.id)); sched = sched.concat(j.sched.filter(x => !sid.has(x.id))); } }
  else { data = j.data; if (j.photos) photos = j.photos; if (Array.isArray(j.sched)) sched = j.sched; }
  if (j.images) for (const [k,d] of Object.entries(j.images)) await imgPut(k, d);
  try{ localStorage.setItem(KEY+":photos", JSON.stringify(photos)); }catch{}
  persist(); render();
}
const saveSettings = () => localStorage.setItem(KEY + ":settings", JSON.stringify(settings));
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

let tab = "all", kindFilter = "all", sort = "added", query = "", genreFilter = "", countryFilter = "", tagFilter = "";
let watchlistManualOrder = false;
try { watchlistManualOrder = localStorage.getItem(KEY + ":watchlistManualOrder") === "1"; } catch {}
const activeSortKey = () => tab === "watchlist" && watchlistManualOrder ? "prio" : (tab !== "watchlist" && (sort === "prio" || sort === "queue") ? "added" : sort);
const genresOf = m => Array.isArray(m.genres) ? m.genres : (m.genre ? [m.genre] : []);
const addedOf = m => m.added || 0;

/* ================= عکس ================= */
const posterLoadCache = new Map();
let posterObserver = null;

function resetPosterObserver(){
  if(!posterObserver)return;
  posterObserver.disconnect();
  posterObserver=null;
}
function loadPosterImage(src){
  if(posterLoadCache.has(src))return posterLoadCache.get(src);
  const promise=new Promise(resolve=>{
    const image=new Image();
    let retried=false;
    image.onload=()=>resolve(image.currentSrc||image.src||src);
    image.onerror=()=>{
      if(!retried){
        retried=true;
        const proxy="https://images.weserv.nl/?url="+encodeURIComponent(src.replace(/^https?:\/\//,""));
        if(proxy!==image.src){image.src=proxy;return;}
      }
      resolve(null);
    };
    image.src=src;
  });
  posterLoadCache.set(src,promise);
  promise.then(value=>{if(!value)posterLoadCache.delete(src);});
  if(posterLoadCache.size>160){
    const oldest=posterLoadCache.keys().next().value;
    if(oldest!==src)posterLoadCache.delete(oldest);
  }
  return promise;
}
function applyPosterImage(el,src){
  loadPosterImage(src).then(resolved=>{
    if(!resolved||el.dataset.posterSrc!==src)return;
    el.style.backgroundImage=`url("${String(resolved).replace(/"/g,"%22")}")`;
    el.querySelector(".fallback")?.remove();
    el.dataset.posterState="loaded";
  }).catch(()=>{
    if(el.dataset.posterSrc===src)el.dataset.posterState="error";
  });
}
function observePoster(el,src){
  if(typeof IntersectionObserver!=="function"){
    el.dataset.posterState="loading";
    applyPosterImage(el,src);
    return;
  }
  if(!posterObserver){
    posterObserver=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(!entry.isIntersecting)return;
        const target=entry.target;
        posterObserver?.unobserve(target);
        const targetSrc=target.dataset.posterSrc;
        if(targetSrc){
          target.dataset.posterState="loading";
          applyPosterImage(target,targetSrc);
        }
      });
    },{rootMargin:"360px 0px"});
  }
  el.dataset.posterState="queued";
  posterObserver.observe(el);
}
function paintPoster(el,m,idx,loadImage=true){
  const src=imgSrc(m.poster);
  const previous=el.dataset.posterSrc||"";
  const state=el.dataset.posterState||"";
  if(loadImage&&src&&src===previous&&["queued","loading","loaded"].includes(state))return;
  el.innerHTML=`<span class="fallback">${esc((m.title||"?").charAt(0))}</span>`;
  el.style.backgroundImage=GRAD[idx%GRAD.length];
  delete el.dataset.posterSrc;
  delete el.dataset.posterState;
  if(!src||!loadImage)return;
  if(src.startsWith("data:")||src.startsWith("blob:")){
    el.style.backgroundImage=`url("${src.replace(/"/g,"%22")}")`;
    el.querySelector(".fallback")?.remove();
    el.dataset.posterSrc=src;
    el.dataset.posterState="loaded";
    return;
  }
  el.dataset.posterSrc=src;
  observePoster(el,src);
}

/* ================= پیشرفت ================= */
const isSeries = m => m.kind === "series";
const seasonCounts = m => Array.isArray(m.seasonCounts) && m.seasonCounts.length ? m.seasonCounts : Array.from({length:Number(m.totalSeasons||1)},(_,i)=>({season:i+1,episodes:Number(m.totalEpisodes||0)}));
const epKey = (season, episode) => `${Number(season)}x${Number(episode)}`;
function episodeDone(m, season, episode){
 const key=epKey(season,episode);
 if(!m.watchedEpisodes||m.watchedEpisodes[key]===undefined)ensureEpisodeMap(m);
 return !!m.watchedEpisodes?.[key];
}
const watchedEpisodeCountCache = new WeakMap();
function invalidateWatchedEpisodeCount(m){if(m&&typeof m==="object")watchedEpisodeCountCache.delete(m);}
function adjustWatchedEpisodeCount(m,delta){
 if(!m||!watchedEpisodeCountCache.has(m))return;
 const total=countAllEpisodes(m);
 watchedEpisodeCountCache.set(m,Math.max(0,Math.min(total,watchedEpisodeCountCache.get(m)+delta)));
}
function ensureEpisodeMap(m){
 if(!isSeries(m)) return;
 if(!m.watchedEpisodes) m.watchedEpisodes = {};
 const cs=Number(m.season||1), ce=Number(m.episode||1);
 let changed=false;
 seasonCounts(m).forEach(c=>{
  const sn=Number(c.season);
  for(let ep=1;ep<=Number(c.episodes||0);ep++){
   const k=epKey(sn,ep);
   if(m.watchedEpisodes[k]===undefined){
    m.watchedEpisodes[k] = m.status==="watched" || sn<cs || (sn===cs && ep<ce);
    changed=true;
   }
  }
 });
 if(changed)invalidateWatchedEpisodeCount(m);
}
/** Mark every episode before current cursor as watched (cursor itself stays unwatched). */
function markWatchedBefore(m, season, episode){
 if(!isSeries(m)) return;
 invalidateWatchedEpisodeCount(m);
 if(!m.watchedEpisodes) m.watchedEpisodes = {};
 const cs=Number(season||m.season||1), ce=Number(episode||m.episode||1);
 seasonCounts(m).forEach(c=>{
  const sn=Number(c.season);
  for(let ep=1;ep<=Number(c.episodes||0);ep++){
   if(sn<cs || (sn===cs && ep<ce)) m.watchedEpisodes[epKey(sn,ep)] = true;
  }
 });
}
/** Set season/episode to the first unwatched episode so home + detail stay in sync. */
function syncSeriesCursor(m){
 if(!isSeries(m)) return;
 invalidateWatchedEpisodeCount(m);
 ensureEpisodeMap(m);
 const counts=seasonCounts(m).slice().sort((a,b)=>Number(a.season)-Number(b.season));
 let found=null;
 for(const c of counts){
  const sn=Number(c.season), n=Number(c.episodes||0);
  for(let ep=1;ep<=n;ep++){
   if(!m.watchedEpisodes[epKey(sn,ep)]){ found={season:sn, episode:ep}; break; }
  }
  if(found) break;
 }
 if(found){
  m.season=found.season; m.episode=found.episode;
  if(m.status==="watched") m.status="watching";
 }else if(counts.length){
  const last=counts[counts.length-1];
  m.season=Number(last.season)||1;
  m.episode=Math.max(1, Number(last.episodes)||1);
  m.status="watched";
 }
 m.progress=seriesProgress(m);
}
/* Incremental episode-toggle path: cached watched count + cursor-local scan. */
function syncSeriesCursorAfterEpisodeToggle(m,changedSeason,changedEpisode,seen){
 if(!isSeries(m))return;
 const counts=seasonCounts(m).slice().sort((a,b)=>Number(a.season)-Number(b.season));
 const total=counts.reduce((n,c)=>n+Math.max(0,Number(c.episodes)||0),0);
 const watched=countWatchedEpisodes(m);
 const oldSeason=Number(m.season||1),oldEpisode=Number(m.episode||1);
 const sn=Number(changedSeason),ep=Number(changedEpisode);
 if(!seen){
  if(m.status==="watched"||sn<oldSeason||(sn===oldSeason&&ep<oldEpisode)){
   m.season=sn;m.episode=ep;
   if(m.status==="watched")m.status="watching";
  }
 }else if(sn===oldSeason&&ep===oldEpisode){
  let first=null;
  for(const c of counts){
   const season=Number(c.season),n=Number(c.episodes||0);
   if(season<sn)continue;
   for(let next=season===sn?ep+1:1;next<=n;next++){
    if(!m.watchedEpisodes?.[epKey(season,next)]){first={season,episode:next};break;}
   }
   if(first)break;
  }
  if(first){m.season=first.season;m.episode=first.episode;if(m.status==="watched")m.status="watching";}
  else if(watched>=total&&total){
   const last=counts[counts.length-1];m.season=Number(last.season)||1;m.episode=Math.max(1,Number(last.episodes)||1);m.status="watched";
  }else{
   /* Defensive recovery for a legacy cursor that was not the first unwatched episode. */
   let recovery=null;
   for(const c of counts){
    const season=Number(c.season),n=Number(c.episodes||0);
    for(let next=1;next<=n;next++)if(!m.watchedEpisodes?.[epKey(season,next)]){recovery={season,episode:next};break;}
    if(recovery)break;
   }
   if(recovery){m.season=recovery.season;m.episode=recovery.episode;}
  }
 }
 m.progress=total?Math.max(0,Math.min(100,Math.round(watched/total*100))):(m.progress||0);
}
function countAllEpisodes(m){ return seasonCounts(m).reduce((n,x)=>n+Math.max(0,Number(x.episodes)||0),0); }
function countWatchedEpisodes(m){
 if(watchedEpisodeCountCache.has(m))return watchedEpisodeCountCache.get(m);
 const count=Object.values(m.watchedEpisodes||{}).filter(Boolean).length;
 watchedEpisodeCountCache.set(m,count);
 return count;
}
function seriesProgress(m){
  if (!isSeries(m)) return m.progress||0;
  const all=countAllEpisodes(m); if(!all) return m.progress||0;
  if(m.watchedEpisodes) return Math.max(0,Math.min(100,Math.round(countWatchedEpisodes(m)/all*100)));
  const s=Number(m.season||1), e=Number(m.episode||1), counts=seasonCounts(m);
  let done=0; counts.forEach(x=>{if(Number(x.season)<s)done+=Number(x.episodes||0);else if(Number(x.season)===s)done+=Math.max(0,e-1);});
  return Math.max(0,Math.min(100,Math.round(done/all*100)));
}
const progressOf = m => isSeries(m) ? seriesProgress(m) : (m.progress || 0);

/* ================= کارت ================= */

const JALALI_MONTHS = ["فروردین","اردیبهشت","خرداد","تیر","مرداد","شهریور","مهر","آبان","آذر","دی","بهمن","اسفند"];
function gregorianToJalali(gy, gm, gd){
  gy = Number(gy); gm = Number(gm)||1; gd = Number(gd)||1;
  if (!gy) return null;
  const g_d_m = [0,31,59,90,120,151,181,212,243,273,304,334];
  let gy2 = (gm > 2) ? (gy + 1) : gy;
  let days = 355666 + (365 * gy) + Math.floor((gy2 + 3) / 4) - Math.floor((gy2 + 99) / 100) + Math.floor((gy2 + 399) / 400) + gd + g_d_m[gm - 1];
  let jy = -1595 + (33 * Math.floor(days / 12053));
  days %= 12053;
  jy += 4 * Math.floor(days / 1461);
  days %= 1461;
  if (days > 365){ jy += Math.floor((days - 1) / 365); days = (days - 1) % 365; }
  const jm = (days < 186) ? 1 + Math.floor(days / 31) : 7 + Math.floor((days - 186) / 30);
  const jd = 1 + ((days < 186) ? (days % 31) : ((days - 186) % 30));
  return { jy, jm, jd };
}
function releaseJalaliParts(m){
  const rd = String(m.releaseDate||"").trim();
  if (/^\d{4}-\d{2}-\d{2}/.test(rd)){
    const [y,mo,d] = rd.slice(0,10).split("-").map(Number);
    return gregorianToJalali(y, mo, d);
  }
  const y = Number(m.year);
  if (!y) return null;
  return gregorianToJalali(y, 7, 1);
}
function yearWithJalali(m){
  const gy = m.year ? String(m.year) : "";
  const j = releaseJalaliParts(m);
  if (!j) return gy || "—";
  const hasMonth = !!(m.releaseDate && /^\d{4}-\d{2}-\d{2}/.test(m.releaseDate));
  const fa = hasMonth ? (JALALI_MONTHS[j.jm-1] + " " + j.jy) : String(j.jy);
  return gy ? (gy + " · " + fa) : fa;
}
function card(m, idx){
  const st = STATUS[m.status] || {cls:"",icon:"",label:m.status||""};
  const prog = progressOf(m);
  const gs = genresOf(m);
  const score = Math.max(0, Math.min(10, Number(m.rate)||0));
  const statusText = `${st.icon||""} ${st.label||""}`.trim() || "وضعیت ثبت نشده";
  const specs = [
    ["سال", yearWithJalali(m)],
    ["کشور", m.country||"—"],
    ["مدت", m.runtime ? `${m.runtime} دقیقه` : "—"]
  ];
  const ep = isSeries(m) ? `<div class="flip-episode">فصل ${Number(m.season||1)} · قسمت ${Number(m.episode||1)}${m.totalEpisodes?` از ${Number(m.totalEpisodes)}`:""}</div>` : "";
  const cover = m.poster ? `background-image:url('${esc(imgSrc(m.poster))}')` : `background-image:${GRAD[idx % GRAD.length]}`;
  const titleEn = m.title || m.titleFa || "بدون عنوان";
  const titleFa = m.titleFa || "";
  const desc = m.desc || "توضیحی برای این عنوان ثبت نشده است.";
  const director = m.director || "ثبت نشده";
  const actors = String(m.actors||"").split(/[،,]/).map(x=>x.trim()).filter(Boolean).slice(0,8);
  return `<article class="card cineva-flip-card" data-media-kind="${m.kind||'movie'}" data-id="${m.id}" data-flip-angle="0" tabindex="0" role="button" aria-label="کارت ${esc(titleEn)}؛ مرکز برای جزئیات، کناره‌ها برای چرخش" style="animation-delay:${idx*40}ms">
    <div class="flip-inner">
      <section class="flip-face flip-front" aria-label="روی کارت">
        <div class="flip-score" style="--p:${score*10}"><span>${m.rate!=null&&m.rate!==""?esc(m.rate):"—"}</span></div>
        <div class="flip-pane">
          <div class="poster flip-poster" data-idx="${idx}" style="${cover}"><span class="fallback">${esc(String(titleEn).charAt(0)||"؟")}</span></div>
          <div class="flip-cover-title"><h3>${esc(titleEn)}</h3>${titleFa?`<span>${esc(titleFa)}</span>`:""}</div>
        </div>
      </section>
      <section class="flip-face flip-back" aria-label="پشت کارت" aria-hidden="true">
        <div class="flip-score" style="--p:${score*10}"><span>${m.rate!=null&&m.rate!==""?esc(m.rate):"—"}</span></div>
        <div class="flip-back-pane" style="--flip-cover:${m.poster?`url('${esc(imgSrc(m.poster))}')`:GRAD[idx % GRAD.length]}">
          <div class="flip-info">
            <h3>${esc(titleEn)}</h3>${titleFa?`<div class="flip-title-fa">${esc(titleFa)}</div>`:""}
            <div class="flip-director"><small>کارگردان</small><b>${esc(director)}</b></div>
            <div class="flip-chips">${gs.length?gs.map(g=>`<span>${esc(g)}</span>`).join(""):`<span>ژانر ثبت نشده</span>`}</div>
            <dl class="flip-specs">${specs.map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
            ${actors.length?`<div class="flip-actors"><small>بازیگران</small><span>${actors.map(esc).join("، ")}</span></div>`:""}
            <p class="flip-desc">${esc(desc)}</p>
            <div class="flip-status">${esc(statusText)}${prog>0?` · ${prog.toLocaleString("fa-IR")}٪`:""}</div>
            ${ep}
          </div>
        </div>
      </section>
    </div>
  </article>`;
}

const flipCardAngles = new WeakMap();
const flipCardAnimations = new WeakMap();
let activeFlipCard = null;
function closeActiveFlipCard(except){
  const previous=activeFlipCard;
  if(!previous || previous===except) return;
  activeFlipCard=null;
  if(!previous.isConnected) return;
  if(previous.classList.contains("flip-spinning")){
    flipCardAnimations.get(previous)?.cancel();
    const inner=previous.querySelector(".flip-inner");
    if(inner) inner.style.transform="rotateY(0deg)";
    flipCardAngles.set(previous,0);
    previous.dataset.flipAngle="0";
    previous.classList.remove("flip-spinning");
    previous.querySelector(".flip-back")?.setAttribute("aria-hidden","true");
    previous.querySelector(".flip-front")?.setAttribute("aria-hidden","false");
    return;
  }
  const angle=flipCardAngles.get(previous) ?? Number(previous.dataset.flipAngle||0);
  if(Math.abs((((angle%360)+360)%360)-180)<1) spinMovieCard(previous,1);
}
function spinMovieCard(cardEl, dir){
  if(!cardEl || cardEl.classList.contains("flip-spinning")) return;
  const inner=cardEl.querySelector(".flip-inner"); if(!inner) return;
  const angle=flipCardAngles.get(cardEl) ?? Number(cardEl.dataset.flipAngle||0);
  const reduced=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  // Each flip uses a short, independently randomized spin: 0–2 extra turns.
  const turns=reduced?0:Math.floor(Math.random()*3);
  const spinEnd=angle+dir*turns*360;
  const next=spinEnd+dir*180;
  const settledTarget=((next%360)+360)%360;
  const willShowBack=Math.abs(settledTarget-180)<1;
  if(willShowBack){
    closeActiveFlipCard(cardEl);
    activeFlipCard=cardEl;
  }else if(activeFlipCard===cardEl){
    activeFlipCard=null;
  }
  cardEl.classList.add("flip-spinning");
  const frames=turns
    ? [{transform:`rotateY(${angle}deg)`,easing:"linear"},{transform:`rotateY(${spinEnd}deg)`,easing:"cubic-bezier(.22,.72,.24,1)"},{transform:`rotateY(${next}deg)`}]
    : [{transform:`rotateY(${angle}deg)`},{transform:`rotateY(${next}deg)`}];
  const duration=reduced?260:Math.round(650+turns*230+Math.random()*280);
  const anim=inner.animate(frames,{duration,easing:turns?"linear":"cubic-bezier(.22,.72,.24,1)",fill:"forwards"});
  flipCardAnimations.set(cardEl,anim);
  anim.onfinish=()=>{
    const settled=((next%360)+360)%360;
    flipCardAngles.set(cardEl,settled);
    cardEl.dataset.flipAngle=String(settled);
    inner.style.transform=`rotateY(${settled}deg)`;
    anim.cancel();
    flipCardAnimations.delete(cardEl);
    cardEl.classList.remove("flip-spinning");
    cardEl.querySelector(".flip-back")?.setAttribute("aria-hidden",String(settled!==180));
    cardEl.querySelector(".flip-front")?.setAttribute("aria-hidden",String(settled===180));
    if(settled!==180 && activeFlipCard===cardEl) activeFlipCard=null;
  };
}

/* ================= داشبورد کاربردی — CINÉVA 237 ================= */
function dashboardCarouselHTML(items, mode){
  const pages=[];
  for(let i=0;i<items.length;i+=2) pages.push(items.slice(i,i+2));
  if(!items.length) return `<div class="home-carousel-empty">${mode==='watching'?'چیزی برای ادامه‌دادن وجود ندارد. از صف تماشا عنوانی را شروع کن.':'صف تماشا فعلاً خالی است.'}</div>`;
  return `<div class="home-carousel" data-home-carousel="${mode}" aria-label="${mode==='watching'?'عنوان‌های در حال تماشا':'عنوان‌های صف تماشا'}">
    <div class="home-carousel-track">
      ${pages.map((page,pi)=>`<section class="home-carousel-page" aria-label="صفحه ${pi+1} از ${pages.length}">
        ${page.map(m=>{
          const idx=data.indexOf(m), p=progressOf(m), poster=m.poster?`background-image:url('${esc(imgSrc(m.poster))}')`:`background-image:${GRAD[idx%GRAD.length]}`;
          const isContinue=mode==='watching';
          const detail=isSeries(m)?`فصل ${Number(m.season||1).toLocaleString('fa-IR')} · قسمت ${Number(m.episode||1).toLocaleString('fa-IR')}`:`${p.toLocaleString('fa-IR')}٪ پیشرفت`;
          const meta=isContinue?detail:`${isSeries(m)?'سریال':'فیلم'} · ${m.year||'—'}`;
          const action=isContinue?'ادامه تماشا':'شروع تماشا';
          const actionAttr=isContinue?`data-open="${m.id}"`:`data-start="${m.id}"`;
          return `<article class="home-film-card ${isContinue?'is-continue':'is-queued'}" ${actionAttr}>
            <div class="home-film-poster" style="${poster}" aria-hidden="true"><span class="home-film-shade"></span></div>
            <div class="home-film-info"><b>${ttl(m)}</b><span>${esc(meta)}</span>${isContinue?`<i class="home-film-progress"><i style="width:${Math.max(0,Math.min(100,p))}%"></i></i>`:''}<button type="button" class="home-film-cta" ${actionAttr} aria-label="${action}؛ ${esc(ttl(m))}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${isContinue?'M5 12h13M13 6l6 6-6 6':'M9 5v14l11-7z'}"/></svg><span>${action}</span></button></div>
          </article>`;
        }).join('')}
      </section>`).join('')}
    </div>
  </div>`;
}
function dashboardHTML(){
  const watching=data.filter(m=>m.status==='watching').sort((a,b)=>progressOf(b)-progressOf(a));
  const wish=data.filter(m=>m.status==='watchlist');
  if(!data.length) return `<div class="dcard dash-empty"><div class="empty-hint">آرشیو خالی است. با دکمه‌ی «افزودن» اولین عنوان را وارد کن.</div></div>`;
  if(tab!=='all'){
    const inTab=data.filter(tabOk);
    return `<div class="dcard dash-section"><h5><span>${esc(HEAD[tab]?.t||'این بخش')}</span><span class="home-section-count">${inTab.length.toLocaleString('fa-IR')} عنوان</span></h5><div class="empty-hint">${inTab.length?`${inTab.filter(isSeries).length} سریال · ${inTab.filter(m=>!isSeries(m)).length} فیلم`: 'هنوز چیزی در این بخش نیست.'}</div></div>`;
  }
  return `<div class="dash-grid dash-grid-v237">
    <section class="dcard dash-section d-focus home-carousel-section">
      <h5><span>ادامه بده</span><span class="home-section-count">${watching.length.toLocaleString('fa-IR')} عنوان در حال تماشا</span></h5>
      ${dashboardCarouselHTML(watching,'watching')}
    </section>
    <section class="dcard dash-section d-next home-carousel-section">
      <h5><span>در صف تماشا</span><span class="home-section-count">${wish.length.toLocaleString('fa-IR')} عنوان</span></h5>
      ${dashboardCarouselHTML(wish,'watchlist')}
    </section>
  </div>`;
}

/* فیلترهای کشویی درون‌صفحه‌ای؛ بدون پنجرهٔ بومی گوشی و بدون رندر کل صفحه. */
function filterDropdownHTML(key,label,selected,options,icon){
  const active=options.find(x=>x.value===selected);
  const current=active?active.label:label;
  return `<div class="cineva-filter-dropdown" data-filter-dropdown="${key}">
    <button type="button" class="cineva-filter-trigger ${active?"has-value":""}" data-filter-toggle="${key}" aria-expanded="false" aria-haspopup="listbox">
      <svg viewBox="0 0 24 24" aria-hidden="true">${icon}</svg><span>${esc(current)}</span>
      <svg class="cineva-filter-chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="m7 10 5 5 5-5"/></svg>
    </button>
    <div class="cineva-filter-menu" aria-hidden="true" inert><div class="cineva-filter-menu-inner" role="listbox" aria-label="${esc(label)}">
      ${options.map(o=>`<button type="button" role="option" aria-selected="${o.value===selected}" class="cineva-filter-option ${o.value===selected?"is-selected":""}" data-filter-option="${key}" data-filter-value="${esc(o.value)}" data-filter-label="${esc(o.label)}">${esc(o.label)}</button>`).join("")}
    </div></div>
  </div>`;
}
function toolbarHTML(allGenres,allCountries,allTags){
  const iconGenre='<path d="M4 5h16M7 12h10M10 19h4"/><circle cx="8" cy="5" r="1.5"/><circle cx="15" cy="12" r="1.5"/>';
  const iconCountry='<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/>';
  const iconTag='<path d="M20 13 13 20 3 10V4h6l11 9Z"/><circle cx="7.5" cy="8" r="1"/>';
  const iconSort='<path d="M4 7h16M7 12h10m-7 5h4"/>';
  const sortOptions=[...(tab==='watchlist'?[['prio','اولویت من'],['queue','صف اولویت (نمایش فهرستی)']]:[]),['added','تازه‌ترین'],['rate','امتیاز جهانی'],['myrate','امتیاز من'],['year','سال ساخت'],['title','الفبا'],['progress','پیشرفت']].map(([value,label])=>({value,label}));
  return filterDropdownHTML('genre','همهٔ ژانرها',genreFilter,[{value:'',label:'همهٔ ژانرها'},...allGenres.map(g=>({value:g,label:g}))],iconGenre)
    +filterDropdownHTML('country','همهٔ کشورها',countryFilter,[{value:'',label:'همهٔ کشورها'},...allCountries.map(c=>({value:c,label:c}))],iconCountry)
    +filterDropdownHTML('tag','همهٔ برچسب‌ها',tagFilter,[{value:'',label:'همهٔ برچسب‌ها'},...allTags.map(t=>({value:t,label:'#'+t}))],iconTag)
    +filterDropdownHTML('sort','مرتب‌سازی',activeSortKey(),sortOptions,iconSort)
    +((genreFilter||countryFilter||tagFilter)?'<button type="button" class="cineva-filter-clear" data-filter-clear>پاک‌کردن فیلترها</button>':'');
}
function syncFilterDropdowns(){
  const values={genre:genreFilter,country:countryFilter,tag:tagFilter,sort:activeSortKey()};
  document.querySelectorAll(".cineva-filter-dropdown").forEach(wrap=>{
    const key=wrap.dataset.filterDropdown,selected=String(values[key]??"");
    const option=[...wrap.querySelectorAll("[data-filter-option]")].find(x=>x.dataset.filterValue===selected);
    const trigger=wrap.querySelector("[data-filter-toggle] span");
    if(trigger&&option)trigger.textContent=option.dataset.filterLabel||option.textContent.trim();
    wrap.querySelectorAll("[data-filter-option]").forEach(x=>{const on=x.dataset.filterValue===selected;x.classList.toggle("is-selected",on);x.setAttribute("aria-selected",String(on));});
    wrap.classList.toggle("has-value",!!selected);
  });
  const toolbar=$("toolbar"),hasFilters=!!(genreFilter||countryFilter||tagFilter);
  let clear=toolbar?.querySelector("[data-filter-clear]");
  if(hasFilters&&!clear){clear=document.createElement("button");clear.type="button";clear.className="cineva-filter-clear";clear.dataset.filterClear="";clear.textContent="پاک‌کردن فیلترها";toolbar.appendChild(clear);}
  else if(!hasFilters&&clear)clear.remove();
}
function closeFilterDropdowns(){
  document.querySelectorAll(".cineva-filter-dropdown.is-open").forEach(x=>{x.classList.remove("is-open");x.querySelector("[data-filter-toggle]")?.setAttribute("aria-expanded","false");x.querySelector(".cineva-filter-menu")?.setAttribute("aria-hidden","true");x.querySelector(".cineva-filter-menu")?.setAttribute("inert","");});
}
function filteredLibraryList(includeKind=true){
  let list=data.filter(m=>tabOk(m)&&(!includeKind||kindFilter==='all'||m.kind===kindFilter));
  if(genreFilter)list=list.filter(m=>genresOf(m).includes(genreFilter));
  if(countryFilter)list=list.filter(m=>m.country===countryFilter);
  if(tagFilter)list=list.filter(m=>(m.tags||[]).includes(tagFilter));
  if(query){const q=query.trim().toLowerCase();list=list.filter(m=>[m.title,m.titleFa,genresOf(m).join(' '),m.year,m.country,m.director,m.actors,(m.tags||[]).join(' ')].join(' ').toLowerCase().includes(q));}
  const order={prio:(a,b)=>(a.prio??1e9)-(b.prio??1e9),queue:(a,b)=>(a.prio??1e9)-(b.prio??1e9),added:(a,b)=>addedOf(b)-addedOf(a)||b.id-a.id,rate:(a,b)=>(Number(b.rate)||0)-(Number(a.rate)||0),myrate:(a,b)=>(b.myRate||0)-(a.myRate||0),year:(a,b)=>String(b.year).localeCompare(String(a.year)),title:(a,b)=>String(a.title).localeCompare(String(b.title),'fa'),progress:(a,b)=>progressOf(b)-progressOf(a)};
  list.sort(order[activeSortKey()] || order.added);
  return list;
}
function applyKindFilterToGrid(){
  const grid=$("grid");if(!grid)return false;
  if(!grid.querySelector("[data-media-kind]"))return false;
  grid.dataset.kindFilter=kindFilter;
  const visible=kindFilter==="all"||!!grid.querySelector(`[data-media-kind="${kindFilter}"]`);
  let empty=grid.querySelector("#kind-empty-state");
  if(!visible){
    if(!empty){grid.insertAdjacentHTML("beforeend",'<div class="empty" id="kind-empty-state"><div class="big">🎬</div><h3>موردی پیدا نشد</h3><p>در این بخش عنوانی از نوع انتخاب‌شده وجود ندارد.</p></div>');empty=grid.querySelector("#kind-empty-state");}
  }else if(empty){empty.remove();}
  return true;
}
function renderGridOnly(){
  resetPosterObserver();
  const grid=$("grid"); if(!grid)return;
  if(tab==='issues'){
    const inc=incompleteList().filter(x=>kindFilter==='all'||x.m.kind===kindFilter).filter(x=>{if(!query)return true;const q=query.trim().toLowerCase(),m=x.m;return [m.title,m.titleFa,genresOf(m).join(' '),m.year,m.country,m.director,m.actors].join(' ').toLowerCase().includes(q);});
    grid.innerHTML=issuesPanelHTML(inc);
    const fixAll=grid.querySelector('#iss-fix-all');if(fixAll)fixAll.onclick=()=>repairIncomplete();
  }else{
    const list=filteredLibraryList(false),queue=(tab==='watchlist'&&sort==='queue');
    grid.innerHTML=list.length?(queue?queueHTML(list):(densityOf()==='list'?titleListHTML(list):list.map(card).join(''))):`<div class="empty"><div class="big">🎬</div><h3>چیزی این‌جا نیست</h3><p>${query?'برای این جست‌وجو نتیجه‌ای پیدا نشد.':'هنوز چیزی در این بخش ثبت نشده است. با دکمهٔ «افزودن» شروع کن.'}</p></div>`;
  }
  applyDensity();
  applyKindFilterToGrid();
  const dbar=$("densityBar"),queueView=(tab==='watchlist'&&sort==='prio');
  if(dbar){dbar.hidden=queueView;if(queueView)dbar.innerHTML='';else if(!dbar.querySelector('[data-density]'))dbar.innerHTML=densitySwitchHTML();}
  grid.querySelectorAll('.card').forEach(el=>{const m=data.find(x=>x.id===Number(el.dataset.id)),p=el.querySelector('.poster');if(m&&p)paintPoster(p,m,Number(p.dataset.idx));});
  grid.querySelectorAll('.qpos').forEach(el=>{const row=el.closest('.qrow'),m=data.find(x=>x.id===Number(row?.dataset.qid));if(m)paintPoster(el,m,Number(el.dataset.qidx));});
}

/* ================= رندر ================= */
function render(){
  resetPosterObserver();
  data.forEach(invalidateWatchedEpisodeCount);
  const homeView = document.querySelector("main");
  if (homeView) {
    homeView.classList.toggle("cineva-home-view", tab === "all");
    homeView.classList.toggle("cineva-watching-view", tab === "watching");
    homeView.classList.toggle("cineva-watched-view", tab === "watched");
    homeView.classList.toggle("cineva-fav-view", tab === "fav");
    homeView.classList.toggle("cineva-shared-header-view",
      ["all", "watched", "watchlist", "watching", "fav", "issues"].includes(tab));
  }
  const head = HEAD[tab];
  $("title").textContent = head.t;
  $("subtitle").textContent = head.s;

  const cnt = k => data.filter(m => m.status === k).length;
  $("c-watched").textContent = cnt("watched");
  $("c-watching").textContent = cnt("watching");
  $("c-watchlist").textContent = cnt("watchlist");
  $("c-all").textContent = data.length; $("c-fav").textContent = data.filter(m => m.fav).length;
  if (typeof updateIssuesBadge === "function") updateIssuesBadge();
  else if ($("c-issues")) $("c-issues").textContent = data.filter(m => hasHardIssues(m)).length;

  const countKind = k => data.filter(m => (k === "all" || m.kind === k) && tabOk(m)).length;
  $("kinds").innerHTML = `
    <button type="button" class="chip click ${kindFilter==="all"?"on":""}" data-kind="all" aria-pressed="${kindFilter==="all"}"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/></svg>همه <span>${countKind("all").toLocaleString("fa-IR")}</span></button>
    <button type="button" class="chip click ${kindFilter==="movie"?"on":""}" data-kind="movie" aria-pressed="${kindFilter==="movie"}"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 5v4m5-4v4m5-4v4M7 15v4m5-4v4m5-4v4"/></svg>فیلم <span>${countKind("movie").toLocaleString("fa-IR")}</span></button>
    <button type="button" class="chip click ${kindFilter==="series"?"on":""}" data-kind="series" aria-pressed="${kindFilter==="series"}"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5" width="16" height="14" rx="2"/><path d="m9 2 3 3 3-3M9 22l3-3 3 3M10 10h4m-4 4h4"/></svg>سریال <span>${countKind("series").toLocaleString("fa-IR")}</span></button>`;

  const allGenres = [...new Set(data.flatMap(genresOf))].sort((a,b)=>a.localeCompare(b,"fa"));
  const allCountries = [...new Set(data.map(m => m.country).filter(Boolean))].sort((a,b)=>a.localeCompare(b,"fa"));
  const allTags = [...new Set(data.flatMap(m => m.tags || []))].slice(0, 20);
  $("toolbar").innerHTML = toolbarHTML(allGenres, allCountries, allTags);

  $("dash").innerHTML = tab === "watched" ? "" : (((tab === "all" || tab === "watching") ? scheduleHTML() + seriesUpdatesBoardHTML() : "") + dashboardHTML());

  let list = data.filter(m => tabOk(m) && (kindFilter === "all" || m.kind === kindFilter));
  if (genreFilter) list = list.filter(m => genresOf(m).includes(genreFilter));
  if (countryFilter) list = list.filter(m => m.country === countryFilter);
  if (tagFilter) list = list.filter(m => (m.tags||[]).includes(tagFilter));
  if (query){
    const q = query.trim().toLowerCase();
    list = list.filter(m => [m.title, m.titleFa, genresOf(m).join(" "), m.year, m.country, m.director, m.actors, (m.tags||[]).join(" ")]
      .join(" ").toLowerCase().includes(q));
  }
  const order = {
    prio:(a,b)=>(a.prio ?? 1e9)-(b.prio ?? 1e9),
    queue:(a,b)=>(a.prio ?? 1e9)-(b.prio ?? 1e9),
    added:(a,b)=>addedOf(b)-addedOf(a) || b.id-a.id,
    rate:(a,b)=>(Number(b.rate)||0)-(Number(a.rate)||0),
    myrate:(a,b)=>(b.myRate||0)-(a.myRate||0),
    year:(a,b)=>String(b.year).localeCompare(String(a.year)),
    title:(a,b)=>String(a.title).localeCompare(String(b.title),"fa"),
    progress:(a,b)=>progressOf(b)-progressOf(a)
  };
  list.sort(order[activeSortKey()] || order.added);

  const isQueueView = (tab === "watchlist" && sort === "queue");
  if (tab === "issues"){
    const inc = incompleteList().filter(x => kindFilter === "all" || x.m.kind === kindFilter)
      .filter(x => {
        if (!query) return true;
        const q = query.trim().toLowerCase();
        const m = x.m;
        return [m.title, m.titleFa, genresOf(m).join(" "), m.year, m.country, m.director, m.actors]
          .join(" ").toLowerCase().includes(q);
      });
    $("toolbar").innerHTML = "";
    $("dash").innerHTML = `<div class="iss-toolbar">
      <div class="left">
        <h3>عنوان‌های ناقص</h3>
        <div class="sub">${inc.length.toLocaleString("fa-IR")} مورد · از لیست اصلی حذف نمی‌شوند</div>
      </div>
      <button type="button" class="btn btn-primary btn-mini" id="iss-fix-all" ${incompleteBusy?"disabled":""}>تکمیل همهٔ ناقص‌ها</button>
    </div>`;
    $("grid").innerHTML = issuesPanelHTML(inc);
    const btn = $("iss-fix-all");
    if (btn) btn.onclick = () => repairIncomplete();
  } else {
  $("grid").innerHTML = list.length
    ? (isQueueView ? queueHTML(list) : (densityOf() === "list" ? titleListHTML(list) : list.map(card).join("")))
    : `<div class="empty"><div class="big">🎬</div><h3>چیزی این‌جا نیست</h3>
       <p>${query ? "برای این جست‌وجو نتیجه‌ای پیدا نشد." : "هنوز چیزی در این بخش ثبت نشده است. با دکمه‌ی «افزودن» شروع کن."}</p></div>`;
  }

  // سوئیچ اندازه دقیقاً بالای کارت‌ها — در صف تماشا مخفی
  const dbar = $("densityBar");
  if (dbar){
    if (isQueueView){ dbar.hidden = true; dbar.innerHTML = ""; }
    else { dbar.hidden = false; dbar.innerHTML = densitySwitchHTML(); }
  }
  applyDensity();

  document.querySelectorAll(".card").forEach(el => {
    const m = data.find(x => x.id === Number(el.dataset.id));
    const p = el.querySelector(".poster");
    if (m && p) paintPoster(p, m, Number(p.dataset.idx));
  });
  document.querySelectorAll(".qpos").forEach(el => { const m = data.find(x => x.id === Number(el.closest(".qrow").dataset.qid)); if (m) paintPoster(el, m, Number(el.dataset.qidx)); });
  if ($("sc-date-box")) scDate = jdate("sc-date-box");
  document.querySelectorAll(".sposter").forEach(el => { const x = schedCache[Number(el.dataset.si)]; if (x) paintPoster(el, x.pm, Number(el.dataset.si)); });
  const scheduleNav=document.querySelector(".sc-command .sc-week");if(scheduleNav)positionScheduleIndicator(scheduleNav,schedDay||isoL(new Date()));
}
function titleListHTML(list){
  return `<div class="cineva-title-list" role="list">${list.map(m => `<button type="button" class="cineva-title-list-item" data-media-kind="${m.kind||'movie'}" data-title-open="${m.id}" aria-label="نمایش جزئیات ${esc(m.titleFa||m.title||"عنوان")}">${ttl(m)}</button>`).join("")}</div>`;
}
function queueHTML(list){
  const can = !query && kindFilter === "all" && !genreFilter && !countryFilter && !tagFilter;
  return `<div style="grid-column:1/-1"><div class="note" style="margin-bottom:12px">${can ? "☰ را نگه دار و بالا یا پایین بکش تا اولویت عوض شود. شمارهٔ ۱ اولین چیزی است که می‌خواهی ببینی." : "برای جابه‌جایی اولویت، فیلتر و جست‌وجو را پاک کن."}</div>`
    + list.map((m,i) => { const ser = isSeries(m), g = genresOf(m).slice(0,3), c = String(m.country||"").split("،")[0].trim();
      return `<div class="qrow" data-media-kind="${m.kind||'movie'}" data-qid="${m.id}"><span class="qn">${(i+1).toLocaleString("fa-IR")}</span><div class="qpos" data-qidx="${i}" data-qopen="${m.id}"></div>
      <div class="qt" data-qopen="${m.id}"><span class="qkind ${ser?"ser":"mov"}">${ser?"📺 سریال":"🎬 فیلم"}</span><b>${ttl(m)}</b><small>${esc(yearWithJalali(m))}${m.rate?` • ⭐ ${esc(m.rate)}`:""}${c?` • ${esc(c)}`:""}${ser&&m.totalSeasons?` • ${Number(m.totalSeasons).toLocaleString("fa-IR")} فصل`:""}</small>${g.length?`<div class="qg">${g.map(x=>`<span>${esc(x)}</span>`).join("")}</div>`:""}</div>
      <div class="qside"><button class="qb qgo" data-set="watching" data-id="${m.id}">▶ شروع</button>${can ? `<span class="qh">☰</span>` : ""}</div></div>`; }).join("") + `</div>`;
}
let qdrag = null;
document.addEventListener("pointerdown", e => { const h = e.target.closest(".qh"); if (!h) return; e.preventDefault();
  const row = h.closest(".qrow"); qdrag = { row, box:row.parentNode }; row.classList.add("dragging"); try{ h.setPointerCapture(e.pointerId); }catch{} });
document.addEventListener("pointermove", e => { if (!qdrag) return; e.preventDefault();
  const rows = [...qdrag.box.querySelectorAll(".qrow:not(.dragging)")], after = rows.find(r => { const b = r.getBoundingClientRect(); return e.clientY < b.top + b.height/2; });
  qdrag.box.insertBefore(qdrag.row, after || null);
  if (e.clientY < 90) scrollBy(0,-14); else if (e.clientY > innerHeight - 90) scrollBy(0,14); }, { passive:false });
const qend = () => { if (!qdrag) return; qdrag.row.classList.remove("dragging");
  [...qdrag.box.querySelectorAll(".qrow")].forEach((r,i) => { const m = data.find(x => x.id === Number(r.dataset.qid)); if (m) m.prio = i; });
  qdrag = null; persist(); render(); };
document.addEventListener("pointerup", qend); document.addEventListener("pointercancel", qend);
document.addEventListener("click", e => { const q = e.target.closest("[data-qopen]"); if (q) openDetail(Number(q.dataset.qopen)); });

/* CINÉVA v280 — stable priority ordering shared by every watchlist density. */
window.__cinevaPriorityAPI = Object.freeze({
  isWatchlist: () => tab === "watchlist",
  isQueueView: () => tab === "watchlist" && sort === "queue",
  canReorder: () => tab === "watchlist" && sort !== "queue" && !query && kindFilter === "all" && !genreFilter && !countryFilter && !tagFilter,
  setOrder(ids) {
    if (tab !== "watchlist" || !Array.isArray(ids)) return false;
    const items = data.filter(m => m.status === "watchlist");
    const normalized = ids.map(Number), idSet = new Set(normalized);
    if (normalized.length !== items.length || idSet.size !== items.length || items.some(m => !idSet.has(Number(m.id)))) return false;
    const rank = new Map(normalized.map((id, index) => [id, index]));
    items.forEach(m => { m.prio = rank.get(Number(m.id)); });
    watchlistManualOrder = true; sort = "prio";
    try { localStorage.setItem(KEY + ":watchlistManualOrder", "1"); } catch {}
    syncFilterDropdowns(); persist(); render(); return true;
  }
});


/* منوی اصلی: کنترل‌کننده مستقل در اسکریپت جداگانه v93 */
function openDrawer(){ window.__cinevaMainMenu?.open(); }
function closeDrawer(){ window.__cinevaMainMenu?.close(); }

function navPush(label, fn){
  window.__navStack = window.__navStack || [];
  window.__navStack.push({ label: label||"", fn });
}
function smartCloseOneStep(){
  /* فرم ویرایش از جزئیات باز شده؛ بستن آن باید پیش از هر پشتهٔ دیگری به همان جزئیات برگردد. */
  if ($("editor")?.classList.contains("open")){
    $("editor").classList.remove("open");
    if (detailId != null && data.some(x=>Number(x.id)===Number(detailId))) $("modal").classList.add("open");
    return true;
  }
  /* پشتهٔ صریح برگشت */
  if (window.__navStack && window.__navStack.length){
    const top = window.__navStack.pop();
    try{ top.fn(); }catch(e){ console.warn(e); }
    return true;
  }

  /* اولویت: برگشت پله‌ای در جریان آرشیو / افزودن */
  if (window.__fromArchiveSuggest){ returnToArchiveFromSuggest(); return true; }
  if (window.__detailReturnArch){
    const k = window.__detailReturnArch; window.__detailReturnArch = "";
    openCollectionView(k); return true;
  }
  if (window.__collMode === "view" || window.__collMode === "manage"){
    openCollectionsHub(); return true;
  }
  if (window.__collMode === "hub"){
    $("modal").classList.remove("open");
    window.__collMode = "";
    setArchiveChrome(false);
    history.replaceState(null,"",location.pathname);
    return true;
  }
  /* مرحلهٔ تأیید افزودن → برگشت به جستجو */
  if ($("addModal")?.classList.contains("open")){
    const target = $("step-target");
    if (target && target.classList.contains("on")){
      showStep("search");
      return true;
    }
    $("addModal").classList.remove("open");
    return true;
  }
  /* بستن بالاترین پنجرهٔ باز */
  const order = ["shotMgrModal","pickModal","bulkModal","statsModal","peopleModal","setPanel","editor","addModal","modal"];
  for (const id of order){
    const el = $(id);
    if (el && el.classList.contains("open")){
      if (id === "modal"){ el.classList.remove("open"); detailId=null; if(location.hash.startsWith("#movie/")) history.replaceState(null,"",location.pathname); return true; }
      el.classList.remove("open");
      return true;
    }
  }
  if ($("cine")?.classList.contains("open")){ $("cine").classList.remove("open"); try{cineStop();}catch{} return true; }
  return false;
}

function closeAll(){
  document.getElementById("archiveFloatingTools")?.remove();
  window.__cinevaInlineToolPages?.close?.();
  window.__collMode = "";
  $("modal")?.classList.remove("cineva-archive-hub-mode");
  try { closeIsolatedArchivesPage?.(); } catch {}
  if (window.__fromArchiveSuggest){
    /* خروج کامل فقط وقتی صریحاً از آرشیو برگشته‌ایم */
  }
  ["modal","editor","addModal","peopleModal","statsModal","bulkModal","setPanel","pickModal","shotMgrModal"].forEach(id => { const el=$(id); if(el) el.classList.remove("open"); });
  $("cine")?.classList.remove("open"); cineStop();
}
["modal","editor","addModal","peopleModal","pickModal","shotMgrModal"].forEach(id=>{const host=$(id),box=host?.querySelector(".box");if(!host||!box||box.querySelector(".modal-close-x"))return;const x=document.createElement("button");x.type="button";x.className="modal-close-x";x.setAttribute("aria-label","بستن پنجره");x.title="بستن پنجره";x.textContent="×";/* closing is delegated once by the capture handler below; duplicate per-button handlers caused double-close */box.prepend(x);});
/* هر ضربدر در سایت = یک مرحله عقب */
if (!window.__smartCloseBound){
  window.__smartCloseBound = true;
  document.addEventListener("click", e => {
    const btn = e.target.closest(".modal-close-x, [data-cpv-close], .coll-preview-close");
    if (!btn) return;
    if (btn.closest("[data-coll-dismiss]")) return;
    e.preventDefault();
    e.stopPropagation();
    smartCloseOneStep();
  }, true);
}



/* v281: close only the active movie detail surface when the main library tab changes. */
function closeMovieDetailForNavigation(){
  const hasMovieDetail = detailId !== null || /^#movie\//.test(location.hash);
  if (!hasMovieDetail) return false;

  /* Invalidate any staged detail rendering before hiding its surface. */
  window.__cinevaDetailRenderToken = (Number(window.__cinevaDetailRenderToken) || 0) + 1;
  $("editor")?.classList.remove("open");
  $("modal")?.classList.remove("open");
  detailId = null;

  const episodePage = document.getElementById("cinevaEpisodePage241");
  if (episodePage) episodePage.classList.remove("is-open");
  document.body.classList.remove("cineva-episode-page-open");

  if (/^#movie\//.test(location.hash)) {
    history.replaceState(null, "", location.pathname + location.search);
  }
  return true;
}

/* v102: وصل‌کردن واقعی گزینه‌های کتابخانه به تب‌های آرشیو */
document.addEventListener("click", e => {
  const item = e.target.closest("#drawer .nav-item[data-tab]");
  if (!item) return;
  const targetTab = item.dataset.tab;
  if (!["all","watched","watching","watchlist","fav","issues"].includes(targetTab)) return;
  e.preventDefault();
  e.stopPropagation();
  if (tab !== targetTab) closeMovieDetailForNavigation();
  try { closeIsolatedArchivesPage?.(); } catch {}
  tab = targetTab;
  kindFilter = "all";
  genreFilter = countryFilter = tagFilter = "";
  query = "";
  if ($("q")) $("q").value = "";
  document.querySelectorAll("#drawer .nav-item[data-tab]").forEach(node => {
    node.classList.toggle("active", node.dataset.tab === targetTab);
  });
  render();
  /* منوی اصلی بعد از جابه‌جایی بین بخش‌ها باز می‌ماند. */
  window.scrollTo({top:0,behavior:"smooth"});
}, true);


document.addEventListener("keydown",e=>{
  const card=e.target.closest(".home-film-card[role=button]");
  if(!card||!(e.key==='Enter'||e.key===' '))return;
  e.preventDefault();card.click();
});

/* Escape در فرم ویرایش نیز فقط یک مرحله به جزئیات قبلی برمی‌گردد. */
document.addEventListener("keydown",e=>{if(e.key==="Escape" && $("editor")?.classList.contains("open")){e.preventDefault();e.stopImmediatePropagation();smartCloseOneStep();}},true);

/* ================= کلیک‌های عمومی ================= */
document.addEventListener("click", e => {
  const episodeOpen=e.target.closest("[data-open-episode]");
  if(episodeOpen){openEpisodePage(episodeOpen.dataset.openEpisode,episodeOpen.dataset.season,episodeOpen.dataset.episode);return;}
  const episodeBack=e.target.closest("[data-episode-back]");
  if(episodeBack){closeEpisodePage();return;}
  const pageSeen=e.target.closest("[data-page-episode-seen]");
  if(pageSeen){const m=data.find(x=>x.id===Number(pageSeen.dataset.pageEpisodeSeen));if(!m)return;ensureEpisodeMap(m);const k=epKey(pageSeen.dataset.season,pageSeen.dataset.episode);m.watchedEpisodes[k]=!m.watchedEpisodes[k];syncSeriesCursor(m);if(m.status!=="watched"&&m.status!=="watchlist")m.status="watching";persist();const keep={s:Number(pageSeen.dataset.season),e:Number(pageSeen.dataset.episode)};openEpisodePage(m.id,keep.s,keep.e);openDetail(m.id);document.getElementById("cinevaEpisodePage241")?.classList.add("is-open");document.body.classList.add("cineva-episode-page-open");return;}
  const ep=e.target.closest("[data-ep-toggle]");
  if(ep){
   const m=data.find(x=>x.id===Number(ep.dataset.epToggle));if(!m)return;
   if(!m.watchedEpisodes)ensureEpisodeMap(m);
   const season=Number(ep.dataset.season),episode=Number(ep.dataset.episode),k=epKey(season,episode);
   const seen=!m.watchedEpisodes[k];
   m.watchedEpisodes[k]=seen;
   adjustWatchedEpisodeCount(m,seen?1:-1);
   syncSeriesCursorAfterEpisodeToggle(m,season,episode,seen);
   if(m.status!=="watched"&&m.status!=="watchlist")m.status="watching";
   updateEpisodeWatchedUI(m,ep,season,episode);
   queueEpisodePersist();
   return;
  }
  const sa=e.target.closest("[data-season-all]");
  if(sa){const m=data.find(x=>x.id===Number(sa.dataset.seasonAll));if(!m)return; ensureEpisodeMap(m);const sn=Number(sa.dataset.season),cnt=seasonCounts(m).find(x=>Number(x.season)===sn)?.episodes||0;for(let ep=1;ep<=cnt;ep++)m.watchedEpisodes[epKey(sn,ep)]=true;syncSeriesCursor(m);if(m.status!=="watched"&&m.status!=="watchlist")m.status="watching";persist();render();openDetail(m.id);toast("تمام قسمت‌های این فصل ثبت شد ✓");return;}
  const all=e.target.closest("[data-all-series]");
  if(all){const m=data.find(x=>x.id===Number(all.dataset.allSeries));if(!m)return;ensureEpisodeMap(m);const clear=countAllEpisodes(m)&&countWatchedEpisodes(m)>=countAllEpisodes(m);seasonCounts(m).forEach(c=>{for(let ep=1;ep<=Number(c.episodes||0);ep++)m.watchedEpisodes[epKey(c.season,ep)]=!clear;});if(clear){m.status="watching";m.season=1;m.episode=1;m.progress=0;}else{m.status="watched";m.progress=100;}syncSeriesCursor(m);persist();render();openDetail(m.id);toast(clear?"تیک‌های تماشا پاک شد":"همه قسمت‌ها به‌عنوان دیده‌شده ثبت شد ✓");return;}
  const cl=e.target.closest("[data-clear-series]");if(cl){const m=data.find(x=>x.id===Number(cl.dataset.clearSeries));if(!m)return;m.watchedEpisodes={};m.progress=0;if(m.status==="watched")m.status="watching";persist();render();openDetail(m.id);return;}
});

document.addEventListener("click", e => {
  const nxt = e.target.closest("[data-next]");
  if (nxt){ e.stopPropagation(); nextEpisode(Number(nxt.dataset.next)); return; }

  const op = e.target.closest("[data-open]");
  if (op){ e.stopPropagation(); const m = data.find(x=>x.id===Number(op.dataset.open));
    if (m && isSeries(m)) nextEpisode(m.id); openDetail(Number(op.dataset.open)); return; }

  const st = e.target.closest("[data-start]");
  if (st){ e.stopPropagation();
    const m = data.find(x => x.id === Number(st.dataset.start));
    if (m){ m.status = "watching"; if (!m.date) m.date = todayFa();
      persist(); render(); toast(`«${m.title}» به «در حال تماشا» رفت ✓`); }
    return; }

  const set = e.target.closest("[data-set]");
  if (set){
    e.stopPropagation();
    const m = data.find(x => x.id === Number(set.dataset.id));
    if (m){
      m.status = set.dataset.set;
      if (m.status === "watched"){
        m.progress = 100; m.watchedAt = Date.now();
        if (isSeries(m) && m.totalSeasons && m.totalEpisodes){ m.season = m.totalSeasons; m.episode = m.totalEpisodes; m.watchedEpisodes=m.watchedEpisodes||{}; seasonCounts(m).forEach(c=>{for(let ep=1;ep<=Number(c.episodes||0);ep++)m.watchedEpisodes[epKey(c.season,ep)]=true;}); }
      }
      if (m.status === "watched") delete m.resumeSec;
      if (m.status === "watching" && !m.date) m.date = todayFa();
      persist(); render(); toast("وضعیت به‌روز شد ✓");
    }
    return;
  }

  const titleOpen = e.target.closest("[data-title-open]");
  if (titleOpen){ e.preventDefault(); openDetail(Number(titleOpen.dataset.titleOpen)); return; }

  const filterToggle=e.target.closest("[data-filter-toggle]");
  if(filterToggle){
    const wrap=filterToggle.closest(".cineva-filter-dropdown"),wasOpen=wrap.classList.contains("is-open");
    closeFilterDropdowns();
    if(!wasOpen){wrap.classList.add("is-open");filterToggle.setAttribute("aria-expanded","true");const menu=wrap.querySelector(".cineva-filter-menu");menu?.setAttribute("aria-hidden","false");menu?.removeAttribute("inert");}
    return;
  }
  const filterOption=e.target.closest("[data-filter-option]");
  if(filterOption){
    const key=filterOption.dataset.filterOption,value=filterOption.dataset.filterValue;
    if(key==="genre")genreFilter=value;
    else if(key==="country")countryFilter=value;
    else if(key==="tag")tagFilter=value;
    else if(key==="sort"){
      sort=value;
      if(tab==="watchlist"){
        watchlistManualOrder=value==="prio";
        try{localStorage.setItem(KEY+":watchlistManualOrder",watchlistManualOrder?"1":"0");}catch{}
      }
    }
    closeFilterDropdowns();syncFilterDropdowns();renderGridOnly();return;
  }
  if(e.target.closest("[data-filter-clear]")){genreFilter=countryFilter=tagFilter="";closeFilterDropdowns();syncFilterDropdowns();renderGridOnly();return;}
  if(!e.target.closest(".cineva-filter-dropdown"))closeFilterDropdowns();

  const k = e.target.closest("[data-kind]");
  if(k){
    kindFilter=k.dataset.kind;
    document.querySelectorAll("#kinds [data-kind]").forEach(btn=>{const on=btn.dataset.kind===kindFilter;btn.classList.toggle("on",on);btn.setAttribute("aria-pressed",String(on));});
    if(!applyKindFilterToGrid())renderGridOnly();return;
  }

  const removeCard=e.target.closest("[data-remove-library-item]");
  if(removeCard){e.preventDefault();e.stopPropagation();removeLibraryTitle(removeCard.dataset.removeLibraryItem,true);return;}
  const c = e.target.closest(".cineva-flip-card");
  if (c && !e.target.closest("[data-stop]")) {
    const r=c.getBoundingClientRect();
    const relativeX=(e.clientX-r.left)/Math.max(1,r.width);
    if(relativeX>=0.28 && relativeX<=0.72){
      closeActiveFlipCard(c);
      openDetail(Number(c.dataset.id));
    }else{
      spinMovieCard(c,relativeX>0.5?1:-1);
    }
    e.preventDefault();
    return;
  }

  if (e.target.closest("[data-close]")){
    if (e.target.closest("#editor")) smartCloseOneStep(); else closeAll();
  }
  if (["editor","addModal","peopleModal"].includes(e.target.id)){
    if (e.target.id === "editor") smartCloseOneStep(); else closeAll();
  }
});

document.addEventListener("keydown", e => {
  if(e.key==="Escape")closeFilterDropdowns();
  const c=e.target.closest?.(".cineva-flip-card");
  if(!c || e.target!==c) return;
  const dir={ArrowRight:1,ArrowLeft:-1}[e.key];
  if(dir){e.preventDefault();spinMovieCard(c,dir);return;}
  if(e.key==="Enter" || e.key===" "){e.preventDefault();closeActiveFlipCard(c);openDetail(Number(c.dataset.id));}
});

/* ================= سریال ================= */
function nextEpisode(id){
  const m = data.find(x => x.id === Number(id));
  if (!m || !isSeries(m)) return;
  ensureEpisodeMap(m);
  const s = Number(m.season||1), e = Number(m.episode||1);
  // Mark the episode you just finished
  m.watchedEpisodes[epKey(s,e)] = true;
  const counts = seasonCounts(m);
  const cur = counts.find(c => Number(c.season) === s);
  const maxEp = Number(cur?.episodes || m.totalEpisodes || 0);
  if (maxEp && e < maxEp) {
    m.season = s; m.episode = e + 1;
  } else {
    const seasons = counts.map(c => Number(c.season)).filter(Boolean).sort((a,b)=>a-b);
    const nextS = seasons.find(x => x > s);
    if (nextS) {
      m.season = nextS; m.episode = 1;
    } else if ((m.totalSeasons||0) && s < m.totalSeasons) {
      m.season = s + 1; m.episode = 1;
    } else {
      // Finished series
      m.status = "watched";
      counts.forEach(c => { for(let ep=1;ep<=Number(c.episodes||0);ep++) m.watchedEpisodes[epKey(c.season,ep)] = true; });
    }
  }
  // Keep cursor on first unwatched (and progress) so detail ticks match home
  syncSeriesCursor(m);
  if (m.status !== "watched" && m.status !== "watchlist") m.status = "watching";
  persist(); render();
  toast(m.status === "watched"
    ? `سریال تمام شد ✓`
    : `قسمت ${s}×${e} دیده شد → حالا فصل ${m.season} قسمت ${m.episode}`);
}

function updateEpisodeWatchedUI(m,epButton,season,episode){
 const card=epButton.closest("[data-episode-card]");
 if(!card)return;
 const seen=!!m.watchedEpisodes?.[epKey(season,episode)];
 card.classList.toggle("is-watched",seen);
 const opener=card.querySelector(".cineva-episode-open");
 if(opener){opener.classList.toggle("is-watched",seen);opener.setAttribute("aria-pressed",String(seen));}
 epButton.setAttribute("aria-pressed",String(seen));
 const mark=card.querySelector(".cineva-episode-seen");
 if(mark){
  mark.classList.toggle("done",seen);
  mark.setAttribute("aria-pressed",String(seen));
  mark.setAttribute("aria-label",seen?"لغو ثبت تماشا":"ثبت تماشا");
 }
 const display=card.closest("[data-season-display]");
 const tools=display?.querySelector(".season-content-tools");
 if(tools){
  let count=tools.querySelector("[data-season-count]")||tools.querySelector("span");
  const total=Number(count?.dataset.total)||Number(seasonCounts(m).find(x=>Number(x.season)===Number(season))?.episodes)||0;
  let done=count&&count.dataset.done!==undefined?Number(count.dataset.done):null;
  if(done===null||!Number.isFinite(done))done=Array.from({length:total},(_,i)=>i+1).filter(n=>episodeDone(m,season,n)).length;
  else done=Math.max(0,Math.min(total,done+(seen?1:-1)));
  if(!count){count=document.createElement("span");tools.prepend(count);}
  count.dataset.seasonCount="1";
  count.dataset.done=String(done);
  count.dataset.total=String(total);
  count.textContent=`${done.toLocaleString("fa-IR")} / ${Number(total).toLocaleString("fa-IR")}`;
  let all=tools.querySelector("[data-season-all]");
  let completed=tools.querySelector("[data-season-complete], b");
  if(done>=Number(total)&&Number(total)>0){
   all?.remove();
   if(!completed){completed=document.createElement("b");tools.append(completed);}
   completed.dataset.seasonComplete="1";completed.textContent="✓";
  }else{
   completed?.remove();
   if(!all){all=document.createElement("button");all.type="button";all.dataset.seasonAll=String(m.id);all.dataset.season=String(season);all.textContent="ثبت تماشای فصل";tools.append(all);}
  }
 }
 const summary=$("d-eps")?.querySelector(":scope > .note");
 if(summary){
  const bits=[];
  if(m.status==="watching")bits.push(`الان این‌جایی: فصل ${m.season||1} قسمت ${m.episode||1}`);
  if(m.totalSeasons)bits.push(`فصل‌های موجود: ${m.totalSeasons}`);
  if(m.totalEpisodes)bits.push(`قسمت‌های منتشرشده/ثبت‌شده: ${m.totalEpisodes}`);
  if(m.nextAir)bits.push(`قسمت بعدی: ${m.nextAir}${m.nextAirName?` — ${m.nextAirName}`:""}${m.nextAirSeason?` (فصل ${m.nextAirSeason}، قسمت ${m.nextAirEpisode})`:""}`);
  summary.textContent=bits.length?bits.join(" • "):"تاریخ قسمت بعد هنوز اعلام/دریافت نشده";
 }
 const next=$("d-next");
 if(next)next.style.display=(isSeries(m)&&m.status==="watching")?"block":"none";
}
function seasonEpisodePanelHTML(m,sn){
 const counts=seasonCounts(m),c=counts.find(x=>Number(x.season)===Number(sn));
 if(!c)return '<div class="empty-hint">اطلاعات این فصل موجود نیست.</div>';
 const n=Math.max(0,Number(c.episodes)||0);
 const raw=(m.seasonDates||[]).find(x=>Number(x.season)===Number(sn))?.date||c.airDate||'';
 const date=!raw?'تاریخ اکران اعلام نشده':(()=>{const d=new Date(String(raw).slice(0,10)+'T12:00:00');return Number.isNaN(d.getTime())?esc(raw):d.toLocaleDateString('fa-IR',{year:'numeric',month:'long',day:'numeric'});})();
 const done=Array.from({length:n},(_,i)=>i+1).filter(ep=>episodeDone(m,sn,ep)).length;
 return `<div class="cineva-season-content" data-season-content="${Number(sn)}">
  ${n?`<div class="episode-grid" aria-label="قسمت‌های فصل ${Number(sn)}">${Array.from({length:n},(_,i)=>i+1).map(ep=>{
   const seen=episodeDone(m,sn,ep);
   return `<article class="cineva-episode-card ${seen?'is-watched':''}" data-episode-card data-episode-season="${sn}" data-episode-number="${ep}">
    <button type="button" class="cineva-episode-open ${seen?'is-watched':''}" data-season="${sn}" data-episode="${ep}" data-episode-select="${m.id}" aria-label="قسمت ${ep}" aria-pressed="${seen}">
     <span class="episode-number-art"><span class="episode-code">E</span><b>${String(ep)}</b></span>
    </button>
    <button type="button" class="cineva-episode-seen ${seen?'done':''}" data-ep-toggle="${m.id}" data-season="${sn}" data-episode="${ep}" aria-label="${seen?'لغو ثبت تماشا':'ثبت تماشا'}" aria-pressed="${seen}"><svg viewBox="0 0 24 24"><path d="m5 12 4 4 8-10"/></svg></button>
    <div class="episode-float-actions" aria-hidden="true">
     <button type="button" class="episode-action-play" data-cineva-action="online" data-episode-play="${m.id}" data-season="${sn}" data-episode="${ep}" aria-label="پخش قسمت ${ep}"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M11.1 7.6c-.9-.6-2.1.1-2.1 1.2v14.4c0 1.1 1.2 1.8 2.1 1.2l12-7.2a1.4 1.4 0 0 0 0-2.4z"/></svg></button>
     <button type="button" class="episode-action-download" data-cineva-action="download" data-episode-download="${m.id}" data-season="${sn}" data-episode="${ep}" aria-label="دانلود قسمت ${ep}"><svg viewBox="0 0 32 32" aria-hidden="true"><path class="download-arrow" d="M16 4.5v15m-6-6 6 6 6-6"/><path class="download-tray" d="M6 22.5v3a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-3"/></svg></button>
    </div>
   </article>`;
  }).join('')}</div>`:`<div class="empty-hint">هنوز اطلاعات قسمت‌های این فصل ثبت نشده است.</div>`}
 </div>
 <div class="cineva-season-meta"><div class="season-premiere-glass"><span class="season-premiere-mark"></span><time>${date}</time></div>
  <div class="season-content-tools">${n?`<span data-season-count="1" data-done="${done}" data-total="${n}">${done.toLocaleString('fa-IR')} / ${n.toLocaleString('fa-IR')}</span>${done<n?`<button type="button" data-season-all="${m.id}" data-season="${sn}">ثبت تماشای فصل</button>`:'<b>✓</b>'}`:''}</div>
 </div>`;
}
function episodeTrackerHTML(m){
 if(!isSeries(m))return '';
 const counts=seasonCounts(m).slice().sort((a,b)=>Number(a.season)-Number(b.season));
 if(!counts.length||!counts.some(c=>Number(c.episodes)>0))return `<div class="series-tracker cineva-season-layout"><div class="empty-hint">اطلاعات فصل‌ها هنوز دریافت نشده است.</div></div>`;
 const current=counts.some(c=>Number(c.season)===Number(m.season))?Number(m.season):Number(counts[0].season);
 return `<div class="series-tracker cineva-season-layout" data-season-layout="${m.id}" aria-label="فصل‌های سریال">
  <nav class="cineva-season-rail" aria-label="انتخاب فصل">${counts.map(c=>{const sn=Number(c.season);return `<button type="button" class="cineva-season-tab ${sn===current?'is-active':''}" data-season-select="${sn}" aria-pressed="${sn===current}">فصل ${sn.toLocaleString('fa-IR')}</button>`;}).join('')}</nav>
  <section class="cineva-season-display" data-season-display="${current}" aria-live="polite">${seasonEpisodePanelHTML(m,current)}</section>
  <div class="actions cineva-series-global-actions"><button class="btn btn-primary btn-mini" data-all-series="${m.id}">${countWatchedEpisodes(m)===countAllEpisodes(m)?'لغو ثبت تماشای همه':'ثبت تماشای کل سریال'}</button><button class="btn btn-ghost btn-mini" data-clear-series="${m.id}">بازنشانی تیک‌ها</button></div>
 </div>`;
}
/* ================= جزئیات ================= */
document.addEventListener("click",e=>{if(e.target.closest("[data-edit-media-links]")){if(detailId!=null)openEdit(detailId);}});
let detailId = null;

function personChipsHTML(m){
  const split=str=>String(str||"").split(/[،,]/).map(x=>x.trim()).filter(Boolean);
  const dir=split(m.director),act=split(m.actors);
  const card=(name,role)=>{const ph=(typeof photoOf==="function")?photoOf(name):((photos||{})[normName(name)]||"");return `<article class="cineva-person-card"><div class="cineva-person-photo">${ph?`<img src="${esc(imgSrc(ph))}" alt="${esc(name)}" loading="lazy" referrerpolicy="no-referrer">`:`<span>${esc((name||"?").slice(0,1))}</span>`}</div><b>${esc(name)}</b><small>${role}</small></article>`;};
  let html="";if(dir.length)html+=`<div class="cineva-person-group"><span class="prole">کارگردان</span><div class="cineva-person-strip">${dir.slice(0,10).map(n=>card(n,"کارگردان")).join("")}</div></div>`;
  if(act.length)html+=`<div class="cineva-person-group"><span class="prole">بازیگران</span><div class="cineva-person-strip" tabindex="0" aria-label="فهرست بازیگران">${act.slice(0,20).map(n=>card(n,"بازیگر")).join("")}</div></div>`;return html;
}
async function ensurePersonPhotos(m){
  const split = str => String(str || "").split(/[،,]/).map(x => x.trim()).filter(Boolean);
  const names = [...split(m.director), ...split(m.actors)].filter(Boolean);
  const need = names.filter(n => !((photos||{})[normName(n)]));
  if (!need.length){ return; }
  const k = typeof tmKey === "function" ? tmKey() : "";
  if (k && m.title){
    try{
      let id = m.tmdbId;
      const type = isSeries(m) ? "tv" : "movie";
      if (!id){
        const yr = m.year ? (isSeries(m) ? `&first_air_date_year=${m.year}` : `&year=${m.year}`) : "";
        const sr = await shotsGet(`${TM}/search/${type}?api_key=${k}&query=${encodeURIComponent(m.title)}${yr}`);
        id = sr?.results?.[0]?.id;
        if (id) m.tmdbId = id;
      }
      if (id){
        const cr = await shotsGet(`${TM}/${type}/${id}/credits?api_key=${k}`);
        const people = [...(cr?.cast||[]), ...(cr?.crew||[]).filter(x => /director/i.test(x.job||""))];
        people.forEach(p => {
          if (!p.profile_path || !p.name) return;
          const kk = normName(p.name);
          if (!photos[kk]) photos[kk] = TMI + "w185" + p.profile_path;
        });
      }
    }catch{}
  }
  for (const name of need){
    const kk = normName(name);
    if (photos[kk]) continue;
    try{
      const j = await shotsGet(`https://en.wikipedia.org/w/api.php?origin=*&format=json&action=query&list=search&srlimit=1&srsearch=${encodeURIComponent(name)}`, 6000);
      const ti = j?.query?.search?.[0]?.title; if (!ti) continue;
      const p = await shotsGet(`https://en.wikipedia.org/w/api.php?origin=*&format=json&action=query&prop=pageimages&piprop=thumbnail&pithumbsize=240&titles=${encodeURIComponent(ti)}`, 6000);
      const pg = Object.values(p?.query?.pages||{})[0];
      const src = pg?.thumbnail?.source;
      if (src) photos[kk] = String(src).replace(/^http:/,"https:");
    }catch{}
  }
  try{ localStorage.setItem(KEY+":photos", JSON.stringify(photos)); }catch{}
  if ($("modal")?.classList.contains("open") && Number(detailId) === m.id){
    try{
      const el = $("d-people"); if (!el) return;
      // فقط ردیف‌های بازیگر/کارگردان را با نسخهٔ عکس‌دار عوض کن
      const rows = el.querySelectorAll(".cineva-person-group");
      const html = personChipsHTML(m);
      if (rows.length && html){
        const tmp = document.createElement("div"); tmp.innerHTML = html;
        const newRows = tmp.querySelectorAll(".cineva-person-group");
        rows.forEach((r,i) => { if (newRows[i]) r.replaceWith(newRows[i]); });
      } else if (html){
        el.insertAdjacentHTML("afterbegin", html);
      }
    }catch{}
  }
}

function archiveMembershipHTML(m){
  const names = new Set();
  (typeof allArchiveNames === "function" ? allArchiveNames() : []).forEach(name => {
    if (typeof collectionHasItem === "function" && collectionHasItem(name, m)) names.add(name);
  });
  if (m.collection && !meta.deletedArchives?.[cleanArchiveName(m.collection)]) names.add(m.collection);
  const list = [...names].filter(Boolean).sort((a,b)=>a.localeCompare(b,"fa"));
  if (!list.length) return "";
  return `<div class="note archive-membership-note" style="margin-top:10px"><b>🗂 آرشیوهای این عنوان</b><div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">${list.map(name=>`<button type="button" class="chip archive-name-link" data-open-archive-name="${esc(name)}" style="cursor:pointer">${esc(name)} ↗</button>`).join("")}</div></div>`;
}
function normalizeCinevaMediaUrl(value){
  const raw=String(value||"").trim(); if(!raw)return "";
  try{const url=new URL(raw);return ["http:","https:"].includes(url.protocol)&&url.hostname?url.href:"";}catch{return "";}
}
function mediaActionOptionsHTML(m){
  const online=normalizeCinevaMediaUrl(m.onlineUrl), download=normalizeCinevaMediaUrl(m.downloadUrl);
  const links=[];
  if(online)links.push(`<a class="cineva-media-link play" href="${esc(online)}" target="_blank" rel="noopener noreferrer">پخش آنلاین</a>`);
  if(download)links.push(`<a class="cineva-media-link download" href="${esc(download)}" target="_blank" rel="noopener noreferrer">دانلود</a>`);
  if(!links.length)return `<section class="cineva-movie-actions cineva-media-links" aria-label="پیوندهای پخش و دانلود"><span class="cineva-media-links-empty">برای این اثر هنوز پیوندی ثبت نشده است.</span><button type="button" class="cineva-media-link-edit" data-edit-media-links>ثبت پیوند</button></section>`;
  return `<nav class="cineva-movie-actions cineva-media-links" aria-label="پیوندهای پخش و دانلود">${links.join("")}</nav>`;
}
function openEpisodePage(mediaId,season,episode){
  const m=data.find(x=>x.id===Number(mediaId)); if(!m||!isSeries(m))return;
  const sn=Number(season)||1, ep=Number(episode)||1;
  let page=document.getElementById("cinevaEpisodePage241");
  if(!page){page=document.createElement("section");page.id="cinevaEpisodePage241";page.className="cineva-episode-page";page.setAttribute("role","dialog");page.setAttribute("aria-modal","true");page.setAttribute("aria-label","صفحه اختصاصی قسمت");document.body.appendChild(page);}
  const poster=m.poster?`background-image:url("${esc(imgSrc(m.poster))}")`:"";
  const watched=episodeDone(m,sn,ep);
  const episodeTitle=(m.episodeTitles&&((m.episodeTitles[`${sn}x${ep}`])||(m.episodeTitles[sn]&&m.episodeTitles[sn][ep])))||`قسمت ${ep}`;
  page.innerHTML=`<div class="cineva-episode-page-backdrop" style="${poster}"></div><div class="cineva-episode-page-shell"><header class="cineva-episode-page-head"><button type="button" data-episode-back>← بازگشت به سریال</button><span>CINÉVA · EPISODE</span></header><section class="cineva-episode-player-placeholder"><div class="cineva-player-orbit"><span>▶</span></div><small>پخش‌کننده CINÉVA</small><b>منبع پخش هنوز تنظیم نشده</b><p>این بخش آماده اتصال به لینک پخش آنلاین است.</p></section><div class="cineva-episode-page-info"><span class="cineva-detail-kicker">${esc(m.titleFa||m.title||"")}</span><h2>${esc(episodeTitle)}</h2><p>فصل ${sn.toLocaleString("fa-IR")} · قسمت ${ep.toLocaleString("fa-IR")}</p><div class="cineva-episode-page-actions"><button type="button" data-cineva-action="online">پخش آنلاین</button><button type="button" data-cineva-action="download">دانلود</button></div><button type="button" class="cineva-mark-episode ${watched?"done":""}" data-page-episode-seen="${m.id}" data-season="${sn}" data-episode="${ep}">${watched?"✓ این قسمت تماشا شده":"ثبت به‌عنوان تماشا شده"}</button></div></div>`;
  page.classList.add("is-open"); document.body.classList.add("cineva-episode-page-open"); page.querySelector("[data-episode-back]")?.focus({preventScroll:true});
}
function closeEpisodePage(){const page=document.getElementById("cinevaEpisodePage241");if(page){page.classList.remove("is-open");document.body.classList.remove("cineva-episode-page-open");}}
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&document.getElementById("cinevaEpisodePage241")?.classList.contains("is-open")){closeEpisodePage();e.stopPropagation();}},true);

/* CINÉVA 272 — bounded four-card recycling pool. */
const cinevaPileStates=new WeakMap();
const CINEVA_PILE_POOL_SIZE=4;
const CINEVA_PILE_PRELOAD_SIZE=2;
let cinevaPileActiveDrag=null;

function cinevaPileLayout(count,cycle){
  const value=n=>{const x=Math.sin((n+1)*127.1+(cycle+1)*311.7)*43758.5453;return x-Math.floor(x);};
  return Array.from({length:count},(_,i)=>({x:(value(i*3+1)-.5)*16,y:(value(i*3+2)-.5)*16,rot:(value(i*3+3)-.5)*7}));
}
function cinevaPileSetImageMeta(img,index){
  img.alt='شات '+(index+1).toLocaleString('fa-IR');
  img.draggable=false;
  img.decoding='async';
  img.loading='eager';
  img.dataset.shotIndex=String(index);
}
function cinevaPileCreateImage(state,index,priority='low'){
  const img=new Image();
  cinevaPileSetImageMeta(img,index);
  img.fetchPriority=priority;
  const src=imgSrc(state.items[index]);
  if(src)img.src=src;
  return img;
}
function cinevaPileCacheCycleStartImage(state,card){
  const img=card?.querySelector('img');
  if(!img)return;
  const index=Number(img.dataset.shotIndex);
  if(Number.isInteger(index)&&index>=0&&index<state.cards.length&&!state.cycleStartImages.has(index)){
    state.cycleStartImages.set(index,img);
    img.remove();
  }
}
function cinevaPileAssignImage(state,card,index){
  cinevaPileCacheCycleStartImage(state,card);
  let img=state.cycleStartImages.get(index);
  if(img)state.cycleStartImages.delete(index);
  if(!img){
    const queued=state.preloadQueue.get(index);
    if(queued){img=queued.img;state.preloadQueue.delete(index);}
  }
  if(!img)img=cinevaPileCreateImage(state,index,index===state.index?'high':'low');
  cinevaPileSetImageMeta(img,index);
  card.replaceChildren(img);
  card.dataset.pileIndex=String(index);
}
function cinevaPileClearPreloads(state,keep=[]){
  const allowed=new Set(keep);
  for(const [index,entry] of state.preloadQueue){
    if(allowed.has(index))continue;
    entry.img.removeAttribute('src');
    state.preloadQueue.delete(index);
  }
}
function cinevaPilePreloadWindow(state){
  if(!state?.cards?.length)return;
  const first=state.index+state.cards.length;
  const wanted=[];
  for(let offset=0;offset<CINEVA_PILE_PRELOAD_SIZE;offset++){
    const index=first+offset;
    if(index<state.items.length)wanted.push(index);
  }
  cinevaPileClearPreloads(state,wanted);
  for(const index of wanted){
    if(state.preloadQueue.has(index)||state.cycleStartImages.has(index))continue;
    const img=cinevaPileCreateImage(state,index,'low');
    const entry={img,ready:false};
    state.preloadQueue.set(index,entry);
    if(img.complete&&img.naturalWidth)entry.ready=true;
    if(typeof img.decode==='function'){
      img.decode().then(()=>{entry.ready=true;}).catch(()=>{});
    }else{
      img.addEventListener('load',()=>{entry.ready=true;},{once:true});
    }
  }
}
function cinevaPileBuild(host,state){
  const layer=host.querySelector('[data-pile-cards]');
  if(!layer)return false;
  const frag=document.createDocumentFragment();
  state.cards=[];
  const count=Math.min(CINEVA_PILE_POOL_SIZE,state.items.length);
  for(let index=0;index<count;index++){
    const card=document.createElement('div');
    card.className='cineva-pile-card';
    const img=cinevaPileCreateImage(state,index,index===0?'high':'low');
    card.appendChild(img);
    state.cards.push(card);
    frag.appendChild(card);
  }
  layer.replaceChildren(frag);
  state.layout=cinevaPileLayout(state.cards.length,state.cycle);
  cinevaPileRender(host,state);
  cinevaPilePreloadWindow(state);
  return true;
}
function cinevaPilePrime(root){
  const host=root?.matches?.('.cineva-shot-stack')?root:root?.querySelector?.('.cineva-shot-stack');
  if(!host||!host.querySelector('.cineva-stack-data'))return null;
  let state=cinevaPileStates.get(host);
  if(state)return state;
  try{
    const parsed=JSON.parse(host.querySelector('.cineva-stack-data').textContent||'[]');
    state={items:dedupeShotList(parsed),index:0,cycle:0,busy:false,drag:null,layout:[],cards:[],cycleStartImages:new Map(),preloadQueue:new Map(),suppressClickUntil:0};
  }catch{return null;}
  if(!state.items.length)return null;
  cinevaPileStates.set(host,state);
  return cinevaPileBuild(host,state)?state:null;
}
function cinevaPileRender(host,state){
  if(!host?.isConnected||!state.cards?.length)return;
  const count=state.items.length;
  state.cards.forEach((card,slot)=>{
    const itemIndex=state.index+slot;
    const valid=itemIndex<count;
    const layout=state.layout[slot]||{x:0,y:0,rot:0};
    card.dataset.pileSlot=String(slot);
    card.style.setProperty('--pile-depth',String(state.cards.length-slot-1));
    card.style.setProperty('--pile-x',layout.x.toFixed(2)+'px');
    card.style.setProperty('--pile-y',layout.y.toFixed(2)+'px');
    card.style.setProperty('--pile-rot',layout.rot.toFixed(2)+'deg');
    card.style.zIndex=String(slot===0?10000:state.cards.length-slot+1);
    card.classList.remove('is-dragging','is-leaving','is-dropping','is-settled');
    card.style.transform='';
    card.style.opacity='';
    if(valid){
      card.hidden=false;
      card.classList.remove('is-consumed');
      if(Number(card.dataset.pileIndex)!==itemIndex)card.dataset.pileIndex=String(itemIndex);
      if(slot===0)card.classList.add('is-top');
      else card.classList.remove('is-top');
    }else{
      card.hidden=true;
      card.dataset.pileIndex='';
      card.classList.remove('is-top');
      card.classList.add('is-consumed');
    }
  });
  const label=host.querySelector('[data-stack-count]');
  if(label)label.textContent=count.toLocaleString('fa-IR')+' عکس';
}
function cinevaPileResetCycle(host,state){
  if(!host?.isConnected||!state.cards?.length)return;
  state.index=0;
  state.layout=cinevaPileLayout(state.cards.length,state.cycle);
  cinevaPileClearPreloads(state,[]);
  state.cards.forEach((card,slot)=>{
    let img=state.cycleStartImages.get(slot);
    if(img)state.cycleStartImages.delete(slot);
    if(!img)img=cinevaPileCreateImage(state,slot,slot===0?'high':'low');
    cinevaPileSetImageMeta(img,slot);
    card.replaceChildren(img);
    card.dataset.pileIndex=String(slot);
    card.hidden=false;
    const layout=state.layout[slot]||{x:0,y:0,rot:0};
    card.style.setProperty('--pile-depth',String(state.cards.length-slot-1));
    card.style.setProperty('--pile-x',layout.x.toFixed(2)+'px');
    card.style.setProperty('--pile-y',layout.y.toFixed(2)+'px');
    card.style.setProperty('--pile-rot',layout.rot.toFixed(2)+'deg');
    card.style.zIndex=String(slot===0?10000:state.cards.length-slot+1);
    card.style.transform='';
    card.style.opacity='';
    card.classList.remove('is-consumed','is-leaving','is-dragging','is-settled','is-recycling');
    card.classList.toggle('is-top',slot===0);
    const seed=slot+state.cycle*97;
    const spread=(n,scale)=>{const v=Math.sin((n+1)*91.7+seed*17.3)*43758.5453;return (v-Math.floor(v))*scale;};
    card.style.setProperty('--drop-x',(spread(slot+1,92)-46).toFixed(2)+'px');
    card.style.setProperty('--drop-y',(spread(slot+2,108)-54).toFixed(2)+'px');
    card.style.setProperty('--drop-rot',(spread(slot+3,38)-19).toFixed(2)+'deg');
    card.classList.add('is-dropping');
  });
  const label=host.querySelector('[data-stack-count]');
  if(label)label.textContent=state.items.length.toLocaleString('fa-IR')+' عکس';
  cinevaPilePreloadWindow(state);
  window.requestAnimationFrame(()=>window.requestAnimationFrame(()=>{
    if(!host.isConnected)return;
    state.cards.forEach(card=>card.classList.add('is-settled'));
  }));
}
function cinevaPileAdvance(host,state,direction){
  const drag=state.drag;
  if(!drag||state.busy)return;
  state.busy=true;
  const card=drag.card;
  if(drag.raf)window.cancelAnimationFrame(drag.raf);
  card.classList.remove('is-dragging');
  card.classList.add('is-leaving');
  card.style.zIndex='100000';
  const distance=(direction||1)*Math.max(window.innerWidth||360,320);
  card.style.transform='translate3d('+distance+'px,'+(drag.y*.2)+'px,0) rotate('+((direction||1)*13)+'deg)';
  card.style.opacity='0';
  let finished=false,timer=0;
  const finish=()=>{
    if(finished)return;
    finished=true;
    window.clearTimeout(timer);
    card.removeEventListener('transitionend',onTransitionEnd);
    if(!host.isConnected){state.drag=null;state.busy=false;return;}
    cinevaPileCacheCycleStartImage(state,card);
    state.index++;
    state.drag=null;
    state.cards.shift();
    state.cards.push(card);
    card.classList.add('is-recycling');
    if(state.index>=state.items.length){
      state.cycle++;
      cinevaPileResetCycle(host,state);
      const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      window.setTimeout(()=>{
        if(!host.isConnected)return;
        state.cards.forEach(node=>node.classList.remove('is-dropping','is-settled'));
        state.busy=false;
      },reduced?40:720);
    }else{
      const nextIndex=state.index+state.cards.length-1;
      if(nextIndex<state.items.length)cinevaPileAssignImage(state,card,nextIndex);
      else card.replaceChildren();
      cinevaPileRender(host,state);
      cinevaPilePreloadWindow(state);
      window.requestAnimationFrame(()=>window.requestAnimationFrame(()=>{if(card.isConnected)card.classList.remove('is-recycling');}));
      state.busy=false;
    }
  };
  const onTransitionEnd=e=>{
    if(e.target===card&&(e.propertyName==='transform'||e.propertyName==='opacity'))finish();
  };
  card.addEventListener('transitionend',onTransitionEnd);
  const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  timer=window.setTimeout(finish,reduced?40:340);
}
function cinevaPileRestore(state){
  const drag=state?.drag;
  if(!drag)return;
  if(drag.raf)window.cancelAnimationFrame(drag.raf);
  drag.card.classList.remove('is-dragging');
  drag.card.style.transform='';
  drag.card.style.opacity='';
  state.drag=null;
}
document.addEventListener('pointerdown',e=>{
  if(cinevaPileActiveDrag)return;
  const card=e.target?.closest?.('.cineva-pile-card.is-top');
  if(!card)return;
  const host=card.closest('.cineva-shot-stack');
  if(!host)return;
  const state=cinevaPilePrime(host);
  if(!state||state.busy)return;
  if(e.pointerType==='mouse'&&e.button!==0)return;
  state.drag={card,pointerId:e.pointerId,startX:e.clientX,startY:e.clientY,x:0,y:0,axis:null,raf:0};
  cinevaPileActiveDrag={host,state,card,pointerId:e.pointerId};
  card.classList.add('is-dragging');
  try{card.setPointerCapture(e.pointerId);}catch{}
},{passive:true});
document.addEventListener('pointermove',e=>{
  const active=cinevaPileActiveDrag;
  if(!active||active.pointerId!==e.pointerId)return;
  const {host,state,card}=active,drag=state.drag;
  if(!drag)return;
  if(!host.isConnected){cinevaPileActiveDrag=null;cinevaPileRestore(state);return;}
  const dx=e.clientX-drag.startX,dy=e.clientY-drag.startY;
  if(!drag.axis&&Math.max(Math.abs(dx),Math.abs(dy))>5)drag.axis=Math.abs(dx)>Math.abs(dy)*1.12?'x':'y';
  if(drag.axis!=='x')return;
  e.preventDefault();
  drag.x=dx;drag.y=dy;
  if(drag.raf)return;
  drag.raf=window.requestAnimationFrame(()=>{
    drag.raf=0;
    if(state.drag!==drag||!host.isConnected)return;
    const opacity=Math.max(.16,1-Math.abs(drag.x)/Math.max((host.clientWidth||300)*1.1,260));
    card.style.transform='translate3d('+drag.x+'px,'+(drag.y*.16)+'px,0) rotate('+(drag.x*.04)+'deg)';
    card.style.opacity=String(opacity);
  });
},{passive:false});
function cinevaPilePointerEnd(e,cancelled=false){
  const active=cinevaPileActiveDrag;
  if(!active||active.pointerId!==e.pointerId)return;
  cinevaPileActiveDrag=null;
  const {host,state}=active,drag=state.drag;
  if(!drag)return;
  if(!host.isConnected||cancelled){cinevaPileRestore(state);return;}
  if(drag.axis==='x'&&Math.abs(drag.x)>5)state.suppressClickUntil=performance.now()+400;
  if(drag.axis==='x'&&Math.abs(drag.x)>=Math.max(76,(host.clientWidth||300)*.24))cinevaPileAdvance(host,state,drag.x<0?-1:1);
  else cinevaPileRestore(state);
}
document.addEventListener('pointerup',e=>cinevaPilePointerEnd(e,false),{passive:true});
document.addEventListener('pointercancel',e=>cinevaPilePointerEnd(e,true),{passive:true});

function closeEpisodeActionCard(card){
 if(!card)return;
 const oldTimer=episodeActionCloseTimers.get(card);
 if(oldTimer)window.clearTimeout(oldTimer);
 card.classList.remove("actions-open");
 card.classList.add("actions-closing");
 card.querySelector(".episode-float-actions")?.setAttribute("aria-hidden","true");
 if(activeEpisodeActionCard===card)activeEpisodeActionCard=null;
 const timer=window.setTimeout(()=>{
  card.classList.remove("actions-closing");
  episodeActionCloseTimers.delete(card);
 },220);
 episodeActionCloseTimers.set(card,timer);
}
function closeEpisodeActionCards(except=null){
 const card=activeEpisodeActionCard;
 if(card&&card!==except)closeEpisodeActionCard(card);
}
document.addEventListener("click",e=>{
 const seasonSelect=e.target.closest('[data-season-select]');
 if(seasonSelect){
  const layout=seasonSelect.closest('[data-season-layout]');const id=Number(layout?.dataset.seasonLayout);const m=data.find(x=>x.id===id);if(!layout||!m)return;
  layout.querySelectorAll('[data-season-select]').forEach(b=>{const active=b===seasonSelect;b.classList.toggle('is-active',active);b.setAttribute('aria-pressed',String(active));});
  const display=layout.querySelector('[data-season-display]');const sn=Number(seasonSelect.dataset.seasonSelect);if(display){display.dataset.seasonDisplay=String(sn);display.innerHTML=seasonEpisodePanelHTML(m,sn);}
  return;
 }
 const episodeCard=e.target.closest("[data-episode-card]");
 if(episodeCard&&!e.target.closest("[data-cineva-action]")&&!e.target.closest("[data-ep-toggle]")){
  const was=episodeCard.classList.contains("actions-open");
  closeEpisodeActionCards(episodeCard);
  if(was){closeEpisodeActionCard(episodeCard);}
  else{
   const closeTimer=episodeActionCloseTimers.get(episodeCard);
   if(closeTimer)window.clearTimeout(closeTimer);
   episodeActionCloseTimers.delete(episodeCard);
   episodeCard.classList.remove("actions-closing");
   episodeCard.classList.add("actions-open");
   episodeCard.querySelector(".episode-float-actions")?.setAttribute("aria-hidden","false");
   activeEpisodeActionCard=episodeCard;
  }
  return;
 }
 if(!e.target.closest("[data-episode-card]"))closeEpisodeActionCards();
 const action=e.target.closest("[data-cineva-action]");
 if(action){e.preventDefault();const kind=action.dataset.cinevaAction,mediaId=Number(action.dataset.episodePlay||action.dataset.episodeDownload||detailId),season=Number(action.dataset.season||1),episode=Number(action.dataset.episode||1),m=data.find(x=>x.id===mediaId),episodeLinks=m?.episodeLinks?.[season+"x"+episode]||{},raw=episodeLinks[kind]||(kind==="online"?m?.onlineUrl:m?.downloadUrl),url=normalizeCinevaMediaUrl(raw);if(url){window.open(url,"_blank","noopener,noreferrer");}else{toast(kind==="online"?"لینک پخش آنلاین برای این قسمت ثبت نشده است":"لینک دانلود برای این قسمت ثبت نشده است");}return;}
 if(e.target.closest(".cineva-action-close")||e.target.id==="cinevaActionOverlay"){const o=document.getElementById("cinevaActionOverlay");o?.classList.remove("is-open");o?.setAttribute("aria-hidden","true");return;}
 const pileCard=e.target.closest('.cineva-pile-card.is-top');if(pileCard){const pile=pileCard.closest('.cineva-shot-stack'),owner=data.find(x=>x.id===Number(pile?.dataset.stackOwner)),state=pile?cinevaPileStates.get(pile):null;if(owner&&!state?.busy&&!pileCard.classList.contains('is-leaving')){const list=state?.items||dedupeShotList(owner.shots||[]);if(list.length)openShot(list,Number(pileCard.dataset.pileIndex)||0,owner.id);}return;}
});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){const o=document.getElementById("cinevaActionOverlay");if(o?.classList.contains("is-open")){o.classList.remove("is-open");o.setAttribute("aria-hidden","true");}}});

const CINEVA_DETAIL_EPISODES_PER_CHUNK=80;
function cinevaEnsureEpisodeMapInChunks(m,token,onDone){
  if(!isSeries(m)){onDone?.();return;}
  const base=m.watchedEpisodes&&typeof m.watchedEpisodes==="object"?m.watchedEpisodes:{};
  const pending=Object.create(null),counts=seasonCounts(m);
  let seasonIndex=0,episode=1,changed=false;
  const isCurrent=()=>token===window.__cinevaDetailRenderToken && Number(detailId)===Number(m.id) && $("modal")?.classList.contains("open");
  const schedule=callback=>{
    if(typeof window.requestIdleCallback==="function") window.requestIdleCallback(callback,{timeout:180});
    else window.setTimeout(callback,24);
  };
  const step=()=>{
    if(!isCurrent()) return;
    let budget=CINEVA_DETAIL_EPISODES_PER_CHUNK;
    while(seasonIndex<counts.length && budget>0){
      const season=counts[seasonIndex];
      const seasonNumber=Number(season.season);
      const total=Math.max(0,Number(season.episodes)||0);
      if(episode>total){seasonIndex++;episode=1;continue;}
      const currentEpisode=episode++;
      const key=epKey(seasonNumber,currentEpisode);
      if(base[key]===undefined){
        pending[key]=m.status==="watched" || seasonNumber<Number(m.season||1) || (seasonNumber===Number(m.season||1) && currentEpisode<Number(m.episode||1));
        changed=true;
      }
      budget--;
    }
    if(seasonIndex<counts.length){schedule(step);return;}
    Object.assign(base,pending);
    m.watchedEpisodes=base;
    if(changed) invalidateWatchedEpisodeCount(m);
    if(isCurrent()) onDone?.();
  };
  step();
}
function cinevaDetailRenderNow(m, st, token){
  if (token !== window.__cinevaDetailRenderToken || Number(detailId) !== Number(m.id)) return;
  const isCurrent=()=>token===window.__cinevaDetailRenderToken && Number(detailId)===Number(m.id) && $("modal")?.classList.contains("open");
  const tasks=[
    () => {
      $("d-tags").innerHTML = `<span class="tag ${st.cls}">${st.label}</span>` +
        (progressOf(m) > 0 ? `<span class="chip">${progressOf(m)}٪</span>` : "") +
        genresOf(m).map(g => `<span class="chip">${esc(g)}</span>`).join("") +
        (m.collection ? `<span class="chip">${esc(m.collection)}</span>` : "") +
        [...new Set(m.tags||[])].filter(t => !genresOf(m).includes(t)).slice(0,10).map(t => `<span class="chip" style="font-size:.72rem;padding:3px 10px;opacity:.8">#${esc(t)}</span>`).join("");
      const relatedList = Array.isArray(m.related) ? m.related : (m.related ? String(m.related).split(/[،,]/).map(x=>x.trim()).filter(Boolean) : []);
      $("d-related").innerHTML = `<button type="button" class="btn btn-ghost btn-mini" data-archive-discover-item="${m.id}">کشف مجموعه و آثار وابسته</button>` + (relatedList.length
        ? `<span class="chip" style="cursor:default;opacity:.9">🔗 مرتبط با</span>` + relatedList.map(title => {
            const hit = data.find(x => x.id !== m.id && (normName(x.title) === normName(title) || (x.titleFa && normName(x.titleFa) === normName(title))));
            return hit
              ? `<span class="chip" data-open-detail="${hit.id}">${esc(hit.titleFa || hit.title)}</span>`
              : `<span class="chip" style="cursor:default">${esc(title)}</span>`;
          }).join("")
        : "");
    },
    () => {
      $("d-people").innerHTML =
        personChipsHTML(m) +
        ((() => { const dates = typeof watchDatesOf === "function" ? watchDatesOf(m) : (m.rewatch||[]); const n = typeof watchCountOf === "function" ? watchCountOf(m) : dates.length; return n ? `<span class="chip">تعداد تماشا: ${n.toLocaleString("fa-IR")}${dates.length ? " · " + esc(dates.join("، ")) : ""}</span>` : ""; })()) +
        (m.date ? `<span class="chip">📅 ${esc(m.date)}${m.withWhom?" با "+esc(m.withWhom):""}</span>` : "") +
        (m.awards ? `<div class="note" style="margin-top:10px"><b>🏆 جوایز و افتخارات</b><div>${esc(m.awards)}</div></div>` : "") +
        (m.imdbRank ? `<span class="chip">⭐ رتبه IMDb Top 250: ${esc(m.imdbRank)}</span>` : "") +
        (archiveMembershipHTML(m));
      if($("d-people")) $("d-people").innerHTML = `<details class="cineva-accordion cineva-people-accordion"><summary><span class="cineva-summary-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 5a3 3 0 0 1 0 6m2 3c2 .8 3 2.5 3 5"/></svg></span><span>کارگردان و بازیگران</span><svg class="cineva-chevron" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg></summary><div class="cineva-accordion-content">${$("d-people").innerHTML}</div></details>`;
      try{ ensurePersonPhotos(m); }catch{}
    },
    () => {
      $("d-resume").innerHTML = resumeHTML(m);
      if($("d-media-actions")) { $("d-media-actions").innerHTML = mediaActionOptionsHTML(m); $("d-media-actions").style.display=""; }
      similarInit(m);
    },
    () => {
      $("d-shots").innerHTML = shotsHTML(m);
      cinevaPilePrime($("d-shots"));
    },
    () => {
      $("d-eps").innerHTML = isSeries(m) ? `<div class="note">${m.status === "watching" ? `الان این‌جایی: فصل <b>${m.season||1}</b> قسمت <b>${m.episode||1}</b> • ` : ""}${m.totalSeasons ? `فصل‌های موجود: <b>${m.totalSeasons}</b> • ` : ""}${m.totalEpisodes ? `قسمت‌های منتشرشده/ثبت‌شده: <b>${m.totalEpisodes}</b> • ` : ""}${m.nextAir ? `قسمت بعدی: <b>${esc(m.nextAir)}</b>${m.nextAirName?` — ${esc(m.nextAirName)}`:""}${m.nextAirSeason?` (فصل ${m.nextAirSeason}، قسمت ${m.nextAirEpisode})`: ""}` : `تاریخ قسمت بعد هنوز اعلام/دریافت نشده`}</div>` : "";
      if(isSeries(m)){
        cinevaEnsureEpisodeMapInChunks(m,token,()=>{
          if(!isCurrent()) return;
          m.progress = seriesProgress(m);
          $("d-eps").insertAdjacentHTML("beforeend",episodeTrackerHTML(m));
        });
      }
    },
    () => {
      $("d-note").innerHTML =
        (m.quote ? `<div class="field"><label>نقل‌قول</label><small>« ${esc(m.quote)} »</small></div>` : "") +
        (m.note ? `<div class="field"><label>یادداشت</label><small>${esc(m.note)}</small></div>` : "");
    }
  ];
  while(isCurrent() && tasks.length){
    const task=tasks.shift();
    try{ task(); }catch(error){ console.warn("detail section render",error); }
  }
}
function openDetail(id){
  /* خروج تمیز از قاب آرشیو قبل از نمایش جزئیات یک عنوان */
  if (window.__cinevaInlineToolPages?.activePage === "modal" && window.__collMode === "hub"){
    window.__cinevaInlineToolPages.close();
    window.__collMode = "";
    $("modal")?.classList.remove("cineva-archive-hub-mode");
  }
  setArchiveChrome(false);
  const m = data.find(x => x.id === Number(id));
  if (!m) return;
  const token=(Number(window.__cinevaDetailRenderToken)||0)+1;
  window.__cinevaDetailRenderToken=token;
  detailId = id;
  const st = STATUS[m.status];
  paintPoster($("d-poster"), m, data.indexOf(m), false);
  detailCover(m);
  const detailBox=$("modal")?.querySelector(".box.detail");
  if(detailBox) detailBox.style.setProperty("--cineva-detail-backdrop",m.poster?`url("${String(imgSrc(m.poster)).replace(/"/g,"%22")}")`:"none");
  $("d-title").innerHTML = ttl(m);
  if ($("d-kicker")) $("d-kicker").innerHTML = `<span class="k-pill ${st.cls}">${st.icon} ${st.label}</span>` +
    (isSeries(m) ? `<span class="k-pill muted">سریال</span>` : `<span class="k-pill muted">فیلم</span>`) +
    (m.fav ? `<span class="k-pill fav">محبوب</span>` : "");
  $("d-meta").innerHTML =
    (m.year || m.releaseDate ? `<span class="m-chip">${esc(yearWithJalali(m))}</span>` : "") +
    (m.country ? `<span class="m-chip">${esc(m.country)}</span>` : "") +
    (m.runtime ? `<span class="m-chip">${esc(m.runtime)} دقیقه</span>` : "") +
    (m.myRate ? `<span class="m-chip mine">امتیاز من ${esc(m.myRate)}</span>` : "");
  const rateBox = $("d-rate-box") || (() => {
    const el = document.createElement("div"); el.id = "d-rate-box"; el.className = "d-rate-box";
    const meta = $("d-meta"); if (meta && meta.parentNode) meta.parentNode.insertBefore(el, meta.nextSibling);
    return el;
  })();
  if (rateBox){
    rateBox.style.display = "";
    rateBox.innerHTML = m.rate ? `<span class="d-rate-val">★ ${esc(String(m.rate))}</span>` : "";
    rateBox.style.display=m.rate?"":"none";
  }
  $("d-desc").textContent = m.desc || "";
  /* Section content is committed in one synchronous pass below; never expose an empty intermediate state. */
  if($("d-media-actions")) $("d-media-actions").style.display=isSeries(m)?"none":"";
  $("d-next").style.display = (isSeries(m) && m.status === "watching") ? "block" : "none";
  $("d-edit").style.display = $("d-del").style.display = $("d-fav").style.display = "block";
  if($("d-refresh")) $("d-refresh").style.display = "block";
  if($("d-cine")) $("d-cine").style.display = isSeries(m) ? "none" : "flex";
  const detailDock=$("d-edit")?.closest(".detail-dock");
  if(detailDock){const main=detailDock.querySelector(".dock-main"),tools=detailDock.querySelector(".dock-tools");if(main)main.style.gridTemplateColumns=isSeries(m)?"repeat(3,minmax(0,1fr))":"repeat(2,minmax(0,1fr))";if(tools)tools.style.gridTemplateColumns=isSeries(m)?"repeat(2,minmax(0,1fr))":"repeat(3,minmax(0,1fr))";}
  $("d-fav").innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 8.8c0 5-8.2 9.8-8.2 9.8S3.8 13.8 3.8 8.8a4.5 4.5 0 0 1 8.2-2.6 4.5 4.5 0 0 1 8.2 2.6Z"/></svg><span>علاقه‌مندی</span>';
  $("d-fav").classList.toggle("is-favorite",!!m.fav);
  $("d-fav").title = m.fav ? "حذف از محبوب‌ها" : "افزودن به محبوب‌ها";
  $("d-fav").setAttribute("aria-label", $("d-fav").title);
  $("modal").classList.add("open");
  location.hash = "movie/" + id;
  cinevaDetailRenderNow(m,st,token);
}
$("d-close").onclick = (e) => { try{e&&e.preventDefault();}catch{} smartCloseOneStep(); };
$("modal").onclick = e => { if (e.target.id === "modal") $("d-close").onclick(); };

async function refreshOneTitle(id){
  const m = data.find(x => x.id === Number(id)); if (!m) return;
  const btn = $("d-refresh");
  if (btn){ btn.disabled = true; btn.classList.add("refreshing"); }
  toast("در حال بروزرسانی این عنوان…");
  try{
    if (isSeries(m)){
      /* همان مسیر تکمیل سریال به‌صورت تکی */
      try{
        let show = null;
        if (m.tvmazeId){
          show = await (await fetch(`https://api.tvmaze.com/shows/${m.tvmazeId}`)).json();
        } else {
          const hits = await (await fetch("https://api.tvmaze.com/search/shows?q="+encodeURIComponent(m.title))).json();
          show = hits.find(x => normName(x.show?.name).toLowerCase()===normName(m.title).toLowerCase())?.show || null;
        }
        if (show){
          const [eps, seasons, castData] = await Promise.all([
            fetch(`https://api.tvmaze.com/shows/${show.id}/episodes`).then(r=>r.ok?r.json():[]).catch(()=>[]),
            fetch(`https://api.tvmaze.com/shows/${show.id}/seasons`).then(r=>r.ok?r.json():[]).catch(()=>[]),
            fetch(`https://api.tvmaze.com/shows/${show.id}/cast`).then(r=>r.ok?r.json():[]).catch(()=>[])
          ]);
          const arr = Array.isArray(eps)?eps:[], seasonArr = Array.isArray(seasons)?seasons:[];
          const counts={}, firstAirBySeason={};
          arr.forEach(ep=>{ const sn=Number(ep.season||0), num=Number(ep.number||0), dt=String(ep.airdate||""); if(sn&&num) counts[sn]=Math.max(counts[sn]||0,num); if(sn&&dt&&(!firstAirBySeason[sn]||dt<firstAirBySeason[sn])) firstAirBySeason[sn]=dt; });
          const dateMap=new Map((m.seasonDates||[]).map(x=>[Number(x.season),String(x.date||"")]));
          seasonArr.forEach(x=>{ const sn=Number(x.number); if(sn&&x.premiereDate) dateMap.set(sn,String(x.premiereDate)); });
          Object.keys(firstAirBySeason).forEach(sn=>{ const n=Number(sn); if(!dateMap.get(n)) dateMap.set(n, firstAirBySeason[sn]); });
          const allSeasonNums=[...new Set([...Object.keys(counts).map(Number), ...seasonArr.map(x=>Number(x.number)), ...dateMap.keys()])].filter(Number.isFinite).sort((a,b)=>a-b);
          m.tvmazeId=show.id;
          m.seasonDates=allSeasonNums.map(sn=>({season:sn,date:dateMap.get(sn)||firstAirBySeason[sn]||""}));
          m.seasonCounts=allSeasonNums.map(sn=>({season:sn,episodes:Number(counts[sn]||0),airDate:dateMap.get(sn)||firstAirBySeason[sn]||""}));
          m.totalSeasons=Math.max(Number(show.seasons||0), allSeasonNums.length, Number(m.totalSeasons||0)) || allSeasonNums.length;
          m.totalEpisodes=arr.length||Number(m.totalEpisodes||0);
          if (!m.totalSeasons && allSeasonNums.length) m.totalSeasons = allSeasonNums.length;
          if (!m.totalEpisodes && arr.length) m.totalEpisodes = arr.length;
          const blank=v=>v==null||String(v).trim()===""||(Array.isArray(v)&&!v.length);
          const mappedGenres=(show.genres||[]).map(g=>TV_GENRE[g]).filter(g=>GENRES.includes(g));
          if(blank(m.genres)&&mappedGenres.length) m.genres=mappedGenres;
          if(blank(m.country)) m.country=CODES[show.network?.country?.code||show.webChannel?.country?.code||""]||show.network?.country?.name||show.webChannel?.country?.name||m.country||"";
          if(blank(m.rate)&&show.rating?.average!=null) m.rate=String(show.rating.average);
          if(blank(m.rate)){
            try{
              const hits=await cinemetaSearch(m.title); const hit=(hits||[])[0];
              if(hit?.id){ const meta=await cinemetaMeta(hit.id); if(meta?.imdbRating) m.rate=String(meta.imdbRating); if(meta?.id&&!m.imdbId) m.imdbId=meta.id; }
            }catch{}
          }
          if(blank(m.poster)) m.poster=show.image?.original||show.image?.medium||m.poster||"";
          if(blank(m.actors)) m.actors=(castData||[]).slice(0,15).map(c=>c.person?.name).filter(Boolean).join("، ");
          if(blank(m.desc)&&show.summary) m.desc=String(show.summary).replace(/<[^>]*>/g,"");
          if(blank(m.year)&&show.premiered) m.year=String(show.premiered).slice(0,4);
          const today=new Date(); today.setHours(0,0,0,0);
          const airedSet=new Set(arr.filter(ep=>ep.airdate&&String(ep.airdate)<isoL(today)).map(ep=>Number(ep.season||0)).filter(Boolean));
          m.latestAiredSeason=[...airedSet].reduce((max,n)=>Math.max(max,n),0)||Math.max(0,Number(m.season)||0);
          const next=arr.filter(ep=>ep.airdate&&new Date(ep.airdate+"T12:00:00")>=today).sort((a,b)=>String(a.airdate).localeCompare(String(b.airdate)))[0];
          if(next){ m.nextAir=next.airdate; m.nextAirStamp=next.airstamp||""; m.nextAirName=next.name||""; m.nextAirSeason=next.season; m.nextAirEpisode=next.number; }
          const seasonNext=seasonArr.map(x=>({number:Number(x.number),premiereDate:x.premiereDate||firstAirBySeason[Number(x.number)]||""})).filter(s=>s.number>m.latestAiredSeason&&s.premiereDate&&new Date(s.premiereDate+"T12:00:00")>=today).sort((a,b)=>String(a.premiereDate).localeCompare(String(b.premiereDate)))[0];
          if(seasonNext){ m.nextSeasonAir=seasonNext.premiereDate; m.nextSeasonNum=Number(seasonNext.number)||0; } else {m.nextSeasonAir="";m.nextSeasonNum=0;}
        }
      }catch(e){ console.warn("series one refresh", e); }
      try{ await localizeNames(m,"en"); }catch{}
      try{ if (!m.shotsEdited) await addShotsFor(m,{force:true,eps:[]}); }catch{}
    } else {
      try{
        await completeMovie(m);
        if (!m.shotsEdited) await addShotsFor(m,{force:true});
      }catch(e){ console.warn("movie one refresh", e); }
    }
    /* تکمیل نهایی فیلدهای خالی از همه منابع */
    try{ await enrichMovieMeta(m,{silent:true,timeout:14000}); }catch{}
    /* توضیح فارسی خودکار؛ نام فارسی فقط با تطبیق مطمئن */
    try{
      const r = await faInfo(m.title, m.year, isSeries(m) ? "series" : "movie");
      if (r && (r.score == null || r.score >= 80)){
        const a = normName(r.enTitle||"").toLowerCase().replace(/[^a-z0-9 ]/g,"");
        const b = normName(m.title).toLowerCase().replace(/[^a-z0-9 ]/g,"");
        const nameOk = !r.enTitle || a === b || a.startsWith(b) || b.startsWith(a) || r.score >= 90;
        if (nameOk && r.descFa && (!m.desc || !/[؀-ۿ]/.test(String(m.desc)))) m.desc = r.descFa;
        if (nameOk && r.titleFa && !m.titleFa) m.titleFa = r.titleFa;
      }
    }catch{}
    try{ await addShotsFor(m,{force:true}); }catch{}
    ensureKindTags(m);
    persist();
    if (Number(detailId)===m.id) openDetail(m.id);
    else render();
    toast("بروزرسانی انجام شد");
  } finally {
    if (btn){ btn.disabled=false; btn.classList.remove("refreshing"); }
  }
}
$("d-refresh") && ($("d-refresh").onclick = () => refreshOneTitle(detailId));

$("d-edit").onclick = () => {
  const btn=$("d-edit"); if(!btn || btn.classList.contains("is-writing")) return;
  const id=detailId, originalMarkup=btn.innerHTML; btn.disabled=true; btn.classList.add("is-writing");
  btn.innerHTML='<svg class="edit-writing-pen" viewBox="0 0 32 32" aria-hidden="true"><path d="m5 25 2.5-7L22 3.5a3.2 3.2 0 0 1 4.5 4.5L12 22.5 5 25Z"/><path d="m18.5 7 6.5 6.5M5 25l7-2.5"/></svg><span class="edit-write-word">ویرایش</span>';
  const delay=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches?100:820;
  window.setTimeout(()=>{btn.innerHTML=originalMarkup;btn.disabled=false;btn.classList.remove("is-writing");if(Number(detailId)===Number(id) && $("modal")?.classList.contains("open"))openEdit(id);},delay);
};
function removeLibraryTitle(id, ask=true){
  const m=data.find(x=>Number(x.id)===Number(id));if(!m)return false;
  if(ask&&!confirm(`«${m.titleFa||m.title}» از لیست فیلم‌ها و سریال‌های شما حذف شود؟`))return false;
  const ident=String(m.tmdbId||m.id), title=m.title||m.titleFa||"";
  data=data.filter(x=>Number(x.id)!==Number(m.id));
  Object.keys(meta.collectionMemberships||{}).forEach(k=>{meta.collectionMemberships[k]=(meta.collectionMemberships[k]||[]).filter(v=>Number(v)!==Number(m.id));});
  Object.keys(meta.manualCollectionExternal||{}).forEach(k=>{meta.manualCollectionExternal[k]=(meta.manualCollectionExternal[k]||[]).filter(p=>String(p.tmdbId||p.id||"")!==ident&&!isSameLibraryTitle(p.title,p.titleFa,p.year,m.title,m.titleFa,m.year));});
  Object.keys(meta.archiveLifecycle||{}).forEach(k=>{const r=meta.archiveLifecycle[k];if(r?.history)r.history.push({action:"library-item-deleted",at:Date.now(),itemId:Number(m.id),title});});
  saveMeta();persist();render();if(Number(detailId)===Number(m.id))closeAll();return true;
}

function closeCinevaDeleteConfirm(){document.getElementById("cineva-delete-confirm")?.remove();}
function showCinevaDeleteConfirm(m){
  closeCinevaDeleteConfirm();
  const title=m.titleFa||m.title||"این اثر";
  const layer=document.createElement("div"); layer.id="cineva-delete-confirm"; layer.className="cineva-delete-confirm";
  layer.innerHTML=`<div class="cineva-delete-card" role="dialog" aria-modal="true" aria-labelledby="cineva-delete-title"><div class="cineva-delete-mark"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4.5h6V7M7 7l.9 13h8.2L17 7M10 10.5v6M14 10.5v6"/></svg></div><h3 id="cineva-delete-title">تأیید پاک کردن</h3><p>آیا مطمئن هستید که می‌خواهید «<b>${esc(title)}</b>» را حذف کنید؟</p><div class="cineva-delete-actions"><button type="button" class="cineva-delete-no" data-delete-no>نه، برگرد</button><button type="button" class="cineva-delete-yes" data-delete-yes>بله، پاک کن</button></div></div>`;
  document.body.appendChild(layer);
  layer.addEventListener("click",e=>{if(e.target===layer||e.target.closest("[data-delete-no]")){closeCinevaDeleteConfirm();return;}if(e.target.closest("[data-delete-yes]")){const yes=layer.querySelector("[data-delete-yes]");if(yes)yes.disabled=true;closeCinevaDeleteConfirm();runCinevaTrashAnimation(m);}});
  const escClose=e=>{if(e.key==="Escape"&&document.getElementById("cineva-delete-confirm")){closeCinevaDeleteConfirm();document.removeEventListener("keydown",escClose,true);}};
  document.addEventListener("keydown",escClose,true);
}
async function runCinevaTrashAnimation(m){
  const title=m.titleFa||m.title||"";
  /* پشتیبان‌گیری هم‌زمان با انیمیشن؛ حذف واقعی تا پایان انیمیشن و ثبت پشتیبان متوقف می‌ماند. */
  const snapshotPromise=Promise.resolve().then(()=>snapSave("قبل از حذف «"+(m.title||m.titleFa)+"»")).catch(err=>{console.warn("snapshot before delete failed",err);});
  const layer=document.createElement("div");layer.className="cineva-trash-animation";layer.setAttribute("aria-hidden","true");
  layer.innerHTML=`<div class="cineva-trash-stage"><div class="cineva-trash-title" dir="rtl"></div><div class="cineva-trash-can"><svg viewBox="0 0 120 132" aria-hidden="true"><g class="trash-lid"><path d="M15 25h90M42 16h36"/></g><path class="trash-body" d="M27 37h66l-6 78H33z"/><path class="trash-rib" d="M48 48v54M72 48v54"/></svg></div><div class="cineva-trash-caption">در حال پاک کردن…</div></div>`;
  document.body.appendChild(layer);
  const line=layer.querySelector(".cineva-trash-title");
  Array.from(title).forEach((ch,i)=>{const s=document.createElement("span");s.className="trash-letter";s.textContent=ch===" "?" ":ch;s.style.setProperty("--letter-index",i);line.appendChild(s);});
  const letters=[...line.querySelectorAll(".trash-letter")],can=layer.querySelector(".cineva-trash-can"),canRect=can.getBoundingClientRect();
  const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const duration=reduced?100:760,stagger=reduced?0:75;
  layer.classList.add("is-open");
  await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
  await Promise.all(letters.map((letter,i)=>{
    const r=letter.getBoundingClientRect(),dx=canRect.left+canRect.width/2-(r.left+r.width/2),dy=canRect.top+canRect.height*.62-(r.top+r.height/2);
    if(typeof letter.animate==="function") return letter.animate([{transform:"translate3d(0,0,0) scale(1)",opacity:1},{transform:`translate3d(${dx*.72}px,${dy*.72}px,0) scale(.72)`,opacity:.25,offset:.72},{transform:`translate3d(${dx}px,${dy}px,0) scale(.18)`,opacity:0}],{duration,easing:"cubic-bezier(.45,0,.75,.35)",delay:i*stagger,fill:"forwards"}).finished.catch(()=>{});
    return new Promise(resolve=>window.setTimeout(()=>{letter.style.transition=`transform ${duration}ms cubic-bezier(.45,0,.75,.35),opacity ${duration}ms ease`;letter.style.transform=`translate3d(${dx}px,${dy}px,0) scale(.18)`;letter.style.opacity="0";window.setTimeout(resolve,duration);},i*stagger));
  }));
  layer.classList.add("is-closing");
  await new Promise(resolve=>window.setTimeout(resolve,reduced?100:620));
  const caption=layer.querySelector(".cineva-trash-caption");if(caption)caption.textContent="در حال نهایی‌سازی حذف…";
  await snapshotPromise;
  layer.remove();
  if(removeLibraryTitle(m.id,false)){history.replaceState(null,"",location.pathname);toast("از آرشیو پاک شد");}
}
$("d-del").onclick=()=>{const m=data.find(x=>Number(x.id)===Number(detailId));if(m)showCinevaDeleteConfirm(m);};
$("d-next").onclick = () => { nextEpisode(detailId); openDetail(detailId); };
$("d-cine").onclick = () => { const m = data.find(x=>x.id===detailId); closeAll(); openCine(m); };

/* ================= انتخاب ژانر چندگانه ================= */
function genrePicker(pickId, chosenId, initial){
  const pick = $(pickId), chosen = $(chosenId);
  let values = [...(initial || [])];
  const paint = () => {
    chosen.innerHTML = values.length
      ? values.map((v,i) => `<span>${esc(v)} <b data-rm="${i}" style="cursor:pointer">✕</b></span>`).join("")
      : `<span style="background:none;color:var(--muted);padding:0">هنوز ژانری انتخاب نشده</span>`;
    pick.innerHTML = GENRES.filter(g => !values.includes(g))
      .map(g => `<button type="button" class="gpick" data-g="${esc(g)}">${esc(g)}</button>`).join("");
  };
  pick.onclick = e => { const b = e.target.closest("[data-g]"); if (b){ values.push(b.dataset.g); paint(); } };
  chosen.onclick = e => { const b = e.target.closest("[data-rm]"); if (b){ values.splice(Number(b.dataset.rm),1); paint(); } };
  paint();
  return { get: () => values, set: v => { values = [...v]; paint(); } };
}
let nGenre, eGenre, tGenre;

/* ---------- لیست نام‌ها (کارگردان/بازیگر): با نوشتن یک اسم، خانه‌ی بعدی خودکار باز می‌شود ---------- */
const splitNames = str => String(str || "").split(/[،,]/).map(x => x.trim()).filter(Boolean);
function nameList(id, placeholder){
  const box = $(id);
  const add = v => {
    const i = document.createElement("input");
    i.value = v || ""; i.placeholder = placeholder; i.style.marginBottom = "8px";
    box.appendChild(i); return i;
  };
  box.addEventListener("input", e => {
    const all = box.querySelectorAll("input");
    if (e.target === all[all.length-1] && e.target.value.trim()) add("");
  });
  box.addEventListener("keydown", e => {
    if (e.key !== "Enter") return;
    e.preventDefault();
    const all = [...box.querySelectorAll("input")], i = all.indexOf(e.target);
    if (all[i+1]) all[i+1].focus();
  });
  box.addEventListener("focusout", () => setTimeout(() => {
    const all = [...box.querySelectorAll("input")];
    all.slice(0, -1).forEach(i => { if (!i.value.trim() && i !== document.activeElement) i.remove(); });
  }, 0));
  const api = {
    set(str){ box.innerHTML = ""; splitNames(str).forEach(add); add(""); },
    get(){ return [...box.querySelectorAll("input")].map(i => i.value.trim()).filter(Boolean).join("، "); }
  };
  api.set("");
  return api;
}
const J = {
  toJ(gy,gm,gd){ const t=[0,31,59,90,120,151,181,212,243,273,304,334]; let jy=(gy>1600)?979:0; gy-=(gy>1600)?1600:621; const g2=(gm>2)?(gy+1):gy;
    let days=(365*gy)+Math.floor((g2+3)/4)-Math.floor((g2+99)/100)+Math.floor((g2+399)/400)-80+gd+t[gm-1];
    jy+=33*Math.floor(days/12053); days%=12053; jy+=4*Math.floor(days/1461); days%=1461;
    if (days>365){ jy+=Math.floor((days-1)/365); days=(days-1)%365; }
    return [jy, days<186 ? 1+Math.floor(days/31) : 7+Math.floor((days-186)/30), 1+(days<186 ? days%31 : (days-186)%30)]; },
  toG(jy,jm,jd){ jy+=1595; let days=-355668+(365*jy)+(Math.floor(jy/33)*8)+Math.floor(((jy%33)+3)/4)+jd+((jm<7)?(jm-1)*31:((jm-7)*30)+186);
    let gy=400*Math.floor(days/146097); days%=146097;
    if (days>36524){ gy+=100*Math.floor(--days/36524); days%=36524; if (days>=365) days++; }
    gy+=4*Math.floor(days/1461); days%=1461; if (days>365){ gy+=Math.floor((days-1)/365); days=(days-1)%365; }
    let gd=days+1; const sa=[0,31,((gy%4===0&&gy%100!==0)||gy%400===0)?29:28,31,30,31,30,31,31,30,31,30,31]; let gm;
    for (gm=0; gm<13 && gd>sa[gm]; gm++) gd-=sa[gm]; return [gy,gm,gd]; }
};
const JM = ["فروردین","اردیبهشت","خرداد","تیر","مرداد","شهریور","مهر","آبان","آذر","دی","بهمن","اسفند"];
function jdate(id){
  const box = $(id), now = new Date(), cy = J.toJ(now.getFullYear(), now.getMonth()+1, now.getDate())[0];
  const fa = n => Number(n).toLocaleString("fa-IR", { useGrouping:false });
  box.style.cssText = "display:grid;grid-template-columns:1fr 1.5fr 1fr;gap:6px";
  box.innerHTML = `<select data-y><option value="">سال</option>${[cy-1,cy,cy+1,cy+2,cy+3].map(y => `<option value="${y}">${fa(y)}</option>`).join("")}</select>
    <select data-m><option value="">ماه</option>${JM.map((n,i) => `<option value="${i+1}">${n}</option>`).join("")}</select>
    <select data-d><option value="">روز</option>${Array.from({length:31},(_,i) => `<option value="${i+1}">${fa(i+1)}</option>`).join("")}</select>`;
  const q = k => box.querySelector(`[data-${k}]`);
  return {
    get(){ const y=+q("y").value, m=+q("m").value, d=+q("d").value; if (!y||!m||!d) return "";
      const [gy,gm,gd] = J.toG(y, m, Math.min(d, m<=6 ? 31 : m<=11 ? 30 : 29)); return `${gy}-${String(gm).padStart(2,"0")}-${String(gd).padStart(2,"0")}`; },
    set(iso){ if (!iso){ box.querySelectorAll("select").forEach(x => x.value = ""); return; }
      const [a,b,c] = iso.split("-").map(Number), [jy,jm,jd] = J.toG ? J.toJ(a,b,c) : [];
      if (![...q("y").options].some(o => o.value == jy)) q("y").add(new Option(fa(jy), jy));
      q("y").value = jy; q("m").value = jm; q("d").value = jd; }
  };
}
let scDate;
const nDirector = nameList("n-director-list", "نام کارگردان"), nActors = nameList("n-actors-list", "نام بازیگر");
const eDirector = nameList("e-director-list", "نام کارگردان"), eActors = nameList("e-actors-list", "نام بازیگر");
const nNext = jdate("n-next-box"), eNext = jdate("e-next-box");

function fillSelect(sel, values, current){
  sel.innerHTML = `<option value="">— انتخاب کشور —</option>` +
    (current && !values.includes(current) ? [...values, current] : values).map(v => `<option value="${esc(v)}" ${v===current?"selected":""}>${esc(v)}</option>`).join("");
}
const fill = (id, v) => $(id).value = v ?? "";
const toggleSeriesFields = (prefix, isSer) => $(prefix + "-series-fields").style.display = isSer ? "block" : "none";

/* ================= فرم ویرایش ================= */
function openEdit(id){
  const m = data.find(x => x.id === Number(id));
  if (!m) return;
  /* جزئیات را فقط موقتاً پنهان کن؛ smartCloseOneStep آن را برمی‌گرداند. */
  $("modal").classList.remove("open");
  $("editor").classList.remove("open");
  fill("e-id", m.id); fill("e-title", m.title); fill("e-titlefa", m.titleFa || ""); fill("e-runtime", m.runtime || ""); $("e-kind").value = m.kind || "movie";
  fill("e-year", m.year); fillSelect($("e-country"), COUNTRIES, m.country || ""); fill("e-rate", m.rate);
  fill("e-myrate", m.myRate || ""); fill("e-season", m.season || 1); fill("e-episode", m.episode || 1);
  fill("e-seasons", m.totalSeasons || ""); fill("e-episodes", m.totalEpisodes || "");
  fill("e-airday", m.airDay ?? ""); eNext.set(m.nextAir || "");
  fill("e-progress", m.progress || 0); fill("e-poster", m.poster); fill("e-online-url", m.onlineUrl||""); fill("e-download-url", m.downloadUrl||""); fill("e-desc", m.desc);
  eDirector.set(m.director); eActors.set(m.actors); $("e-status").value = m.status;
  fill("e-collection", m.collection); fill("e-related", Array.isArray(m.related) ? m.related.join("، ") : (m.related || "")); fill("e-date", m.date); fill("e-with", m.withWhom);
  fill("e-quote", m.quote); fill("e-note", m.note); fill("e-tags", (m.tags||[]).join("، "));
  toggleSeriesFields("e", isSeries(m));
  eGenre = genrePicker("e-genres","e-chosen", genresOf(m));
  eShots = [...(m.shots||[])]; eShotsRemoved = []; paintEShots();
  { const p = resumeParts(m.resumeSec||0); const has = (m.resumeSec||0) > 0;
      if ($("e-resume-h")) $("e-resume-h").value = has && p.h ? p.h : "";
      if ($("e-resume-m")) $("e-resume-m").value = has ? p.m : "";
      if ($("e-resume-s")) $("e-resume-s").value = has ? p.s : "";
      fill("e-resume", has ? fmtResume(m.resumeSec) : "");
    } $("e-resume-field").style.display = isSeries(m) ? "none" : "";
  $("editor").classList.add("open");
}
$("e-kind").onchange = e => { toggleSeriesFields("e", e.target.value === "series"); $("e-resume-field").style.display = e.target.value === "series" ? "none" : ""; };
$("e-more").onclick = () => $("e-genres").scrollIntoView({ behavior:"smooth", block:"nearest" });
$("edit-form").onsubmit = e => {
  e.preventDefault();
  const m = data.find(x => x.id === Number($("e-id").value));
  if (!m) return;
  const onlineRaw=$("e-online-url").value.trim(), downloadRaw=$("e-download-url").value.trim();
  const onlineUrl=normalizeCinevaMediaUrl(onlineRaw), downloadUrl=normalizeCinevaMediaUrl(downloadRaw);
  if(onlineRaw&&!onlineUrl){toast("لینک پخش آنلاین باید با http یا https شروع شود");$("e-online-url").focus();return;}
  if(downloadRaw&&!downloadUrl){toast("لینک دانلود باید با http یا https شروع شود");$("e-download-url").focus();return;}
  if(onlineUrl)m.onlineUrl=onlineUrl;else delete m.onlineUrl;
  if(downloadUrl)m.downloadUrl=downloadUrl;else delete m.downloadUrl;
  m.title = $("e-title").value.trim(); m.titleFa = $("e-titlefa").value.trim(); m.runtime = Number($("e-runtime").value) || 0; m.kind = $("e-kind").value;
  m.year = $("e-year").value.trim(); m.country = $("e-country").value;
  m.rate = $("e-rate").value.trim(); m.myRate = Number($("e-myrate").value) || 0;
  m.season = Number($("e-season").value) || 1; m.episode = Number($("e-episode").value) || 1;
  m.totalSeasons = Number($("e-seasons").value) || 0; m.totalEpisodes = Number($("e-episodes").value) || 0;
  m.airDay = $("e-airday").value !== "" ? Number($("e-airday").value) : null; m.nextAir = eNext.get();
  m.progress = Number($("e-progress").value) || 0;
  m.poster = $("e-poster").value.trim(); m.desc = $("e-desc").value.trim();
  m.director = eDirector.get(); m.actors = eActors.get();
  m.status = $("e-status").value; m.collection = $("e-collection").value.trim();
  m.related = $("e-related").value.split(/[،,]/).map(t => t.trim()).filter(Boolean);
  m.date = $("e-date").value.trim(); m.withWhom = $("e-with").value.trim();
  m.quote = $("e-quote").value.trim(); m.note = $("e-note").value.trim();
  m.tags = $("e-tags").value.split(/[،,]/).map(t => t.trim()).filter(Boolean);
  m.genres = eGenre.get(); delete m.genre;
  { const before = JSON.stringify(m.shots||[]), removed = eShotsRemoved.filter(u => !eShots.includes(u));
    m.shots = [...eShots]; if (removed.length) m.shotsBlocked = [...new Set([...(m.shotsBlocked||[]), ...removed])];
    if (JSON.stringify(m.shots) !== before) m.shotsEdited = true; }
  if (isSeries(m)) delete m.resumeSec;
  else {
      const h = Math.max(0, Number($("e-resume-h")?.value)||0);
      const mi = Math.max(0, Math.min(59, Number($("e-resume-m")?.value)||0));
      const se = Math.max(0, Math.min(59, Number($("e-resume-s")?.value)||0));
      const rv = h*3600 + mi*60 + se;
      if (rv > 0) m.resumeSec = rv; else delete m.resumeSec;
    }
  if (!isSeries(m)){ m.season = 1; m.episode = 1; m.totalSeasons = 0; m.totalEpisodes = 0; }
  if (m.status === "watched") m.progress = 100;
  if (isSeries(m)) m.progress = seriesProgress(m);
  persist(); $("editor").classList.remove("open"); render(); openDetail(m.id); toast("تغییرات ذخیره شد ✓");
};

/* ================= فرم افزودن (دو مرحله‌ای) ================= */
let pending = null;   // آیتم انتخاب‌شده از نتایج
let tKind = "movie", tWhere = "watchlist";

function showStep(name){
  $("step-search").classList.toggle("on", name === "search");
  $("step-target").classList.toggle("on", name === "target");
  $("add-title").textContent = name === "target" ? "وضعیت تماشا" : "افزودن به آرشیو";
  $("add-tabs").style.display = name === "target" ? "none" : "flex";
  $("auto-cancel").style.display = name === "search" ? "flex" : "none";
}
function paintTarget(){
  document.querySelectorAll("#t-kind button").forEach(b => b.classList.toggle("on", b.dataset.k === tKind));
  document.querySelectorAll("#t-where button").forEach(b => b.classList.toggle("on", b.dataset.s === tWhere));
  const ser = tKind === "series";
  $("t-series").style.display = ser ? "block" : "none";
  if (ser){
    renderAddSeasonPicker();
    const s = Number($("t-season").value)||1, e = Number($("t-episode").value)||1;
    $("t-epnote").innerHTML = tWhere === "watching"
      ? `وضعیت فعلی: فصل <b>${s}</b>، قسمت <b>${e}</b>. ادامه تماشا از قسمت ${e+1} ثبت می‌شود.`
      : tWhere === "watched"
        ? `با انتخاب این وضعیت، تکمیل تماشا ثبت می‌شود.`
        : `فصل و قسمت شروع را مشخص کنید؛ هر زمان خواستید می‌توانید تماشا را آغاز کنید.`;
  }
}
function renderAddSeasonPicker(){
 const host=$("t-season-pick"); if(!host)return;
 const counts=Array.isArray(pending?.seasonCounts)?pending.seasonCounts:[];
 if(tKind!=="series"||!counts.length||!counts.some(c=>Number(c.episodes)>0)){host.innerHTML=`<div class="empty-hint">اطلاعات فصل‌ها در حال دریافت است؛ اگر اطلاعات در دسترس نباشد انتخاب قسمت‌ها نمایش داده نمی‌شود.</div>`;return;}
 pending.addWatchedEpisodes=pending.addWatchedEpisodes||{};
 host.innerHTML=`<div class="tracker-head"><b>انتخاب قسمت‌هایی که قبلاً دیده‌ای</b><small>قسمت‌ها را لمس کن تا علامت بخورند</small></div>${counts.map(c=>{const sn=Number(c.season),num=Number(c.episodes)||0,selected=Object.keys(pending.addWatchedEpisodes).filter(k=>k.startsWith(sn+'x')&&pending.addWatchedEpisodes[k]).length;return `<section class="season-block"><div class="season-title"><span>فصل ${sn}<small>${selected} قسمت انتخاب شده</small></span><button type="button" class="qb" data-add-season-all="${sn}">انتخاب همه</button></div><div class="episode-grid">${Array.from({length:num},(_,i)=>i+1).map(ep=>{const key=epKey(sn,ep),done=!!pending.addWatchedEpisodes[key];return `<button type="button" class="episode-chip ${done?'done':''}" data-add-ep="${sn}:${ep}"><span>${done?'✓':'EP'}</span><b>${ep}</b></button>`}).join('')}</div></section>`}).join('')}`;
 host.querySelectorAll('[data-add-ep]').forEach(btn=>btn.onclick=()=>{const [sn,ep]=btn.dataset.addEp.split(':').map(Number),key=epKey(sn,ep);pending.addWatchedEpisodes[key]=!pending.addWatchedEpisodes[key];setAddCurrentEpisode();renderAddSeasonPicker();paintTarget();});
 host.querySelectorAll('[data-add-season-all]').forEach(btn=>btn.onclick=()=>{const sn=Number(btn.dataset.addSeasonAll),n=counts.find(c=>Number(c.season)===sn)?.episodes||0;for(let ep=1;ep<=n;ep++)pending.addWatchedEpisodes[epKey(sn,ep)]=true;setAddCurrentEpisode();renderAddSeasonPicker();paintTarget();});
}
function setAddCurrentEpisode(){
 if(!pending||!pending.seasonCounts)return;
 for(const c of pending.seasonCounts){const sn=Number(c.season),n=Number(c.episodes)||0;for(let ep=1;ep<=n;ep++){if(!pending.addWatchedEpisodes[epKey(sn,ep)]){fill("t-season",sn);fill("t-episode",ep);fill("t-episodes",n);return;}}}
 const last=pending.seasonCounts[pending.seasonCounts.length-1];if(last){fill("t-season",Number(last.season));fill("t-episode",Number(last.episodes)||1);fill("t-episodes",Number(last.episodes)||0);}
}
/* ---------- فارسی‌سازی از ویکی‌پدیا (نام فارسی + توضیحات فارسی؛ جست‌وجوی فارسی) ---------- */
const isFa = t => /[\u0600-\u06FF]/.test(t);
const cleanT = t => String(t || "").replace(/\s*\(.*?\)\s*$/, "").trim();
const WP = async (host, params) => (await fetch(`https://${host}/w/api.php?format=json&origin=*&` + new URLSearchParams(params))).json();
async function faInfo(title, year, kind){
  try{
    const isSer = kind === "series";
    const base = String(title||"").trim();
    if (!base) return null;
    /* فقط با عنوان انگلیسی قابل اعتماد جست‌وجو کن */
    const enBase = /[\u0600-\u06ff]/.test(base) ? (await resolveQ(base).catch(()=>base)) : base;
    const searchTitle = String(enBase||base).trim();
    if (!searchTitle) return null;
    const low = normName(searchTitle).toLowerCase().replace(/[^a-z0-9 ]/g,"").trim();
    if (low.length < 2) return null;
    const y = year ? String(year).slice(0,4) : "";

    const coreOf = (t) => normName(t).toLowerCase()
      .replace(/\s*\([^)]*\)\s*/g," ")
      .replace(/\s+(film|movie|series|tv|miniseries|television|مجموعه|سریال|فیلم)$/ig," ")
      .replace(/[^a-z0-9\u0600-\u06ff ]/g,"").trim();
    const titleScore = (t) => (typeof titleMatchScore === "function" ? titleMatchScore(t, searchTitle) : 0);
    const accept = (enTitle, score) => {
      if (score < 90) return false;
      if (y) {
        const cy = String(enTitle||"").match(/\d{4}/)?.[0];
        if (cy && typeof yearClose === "function" && !yearClose(cy, y) && score < 98) return false;
      }
      return true;
    };

    /* ۱) ویکی‌دیتا — فقط تطبیق خیلی نزدیک */
    try{
      const sr = await shotsGet("https://www.wikidata.org/w/api.php?origin=*&action=wbsearchentities&format=json&language=en&type=item&limit=8&search="+encodeURIComponent(searchTitle + (y?" "+y:"")), 10000);
      const cands = (sr?.search||[]).map(x => {
        const d = String(x.description||"").toLowerCase();
        const typeOk = isSer
          ? /television|tv series|miniseries|web series/.test(d)
          : /film|movie|motion picture/.test(d);
        const sc = titleScore(x.label||"");
        const yearOk = !y || d.includes(y) || sc >= 100;
        return { x, sc, typeOk, yearOk };
      }).filter(c => c.typeOk && c.sc >= 90 && c.yearOk)
        .sort((a,b) => b.sc - a.sc);

      for (const { x: hit, sc } of cands.slice(0, 3)){
        if (!accept(hit.label, sc)) continue;
        const e = await shotsGet("https://www.wikidata.org/w/api.php?origin=*&action=wbgetentities&format=json&props=labels|descriptions|sitelinks&languages=fa|en&sitefilter=fawiki|enwiki&ids="+hit.id, 10000);
        const ent = e?.entities?.[hit.id];
        if (!ent) continue;
        const faLabel = ent.labels?.fa?.value || "";
        const faWiki = ent.sitelinks?.fawiki?.title || "";
        let extract = "";
        if (faWiki){
          try{
            const sum = await (await fetch("https://fa.wikipedia.org/api/rest_v1/page/summary/"+encodeURIComponent(faWiki))).json();
            extract = String(sum?.extract||"").trim();
          }catch{}
        }
        if (!extract && ent.descriptions?.fa?.value) extract = ent.descriptions.fa.value;
        if (extract.length > 450){ const cut = extract.slice(0,450), i = cut.lastIndexOf("."); extract = i > 200 ? cut.slice(0,i+1) : cut + "…"; }
        /* فقط اگر برچسب فارسی یا خلاصه واقعی داریم */
        if (faLabel || extract){
          return { titleFa: faLabel ? cleanT(faLabel) : "", descFa: extract, enTitle: hit.label, source:"wikidata", score: sc };
        }
      }
    }catch(e){ console.warn("fa wikidata strict", e); }

    /* ۲) ویکی انگلیسی → لینک فارسی — فقط امتیاز بالا */
    const queries = [];
    if (y) queries.push(`"${searchTitle}" (${y} ${isSer?"TV series":"film"})`);
    if (y) queries.push(`${searchTitle} (${y} ${isSer?"TV series":"film"})`);
    queries.push(`${searchTitle} ${isSer?"television series":"film"}`);
    queries.push(searchTitle);
    let en = null, best = 0;
    for (const q of queries){
      const sr = await WP("en.wikipedia.org", { action:"query", list:"search", srlimit:8, srsearch:q });
      for (const row of (sr?.query?.search||[])){
        let s = titleScore(row.title);
        if (y && String(row.title).includes(y)) s += 10;
        if (isSer && /series|television/i.test(row.title)) s += 5;
        if (!isSer && /film|movie/i.test(row.title)) s += 5;
        if (s > best){ best = s; en = row.title; }
      }
      if (best >= 98) break;
    }
    if (en && accept(en, best)){
      const ll = await WP("en.wikipedia.org", { action:"query", prop:"langlinks", lllang:"fa", titles:en, redirects:1 });
      const pg = Object.values(ll.query.pages||{})[0];
      const fa = pg?.langlinks?.[0]?.["*"];
      if (fa){
        let d = "";
        try{ d = ((await (await fetch("https://fa.wikipedia.org/api/rest_v1/page/summary/"+encodeURIComponent(fa))).json()).extract||"").trim(); }catch{}
        if (d.length > 450){ const cut = d.slice(0,450), i = cut.lastIndexOf("."); d = i > 200 ? cut.slice(0,i+1) : cut + "…"; }
        return { titleFa: cleanT(fa), descFa: d, enTitle: en, source:"wikipedia", score: best };
      }
    }

    /* ۳) ویکی فارسی — بسیار سخت‌گیر: فقط اگر صفحه به نوع درست بخورد و نام نزدیک باشد */
    /* عمداً غیرفعال برای عنوان‌های کوتاه/مبهم تا اشتباه کمتر شود */
    if (low.length >= 5){
      try{
        const faQueries = isSer
          ? [searchTitle + " (مجموعه تلویزیونی)", searchTitle + " مجموعه تلویزیونی"]
          : [searchTitle + " (فیلم)", searchTitle + " فیلم"];
        for (const q of faQueries){
          const sr = await WP("fa.wikipedia.org", { action:"query", list:"search", srlimit:5, srsearch:q });
          for (const row of (sr?.query?.search||[])){
            const t = String(row.title||"");
            const sc = titleScore(t);
            if (sc < 90) continue;
            const sum = await (await fetch("https://fa.wikipedia.org/api/rest_v1/page/summary/"+encodeURIComponent(t))).json();
            const extract = String(sum?.extract||"").trim();
            const blob = (t+" "+(sum?.description||"")+" "+extract);
            const typeOk = isSer ? /مجموعه تلویزیونی|سریال تلویزیونی|مجموعه انیمه/.test(blob) : /فیلم/.test(blob);
            if (!typeOk) continue;
            let d = extract;
            if (d.length > 450){ const cut = d.slice(0,450), i = cut.lastIndexOf("."); d = i > 200 ? cut.slice(0,i+1) : cut + "…"; }
            return { titleFa: cleanT(t), descFa: d, enTitle: searchTitle, source:"fawiki", score: sc };
          }
        }
      }catch{}
    }

    return null;
  }catch{ return null; }
}

const resolveCache = new Map();
function resolveQ(q){
  if (!isFa(q)) return Promise.resolve(q);
  if (!resolveCache.has(q)) resolveCache.set(q, (async () => {
    try{
      const sr = await WP("fa.wikipedia.org", { action:"query", list:"search", srlimit:3, srsearch:q });
      for (const r of sr.query.search){
        const ll = await WP("fa.wikipedia.org", { action:"query", prop:"langlinks", lllang:"en", titles:r.title, redirects:1 });
        const pg = Object.values(ll.query.pages)[0];
        if (pg.langlinks && pg.langlinks[0]) return cleanT(pg.langlinks[0]["*"]);
      }
    }catch{}
    return q;
  })());
  return resolveCache.get(q);
}
function renderMoviePreview(item){
 const host=$("t-movie-preview");if(!host||!item)return;
 if(item===pending)updateDupBanner(item);
 if(item.kind==="series"){host.style.display="none";host.innerHTML="";return;}
 host.style.display="block";
 const val=x=>x&&String(x).trim()?esc(x):"<span style='color:var(--muted)'>هنوز دریافت نشده</span>";
 const taglist=[...new Set([...(item.genres||[]),...(item.autoTags||[]),...(item.tags||[])].filter(Boolean))].slice(0,24);
 const details=[['سال انتشار',item.year],['مدت فیلم',item.runtime?`${item.runtime} دقیقه`:""],['ژانر',(item.genres||[]).join('، ')],['کشور',item.country],['کارگردان',item.director],['بازیگران',item.actors],['امتیاز جهانی',item.rate?`${item.rate}/10${item.tmdbVotes?` · ${Number(item.tmdbVotes).toLocaleString()} رأی`:""}`:""],['مجموعه',item.collection||(item.metaUpdatedAt&&item.metaSource==='TMDB'?'مجموعه‌ای ندارد':'')]];
 const status=item.metaUpdatedAt?`اطلاعات دریافت شد${item.metaSource?` · ${esc(item.metaSource)}`:""}`:item.metaError?`دریافت اطلاعات کامل نشد: ${esc(item.metaError)} · می‌توانی دستی اصلاح کنی یا با اطلاعات موجود ادامه بدهی.`:item.metaLoading?(tmKey()?"در حال دریافت مشخصات کامل فیلم…":"در حال دریافت از منابع آزاد (Wikidata / Wikipedia)…"):"در انتظار تکمیل اطلاعات فیلم…";
 host.innerHTML=`<h3 style="margin:0 0 6px;font-size:.95rem">📋 پرونده کامل فیلم</h3><div class="mp-status">${status}</div><div class="mp-grid">${details.map(([label,value])=>`<div class="mp-item"><small>${label}</small><b>${val(value)}</b></div>`).join("")}</div>${taglist.length?`<div class="mp-tags">${taglist.map(t=>`<span class="mp-tag">${esc(t)}</span>`).join("")}</div>`:""}${item.desc?`<div class="mp-desc">${esc(item.desc)}</div>`:""}${item.awards?`<div class="mp-desc"><b>🏆 جوایز و افتخارات:</b><br>${esc(item.awards)}</div>`:""}${(item.facts||[]).length?`<div class="mp-desc">${item.facts.map(x=>esc(x)).join("<br>")}</div>`:""}${item.collectionMembers?.length?`<div class="mp-desc"><b>فیلم‌های این مجموعه:</b><br>${item.collectionMembers.map(x=>esc(x)).join(" · ")}</div>`:""}`;
}
function syncTargetMetaFields(item){
  if(!item || pending !== item) return;
  if($("t-rate") && !$("t-rate").value.trim() && item.rate) fill("t-rate", item.rate);
  if(tGenre && typeof tGenre.set === "function"){
    const cur = tGenre.get() || [];
    if(!cur.length && Array.isArray(item.genres) && item.genres.length) tGenre.set(item.genres);
  }
  if($("t-sub")) $("t-sub").innerHTML = `${esc(item.year || "—")} • ${esc(item.country || "کشور نامشخص")}<br>${esc((item.genres||[]).join("، ") || "ژانر نامشخص")}`;
}
function openTarget(item){
  pending = item;
  tKind = item.kind || "movie";
  tWhere = "watchlist";
  const idx = 0;
  const cov = item.poster ? `background-image:url('${esc(imgSrc(item.poster))}')` : `background-image:${GRAD[idx]}`;
  $("t-cover").style.backgroundImage = cov.replace("background-image:","");
  $("t-title").innerHTML = ttl(item);
  if (!item.titleFa || !isFa(item.desc || "")) faInfo(item.title, item.year, item.kind || tKind).then(r => {
    if (!r || pending !== item) return;
    item.titleFa = item.titleFa || r.titleFa; if (r.descFa) item.desc = r.descFa;
    $("t-title").innerHTML = ttl(item); toast("نام و توضیحات فارسی پیدا شد ✓");
  });
  $("t-sub").innerHTML = `${esc(item.year || "—")} • ${esc(item.country || "کشور نامشخص")}<br>${esc((item.genres||[]).join("، ") || "ژانر نامشخص")}`;
  fill("t-season", 1); fill("t-episode", 1); fill("t-episodes", ""); fill("t-seasons", item.totalSeasons || "");
  fill("t-poster", item.poster || "");
  fill("t-rate", item.rate || "");
  tGenre = genrePicker("t-genres", "t-chosen", Array.isArray(item.genres) ? item.genres : []);
  paintTarget();
  updateDupBanner(item);
  if(tKind==="movie"){
    item.metaLoading = true;
    renderMoviePreview(item);
    // Always try to complete metadata (TMDB if key exists, otherwise free sources)
    if (!item.metaPromise) {
      item.metaPromise = enrichMovieMeta(item);
      item.metaPromise.then(()=>{ if(pending===item){ renderMoviePreview(item); syncTargetMetaFields(item); } }).catch(()=>{});
    }
  } else renderMoviePreview(item);
  showStep("target");
}
$("t-more-genre").onclick = () => $("t-genres").scrollIntoView({ behavior:"smooth", block:"nearest" });

$("t-kind").onclick = e => { const b = e.target.closest("[data-k]"); if (b){ tKind = b.dataset.k; paintTarget(); } };
$("t-where").onclick = e => { const b = e.target.closest("[data-s]"); if (b){ tWhere = b.dataset.s; paintTarget(); } };
$("t-season").oninput = $("t-episode").oninput = paintTarget;
$("t-back").onclick = () => {
  if (window.__fromArchiveSuggest){ returnToArchiveFromSuggest(); return; }
  showStep("search");
};

$("t-save").onclick = async () => {
  const saveBtn = $("t-save");
  if (!pending || saveBtn.disabled) return;
  const __archRet = window.__fromArchiveSuggest ? (window.__collReturnKey||pending.collection||"") : "";
  const __finishArch = () => {
    if (!__archRet) return;
    window.__fromArchiveSuggest = false;
    applyArchiveSuggestChrome(false);
    try{ $("addModal").classList.remove("open"); }catch{}
    try{ putInArchive(data[0], __archRet); }catch{}
    openCollectionView(__archRet);
  };

  { const d0 = findDuplicate(pending);
    if (d0){
      const dates = watchDatesOf(d0);
      const msg = `«${d0.titleFa||d0.title}» از قبل در آرشیو است و دوباره افزوده نمی‌شود.\n\nتعداد ثبت تماشا: ${watchCountOf(d0)}\n${dates.length ? "تاریخ‌ها: "+dates.join("، ")+"\n\n" : ""}آیا تماشای دوباره برای همین عنوان ثبت شود؟`;
      if (confirm(msg)){
        registerRewatch(d0);
        closeAll();
        openDetail(d0.id);
        toast("تماشای دوباره ثبت شد");
      }
      return;
    }
  }
  saveBtn.disabled = true;
  const originalLabel = saveBtn.textContent;
  saveBtn.textContent = "در حال ذخیره…";
  const addTitle = (pending && (pending.titleFa || pending.title)) || "عنوان";
  jobStart("add", "＋ افزودن به آرشیو", `در حال ذخیره «${addTitle}»…`);
  try {
    const ser = tKind === "series";
    // If the user picked a movie, never hold the save operation hostage to metadata network calls.
    const source = pending;
    const manualGenres = (tGenre && typeof tGenre.get === "function") ? tGenre.get() : (source.genres || []);
    const manualRate = ($("t-rate") && $("t-rate").value.trim()) || source.rate || "";
    // Keep user overrides so later metadata merge does not wipe them
    if (manualGenres.length) source.genres = manualGenres;
    if (manualRate !== "") source.rate = manualRate;
    const m = Object.assign({}, source, {
      id: Date.now(), kind: tKind, status: tWhere, added: Date.now(),
      poster: $("t-poster").value.trim() || source.poster || "",
      genres: manualGenres.length ? manualGenres : (source.genres || []),
      rate: manualRate,
      season: ser ? (Number($("t-season").value)||1) : 1,
      episode: ser ? (Number($("t-episode").value)||1) : 1,
      totalSeasons: ser ? (Number($("t-seasons").value)||source.totalSeasons||0) : 0,
      totalEpisodes: ser ? (Number($("t-episodes").value)||source.totalEpisodes||0) : 0,
      progress: 0,
      _parts: undefined, metaPromise: undefined,
      watchedEpisodes: Object.assign({},source.addWatchedEpisodes||source.watchedEpisodes||{}),
      seasonCounts: Array.isArray(source.seasonCounts) ? source.seasonCounts : [],
      seasonDates: Array.isArray(source.seasonDates) ? source.seasonDates : []
    });
    if (tWhere === "watched") {
      m.progress = 100; m.watchedAt = Date.now();
      if (ser) {
        m.watchedEpisodes = m.watchedEpisodes || {};
        seasonCounts(m).forEach(c=>{for(let ep=1;ep<=Number(c.episodes||0);ep++)m.watchedEpisodes[epKey(c.season,ep)]=true;});
        if (m.totalSeasons) m.season = m.totalSeasons;
        const last = seasonCounts(m).slice().sort((a,b)=>Number(a.season)-Number(b.season)).pop();
        if (last) m.episode = Number(last.episodes)||m.episode||1;
      }
    } else if (ser) {
      // User said they are ON this season/episode (continue from here) → tick everything before it
      markWatchedBefore(m, m.season, m.episode);
      ensureEpisodeMap(m);
      syncSeriesCursor(m);
      if (tWhere === "watching" || tWhere === "watchlist") {
        /* keep chosen cursor if no counts yet */
        const cs=Number($("t-season").value)||1, ce=Number($("t-episode").value)||1;
        if (!countAllEpisodes(m)) { m.season = cs; m.episode = ce; }
      }
      m.progress = seriesProgress(m);
    }
    if (tWhere === "watching" && !m.date) m.date = todayFa();

    // Commit synchronously first. This guarantees the selected title is added even if API is down.
    data.unshift(m); jobUpdate("add", `«${m.titleFa||m.title}» ذخیره شد · تکمیل اطلاعات…`, 55);
    persist(); closeAll(); render();
    toast(`«${m.title}» به لیست اضافه شد ✓`);
    pending = null;
    if (ser){
      autoShots(m);
      localizeNames(m).then(()=>{ persist(); render(); }).catch(()=>{});
      jobDone("add", `✓ «${m.titleFa||m.title}» به آرشیو اضافه شد`, 2600);
      try{ setTimeout(() => offerTelegramBackup(m.titleFa||m.title), 700); }catch{}
      try{ if (typeof __finishArch === "function") __finishArch(); }catch{}
    }

    if (!ser) {
      const mergeMetadata = () => {
        const saved = data.find(x=>x.id===m.id); if(!saved) return;
        ["tmdbId","imdbId","year","runtime","rate","tmdbVotes","country","genres","desc","director","actors","poster","autoTags","tags","collection","collectionId","collectionMembers","awards","honorSource","wikiTitle","facts","metaUpdatedAt","metaSource","metaError"].forEach(k=>{
          if(source[k]!==undefined && source[k]!==null && source[k]!=="") saved[k]=source[k];
        });
        saved.metaLoading=false; delete saved.metaPromise;
        persist(); render();
        autoShots(saved);
        addCollectionParts(saved,source);
        jobDone("add", `✓ «${saved.titleFa||saved.title}» به آرشیو اضافه شد`, 2600);
        try{ setTimeout(() => offerTelegramBackup(saved.titleFa||saved.title), 700); }catch{}
        try{ if (typeof __finishArch === "function") __finishArch(); }catch{}
      };
      // Reuse an in-flight metadata request; otherwise launch a fresh request after commit.
      let metaTask = source.metaPromise;
      if (!source.metaUpdatedAt || !(source.director||source.actors||source.runtime||source.rate||(source.genres&&source.genres.length))) {
        if (!metaTask || source.metaError) {
          source.metaError=""; source.metaLoading=true;
          metaTask=enrichMovieMeta(source,{timeout:12000}); source.metaPromise=metaTask;
        }
      }
      if (metaTask && typeof metaTask.then === "function") {
        Promise.resolve(metaTask).then(mergeMetadata).catch(()=>mergeMetadata());
      } else mergeMetadata();
    }
  } catch(err) {
    console.error("Add to list failed",err);
    toast("ذخیره انجام نشد؛ خطای برنامه در کنسول ثبت شد");
    jobDone("add", "ذخیره ناموفق", 2500);
  } finally {
    saveBtn.disabled = false;
    saveBtn.textContent = originalLabel || "تأیید و افزودن به لیست";
  }
};

$("addBtn").onclick = () => {
  nDirector.set(""); nActors.set(""); nNext.set("");
  fillSelect($("n-country"), COUNTRIES, "");
  toggleSeriesFields("n", false);
  nGenre = genrePicker("n-genres","n-chosen", []);
  $("a-results").innerHTML = ""; $("a-q").value = "";
  pending = null;
  showStep("search");
  $("addModal").classList.add("open");
  const addHeaderBtn=$("addBtn");
  if(addHeaderBtn){
    addHeaderBtn.classList.add("v123-add-active","v123-add-spin");
  }
};
const addHeaderModal=$("addModal"), addHeaderButton=$("addBtn");
if(addHeaderModal&&addHeaderButton&&window.MutationObserver){
  new MutationObserver(()=>{
    if(!addHeaderModal.classList.contains("open")){
      addHeaderButton.classList.remove("v123-add-active","v123-add-spin");
    }
  }).observe(addHeaderModal,{attributes:true,attributeFilter:["class"]});
}
$("n-kind").onchange = e => toggleSeriesFields("n", e.target.value === "series");
$("n-more").onclick = () => $("n-genres").scrollIntoView({ behavior:"smooth", block:"nearest" });

document.querySelectorAll(".tab").forEach(t => t.onclick = () => {
  document.querySelectorAll(".tab").forEach(x => x.classList.toggle("on", x === t));
  const auto = t.dataset.mode === "auto";
  $("step-search").classList.toggle("on", auto);
  $("step-target").classList.remove("on");
  $("mode-auto-wrap") ;
  $("manual-form").style.display = auto ? "none" : "block";
  $("auto-cancel").style.display = auto ? "flex" : "none";
});

/* ---------- جست‌وجوی خودکار رایگان ---------- */
const yearFrom = x => { const m = String(x||"").match(/\d{4}/); return m ? m[0] : ""; };
const langFa = c => LANG[c] || c || "";
function countryFrom(places){
  for (const p of (places || [])){
    const c = String(p).trim();
    if (CODES[c]) return CODES[c];
    const hit = COUNTRIES.find(f => c && f.includes(c));
    if (hit) return hit;
  }
  return "";
}

// جستجوی قدیمی Open Library حذف شد؛ جستجوی فیلم/سریال جایگزین شده.

document.addEventListener("click", e => {
  const r = e.target.closest("[data-idx]");
  if (!r || !$("a-results").dataset.docs) return;
  const docs = JSON.parse($("a-results").dataset.docs);
  const d = docs[Number(r.dataset.idx)];
  if (!d) return;

  const subs = (d.subject || []).map(s => String(s).replace(/\s*\(.*?\)\s*/g,"").trim());
  const guessed = GENRES.filter(g => subs.some(s => s.toLowerCase().includes(g.toLowerCase()))).slice(0,3);
  const fa = (d.language||[]).some(l => String(l).includes("per") || String(l).includes("fa"));
  const country = countryFrom(d.place);

  openTarget({
    kind: "movie",
    title: d.title,
    year: yearFrom(d.first_publish_year),
    genres: guessed,
    country,
    rate: "", myRate: 0,
    poster: d.cover_i ? `https://covers.openlibrary.org/b/id/${d.cover_i}-L.jpg` : "",
    desc: (d.author_name||[]).length
      ? `اثری از ${(d.author_name||[]).join("، ")}.` + (subs.slice(0,6).length ? ` موضوع‌ها: ${subs.slice(0,6).join("، ")}.` : "")
      : (subs.slice(0,6).length ? `موضوع‌ها: ${subs.slice(0,6).join("، ")}.` : ""),
    director: (d.author_name||[]).join("، "),
    actors: "", tags: subs.slice(0,3), collection: "", quote: "", note: "",
    withWhom: "", date: ""
  });
  if (fa) toast("احتمالاً نسخه‌ی فارسی است");
});

/* ---------- افزودن دستی ---------- */
$("manual-form").onsubmit = async e => {
  e.preventDefault(); const kind=$("n-kind").value;
  { const d0 = findDuplicate({title:$("n-title").value.trim(),titleFa:$("n-titlefa").value.trim(),year:$("n-year").value.trim(),kind});
    if (d0){
      const dates = watchDatesOf(d0);
      const msg = `«${d0.titleFa||d0.title}» از قبل در آرشیو است و دوباره افزوده نمی‌شود.\n\nتعداد ثبت تماشا: ${watchCountOf(d0)}\n${dates.length ? "تاریخ‌ها: "+dates.join("، ")+"\n\n" : ""}آیا تماشای دوباره برای همین عنوان ثبت شود؟`;
      if (confirm(msg)){
        registerRewatch(d0);
        closeAll();
        openDetail(d0.id);
        toast("تماشای دوباره ثبت شد");
      }
      return;
    }
  }
  const m={id:Date.now(),kind,added:Date.now(),title:$("n-title").value.trim(),titleFa:$("n-titlefa").value.trim(),runtime:Number($("n-runtime").value)||0,year:$('n-year').value.trim(),country:$('n-country').value,genres:nGenre.get(),rate:$('n-rate').value.trim(),myRate:0,poster:$('n-poster').value.trim(),desc:$('n-desc').value.trim(),director:nDirector.get(),actors:nActors.get(),tags:[kind==='series'?'سریال':'فیلم'],collection:"",quote:"",note:"",withWhom:"",date:"",season:kind==='series'?(Number($('n-season').value)||1):1,episode:kind==='series'?(Number($('n-episode').value)||1):1,totalSeasons:kind==='series'?(Number($('n-seasons').value)||0):0,totalEpisodes:kind==='series'?(Number($('n-episodes').value)||0):0,airDay:kind==='series'&&$('n-airday').value!==''?Number($('n-airday').value):null,nextAir:kind==='series'?nNext.get():"",progress:0,status:$('n-status').value};
  if(kind==='series')try{const hits=await fetch('https://api.tvmaze.com/search/shows?q='+encodeURIComponent(m.title)).then(r=>r.ok?r.json():[]);const show=hits.find(x=>String(x.show?.name||'').toLowerCase()===m.title.toLowerCase())?.show||hits[0]?.show;if(show){m.tvmazeId=show.id;const eps=await fetch(`https://api.tvmaze.com/shows/${show.id}/episodes`).then(r=>r.ok?r.json():[]);const counts={};(eps||[]).forEach(ep=>{if(ep.season&&ep.number)counts[ep.season]=Math.max(counts[ep.season]||0,Number(ep.number));});m.seasonCounts=Object.keys(counts).map(season=>({season:Number(season),episodes:counts[season]}));m.totalSeasons=Math.max(Number(show.seasons||0),...m.seasonCounts.map(x=>x.season),m.totalSeasons);m.totalEpisodes=(eps||[]).length||m.totalEpisodes;const next=(eps||[]).filter(ep=>ep.airdate&&new Date(ep.airdate+'T12:00:00')>=new Date(new Date().setHours(0,0,0,0))).sort((a,b)=>String(a.airdate).localeCompare(String(b.airdate)))[0];if(next){m.nextAir=next.airdate;m.nextAirStamp=next.airstamp||'';m.nextAirName=next.name;m.nextAirSeason=next.season;m.nextAirEpisode=next.number;}}}catch{}
  if(kind==='series'){
    if(m.status==='watched'){
      m.progress=100;m.watchedEpisodes={};
      seasonCounts(m).forEach(c=>{for(let ep=1;ep<=Number(c.episodes||0);ep++)m.watchedEpisodes[epKey(c.season,ep)]=true;});
    } else {
      markWatchedBefore(m, m.season, m.episode);
      ensureEpisodeMap(m);
      syncSeriesCursor(m);
      m.progress=seriesProgress(m);
    }
  }
  ensureKindTags(m);data.unshift(m);persist();closeAll();render();autoShots(m);e.target.reset();nDirector.set('');nActors.set('');toggleSeriesFields('n',false);nGenre=genrePicker('n-genres','n-chosen',[]);toast('به آرشیو اضافه شد ✓');
};

/* ================= ابزارها ================= */
function todayFa(){ return new Date().toLocaleDateString("fa-IR"); }
function toast(msg){ const t = $("toast"); t.textContent = msg; t.classList.add("show"); setTimeout(()=>t.classList.remove("show"),2600); }
/* ---- پشتهٔ گزارش کارهای پس‌زمینه (چندتایی، سوایپ به راست = بستن UI) ---- */
const jobMap = new Map(); // id -> {title,msg,pct,done,dismissed,el}
function jobStackEl(){ return $("jobStack"); }
function jobRenderCard(j){
  if (j.dismissed) return;
  let el = j.el;
  if (!el){
    el = document.createElement("div");
    el.className = "job-card";
    el.dataset.jobId = j.id;
    el.innerHTML = `<b></b><div class="job-bar"><i></i></div><div class="job-msg"></div><div class="job-hint">بکش به راست تا ببندی · کار ادامه دارد</div>`;
    jobStackEl()?.appendChild(el);
    j.el = el;
    // swipe right to dismiss UI only
    let x0 = 0, y0 = 0, tracking = false;
    const onStart = e => {
      const t = e.touches ? e.touches[0] : e;
      x0 = t.clientX; y0 = t.clientY; tracking = true;
      el.style.transition = "none";
    };
    const onMove = e => {
      if (!tracking) return;
      const t = e.touches ? e.touches[0] : e;
      const dx = t.clientX - x0, dy = t.clientY - y0;
      if (Math.abs(dx) > Math.abs(dy) && dx > 0){
        el.style.transform = `translateX(${dx}px)`;
        el.style.opacity = String(Math.max(0.2, 1 - dx / 220));
        if (e.cancelable) e.preventDefault();
      }
    };
    const onEnd = e => {
      if (!tracking) return; tracking = false;
      el.style.transition = "";
      const t = (e.changedTouches && e.changedTouches[0]) || e;
      const dx = (t.clientX || 0) - x0;
      if (dx > 80){ jobDismiss(j.id); }
      else { el.style.transform = ""; el.style.opacity = ""; }
    };
    el.addEventListener("touchstart", onStart, {passive:true});
    el.addEventListener("touchmove", onMove, {passive:false});
    el.addEventListener("touchend", onEnd);
    el.addEventListener("mousedown", onStart);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onEnd);
  }
  el.classList.toggle("done", !!j.done);
  el.querySelector("b").textContent = j.title || "در حال کار…";
  el.querySelector(".job-msg").textContent = j.msg || "";
  el.querySelector(".job-bar > i").style.width = Math.max(0, Math.min(100, j.pct || 0)) + "%";
  if (j.done) el.querySelector(".job-hint").textContent = "تمام شد";
}
function jobStart(id, title, msg){
  const j = { id, title: title || "کار", msg: msg || "", pct: 0, done: false, dismissed: false, el: null };
  // if same id exists and not done, reuse
  const old = jobMap.get(id);
  if (old && !old.done){ old.title = j.title; old.msg = j.msg; old.pct = 0; old.dismissed = false; jobRenderCard(old); return id; }
  if (old && old.el){ try{ old.el.remove(); }catch{} }
  jobMap.set(id, j); jobRenderCard(j); return id;
}
function jobUpdate(id, msg, pct, title){
  const j = jobMap.get(id); if (!j) return;
  if (msg != null) j.msg = msg;
  if (pct != null) j.pct = pct;
  if (title != null) j.title = title;
  if (!j.dismissed) jobRenderCard(j);
}
function jobDone(id, msg, autoHideMs){
  const j = jobMap.get(id); if (!j) return;
  j.done = true; j.pct = 100;
  if (msg != null) j.msg = msg;
  if (j.dismissed){
    // only toast when user had dismissed the card
    if (msg) toast(msg);
    jobMap.delete(id);
    return;
  }
  jobRenderCard(j);
  const hide = autoHideMs == null ? 2800 : autoHideMs;
  setTimeout(() => {
    const cur = jobMap.get(id);
    if (!cur) return;
    if (cur.el){
      cur.el.classList.add("dismissing");
      setTimeout(() => { try{ cur.el.remove(); }catch{} jobMap.delete(id); }, 240);
    } else jobMap.delete(id);
  }, hide);
}
function jobDismiss(id){
  const j = jobMap.get(id); if (!j) return;
  j.dismissed = true;
  if (j.el){
    j.el.classList.add("dismissing");
    const el = j.el;
    setTimeout(() => { try{ el.remove(); }catch{} }, 220);
    j.el = null;
  }
  if (j.done) jobMap.delete(id);
}
// سازگاری با کد قبلی
function jobFloatShow(title, msg, pct){
  // map by title keyword to stable ids when called from old code
  let id = "job";
  if (/سریال/.test(title||"")) id = "series";
  else if (/فیلم/.test(title||"")) id = "movies";
  else if (/افزودن گروهی|گروهی/.test(title||"")) id = "bulk";
  else if (/افزودن/.test(title||"")) id = "add";
  if (!jobMap.has(id) || (jobMap.get(id)||{}).done) jobStart(id, title, msg||"");
  else jobUpdate(id, msg, pct, title);
  if (pct != null) jobUpdate(id, msg, pct);
}
function jobFloatHide(delay){ /* no-op: هر کارت خودش با jobDone بسته می‌شود */ }
let movieUpdateBusy = false;


function pickFromQueue(){
  const pool = data.filter(m => m.status === "watchlist");
  if (!pool.length) return toast("لیست تماشا خالی است");
  const pick = pool[Math.floor(Math.random()*pool.length)];
  toast(`پیشنهاد امشب: «${pick.title}» (${pick.year})`);
  closeAll(); closeDrawer(); openDetail(pick.id);
}
$("pickBtn").onclick = () => {
  try { closeIsolatedArchivesPage?.(); } catch {}
  $("pickModal").classList.add("open");
  window.__cinevaInlineToolPages?.sync?.();
  pkChips();
  pkMoodChips();
  pkShowTab("archive");
  $("pk-status").textContent = "";
  $("pk-res").innerHTML = "";
};


/* ================= مجموعه‌ها: پیوند خودکار + نمای حرفه‌ای ================= */
function sequelStem(title){
  let t = (typeof coreTitle === "function" ? coreTitle(title) : normName(title||"").toLowerCase());
  if (t.includes(":")) {
    const left = t.split(":")[0].trim();
    if (left.length >= 3) t = left;
  }
  t = t
    .replace(/\b(part|chapter|episode|volume|vol|movie|film)\s*([ivxlcdm]+|\d+)\b/gi, " ")
    .replace(/\b([2-9]|1\d)\b/g, " ")
    .replace(/\b(ii|iii|iv|v|vi|vii|viii|ix|x)\b/gi, " ")
    .replace(/\s+/g, " ").trim();
  return t;
}
function titleLooksLikeSequel(title){
  const s = String(title||"");
  return /\b(?:part|chapter)\s*[ivxlcdm0-9]+\b/i.test(s)
    || /\b(?:2|3|4|5|6|7|8|9|10)\b/.test(s)
    || /\b(?:ii|iii|iv|v|vi|vii|viii|ix|x)\b/i.test(s)
    || /:\s*.+/.test(s);
}
function parseMemberLine(line){
  const s = String(line||"").replace(/\s*←.*$/,"").trim();
  const m = s.match(/^(.*?)(?:\s*\((\d{4}|—)\))?\s*$/);
  return { title: (m?.[1]||s).trim(), year: (m?.[2] && m[2] !== "—") ? m[2] : "" };
}
function findInLibrary(title, year){
  const want = title||"";
  return data.find(x => {
    const sc = Math.max(
      typeof titleMatchScore === "function" ? titleMatchScore(x.title, want) : 0,
      typeof titleMatchScore === "function" ? titleMatchScore(x.titleFa||"", want) : 0
    );
    if (sc < 90) return false;
    if (year && x.year && Math.abs(Number(x.year)-Number(year)) > 1) return false;
    return true;
  }) || null;
}
function statusBadge(st){
  if (st === "watched") return `<span class="cm-st w">تماشا شده</span>`;
  if (st === "watching") return `<span class="cm-st g">در حال تماشا</span>`;
  if (st === "watchlist") return `<span class="cm-st q">در صف</span>`;
  return `<span class="cm-st m">خارج از آرشیو</span>`;
}
/** گروه‌بندی خودکار بر اساس دنبالهٔ عددی نام + یکسان‌سازی collectionId */

/** قوانین فرنچایز شناخته‌شده — برای آرشیوسازی از روی خود لیست کاربر */
const ARCHIVE_RULES = [
  { name: "مارول", re: /spider-?man|spiderman|avengers|iron man|captain america|thor\b|guardians of the galaxy|doctor strange|black panther|ant-?man|captain marvel|shang-chi|eternals|deadpool|wolverine|\bx-?men\b|logan\b|fantastic four|marvel|venom\b|morbius|blade\b|punisher/i },
  { name: "مرد عنکبوتی", re: /spider-?man|spiderman/i },
  { name: "بتمن", re: /\bbatman\b|\bdark knight\b|\bjoker\b|the batman/i },
  { name: "سوپرمن", re: /\bsuperman\b|man of steel/i },
  { name: "جنگ ستارگان", re: /star wars|rogue one|solo:\s*a star wars/i },
  { name: "هری پاتر", re: /harry potter|fantastic beasts/i },
  { name: "ارباب حلقه‌ها", re: /lord of the rings/i },
  { name: "هابیت", re: /\bhobbit\b/i },
  { name: "جن‌گیر", re: /\bexorcist\b/i },
  { name: "سریع و خشن", re: /fast and furious|furious [0-9]|fast five|fast & furious/i },
  { name: "جان ویک", re: /john wick/i },
  { name: "مأموریت غیرممکن", re: /mission:\s*impossible/i },
  { name: "بیگانه", re: /\balien\b|aliens\b|prometheus|covenant/i },
  { name: "ترمیناتور", re: /terminator/i },
  { name: "ماتریکس", re: /\bmatrix\b/i },
  { name: "دزدان دریایی کارائیب", re: /pirates of the caribbean/i },
  { name: "دنیای ژوراسیک", re: /jurassic/i },
  { name: "ترنسفورمرز", re: /transformers/i },
  { name: "خانه کاغذی", re: /money heist|la casa de papel|casa de papel|berlin\b|خانه کاغذی|برلین/i },
];

/* Archive policy registry: 40 independent checks with an explicit scope. */
const ARCHIVE_LAW_CATALOG = [
 "۱) رابطهٔ داستانی/فرنچایز معتبر لازم است؛ ژانر یا حس مشترک کافی نیست",
 "۲) رد پیشنهاد فقط در آرشیو مربوط ثبت می‌شود",
 "۳) حذف آرشیو، پیشنهادهای ذخیره‌شده را حفظ می‌کند",
 "۴) حذف پیشنهادها همراه حذف آرشیو، بازسازی را متوقف می‌کند تا شاهد تازه برسد",
 "۵) پیشنهادهای باقی‌مانده اجازهٔ بازسازی بدون جستجوی مجدد می‌دهند",
 "۶) کشف جدید باید واقعاً تازه باشد؛ تکرار داده بازسازی نمی‌کند",
 "۷) حداقل دو عضو برای آرشیوهای خودکار، مگر استثنای مستند",
 "۸) تشخیص عنوان با فارسی/انگلیسی/نام اصلی و سال",
 "۹) جلوگیری از آرشیوهای تکراری با هویت و نام‌های جایگزین",
 "۱۰) هر اثر می‌تواند عضو چند آرشیو مستقل باشد",
 "۱۱) رد در آرشیو A، پیشنهاد در آرشیو B را مسدود نمی‌کند",
 "۱۲) وضعیت تماشا، یادداشت و داده‌های شخصی دست‌نخورده می‌ماند",
 "۱۳) حذف آرشیو هرگز حذف آثار کتابخانه نیست",
 "۱۴) حذف عضویت و حذف آرشیو دو عملیات مجزا هستند",
 "۱۵) بازسازی فقط با پیشنهاد نگه‌داشته‌شده یا شاهد جدید معتبر",
 "۱۶) پیش‌درآمدها جدا از دنباله‌ها و با رابطهٔ ثبت‌شده شناخته شوند",
 "۱۷) دنباله‌ها با رابطه و هویت اثر، نه صرفاً عدد عنوان",
 "۱۸) اسپین‌آف‌ها و سری مادر/فرزند جدا و پیوندی ثبت می‌شوند",
 "۱۹) بازسازی/ریبوت با نسخهٔ اصلی اشتباه نشود",
 "۲۰) کراس‌اور و جهان مشترک، آرشیو مستقل/چندگانهٔ خود را داشته باشند",
 "۲۱) اقتباس با منبع اصلی رابطه دارد ولی هویت جدا دارد",
 "۲۲) نسخه‌های انیمیشن و لایو اکشن جدا ثبت شوند",
 "۲۳) داستان جانبی و فیلم کوتاه به عنوان مکمل شناخته شود",
 "۲۴) نسخهٔ جایگزین/extended/director cut به اثر اصلی بدل نشود",
 "۲۵) ترتیب انتشار و ترتیب داستانی جدا باشند",
 "۲۶) شکاف آثار/عنوان‌های جاافتاده شناسایی شود، نه حدس زده شود",
 "۲۷) تعداد کل فقط از دادهٔ معتبر محاسبه شود",
 "۲۸) اطمینان رابطه و دلیل/منبع نمایش داده شود",
 "۲۹) مشابهت و توصیه، رابطهٔ آرشیوی محسوب نشود",
 "۳۰) رابطهٔ ضعیف به عضویت خودکار تبدیل نشود",
 "۳۱) خطای/قطع منبع، آرشیو موجود را پاک یا تغییر مخرب ندهد",
 "۳۲) بروزرسانی، داده را تکمیل کند نه بازنویسی مخرب",
 "۳۳) پیشنهادهای ردشده در refresh عود نکنند مگر شاهد تازه/تغییر منبع",
 "۳۴) سوابق حذف، رد، کشف و بازسازی حفظ شود",
 "۳۵) آرشیوهای مادر، فرنچایز، شخصیت، شرکت و جهان سینمایی تفکیک شوند",
 "۳۶) نام آرشیو با هویت ثابت و alias مدیریت شود",
 "۳۷) پوشش کشف از چند منبع و جستجوی دوطرفه باشد",
 "۳۸) آثار کتابخانه کاربر از پیشنهادهای خارج کتابخانه جدا نمایش داده شوند",
 "۳۹) هنگام کشف، داده‌های تکراری با سال/شناسه ادغام شوند",
 "۴۰) تصمیم‌های ساخت، حذف، افزودن و بازسازی قابل توضیح و برگشت‌پذیر باشند"
];
const ARCHIVE_RELATION_TYPES = [
 "prequel","sequel","spin-off","parent-original","remake-reboot","crossover",
 "adaptation","side-story","animation-live-action","alternate-version","direct-story","shared-universe","franchise-membership"
];
function archiveClassifyCandidate(name,p){
 const engine=window.CinevaArchiveRelationsV283;
 if(engine?.classifyCandidate)return engine.classifyCandidate(p||{});
 const src=String(p?.source||"").toLowerCase();
 if(/similar|recommendation|recommended|\brec\b|cinemeta|imdb-suggest/.test(src))return {relationType:"similarity-only",confidence:"similarity",eligible:false,autoGroup:false,evidence:"شباهت یا توصیه؛ رابطه اثبات نشده"};
 if(src==="tmdb-collection" && /^\d+$/.test(String(p?.tmdbId||p?.id||"")) && /^\d+$/.test(String(p?.collectionId||"")))return {relationType:"direct-story",confidence:"verified",eligible:true,autoGroup:true,evidence:"شناسه مجموعه رسمی TMDB"};
 if(src==="wikidata-franchise" && /^Q\d+$/.test(String(p?.qid||"")))return {relationType:"franchise-membership",confidence:"probable",eligible:true,autoGroup:false,evidence:"عضویت در مجموعه/سری Wikidata"};
 if(src==="wikidata-direct" && ["prequel","sequel"].includes(String(p?.relationType||"")))return {relationType:p.relationType,confidence:"probable",eligible:true,autoGroup:false,evidence:"رابطه جهت‌دار Wikidata"};
 return {relationType:p?.relationType||"unknown",confidence:"tentative",eligible:false,autoGroup:false,evidence:"نیازمند تأیید بیشتر"};
}

function archiveEvidenceKey(p){return String(p?.source||"")+"|"+String(p?.tmdbId||p?.id||"")+"|"+normName(p?.title||p?.titleFa||"")+"|"+String(p?.year||"");}
function archiveRegisterRelation(name,from,to,type,confidence,source,explanation){
 const rec=archiveRecord(name);rec.relations=rec.relations||[];
 const edge={from:String(from||""),to:String(to||""),type:ARCHIVE_RELATION_TYPES.includes(type)?type:"unknown",confidence:confidence||"unverified",source:source||"unknown",explanation:explanation||"",at:Date.now()};
 const key=[edge.from,edge.to,edge.type,edge.source].join("|");if(!rec.relations.some(x=>[x.from,x.to,x.type,x.source].join("|")===key))rec.relations.push(edge);
}
function archiveAddHistory(name,action,detail={}){archiveRecord(name).history.push({action,at:Date.now(),...detail});try{saveMeta();}catch{}}

function itemSearchText(m){
  return [m.title, m.titleFa, m.originalTitle, m.collection, ...(m.tags||[]), ...(m.autoTags||[]), ...(m.genres||[])]
    .filter(Boolean).join(" ");
}
function dismissKey(archive, title, year){
  return normName(String(archive||"")) + "|" + normName(String(title||"")) + "|" + String(year||"");
}
function isDismissedSuggestion(archive, title, year){
  const bag = meta.dismissedSuggestions || {};
  /* Legacy global title dismissals are intentionally ignored: rejection is archive-scoped. */
  return !!bag[dismissKey(archive, title, year)];
}
function dismissSuggestion(archive, title, year){
  archive=cleanArchiveName(archive);
  meta.dismissedSuggestions = meta.dismissedSuggestions || {};
  meta.dismissedSuggestions[dismissKey(archive, title, year)] = Date.now();
  archiveRecord(archive).dismissed[dismissKey(archive,title,year)] = {title:title||"",year:String(year||""),at:Date.now()};
  try{ saveMeta(); }catch{}
}
function cleanArchiveName(name){
  let n = String(name||"").trim();
  n = n.replace(/^آرشیو\s*/i,"").replace(/^مجموعه\s*(?:ی|ي)?\s*/i,"").replace(/\s*—\s*مجموعه$/i,"").trim();
  if (!n || n.length < 2) return "";
  return n;
}
function ensureArchiveName(name){
  name = cleanArchiveName(name);
  if (!name) return;
  meta.manualCollections = meta.manualCollections || [];
  if (!meta.manualCollections.includes(name)) meta.manualCollections.push(name);
}
function archiveStoredSuggestions(name){
  name=cleanArchiveName(name); const out=new Map();
  const add=p=>{if(!p||!(p.title||p.titleFa))return;const title=p.title||p.titleFa, year=String(p.year||"");
    if(isDismissedSuggestion(name,title,year))return;
    if(data.some(m=>isSameLibraryTitle(title,p.titleFa,year,m.title,m.titleFa,m.year)))return;
    const k=normName(title)+"|"+year; if(!out.has(k)){const cls=archiveClassifyCandidate(name,p);out.set(k,{...p,title,titleFa:p.titleFa||"",year,kind:p.kind||"movie",relationType:cls.relationType,confidence:cls.confidence,evidence:p.evidence||cls.evidence,revivalEligible:cls.eligible});}
  };
  ((meta.manualCollectionExternal||{})[name]||[]).forEach(add);
  data.filter(m=>collectionHasItem(name,m)).forEach(m=>(m._collectionParts||[]).forEach(add));
  data.filter(m=>collectionHasItem(name,m)).forEach(m=>(m.collectionMembers||[]).forEach(line=>add(parseMemberLine(line))));
  return [...out.values()];
}
function archiveRecord(name){
  name=cleanArchiveName(name);meta.archiveLifecycle=meta.archiveLifecycle||{};
  return meta.archiveLifecycle[name]||(meta.archiveLifecycle[name]={identity:{canonical:name,aliases:[]},dismissed:{},history:[],evidence:[],deleted:null});
}
function archiveMemberIds(name){return data.filter(m=>collectionHasItem(name,m)).map(m=>Number(m.id)).filter(Number.isFinite);}
function archiveCanRevive(name, reason){
  name=cleanArchiveName(name);if(!name||!meta.deletedArchives?.[name])return true;
  const explicit=reason==="manual-create"||reason==="explicit-discovery";
  const retained=archiveStoredSuggestions(name).filter(p=>p.revivalEligible);
  const marker=meta.deletedArchives[name]||{},oldIds=new Set(marker.memberIds||[]);
  const newIds=archiveMemberIds(name).filter(id=>!oldIds.has(id));
  const evidence=retained.length>0||newIds.length>=2;
  if(!explicit&&!evidence)return false;
  delete meta.deletedArchives[name];
  ensureArchiveName(name);
  archiveRecord(name).history.push({action:"revived",at:Date.now(),reason:reason||(retained.length?"retained-suggestions":"new-library-evidence"),proposalCount:retained.length,newMemberIds:newIds});
  try{saveMeta();}catch{}
  return true;
}

function putInArchive(m, name, force){
  name = cleanArchiveName(name);
  if (!m || !name) return false;
  if(isDismissedSuggestion(name,m.title||m.titleFa,m.year))return false;
  const reviveReason=window.__cinevaArchiveDiscoveryRunning?"explicit-discovery":"member-add";if(meta.deletedArchives && meta.deletedArchives[name] && !archiveCanRevive(name,reviveReason)) return false;
  ensureArchiveName(name);
  collectionMemberAdd(name, m.id);
  if (!m.collection) m.collection = name;
  archiveRecord(name).history.push({action:"member-added",at:Date.now(),itemId:Number(m.id),source:force?"guarded-auto":"auto"});
  return true;
}
function archiveExtrasStore(name, parts){
  name = cleanArchiveName(name); if (!name) return;
  meta.manualCollectionExternal = meta.manualCollectionExternal || {};
  const cur = meta.manualCollectionExternal[name] || [];
  const map = new Map(cur.map(x => [normName(x.title)+"|"+(x.year||""), x]));
  let genuinelyNew=0, eligibleFresh=0;
  (parts||[]).forEach(p => {
    if (!p || !(p.title||p.titleFa)) return;
    const title=p.title||p.titleFa;
    if (isDismissedSuggestion(name, title, p.year)) return;
    if (data.some(m => isSameLibraryTitle(title, p.titleFa, p.year, m.title, m.titleFa, m.year))) return;
    let poster = normalizePosterUrl(p.poster||"");
    const k = normName(title)+"|"+(p.year||"");
    const prev = map.get(k);
    if (!prev) { const classification=archiveClassifyCandidate(name,p);
      map.set(k, {
      title, titleFa: p.titleFa||"", year: String(p.year||""),
      poster, rate: p.rate||"", kind: p.kind||"movie",
      tmdbId: p.tmdbId||p.id||"", id: p.tmdbId||p.id||"", collectionId:String(p.collectionId||""), qid:p.qid||"", releaseDate:p.date||p.releaseDate||"", mediaType:p.mediaType||"", description:p.description||"", source: p.source||"web",
      relationType:classification.relationType,
      confidence:classification.confidence,
      evidence:p.evidence||classification.evidence, revivalEligible:classification.eligible, evidenceKey:archiveEvidenceKey(p),
      discoveredAt:Date.now()
    }); genuinelyNew++; if(classification.eligible)eligibleFresh++; }
    else { if (poster && !prev.poster) prev.poster = poster; const classification=archiveClassifyCandidate(name,p); prev.relationType=classification.relationType; prev.confidence=classification.confidence; prev.evidence=p.evidence||classification.evidence; prev.evidenceKey=archiveEvidenceKey(p); prev.revivalEligible=classification.eligible; }
  });
  const kept = [...map.values()].filter(x => !isDismissedSuggestion(name, x.title, x.year));
  meta.manualCollectionExternal[name] = kept;
  const rec=archiveRecord(name);
  rec.evidence=rec.evidence||[];
  kept.forEach(p=>{const ek=p.evidenceKey||archiveEvidenceKey(p);if(!rec.evidence.some(x=>x.key===ek))rec.evidence.push({key:ek,title:p.title,titleFa:p.titleFa||"",year:p.year||"",relationType:p.relationType||"unknown",confidence:p.confidence||"unverified",source:p.source||"unknown",explanation:p.evidence||"",recordedAt:Date.now()});archiveRegisterRelation(name,"archive:"+name,p.title,p.relationType||"unknown",p.confidence||"unverified",p.source||"unknown",p.evidence||"");});
  if(genuinelyNew)rec.history.push({action:"new-proposals",at:Date.now(),count:genuinelyNew,source:"discovery"});
  if(meta.deletedArchives?.[name] && (kept.some(x=>x.revivalEligible)||eligibleFresh>=1)) archiveCanRevive(name,"new-proposal");
  try{ saveMeta(); }catch{}
}
function reviveArchiveIfAllowed(name){
  name = cleanArchiveName(name);
  if (!name || !meta.deletedArchives || !meta.deletedArchives[name]) return false;
  return archiveCanRevive(name,"retained-suggestions");
}
function normalizePosterUrl(p){
  if (!p) return "";
  let s = String(p).trim();
  if (!s) return "";
  if (/^idb:/.test(s)) return s;
  if (s.startsWith("//")) s = "https:" + s;
  if (/^\/([a-z0-9_]+)\//i.test(s) && typeof TMI !== "undefined") s = TMI + "w342" + s;
  else if (/^\/[a-z0-9].*\.(jpg|png|webp)/i.test(s) && typeof TMI !== "undefined") s = TMI + "w342" + s;
  else if (!/^https?:\/\//i.test(s) && s.startsWith("w") && s.includes("/") && typeof TMI !== "undefined") s = TMI + s;
  return typeof https === "function" ? https(s) : s.replace(/^http:\/\//i,"https://");
}
function buildLocalArchives(revivalReason=""){
  let linked=0;
  meta.deletedArchives=meta.deletedArchives||{};
  const engine=window.CinevaArchiveRelationsV283;
  const groups=engine?.groupByVerifiedCollection ? engine.groupByVerifiedCollection(data) : [];
  groups.forEach(group=>{
    const name=cleanArchiveName(group.name||"");
    if(!name)return;if(meta.deletedArchives[name]&&!archiveCanRevive(name,revivalReason))return;
    ensureArchiveName(name);
    group.items.forEach(item=>{
      if(!collectionHasItem(name,item)){
        collectionMemberAdd(name,item.id);
        linked++;
        archiveRecord(name).history.push({action:"member-added",at:Date.now(),itemId:Number(item.id),source:group.groupType||"verified-provider-group"});
      }
      if(group.groupType==="wikidata-franchise"){
        archiveRegisterRelation(name,String(item.wikidataQid||item.tmdbId||item.id),group.wikidataFranchiseQid,"franchise-membership","verified","wikidata-franchise","عضویت مشترک در شناسه فرنچایز Wikidata "+group.wikidataFranchiseQid);
      }else{
        archiveRegisterRelation(name,"tmdb-collection:"+group.collectionId,String(item.tmdbId||item.id),"direct-story","verified","tmdb-collection","شناسه مجموعه مشترک TMDB: "+group.collectionId);
      }
    });
  });
  /* نام، عدد عنوان یا شباهت متنی به‌تنهایی دیگر عضویت خودکار ایجاد نمی‌کند.
     عضویت‌های قبلی عمداً حذف یا بازنویسی نمی‌شوند. */
  try{saveMeta();persist();}catch{}
  return linked;
}

function autoLinkCollections(){
  return buildLocalArchives();
}
async function fetchCollectionPartsFor(m){
  if (!m || isSeries(m)) return [];
  const k = typeof tmKey === "function" ? tmKey() : "";
  if (!k) return [];
  try{
    let cid = m.collectionId;
    let tmdbId = m.tmdbId;
    if (!tmdbId){
      const q = m.title || m.titleFa || "";
      if (q){
        const sr = await shotsGet(`https://api.themoviedb.org/3/search/movie?api_key=${k}&language=en-US&query=${encodeURIComponent(q)}${m.year?`&year=${encodeURIComponent(m.year)}`:""}`, 10000);
        const ranked = (sr?.results||[]).map(x => ({x, sc: (typeof titleMatchScore==="function"?titleMatchScore(x.title, m.title||q):0)})).filter(r => r.sc >= (m.year?86:95) && (!m.year || String(r.x.release_date||"").slice(0,4)===String(m.year))).sort((a,b)=>b.sc-a.sc);
        if (ranked[0]){ tmdbId = ranked[0].x.id; m.tmdbId = tmdbId; }
      }
    }
    if (!cid && tmdbId){
      const det = await shotsGet(`https://api.themoviedb.org/3/movie/${tmdbId}?api_key=${k}&language=en-US`, 10000);
      cid = det?.belongs_to_collection?.id || "";
      if (cid) m.collectionId = cid;
      if (det?.belongs_to_collection?.name){
        const cn = faCollName(det.belongs_to_collection.name);
        if (!m.collection || m.collection.endsWith("— مجموعه")) m.collection = cn;
      }
    }
    if (!cid) return [];
    const [cen, cfa] = await Promise.all([
      shotsGet(`https://api.themoviedb.org/3/collection/${cid}?api_key=${k}&language=en-US`, 12000),
      shotsGet(`https://api.themoviedb.org/3/collection/${cid}?api_key=${k}&language=fa-IR`, 12000)
    ]);
    const faT = {};
    (cfa?.parts||[]).forEach(x => { if (x.title) faT[x.id] = x.title; });
    const parts = [...((cen?.parts?.length ? cen.parts : cfa?.parts) || [])]
      .sort((a,b) => String(a.release_date||"\uffff").localeCompare(String(b.release_date||"\uffff")));
    if (cen?.name || cfa?.name) m.collection = faCollName(cfa?.name || cen?.name) || m.collection;
    m.collectionMembers = parts.map(x => `${faT[x.id]||x.title} (${(x.release_date||"").slice(0,4)||"—"})`);
    m._collectionParts = parts.map(x => ({
      id: x.id,
      tmdbId: x.id,
      collectionId: String(cid), collectionName: m.collection||m.tmdbCollectionName||"",
      source: "tmdb-collection", relationType: "direct-story", confidence: "verified", evidence: "TMDB belongs_to_collection",
      title: x.title,
      titleFa: faT[x.id] || "",
      year: (x.release_date||"").slice(0,4),
      date: x.release_date || "",
      poster: x.poster_path ? ("https://image.tmdb.org/t/p/w342" + x.poster_path) : "",
      rate: x.vote_average ? Number(x.vote_average).toFixed(1) : ""
    }));
    return m._collectionParts;
  }catch(e){ console.warn("fetchCollectionParts", e); return []; }
}
async function wikidataSearchTitle(title,kind,year){
  try{
    const url="https://www.wikidata.org/w/api.php?action=wbsearchentities&search="+encodeURIComponent(title)+"&language=en&uselang=en&format=json&origin=*";
    const j=await safeJsonFetch(url,10000),hits=j?.search||[];
    const isTv=kind==="series";
    const ranked=hits.map(hit=>{
      const desc=String(hit.description||"");
      const typeOk=isTv?/television|tv series|animated series/i.test(desc):/film|movie/i.test(desc);
      const score=typeof titleMatchScore==="function"?titleMatchScore(hit.label||"",title):0;
      return {hit,typeOk,score};
    }).filter(x=>x.typeOk&&x.score>=88).sort((a,b)=>b.score-a.score);
    if(!ranked.length)return null;
    if(!year&&(ranked.length!==1||ranked[0].score<95))return null;
    for(const row of ranked.slice(0,4)){
      const qid=row.hit.id;
      const entity=await safeJsonFetch("https://www.wikidata.org/wiki/Special:EntityData/"+qid+".json",10000);
      const claims=entity?.entities?.[qid]?.claims||{};
      const publication=claims.P577?.[0]?.mainsnak?.datavalue?.value?.time||"";
      const entityYear=String(publication).match(/^\+?(\d{4})/)?.[1]||"";
      if(year&&String(year)!==entityYear)continue;
      const first=property=>claims[property]?.[0]?.mainsnak?.datavalue?.value?.id||"";
      const relations=window.CinevaArchiveRelationsV283?.wikidataRelationEdges?.(qid,claims)||[];
      const franchise=first("P179");
      let franchiseName="";
      if(franchise){
        const labelData=await safeJsonFetch("https://www.wikidata.org/w/api.php?action=wbgetentities&ids="+encodeURIComponent(franchise)+"&props=labels&languages=fa|en&format=json&origin=*",8000);
        const labels=labelData?.entities?.[franchise]?.labels||{};
        franchiseName=labels.fa?.value||labels.en?.value||"";
      }
      return {qid,franchise,franchiseName,previousWork:first("P155"),nextWork:first("P156"),relations,year:entityYear};
    }
    return null;
  }catch{return null;}
}

function wikidataMediaKind(description){
  const d=String(description||"").toLowerCase();
  const kind=/television|tv series|mini series|web series|animated series/.test(d)?"series":"movie";
  const mediaType=/television special|tv special/.test(d)?"ویژه تلویزیونی":/documentary/.test(d)?"مستند":/animated|animation/.test(d)?"انیمیشن":kind==="series"?"سریال":/film|movie/.test(d)?"فیلم سینمایی":"اثر مرتبط";
  return {kind,mediaType};
}
async function wikidataFranchiseMembers(qid){
  if(!qid)return [];
  try{
    const sparql=`SELECT ?item ?itemLabel ?itemDescription ?year ?poster WHERE { ?item wdt:P179 wd:${qid}. OPTIONAL { ?item wdt:P577 ?date. BIND(YEAR(?date) AS ?year) } OPTIONAL { ?item wdt:P18 ?poster. } SERVICE wikibase:label { bd:serviceParam wikibase:language "en,fa". } } LIMIT 100`;
    const url="https://query.wikidata.org/sparql?format=json&query="+encodeURIComponent(sparql);
    const j=await safeJsonFetch(url,12000);return (j?.results?.bindings||[]).map(b=>{const type=wikidataMediaKind(b.itemDescription?.value||"");return {title:b.itemLabel?.value||"",year:b.year?.value||"",poster:b.poster?.value||"",qid:b.item?.value?.split("/").pop()||"",description:b.itemDescription?.value||"",kind:type.kind,mediaType:type.mediaType};}).filter(x=>x.title);
  }catch{return [];}
}
async function wikidataDirectRelated(qid){
  if(!/^Q\d+$/.test(String(qid||"")))return [];
  try{
    const sparql='SELECT DISTINCT ?item ?itemLabel ?itemDescription ?date ?poster ?relation WHERE { '+
      '{ wd:'+qid+' wdt:P155 ?item. BIND("prequel" AS ?relation) } UNION '+
      '{ wd:'+qid+' wdt:P156 ?item. BIND("sequel" AS ?relation) } UNION '+
      '{ ?item wdt:P155 wd:'+qid+'. BIND("sequel" AS ?relation) } UNION '+
      '{ ?item wdt:P156 wd:'+qid+'. BIND("prequel" AS ?relation) } '+
      'OPTIONAL { ?item wdt:P577 ?date. } OPTIONAL { ?item wdt:P18 ?poster. } '+
      'SERVICE wikibase:label { bd:serviceParam wikibase:language "en,fa". } } LIMIT 100';
    const endpoint="https://query.wikidata.org/sparql?format=json&query="+encodeURIComponent(sparql);
    const j=await safeJsonFetch(endpoint,12000);
    return (j?.results?.bindings||[]).map(b=>({
      title:b.itemLabel?.value||"",year:b.date?.value?.slice(0,4)||"",
      poster:b.poster?.value||"",qid:b.item?.value?.split("/").pop()||"",
      ...wikidataMediaKind(b.itemDescription?.value||""),description:b.itemDescription?.value||"",source:"wikidata-direct",
      relationType:b.relation?.value||"unknown",confidence:"probable",
      evidence:"Wikidata P155/P156 جهت‌دار"
    })).filter(x=>x.title&&/^Q\d+$/.test(x.qid));
  }catch{return [];}
}

// Strict recommendation poster gate: a candidate is accepted only after the actual image loads.
const __recPosterCheckCache = new Map();
function recommendationPosterLoads(url){
  const src=normalizePosterUrl(url||""); if(!src || /^idb:/i.test(src)) return Promise.resolve(false);
  if(__recPosterCheckCache.has(src)) return __recPosterCheckCache.get(src);
  const task=new Promise(resolve=>{
    const im=new Image(); let done=false;
    const finish=v=>{if(done)return;done=true;clearTimeout(timer);im.onload=im.onerror=null;resolve(!!v);};
    const timer=setTimeout(()=>finish(false),7500);
    im.onload=()=>finish(im.naturalWidth>24&&im.naturalHeight>36);
    im.onerror=()=>finish(false); im.referrerPolicy="no-referrer"; im.src=src;
  });
  __recPosterCheckCache.set(src,task); return task;
}
async function recommendationPosterStrict(row){
  const kind=(row.kind==="series"||row.kind==="tv")?"series":"movie";
  const candidates=[];
  const saved=normalizePosterUrl(row.poster||""); if(saved)candidates.push(saved);
  // Search trusted poster providers if a saved image is absent or invalid.
  for(const candidate of candidates){if(await recommendationPosterLoads(candidate))return candidate;}
  try{
    const resolved=await tmdbPosterFor(row.titleEn||row.title||row.titleFa,row.year,kind);
    if(resolved&&await recommendationPosterLoads(resolved))return resolved;
  }catch{}
  // Last free fallback: Wikipedia summary thumbnail, but still verify that the image really loads.
  try{
    const q=encodeURIComponent((row.titleEn||row.title||row.titleFa)+" "+(row.year||"")+(kind==="series"?" television series":" film"));
    const search=await safeJsonFetch("https://en.wikipedia.org/w/api.php?origin=*&action=query&format=json&list=search&srsearch="+q+"&srlimit=3",9000);
    for(const hit of (search?.query?.search||[]).slice(0,3)){
      const summary=await safeJsonFetch("https://en.wikipedia.org/api/rest_v1/page/summary/"+encodeURIComponent(hit.title),9000);
      const image=summary?.thumbnail?.source||summary?.originalimage?.source||"";
      if(image&&await recommendationPosterLoads(image))return normalizePosterUrl(image);
    }
  }catch{}
  return "";
}
// Best-effort multi-provider poster search. A missing image never hides the title.
async function recommendationPosterResolve(row){
  const title=String(row.titleEn||row.title||row.titleFa||"").trim(),year=String(row.year||""),kind=(row.kind==="series"||row.kind==="tv")?"series":"movie";
  if(!title)return "";
  const saved=normalizePosterUrl(row.poster||"");if(saved&&await recommendationPosterLoads(saved))return saved;
  try{const p=await tmdbPosterFor(title,year,kind);if(p&&await recommendationPosterLoads(p))return p;}catch{}
  // Wikipedia article thumbnails, multiple title matches
  try{const q=encodeURIComponent(`${title} ${year} ${kind==="series"?"television series":"film"}`);const j=await safeJsonFetch(`https://en.wikipedia.org/w/api.php?origin=*&action=query&format=json&list=search&srsearch=${q}&srlimit=5`,10000);
    for(const hit of (j?.query?.search||[])){const summary=await safeJsonFetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(hit.title)}`,9000);const im=summary?.thumbnail?.source||summary?.originalimage?.source||"";if(im&&await recommendationPosterLoads(im))return im;}
  }catch{}
  // Wikimedia Commons search as a further free fallback
  try{const q=encodeURIComponent(`${title} ${year} poster`);const j=await safeJsonFetch(`https://commons.wikimedia.org/w/api.php?origin=*&action=query&format=json&generator=search&gsrsearch=${q}&gsrnamespace=6&gsrlimit=8&prop=imageinfo&iiprop=url&iiurlwidth=500`,10000);
    const pages=Object.values(j?.query?.pages||{});for(const pg of pages){const im=pg?.imageinfo?.[0]?.thumburl||pg?.imageinfo?.[0]?.url||"";if(im&&await recommendationPosterLoads(im))return im;}
  }catch{}
  return "";
}

async function tmdbPosterFor(title,year,kind){
  if (!title) return "";
  const key = tmKey();
  try{
    if (key){
      const path = kind==="series" ? "search/tv" : "search/movie";
      const j = await safeJsonFetch(`${TM}/${path}?api_key=${key}&language=en-US&query=${encodeURIComponent(title)}${year?`&${kind==="series"?"first_air_date_year":"year"}=${year}`:""}`, 10000);
      const hit = (j?.results||[]).find(x => titleMatchScore(x.title||x.name, title) >= 70) || j?.results?.[0];
      if (hit?.poster_path) return normalizePosterUrl(TMI + "w342" + hit.poster_path);
    }
  }catch{}
  /* پشتیبان: Cinemeta */
  try{
    const type = kind==="series" ? "series" : "movie";
    const j = await safeJsonFetch(`https://v3-cinemeta.strem.io/catalog/${type}/top/search=${encodeURIComponent(title)}.json`, 9000);
    const hit = (j?.metas||[]).find(x => titleMatchScore(x.name, title) >= 70) || (j?.metas||[])[0];
    if (hit?.poster) return normalizePosterUrl(hit.poster);
  }catch{}
  /* پشتیبان: OMDb */
  try{
    const ok = (typeof omdbKey === "function" ? omdbKey() : "") || "";
    if (ok){
      const j = await safeJsonFetch(`https://www.omdbapi.com/?apikey=${ok}&t=${encodeURIComponent(title)}${year?`&y=${year}`:""}${kind==="series"?"&type=series":""}`, 9000);
      if (j && j.Poster && j.Poster !== "N/A") return normalizePosterUrl(j.Poster);
    }
  }catch{}
  return "";
}

async function fetchDeepRelated(m, progress){
  const out = [];
  const kind = isSeries(m) ? "series" : "movie";
  const key = typeof tmKey === "function" ? tmKey() : "";
  const title = m.title || m.titleFa || "";
  if (!title) return out;
  progress?.("جستجوی عمیق روابط…");
  /* ۱) دنباله عددی محلی */
  const stem = sequelStem(title);
  if (stem && stem.length >= 3){
    data.forEach(x => {
      if (x.id === m.id) return;
      if (sequelStem(x.title) === stem || sequelStem(x.titleFa||"") === stem){
        out.push({ title: x.title, titleFa: x.titleFa||"", year: x.year, poster: x.poster, kind: isSeries(x)?"series":"movie", tmdbId: x.tmdbId, source: "local-stem", relationType:"unknown", confidence:"unverified" });
      }
    });
  }
  if (!key) return out;
  try{
    let id = m.tmdbId;
    if (!id){
      const path = kind==="series"?"search/tv":"search/movie";
      const sr = await shotsGet(`${TM}/${path}?api_key=${key}&language=en-US&query=${encodeURIComponent(title)}${m.year?`&${kind==="series"?"first_air_date_year":"year"}=${m.year}`:""}`, 10000);
      const ranked = (sr?.results||[]).map(x=>({x,sc:titleMatchScore(x.title||x.name,title)})).filter(r=>r.sc>=78).sort((a,b)=>b.sc-a.sc);
      if (ranked[0]){ id = ranked[0].x.id; m.tmdbId = id; }
    }
    if (!id) return out;
    const endpoint = kind==="series"?"tv":"movie";
    /* belongs_to_collection / recommendations / similar */
    const [det, rec, sim] = await Promise.all([
      shotsGet(`${TM}/${endpoint}/${id}?api_key=${key}&language=en-US`, 10000),
      shotsGet(`${TM}/${endpoint}/${id}/recommendations?api_key=${key}&language=en-US`, 10000),
      shotsGet(`${TM}/${endpoint}/${id}/similar?api_key=${key}&language=en-US`, 10000)
    ]);
    if (kind==="movie" && det?.belongs_to_collection?.id){
      try{
        const col = await shotsGet(`${TM}/collection/${det.belongs_to_collection.id}?api_key=${key}&language=en-US`, 10000);
        (col?.parts||[]).forEach(p => out.push({
          title: p.title, year: String(p.release_date||"").slice(0,4),
          poster: p.poster_path ? TMI+"w342"+p.poster_path : "",
          tmdbId: p.id, kind: "movie", source: "tmdb-collection"
        }));
      }catch{}
    }
    for (const x of [...(rec?.results||[]).map(x=>({...x,__archiveSource:"tmdb-recommendations"})), ...(sim?.results||[]).map(x=>({...x,__archiveSource:"tmdb-similar"}))]){
      const nm = x.title || x.name || "";
      const sc = titleMatchScore(nm, title);
      const stemOk = stem && stem.length >= 3 && sequelStem(nm) === stem;
      /* دقیق اما نه خشک: هم‌پایه یا امتیاز خوب */
      if (!stemOk && sc < 62) continue;
      if (!stemOk && sc < 78 && !(x.vote_count > 500 && sc >= 62)) continue;
      out.push({
        title: nm,
        year: String(x.release_date||x.first_air_date||"").slice(0,4),
        poster: x.poster_path ? TMI+"w342"+x.poster_path : "",
        rate: x.vote_average ? Number(x.vote_average).toFixed(1) : "",
        tmdbId: x.id, kind: x.title != null && x.name == null ? "movie" : (kind),
        source: x.__archiveSource||"tmdb-related"
      });
    }
  }catch(e){ console.warn("fetchDeepRelated", e); }
  return out;
}



const SERIES_SPINOFF_HINTS = [
  { re: /\bberlin\b|برلین/i, titles: ["Money Heist", "La Casa de Papel", "Berlin"], archive: "خانه کاغذی" },
  { re: /money heist|la casa de papel|casa de papel|خانه کاغذی/i, titles: ["Berlin", "Money Heist: Korea"], archive: "خانه کاغذی" },
  { re: /breaking bad/i, titles: ["Better Call Saul", "El Camino"], archive: "بریکینگ بد" },
  { re: /better call saul/i, titles: ["Breaking Bad", "El Camino"], archive: "بریکینگ بد" },
  { re: /the boys\b/i, titles: ["Gen V"], archive: "The Boys" },
  { re: /\bgen v\b/i, titles: ["The Boys"], archive: "The Boys" },
  { re: /game of thrones/i, titles: ["House of the Dragon"], archive: "بازی تاج و تخت" },
  { re: /house of the dragon/i, titles: ["Game of Thrones"], archive: "بازی تاج و تخت" },
  { re: /stranger things/i, titles: [], archive: "Stranger Things" },
  { re: /the witcher/i, titles: ["The Witcher: Blood Origin"], archive: "ویچر" },
  { re: /narcos\b/i, titles: ["Narcos: Mexico"], archive: "نارکوها" },
  { re: /narcos:\s*mexico/i, titles: ["Narcos"], archive: "نارکوها" },
];
async function expandSeriesSpinoffs(m, progress){
  if (!m || !isSeries(m)) return [];
  const t = itemSearchText(m);
  const found = [];
  for (const hint of SERIES_SPINOFF_HINTS){
    if (!hint.re.test(t)) continue;
    /* نام سریال/اسپین‌آف فقط سرنخ است؛ عضویت خودکار انجام نمی‌شود. */
    for (const title of hint.titles){
      progress?.("اسپین‌آف: " + title);
      let poster = "", year = "", tmdbId = "", rate = "";
      try{
        const k = typeof tmKey === "function" ? tmKey() : "";
        if (k){
          const j = await shotsGet(`${TM}/search/tv?api_key=${k}&query=${encodeURIComponent(title)}&language=en-US`, 10000);
          const hit = (j?.results||[])[0];
          if (hit){
            poster = hit.poster_path ? (TMI+"w342"+hit.poster_path) : "";
            year = String(hit.first_air_date||"").slice(0,4);
            tmdbId = hit.id;
            rate = hit.vote_average ? Number(hit.vote_average).toFixed(1) : "";
          }
        }
        if (!poster){
          try{
            const cm = await shotsGet(`https://v3-cinemeta.strem.io/catalog/series/top/search=${encodeURIComponent(title)}.json`, 8000);
            const hit = (cm?.metas||[])[0];
            if (hit){ poster = normalizePosterUrl(hit.poster||""); year = year || String(hit.releaseInfo||"").slice(0,4); }
          }catch{}
        }
      }catch{}
      found.push({ title, titleFa: "", year, poster, rate, kind: "series", tmdbId, id: tmdbId, source: "spinoff-hint" });
      const lib = findInLibrary(title, year);
      /* اثر موجود در کتابخانه فقط با شناسه رابطه معتبر گروه‌بندی می‌شود. */
    }
    if (hint.archive) archiveExtrasStore(hint.archive, found);
  }
  /* TVMaze: جستجوی show و پیشنهادهای مرتبط از نام */
  try{
    progress?.("TVMaze روابط سریال…");
    const tv = await shotsGet(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent(m.title||m.titleFa||"")}`, 8000);
    const show = (tv||[])[0]?.show;
    if (show?.id){
      /* صفحات ویکی‌مانند: shows with similar name in index */
      const more = await shotsGet(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent((m.title||"").split(":")[0].trim())}`, 8000);
      for (const row of (more||[]).slice(0, 10)){
        const s = row.show; if (!s?.name || s.id === show.id) continue;
        const sc = titleMatchScore(s.name, m.title||"");
        /* حتی اگر اسم یکی نباشد، اگر اشتراک کلمهٔ اصلی دارد */
        const stem = sequelStem(m.title||"");
        const stemOk = stem && stem.length >= 4 && (sequelStem(s.name)===stem || normName(s.name).includes(normName(stem)));
        if (sc < 48 && !stemOk) continue;
        found.push({
          title: s.name, year: String(s.premiered||"").slice(0,4),
          poster: normalizePosterUrl(s.image?.medium||s.image?.original||""),
          kind: "series", source: "tvmaze-related"
        });
      }
    }
  }catch{}
  /* TMDB keywords + recommendations already in freeRelated — اینجا keyword spin-off */
  try{
    const k = typeof tmKey === "function" ? tmKey() : "";
    if (k && m.tmdbId){
      const kw = await shotsGet(`${TM}/tv/${m.tmdbId}/keywords?api_key=${k}`, 8000);
      const hasSpin = (kw?.results||[]).some(x => /spin.?off|prequel|sequel/i.test(x.name||""));
      if (hasSpin){
        const rec = await shotsGet(`${TM}/tv/${m.tmdbId}/recommendations?api_key=${k}&language=en-US`, 10000);
        for (const x of (rec?.results||[]).slice(0, 12)){
          found.push({
            title: x.name, year: String(x.first_air_date||"").slice(0,4),
            poster: x.poster_path ? TMI+"w342"+x.poster_path : "",
            tmdbId: x.id, kind: "series", source: "tmdb-recommendations"
          });
        }
      }
    }
  }catch{}
  return found;
}

async function freeRelatedSearch(m, progress){
  const out = [];
  const title = (m.title || m.titleFa || "").trim();
  if (!title) return out;
  const kind = isSeries(m) ? "series" : "movie";
  const stem = sequelStem(title);
  progress?.("جستجوی آزاد روابط…");

  /* محلی: هم‌پایهٔ نام */
  if (stem && stem.length >= 3){
    data.forEach(x => {
      if (x.id === m.id) return;
      const s2 = sequelStem(x.title) || sequelStem(x.titleFa||"");
      if (s2 && s2 === stem){
        out.push({ title: x.title, titleFa: x.titleFa||"", year: x.year, poster: x.poster||"", kind: isSeries(x)?"series":"movie", tmdbId: x.tmdbId, source: "local-stem", relationType:"unknown", confidence:"unverified" });
      }
    });
  }

  /* IMDb suggest */
  try{
    const j = await shotsGet(`https://v2.sg.media-imdb.com/suggestion/x/${encodeURIComponent(title)}.json`, 8000);
    for (const row of (j?.d||[]).slice(0, 12)){
      if (!row || !row.l) continue;
      if (/tvEpisode|videoGame|podcast/i.test(String(row.qid||""))) continue;
      const isSer = /tvSeries|tvMiniSeries/i.test(String(row.qid||""));
      if (kind==="movie" && isSer) continue;
      if (kind==="series" && !isSer && row.qid) continue;
      const sc = titleMatchScore(row.l, title);
      const stemOk = stem && stem.length>=3 && sequelStem(row.l)===stem;
      if (!stemOk && sc < 55) continue;
      out.push({
        title: row.l,
        year: row.y ? String(row.y) : "",
        poster: row.i?.imageUrl ? normalizePosterUrl(row.i.imageUrl) : "",
        kind: isSer ? "series" : "movie",
        imdbId: row.id,
        source: "imdb-suggest", relationType:"unknown", confidence:"unverified"
      });
    }
  }catch(e){ console.warn("imdb suggest", e); }

  /* Cinemeta */
  try{
    for (const type of (kind==="series"?["series","movie"]:["movie","series"])){
      const j = await shotsGet(`https://v3-cinemeta.strem.io/catalog/${type}/top/search=${encodeURIComponent(title)}.json`, 9000);
      for (const meta of (j?.metas||[]).slice(0, 10)){
        if (!meta?.name) continue;
        const sc = titleMatchScore(meta.name, title);
        const stemOk = stem && stem.length>=3 && sequelStem(meta.name)===stem;
        if (!stemOk && sc < 55) continue;
        out.push({
          title: meta.name,
          year: meta.releaseInfo ? String(meta.releaseInfo).slice(0,4) : "",
          poster: normalizePosterUrl(meta.poster||""),
          kind: type==="series"?"series":"movie",
          tmdbId: "",
          source: "cinemeta", relationType:"unknown", confidence:"unverified"
        });
      }
    }
  }catch(e){ console.warn("cinemeta", e); }

  /* TVMaze for series */
  if (kind==="series"){
    try{
      const j = await shotsGet(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent(title)}`, 8000);
      for (const row of (j||[]).slice(0, 8)){
        const show = row.show; if (!show?.name) continue;
        const sc = titleMatchScore(show.name, title);
        if (sc < 60 && !(stem && sequelStem(show.name)===stem)) continue;
        out.push({
          title: show.name,
          year: String(show.premiered||"").slice(0,4),
          poster: normalizePosterUrl(show.image?.medium||show.image?.original||""),
          kind: "series",
          source: "tvmaze", relationType:"unknown", confidence:"unverified"
        });
      }
    }catch{}
  }

  /* TMDB اگر کلید باشد */
  try{
    const key = (typeof tmKey === "function" ? tmKey() : "") || "";
    if (key){
      const path = kind==="series"?"search/tv":"search/movie";
      const sr = await shotsGet(`${TM}/${path}?api_key=${key}&language=en-US&query=${encodeURIComponent(title)}${m.year?`&${kind==="series"?"first_air_date_year":"year"}=${m.year}`:""}`, 10000);
      const hit = (sr?.results||[]).find(x => titleMatchScore(x.title||x.name, title)>=70) || (sr?.results||[])[0];
      if (hit?.id){
        m.tmdbId = m.tmdbId || hit.id;
        const endpoint = kind==="series"?"tv":"movie";
        const [rec, sim, det] = await Promise.all([
          shotsGet(`${TM}/${endpoint}/${hit.id}/recommendations?api_key=${key}&language=en-US`, 10000),
          shotsGet(`${TM}/${endpoint}/${hit.id}/similar?api_key=${key}&language=en-US`, 10000),
          shotsGet(`${TM}/${endpoint}/${hit.id}?api_key=${key}&language=en-US`, 10000)
        ]);
        if (kind==="movie" && det?.belongs_to_collection?.id){
          try{
            const col = await shotsGet(`${TM}/collection/${det.belongs_to_collection.id}?api_key=${key}&language=en-US`, 10000);
            for (const p of (col?.parts||[])){
              out.push({ title: p.title, year: String(p.release_date||"").slice(0,4), poster: p.poster_path?TMI+"w342"+p.poster_path:"", tmdbId: p.id, kind:"movie", source:"tmdb-collection" });
            }
          }catch{}
        }
        for (const x of [...(rec?.results||[]), ...(sim?.results||[])].slice(0, 15)){
          const nm = x.title||x.name||"";
          const sc = titleMatchScore(nm, title);
          const stemOk = stem && stem.length>=3 && sequelStem(nm)===stem;
          if (!stemOk && sc < 50) continue;
          out.push({
            title: nm, year: String(x.release_date||x.first_air_date||"").slice(0,4),
            poster: x.poster_path?TMI+"w342"+x.poster_path:"",
            rate: x.vote_average?Number(x.vote_average).toFixed(1):"",
            tmdbId: x.id, kind: x.name && !x.title ? "series" : "movie", source: "tmdb"
          });
        }
      }
    }
  }catch(e){ console.warn("tmdb related", e); }

  /* یکتا */
  const map = new Map();
  for (const p of out){
    if (!p.title) continue;
    if (isDismissedSuggestion(m.collection||"", p.title, p.year)) continue;
    const k = normName(p.title)+"|"+(p.year||"");
    if (!map.has(k)) map.set(k, p);
    else if (p.poster && !map.get(k).poster) map.get(k).poster = p.poster;
  }
  return [...map.values()];
}

async function enrichCollectionByExternalSources(m,progress){
  if(!m)return [];
  const kind=isSeries(m)?"series":"movie", name=m.title||m.titleFa||"";
  let discovered=[];
  try{ discovered = await freeRelatedSearch(m, progress); }catch(e){ console.warn(e); }
  progress?.(`جستجوی وب‌داده برای ${name}`);
  const wd=await wikidataSearchTitle(name,kind,m.year);
  const wdIdentityAccepted=!!wd?.qid&&(!m.wikidataQid||m.wikidataQid===wd.qid);
  if(wdIdentityAccepted){
    m.wikidataQid=wd.qid;
    if(wd.franchise){m.wikidataFranchiseQid=wd.franchise;m.wikidataFranchiseName=wd.franchiseName||"";}
  }
  if(wdIdentityAccepted&&wd.franchise){
    progress?.(`مجموعهٔ Wikidata شناسایی شد: ${wd.franchiseName||wd.franchise}`);
    const franchiseMembers=await wikidataFranchiseMembers(wd.franchise);
    franchiseMembers.forEach(p=>{
      if(!p.qid||!p.year)return;
      const match=data.find(row=>String(row.year||"")===String(p.year)&&(
        normName(row.title)===normName(p.title)||normName(row.titleFa)===normName(p.title)||
        normName(row.title)===normName(p.titleFa)||normName(row.titleFa)===normName(p.titleFa)
      ));
      if(match&&(!match.wikidataQid||match.wikidataQid===p.qid)){
        match.wikidataQid=p.qid;
        match.wikidataFranchiseQid=wd.franchise;
        match.wikidataFranchiseName=wd.franchiseName||"";
        p.match=match;
      }
    });
    discovered=franchiseMembers.map(x=>({...x,source:"wikidata-franchise",relationType:"franchise-membership",confidence:"probable",evidence:"Wikidata P179 series/franchise membership"}));
  }
  if(wdIdentityAccepted){progress?.("بررسی ارتباط مستقیم دنباله/پیش‌درآمد در Wikidata");discovered=[...discovered,...(await wikidataDirectRelated(wd.qid))];}
  try{discovered=[...discovered,...await expandSeriesSpinoffs(m,progress)];}catch{}
  try{discovered=[...discovered,...await fetchDeepRelated(m,progress)];}catch{}
  // مجموعه رسمی فیلم در TMDB
  if(kind==="movie")try{
    const old=await fetchCollectionPartsFor(m);
    discovered=[...discovered,...(old||[]).map(x=>({title:x.title,titleFa:x.titleFa,year:x.year,date:x.date||"",releaseDate:x.date||"",poster:x.poster,qid:"",id:x.id,tmdbId:x.id,collectionId:String(x.collectionId||m.collectionId||""),collectionName:x.collectionName||m.collection||"",kind:"movie",source:"tmdb-collection",relationType:"direct-story",confidence:"verified",evidence:"TMDB belongs_to_collection"}))];
  }catch{}
  // برای سریال: فقط آثار هم‌خانوادهٔ نام پایه از similar/recommendations + جستجوی اسپین‌آف
  if(kind==="series")try{
    const key = typeof tmKey==="function"?tmKey():"";
    if(key){
      let id=m.tmdbId;
      if(!id){
        const sr=await shotsGet(`https://api.themoviedb.org/3/search/tv?api_key=${key}&language=en-US&query=${encodeURIComponent(m.title||"")}${m.year?`&first_air_date_year=${encodeURIComponent(m.year)}`:""}`,10000);
        const ranked=(sr?.results||[]).map(x=>({x,sc:titleMatchScore(x.name,m.title)})).filter(r=>r.sc>=70).sort((a,b)=>b.sc-a.sc);
        if(ranked[0]){id=ranked[0].x.id;m.tmdbId=id;}
      }
      if(id){
        const [rec,sim]=await Promise.all([
          shotsGet(`https://api.themoviedb.org/3/tv/${id}/recommendations?api_key=${key}&language=en-US`,10000),
          shotsGet(`https://api.themoviedb.org/3/tv/${id}/similar?api_key=${key}&language=en-US`,10000)
        ]);
        const stem=sequelStem(m.title);
        for(const x of [...(rec?.results||[]),...(sim?.results||[])]){
          if(!x?.id) continue;
          const stemOk = stem && stem.length>=4 && sequelStem(x.name)===stem;
          const sc = titleMatchScore(x.name, m.title);
          /* سخت‌گیرانه: فقط هم‌خانوادهٔ نام یا امتیاز خیلی بالا با اشتراک stem کوتاه */
          if(!stemOk && sc < 40) continue;
          discovered.push({
            title:x.name, titleFa:"", year:String(x.first_air_date||"").slice(0,4),
            poster:x.poster_path?("https://image.tmdb.org/t/p/w342"+x.poster_path):"",
            tmdbId:x.id, kind:"series", rate:x.vote_average?Number(x.vote_average).toFixed(1):""
          });
        }
      }
    }
  }catch{}
  const unique=new Map();
  for(const x of discovered){if(!x.title)continue;const match=findInLibrary(x.title,x.year);const key=match?`lib:${match.id}`:`${normName(x.title)}|${x.year||""}`;if(!unique.has(key))unique.set(key,{...x,match});}
  const parts=[...unique.values()];
  for(let i=0;i<parts.length;i++){
    const p=parts[i];if(!p.poster&&!p.match?.poster)p.poster=await tmdbPosterFor(p.title,p.year,kind);
    if(p.match){p.poster=p.poster||p.match.poster||"";}
    progress?.(`تکمیل پوستر و تطبیق ${i+1} از ${parts.length}: ${p.title}`);
  }
  if(parts.length){
    m.collectionMembers=parts.map(p=>`${p.titleFa||p.title} (${p.year||"—"})`);
    m._collectionParts=parts.map(p=>({id:p.tmdbId||p.qid||"",tmdbId:p.tmdbId||"",qid:p.qid||"",collectionId:String(p.collectionId||m.collectionId||""),title:p.title,titleFa:p.titleFa||"",year:String(p.year||""),date:p.date||"",releaseDate:p.date||"",poster:p.poster||"",rate:p.rate||"",kind:p.kind||kind,mediaType:p.mediaType||"",description:p.description||"",source:p.source||(p.qid?"wikidata":"tmdb"),relationType:p.relationType||"unknown",confidence:archiveClassifyCandidate(m.collection||"",p).confidence,evidence:p.evidence||archiveClassifyCandidate(m.collection||"",p).evidence}));
  }
  return parts;
}
async function refreshCollectionOnly(key){
  jobStart("coll","جستجوی ارتباطات مجموعه","آماده‌سازی…");
  const seeds=data.filter(m=>collectionHasItem(key,m));
  if(!seeds.length){jobDone("coll","این مجموعه عضو آرشیوی ندارد.",3500);return;}
  let checked=0,proposals=0,errors=0;
  try{
    for(let i=0;i<seeds.length;i++){
      const m=seeds[i],label=m.titleFa||m.title||"عنوان نامشخص";
      jobUpdate("coll",(i+1)+" / "+seeds.length+" · "+label,Math.round((i+1)/seeds.length*85));
      try{
        const parts=await archiveDiscoverCached(m,msg=>jobUpdate("coll",label+" · "+msg,Math.round((i+1)/seeds.length*85)),true)||[];
        registerVerifiedTmdbCollectionMatches(m,parts);
        registerVerifiedWikidataRelations(key,m,parts);
        archiveExtrasStore(key,parts);
        proposals+=parts.length;
      }catch{errors++;}
      checked++;
      await new Promise(resolve=>setTimeout(resolve,80));
    }
    buildLocalArchives();
    try{persist();saveMeta();}catch{}
    jobDone("coll","پایان · "+checked+" عضو بررسی · "+proposals+" پیشنهاد · "+errors+" خطا",4500);
    openCollectionView(key);
  }catch(err){console.error("collection scan",err);jobDone("coll","جستجوی مجموعه متوقف شد",3500);}
}
function registerVerifiedTmdbCollectionMatches(seed,parts){
  const collectionId=String(seed?.collectionId||parts?.find(p=>p.source==="tmdb-collection"&&p.collectionId)?.collectionId||"");
  if(!/^\d+$/.test(collectionId))return 0;
  const name=String(seed.collection||seed.tmdbCollectionName||parts?.find(p=>p.collectionName)?.collectionName||"");
  if(!seed.collection&&name)seed.tmdbCollectionName=name;
  let matched=0;
  for(const candidate of parts||[]){
    if(candidate.source!=="tmdb-collection"||String(candidate.collectionId||"")!==collectionId)continue;
    const tmdbId=String(candidate.tmdbId||candidate.id||"");
    if(!/^\d+$/.test(tmdbId))continue;
    const local=data.find(row=>Number(row.id)!==Number(seed.id)&&String(row.tmdbId||"")===tmdbId);
    if(!local)continue;
    if(local.collectionId&&String(local.collectionId)!==collectionId)continue;
    local.collectionId=collectionId;
    if(name)local.tmdbCollectionName=name;
    matched++;
  }
  return matched;
}
function registerVerifiedWikidataRelations(name,seed,parts){
  if(!seed?.wikidataQid)return 0;
  let linked=0;
  for(const candidate of parts||[]){
    if(candidate.source!=="wikidata-direct"||!/^Q\d+$/.test(String(candidate.qid||""))||!["prequel","sequel"].includes(candidate.relationType)||!candidate.year)continue;
    const match=data.find(row=>String(row.year||"")===String(candidate.year)&&isSeries(row)===isSeries(seed)&&(
      normName(row.title)===normName(candidate.title)||normName(row.titleFa)===normName(candidate.title)||
      normName(row.title)===normName(candidate.titleFa)||normName(row.titleFa)===normName(candidate.titleFa)
    ));
    if(!match||Number(match.id)===Number(seed.id)||(match.wikidataQid&&match.wikidataQid!==candidate.qid))continue;
    match.wikidataQid=candidate.qid;
    const titles=[seed.titleFa||seed.title||"",match.titleFa||match.title||""].sort((a,b)=>a.localeCompare(b,"fa"));
    const archiveName=cleanArchiveName(name||("آثار مرتبط با "+titles.join(" و ")));
    if(!archiveName)continue;
    ensureArchiveName(archiveName);
    if(!collectionHasItem(archiveName,seed))collectionMemberAdd(archiveName,seed.id);
    if(!collectionHasItem(archiveName,match))collectionMemberAdd(archiveName,match.id);
    archiveRegisterRelation(archiveName,seed.wikidataQid,match.wikidataQid,candidate.relationType,"verified","wikidata-direct",candidate.evidence||"رابطه P155/P156 همراه با تطبیق دقیق عنوان، سال و نوع اثر");
    linked++;
  }
  return linked;
}
async function discoverForOpenedTitle(id){
  const item=data.find(row=>Number(row.id)===Number(id));
  if(!item)return;
  jobStart("coll","کشف ارتباطات اثر",item.titleFa||item.title||"");
  try{
    const parts=await archiveDiscoverCached(item,msg=>jobUpdate("coll",msg,45))||[];
    if(!parts.length){
      jobDone("coll","رابطه معتبر یا پیشنهاد تازه‌ای پیدا نشد",3500);
      toast("برای این اثر پیشنهاد تازه‌ای پیدا نشد");
      return;
    }
    const existing=Object.keys(meta.collectionMemberships||{}).filter(name=>collectionHasItem(name,item)).map(cleanArchiveName);
    const archiveName=cleanArchiveName(item.collection||item.tmdbCollectionName||item.wikidataFranchiseName||(existing[0]||("آثار مرتبط با "+(item.titleFa||item.title))));
    registerVerifiedTmdbCollectionMatches(item,parts);
    registerVerifiedWikidataRelations(archiveName,item,parts);
    ensureArchiveName(archiveName);
    if(item.collectionId)putInArchive(item,archiveName,true);
    archiveExtrasStore(archiveName,parts);
    buildLocalArchives();
    try{persist();saveMeta();}catch{}
    jobDone("coll",parts.length+" نامزد بررسی شد · پیشنهادها آماده‌اند",3000);
    openCollectionView(archiveName);
  }catch(error){
    console.warn("discover opened title",error);
    jobDone("coll","کشف ارتباطات ناموفق بود",3500);
    toast("اتصال منابع یا دریافت ارتباطات با خطا روبه‌رو شد");
  }
}
document.addEventListener("click",event=>{
  const button=event.target.closest("[data-archive-discover-item]");
  if(!button)return;
  event.preventDefault();
  event.stopPropagation();
  discoverForOpenedTitle(button.dataset.archiveDiscoverItem);
});
async function archiveDiscoverCached(item,progress,force=false){
  const key=String(item.tmdbId||"")+"|"+(isSeries(item)?"series":"movie")+"|"+String(item.year||"")+"|"+normName(item.title||item.titleFa||"");
  meta.archiveDiscoveryCache=meta.archiveDiscoveryCache||{};
  const cached=meta.archiveDiscoveryCache[key];
  if(!force&&cached&&Date.now()-Number(cached.at||0)<86400000&&Array.isArray(cached.parts)){
    item.collectionMembers=cached.collectionMembers||item.collectionMembers||[];
    item._collectionParts=cached.collectionParts||item._collectionParts||[];
    if(cached.wikidataQid)item.wikidataQid=cached.wikidataQid;
    if(cached.wikidataFranchiseQid)item.wikidataFranchiseQid=cached.wikidataFranchiseQid;
    if(cached.wikidataFranchiseName)item.wikidataFranchiseName=cached.wikidataFranchiseName;
    if(cached.collectionId)item.collectionId=cached.collectionId;
    if(cached.collection)item.collection=cached.collection;
    if(cached.tmdbCollectionName)item.tmdbCollectionName=cached.tmdbCollectionName;
    progress?.("استفاده از کش معتبر");
    return cached.parts.map(x=>({...x}));
  }
  const parts=await enrichCollectionByExternalSources(item,progress)||[];
  meta.archiveDiscoveryCache[key]={at:Date.now(),parts:parts.slice(0,30).map(x=>({...x,match:undefined})),collectionMembers:(item.collectionMembers||[]).slice(0,30),collectionParts:(item._collectionParts||[]).slice(0,30),wikidataQid:item.wikidataQid||"",wikidataFranchiseQid:item.wikidataFranchiseQid||"",wikidataFranchiseName:item.wikidataFranchiseName||"",collectionId:item.collectionId||"",collection:item.collection||"",tmdbCollectionName:item.tmdbCollectionName||""};
  const keys=Object.keys(meta.archiveDiscoveryCache);
  if(keys.length>80){
    keys.sort((a,b)=>Number(meta.archiveDiscoveryCache[a]?.at||0)-Number(meta.archiveDiscoveryCache[b]?.at||0));
    keys.slice(0,keys.length-80).forEach(k=>delete meta.archiveDiscoveryCache[k]);
  }
  return parts;
}

async function refreshExistingArchives(){
  const names = (typeof allArchiveNames==="function"?allArchiveNames():[]);
  if (!names.length){ smartArchiveAnalyze(true); toast("علاقه‌ها به‌روزرسانی شدند؛ هنوز مجموعه‌ای برای پیشنهادهای وابسته نیست."); openCollectionsHub("interest"); return; }
  jobStart("coll", "بروزرسانی آرشیوها", "بررسی پیشنهادهای جدید…");
  try{
    let n=0;
    for (let i=0;i<names.length;i++){
      const name=names[i];
      jobUpdate("coll", name, Math.round((i+1)/names.length*100));
      const members=data.filter(m=>collectionHasItem(name,m));
      for (const m of members){
        try{
          const parts=await enrichCollectionByExternalSources(m)||[];
          if(parts.length){ archiveExtrasStore(name, parts); n+=parts.length; }
        }catch{}
      }
    }
    try{persist();saveMeta();smartArchiveAnalyze(true);}catch{}
    jobDone("coll", n?(n+" پیشنهاد جدید"):"پیشنهاد تازه‌ای نبود", 2800);
    openCollectionsHub("interest");
  }catch(e){ jobDone("coll","خطا در بروزرسانی",2000); }
}
/* v25 delete fixes, English recommendations, floating archive tools: similarity-only candidates remain suggestions, not archive membership. */
async function discoverAllCollections(){
  window.__cinevaArchiveDiscoveryRunning=true;
  jobStart("coll","کشف ارتباطات آرشیو","شروع…");
  try{
    meta.deletedArchives=meta.deletedArchives||{};
    buildLocalArchives("explicit-discovery");
    const list=data.slice();
    let proposals=0,checked=0,errors=0;
    for(let i=0;i<list.length;i++){
      const m=list[i],label=m.titleFa||m.title||"عنوان نامشخص";
      jobUpdate("coll",(i+1)+" / "+list.length+" · "+label,Math.round((i+1)/Math.max(1,list.length)*84));
      try{
        const parts=await archiveDiscoverCached(m,msg=>jobUpdate("coll",label+" · "+msg,Math.round((i+1)/Math.max(1,list.length)*84)))||[];
        registerVerifiedTmdbCollectionMatches(m,parts);
        const names=new Set([
          cleanArchiveName(m.collection||m.tmdbCollectionName||""),
          cleanArchiveName(m.wikidataFranchiseName||""),
          ...Object.keys(meta.collectionMemberships||{}).filter(n=>collectionHasItem(n,m)).map(cleanArchiveName)
        ].filter(Boolean));
        if(m.collectionId&&m.collection)names.add(cleanArchiveName(m.collection));
        if(m.wikidataFranchiseName)names.add(cleanArchiveName(m.wikidataFranchiseName));
        if(!names.size)registerVerifiedWikidataRelations("",m,parts);
        for(const name of names){
          if(!name||meta.deletedArchives[name])continue;
          registerVerifiedWikidataRelations(name,m,parts);
          ensureArchiveName(name);
          archiveExtrasStore(name,parts);
          proposals+=parts.length;
        }
      }catch(err){errors++;console.warn("archive discovery",m.title,err);}
      checked++;
      if(i%4===0){try{persist();saveMeta();}catch{}}
      await new Promise(resolve=>setTimeout(resolve,80));
    }
    const linked=buildLocalArchives("explicit-discovery");
    try{persist();saveMeta();smartArchiveAnalyze(true);}catch{}
    const names=allArchiveNames();
    const message="پایان · "+names.length+" آرشیو · "+linked+" عضویت قطعی محلی · "+proposals+" پیشنهاد · "+errors+" خطا";
    window.__cinevaArchiveDiscoveryRunning=false;jobDone("coll",message,4500);toast(message);openCollectionsHub("collections");
  }catch(err){window.__cinevaArchiveDiscoveryRunning=false;console.warn(err);jobDone("coll","کشف آرشیو با خطا متوقف شد",3500);toast("کشف آرشیو با خطا روبه‌رو شد");}
}

function allArchiveNames(){
  /* Fast archive scan: compute local memberships once instead of repeatedly
     scanning the entire library for every archive. */
  const names = new Set();
  /* Deleted archives remain deleted during ordinary listing/render. Retained proposals are preserved,
     but only explicit discovery/rebuild actions may consider revival. */
  (meta.manualCollections||[]).forEach(n => { if(!meta.deletedArchives?.[cleanArchiveName(n)]) names.add(n); });
  data.forEach(m => { if (m.collection && !meta.deletedArchives?.[cleanArchiveName(m.collection)]) names.add(m.collection); });
  Object.keys(meta.collectionMemberships||{}).forEach(n => { if(!meta.deletedArchives?.[cleanArchiveName(n)]) names.add(n); });
  Object.keys(meta.manualCollectionExternal||{}).forEach(n => { if(!meta.deletedArchives?.[cleanArchiveName(n)]) names.add(n); });
  const localCounts = new Map(), membershipIds = meta.collectionMemberships||{};
  data.forEach(m => { if(m.collection) localCounts.set(m.collection,(localCounts.get(m.collection)||0)+1); });
  Object.keys(membershipIds).forEach(name => {
    const ids = new Set((membershipIds[name]||[]).map(Number));
    let count=0; data.forEach(m=>{if(ids.has(Number(m.id)) && m.collection!==name)count++;});
    localCounts.set(name,(localCounts.get(name)||0)+count);
  });
  /* Exact title index short-circuits the expensive fuzzy duplicate scan for most suggestions. */
  const exactTitles=new Set();
  data.forEach(m=>[m.title,m.titleFa].filter(Boolean).forEach(t=>exactTitles.add(dupNorm(t))));
  return [...names].filter(Boolean).filter(name => {
    const localCount = localCounts.get(name)||0;
    let externalCount=0;
    const suggestions=(meta.manualCollectionExternal||{})[name]||[];
    for(const x of suggestions){
      if(!x||!x.title||isDismissedSuggestion(name,x.title,x.year))continue;
      const xt=dupNorm(x.title),xfa=dupNorm(x.titleFa||"");
      let duplicate=(xt&&exactTitles.has(xt))||(xfa&&exactTitles.has(xfa));
      if(!duplicate && data.length<=300){
        for(const m of data){if(isSameLibraryTitle(x.title,x.titleFa,x.year,m.title,m.titleFa,m.year)){duplicate=true;break;}}
      }
      if(!duplicate)externalCount++;
    }
    const proposalOnlyRestored=!meta.deletedArchives?.[name]&&(meta.manualCollections||[]).includes(name)&&localCount===0&&externalCount>=1;
    /* آرشیوهایی که کاربر خودش ساخته باید همیشه در صفحه آرشیوها دیده شوند،
       حتی اگر فقط یک فیلم/سریال داشته باشند؛ حداقل تعداد فقط برای آرشیوهای خودکار است. */
    const userCreated=(meta.manualCollections||[]).some(n=>cleanArchiveName(n)===cleanArchiveName(name));
    return userCreated||localCount>=2||(localCount>=1&&externalCount>=1)||proposalOnlyRestored;
  }).sort((a,b)=>a.localeCompare(b,"fa"));
}

function collectionCatalog(key){
  const members = data.filter(m => collectionHasItem(key,m));
  const map = new Map();
  members.forEach(m => {
    map.set("lib:"+m.id, {
      inLib: true, m, title: m.titleFa || m.title, year: m.year || "", releaseDate:m.tmdbReleaseDate||"",
      poster: m.poster || "", status: m.status, rate: m.rate || "", kind: isSeries(m) ? "series" : "movie"
    });
  });
  members.forEach(m => {
    const parts = m._collectionParts || [];
    if (parts.length){
      parts.forEach(p => {
        if(isDismissedSuggestion(key,p.title||p.titleFa,p.year)) return;
        const lib = findInLibrary(p.title, p.year) || (p.titleFa ? findInLibrary(p.titleFa, p.year) : null);
        const k = lib ? "lib:"+lib.id : "ext:"+(p.id||p.title);
        if (map.has(k) && map.get(k).inLib) return;
        if (lib){
          map.set("lib:"+lib.id, {
            inLib: true, m: lib, title: lib.titleFa||lib.title, year: lib.year||p.year, poster: lib.poster||p.poster,
            status: lib.status, rate: lib.rate||p.rate, kind: "movie", tmdbId: p.id
          });
        } else if (![...map.values()].some(x => titleMatchScore(x.title, p.title) >= 90)){
          if (data.some(lib => isSameLibraryTitle(p.title, p.titleFa, p.year, lib.title, lib.titleFa, lib.year))) {
            /* خود فیلم کاربر — به پیشنهاد نرو */
          } else {
          map.set(k, {
            inLib: false, title: p.titleFa || p.title, titleEn: p.title, year: p.year, poster: p.poster,
            status: "", rate: p.rate, kind: p.kind||"movie", tmdbId: p.tmdbId||p.id, collection: key, collectionId: p.collectionId||m.collectionId, releaseDate:p.releaseDate||p.date||"", mediaType:p.mediaType||"", description:p.description||"", relationType:p.relationType||"unknown", confidence:p.confidence||"unverified", evidence:p.evidence||"", source:p.source||"unknown"
          });
          }
        }
      });
    }
    (m.collectionMembers||[]).forEach(line => {
      const p = parseMemberLine(line);
      if (!p.title || isDismissedSuggestion(key,p.title,p.year)) return;
      const lib = findInLibrary(p.title, p.year);
      if (lib){
        map.set("lib:"+lib.id, {
          inLib: true, m: lib, title: lib.titleFa||lib.title, year: lib.year||p.year, poster: lib.poster||"",
          status: lib.status, rate: lib.rate||"", kind: isSeries(lib)?"series":"movie"
        });
      } else if (![...map.values()].some(x => titleMatchScore(x.title, p.title) >= 90)){
        map.set("ext:"+p.title+p.year, {
          inLib: false, title: p.title, year: p.year, poster: p.poster||"", status: "", rate: "", kind: p.kind||"movie",
          collection: key, collectionId: m.collectionId
        });
      }
    });
  });
  (meta.manualCollectionExternal||{})[key]?.forEach(p=>{
    if(isDismissedSuggestion(key,p.title,p.year))return;
    /* پیشنهاد نباید همان فیلم لیست کاربر باشد */
    const self = data.some(m => isSameLibraryTitle(p.title, p.titleFa, p.year, m.title, m.titleFa, m.year));
    if (self) return;
    const k="ext:"+(p.tmdbId||p.id||normName(p.title));
    if(!map.has(k))map.set(k,{inLib:false,title:p.title,titleEn:p.title,titleFa:p.titleFa||"",year:p.year,poster:normalizePosterUrl(p.poster||""),status:"",rate:p.rate||"",kind:p.kind||"movie",collection:key,collectionId:p.collectionId||"",tmdbId:p.tmdbId||p.id||"",qid:p.qid||"",releaseDate:p.releaseDate||p.date||"",mediaType:p.mediaType||"",description:p.description||"",relationType:p.relationType||"unknown",confidence:p.confidence||"unverified",evidence:p.evidence||"",source:p.source||"unknown"});
  });
  return [...map.values()].sort((a,b) => Number(a.year||9999)-Number(b.year||9999) || String(a.title).localeCompare(String(b.title)));
}
function archiveMemberProofHTML(row,key){
  const m=row?.m||row||{},relations=meta.archiveLifecycle?.[key||window.__collKey]?.relations||[];
  const qid=String(m.wikidataQid||""),tmdbId=String(m.tmdbId||"");
  const edge=relations.find(item=>(qid&&(item.from===qid||item.to===qid))||(tmdbId&&(item.to===tmdbId||item.from===tmdbId)));
  if(!edge)return "";
  const relation={prequel:"پیش‌درآمد",sequel:"دنباله","shared-universe":"جهان مشترک","franchise-membership":"عضو فرنچایز/سری","direct-story":"عضو مجموعه"}[edge.type]||"رابطه ثبت‌شده";
  const source=String(edge.source||"").startsWith("wikidata")?"Wikidata":String(edge.source||"").startsWith("tmdb")?"TMDB":edge.source||"نامشخص";
  return '<small class="af6-relation-proof" style="display:block;margin-top:4px;opacity:.72;font-size:.68rem">'+esc(relation)+' · '+esc(edge.confidence||"نامطمئن")+' · '+esc(source)+': '+esc(edge.explanation||"")+'</small>';
}
function renderCollMember(row){
  const posterUrl = normalizePosterUrl(row.poster|| (row.m && row.m.poster) || "");
  const openAttrs = row.inLib
    ? `data-open-detail="${row.m.id}"`
    : `data-coll-preview="1" data-coll-title="${esc(row.titleEn||row.title)}" data-coll-fa="${esc(row.titleFa||"")}" data-coll-year="${esc(row.year||"")}" data-coll-poster="${esc(posterUrl)}" data-coll-kind="${esc(row.kind||"movie")}" data-coll-tmdb="${esc(row.tmdbId||"")}" data-coll-name="${esc(row.collection||"")}" data-coll-cid="${esc(row.collectionId||"")}"`;
  let titleLine = "";
  if (row.inLib && row.m){
    const en = row.m.title || row.titleEn || row.title || "";
    const fa = row.m.titleFa || row.titleFa || "";
    titleLine = (fa && en && normName(fa)!==normName(en)) ? `${esc(fa)} <span class="t-sep">/</span> ${esc(en)}` : esc(fa||en);
  } else {
    const en = row.titleEn || row.title || "";
    titleLine = /[A-Za-z]/.test(String(en)) ? esc(en) : `<span class="sg-title-pending">Resolving English title…</span>`;
  }
  const year = row.year ? String(row.year) : (row.m && row.m.year ? String(row.m.year) : "");
  const kind = row.mediaType || ((row.kind==="series" || (row.m && isSeries(row.m))) ? "سریال" : "فیلم");
  const relationLabels={prequel:"پیش‌درآمد",sequel:"دنباله", "spin-off":"اسپین‌آف","parent-original":"اثر مادر","remake-reboot":"بازسازی/ریبوت",crossover:"کراس‌اور",adaptation:"اقتباس","side-story":"داستان جانبی","animation-live-action":"انیمیشن/لایو اکشن","shared-universe":"جهان مشترک","franchise-membership":"عضو فرنچایز/سری","direct-story":"عضو مجموعه"};
  const confidenceLabels={verified:"تأییدشده",probable:"محتمل",tentative:"نیازمند بررسی",unverified:"نامطمئن",similarity:"صرفاً مشابه"};
  const sourceLabel=String(row.source||"").startsWith("tmdb")?"TMDB":String(row.source||"").startsWith("wikidata")?"Wikidata":String(row.source||"").startsWith("tvmaze")?"TVMaze":row.source||"نامشخص";
  const proofHTML=`<span class="sg-proof" style="display:block;margin-top:5px;opacity:.78"><small>${esc(relationLabels[row.relationType]||"رابطه نامشخص")} · ${esc(confidenceLabels[row.confidence]||"نیازمند بررسی")}</small><small style="display:block">منبع: ${esc(sourceLabel)} · ${esc(row.evidence||"شاهد تکمیلی ثبت نشده")}</small></span>`;
  if (row.inLib){
    const posterHtml = posterUrl
      ? `<img src="${esc(posterUrl)}" alt="" loading="lazy" referrerpolicy="no-referrer">`
      : `<span class="ph">🎬</span>`;
    return `<article class="folder-lib-card" ${openAttrs}>
      <button type="button" class="fl-poster" ${openAttrs}>${posterHtml}</button>
      <div class="fl-body">
        <b class="fl-title" ${openAttrs}>${titleLine}</b>
        <small>${esc(year||"—")} · ${kind}</small>
        <div class="fl-meta">${statusBadge(row.status)}</div>
      </div>
      <div class="fl-actions">
        <button type="button" class="btn btn-ghost btn-mini" data-open-detail="${row.m.id}">جزئیات</button>
      </div>
    </article>`;
  }
  // Poster is desirable but never a gate: show the recommendation immediately with an honest placeholder.
  const posterHtml = posterUrl
    ? `<img class="sg-poster-img" src="${esc(posterUrl)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.closest('.coll-suggest-card')?.classList.add('poster-pending');this.parentElement.innerHTML='<span class=\"sg-poster-placeholder\"><span>🎞</span><small>یافتن کاور</small></span>'">`
    : `<span class="sg-poster-placeholder" aria-label="پوستر هنوز پیدا نشده"><span>🎞</span><small>یافتن کاور</small></span>`;
  return `<article class="coll-suggest-card af6-horizontal-suggestion ${posterUrl?"has-poster":"poster-pending"}" ${openAttrs}>
    <button type="button" class="sg-dismiss" title="این مورد مرتبط نیست" data-coll-dismiss="1" data-coll-title="${esc(row.titleEn||row.title)}" data-coll-year="${esc(row.year||"")}" data-coll-name="${esc(row.collection||"")}">✕</button>
    <button type="button" class="sg-poster sg-poster-open" aria-label="باز کردن پیشنهاد" ${openAttrs}>${posterHtml}</button>
    <button type="button" class="sg-title-open" ${openAttrs}><b>${titleLine}</b><small>${esc(year||"—")} · ${kind}</small>${proofHTML}</button>
  </article>`;
}
/* Archive identity card: bilingual name, scope/type, and clear discovery boundaries. */
function archiveIdentityInfo(key, members=[]){
  const n=String(key||'').trim(), low=n.toLowerCase();
  const known={
    'مارول':{en:'Marvel',type:'کمپانی / جهان آثار مارول',scope:'اگر منظور کمپانی مارول باشد، آثار مارول در سینما و تلویزیون بررسی می‌شوند؛ MCU فقط بخشی از مارول است و با آثار غیر-MCU اشتباه گرفته نمی‌شود.',note:'مارول چند محدوده دارد: آثار استودیو، MCU، شخصیت‌ها و فرنچایزهای مستقل. عضویت هر عنوان باید رابطه واقعی داشته باشد.'},
    'هالک':{en:'Hulk',type:'آرشیو شخصیت',scope:'فیلم‌ها و حضورهای داستانی مرتبط با هالک / بروس بنر، آثار مستقل و پیوندهای مستقیم؛ نه تمام آثار مارول.',note:'عنوان‌های دارای صرفاً بازیگر مشترک یا متعلق به MCU بدون ارتباط مستقیم، خودکار عضو نمی‌شوند.'},
    'مرد عنکبوتی':{en:'Spider-Man',type:'آرشیو شخصیت و فرنچایز',scope:'نسخه‌ها و فیلم‌های مرد عنکبوتی، آثار مرتبط با شخصیت و اسپین‌آف‌های مستقیم؛ نه تمام آثار مارول.',note:'نسخه‌ها و جهان‌های مختلف مرد عنکبوتی جداگانه تشخیص داده می‌شوند و در صورت ارتباط، مشخص می‌شوند.'},
    'بتمن':{en:'Batman',type:'آرشیو شخصیت و فرنچایز',scope:'فیلم‌ها، سریال‌ها، نسخه‌ها، دنباله‌ها و آثار مستقیم بتمن؛ جوکر فقط در صورت ارتباط رسمی یا داستانی مشخص.',note:'نسخه‌ها و جهان‌های مختلف بتمن در صورت مستقل بودن با هم قاطی نمی‌شوند.'},
    'هری پاتر':{en:'Harry Potter / Wizarding World',type:'فرنچایز / جهان داستانی',scope:'فیلم‌های هری پاتر و آثار رسمی جهان جادوگری از جمله Fantastic Beasts؛ آثار غیرمرتبط حذف می‌شوند.',note:'محدوده هری پاتر و جهان گسترده جادوگری مشخص و از آثار صرفاً مشابه تفکیک می‌شود.'},
    'جنگ ستارگان':{en:'Star Wars',type:'فرنچایز / جهان داستانی',scope:'فیلم‌ها، سریال‌ها، اسپین‌آف‌ها، پیش‌درآمدها، دنباله‌ها و آثار رسمی جهان Star Wars.',note:'ترتیب انتشار و ترتیب داستانی جداگانه قابل بررسی است.'},
    'ارباب حلقه‌ها':{en:'The Lord of the Rings / Middle-earth',type:'فرنچایز / جهان داستانی',scope:'آثار سرزمین میانه شامل ارباب حلقه‌ها، هابیت و آثار مرتبط؛ هر عنوان بر اساس تعلق داستانی تأیید می‌شود.',note:'هابیت ممکن است به عنوان آرشیو جدا هم وجود داشته باشد، اما ارتباط جهان مشترک ثبت می‌شود.'},
    'هابیت':{en:'The Hobbit / Middle-earth',type:'فرنچایز / زیرمجموعه جهان داستانی',scope:'فیلم‌های هابیت و ارتباط‌های مستقیم با جهان سرزمین میانه؛ آثار ارباب حلقه‌ها در بخش ارتباط جهان مشترک مشخص می‌شوند.',note:'این آرشیو محدود به هابیت است و به‌طور خودکار کل سرزمین میانه را به اعضای اصلی تبدیل نمی‌کند.'},
    'مردگان متحرک':{en:'The Walking Dead',type:'سریال اصلی / فرنچایز تلویزیونی',scope:'سری اصلی، اسپین‌آف‌های رسمی، ادامه‌ها و آثار ویژه مرتبط؛ شامل آثار صرفاً زامبی نمی‌شود.',note:'از روی اسپین‌آف‌ها نیز سریال مادر و شاخه‌های دیگر باید کشف شوند.'},
    'سریع و خشن':{en:'Fast & Furious',type:'فرنچایز فیلم',scope:'فیلم‌های اصلی، اسپین‌آف رسمی و آثار وابسته به فرنچایز سریع و خشن.',note:'فیلم‌های اکشن خودرو صرفاً به دلیل ژانر مشابه وارد نمی‌شوند.'},
    'جان ویک':{en:'John Wick',type:'فرنچایز فیلم / جهان داستانی',scope:'فیلم‌های اصلی و آثار اسپین‌آف رسمی جهان جان ویک، از جمله سریال‌ها و آثار وابسته.',note:'آثار صرفاً با بازیگر مشترک یا ژانر مشابه کنار گذاشته می‌شوند.'}
  };
  let info=known[n];  if(!info){
    const rules=(typeof ARCHIVE_RULES!=='undefined'?ARCHIVE_RULES:[]).find(r=>r.name===n);    const isCompany=/studio|company|کمپانی|استودیو/i.test(n);
    const isPerson=members.length&&members.every(m=>/character|person|شخصیت/i.test(String(m.archiveType||m.collectionType||'')));    info={en:'نام انگلیسی در صورت تطبیق دقیق منبع تکمیل می‌شود',type:isCompany?'کمپانی / استودیو':isPerson?'آرشیو شخصیت':'مجموعه / فرنچایز (نیازمند بررسی محدوده)',scope:isCompany?'تمام آثار همان کمپانی/استودیو با تفکیک فرنچایزها و جهان‌های داستانی؛ بازیگر مشترک به‌تنهایی ملاک نیست.':rules?'آثار منطبق با عنوان مجموعه و روابط رسمی/داستانی آن؛ نتایج مشابه صرف حذف می‌شوند.':'آثار مستقیم، دنباله، پیش‌درآمد، اسپین‌آف و ارتباط‌های تأییدشده؛ اگر نام چندمعنایی باشد، محدوده با احتیاط بررسی می‌شود.',note:'نام انگلیسی و نوع آرشیو در صورت نبود داده قطعی، حدس زده نمی‌شوند؛ جستجو با نام‌های جایگزین و تطبیق عنوان/سال انجام می‌شود.'};
  }  const libCount=members.filter(x=>x.inLib).length, outside=members.filter(x=>!x.inLib).length;
  return `<details class="archive-identity-panel archive-identity-fold"><summary class="archive-identity-heading"><b>شناسه و محدوده این آرشیو</b><span>Archive Profile · باز/بسته</span></summary><div class="archive-identity-grid"><div><small>نام فارسی</small><strong>${esc(n)}</strong></div><div><small>نام انگلیسی</small><strong>${esc(info.en)}</strong></div><div><small>نوع آرشیو</small><strong>${esc(info.type)}</strong></div><div><small>محدوده جستجو</small><p>${esc(info.scope)}</p></div><div class="archive-identity-note"><small>قواعد تشخیص</small><p>${esc(info.note)}</p></div><div class="archive-identity-counts"><span>در لیست من: ${libCount.toLocaleString('fa-IR')}</span><span>پیشنهاد بیرونی: ${outside.toLocaleString('fa-IR')}</span></div></div></details>`;}
function archiveSortCatalog(key,rows,mode){
  const engine=window.CinevaArchiveRelationsV283;
  if(engine?.sortArchiveRows)return engine.sortArchiveRows(rows,meta.archiveLifecycle?.[key]?.relations||[],mode);
  const releaseValue=row=>String(row.releaseDate||row.date||row.m?.tmdbReleaseDate||((row.year||row.m?.year)?String(row.year||row.m?.year)+"-01-01":"9999-12-31"));
  const releaseSort=(a,b)=>releaseValue(a).localeCompare(releaseValue(b))||String(a.title||"").localeCompare(String(b.title||""),"fa");
  const release=[...rows].sort(releaseSort);
  if(mode!=="story"&&mode!=="suggested")return {rows:release,storyAvailable:false,notice:"مرتب‌سازی بر اساس تاریخ انتشار ثبت‌شده."};
  const relations=meta.archiveLifecycle?.[key]?.relations||[];
  const byQid=new Map();
  rows.forEach(row=>{const qid=String(row.m?.wikidataQid||row.qid||"");if(/^Q\d+$/.test(qid))byQid.set(qid,row);});
  const outgoing=new Map(),indegree=new Map();
  rows.forEach(row=>{const qid=String(row.m?.wikidataQid||row.qid||"");if(qid){outgoing.set(qid,new Set());indegree.set(qid,0);}});
  let edgeCount=0;
  relations.filter(edge=>edge.source==="wikidata-direct"&&edge.confidence==="verified"&&["prequel","sequel"].includes(edge.type)).forEach(edge=>{
    let from=String(edge.from||""),to=String(edge.to||"");
    if(edge.type==="prequel"){const swap=from;from=to;to=swap;}
    if(!byQid.has(from)||!byQid.has(to)||from===to)return;
    const set=outgoing.get(from);if(!set||set.has(to))return;
    set.add(to);indegree.set(to,(indegree.get(to)||0)+1);edgeCount++;
  });
  if(!edgeCount)return {rows:release,storyAvailable:false,notice:mode==="story"?"ترتیب داستانی معتبر در منابع فعلی پیدا نشد؛ ترتیب انتشار نمایش داده می‌شود.":"ترتیب پیشنهادی فعلاً بر پایه تاریخ انتشار است؛ رابطه داستانی کافی ثبت نشده."};
  const ready=[...indegree.entries()].filter(([,n])=>n===0).map(([qid])=>qid),ordered=[];
  const sortReady=()=>ready.sort((a,b)=>releaseSort(byQid.get(a),byQid.get(b)));
  while(ready.length){
    sortReady();const qid=ready.shift(),row=byQid.get(qid);if(row)ordered.push(row);
    for(const next of outgoing.get(qid)||[]){indegree.set(next,indegree.get(next)-1);if(indegree.get(next)===0)ready.push(next);}
  }
  if(ordered.length!==byQid.size)return {rows:release,storyAvailable:false,notice:"روابط داستانی منابع با هم تعارض دارند؛ ترتیب انتشار به‌عنوان جایگزین نمایش داده می‌شود."};
  const orderedSet=new Set(ordered);
  return {rows:[...ordered,...release.filter(row=>!orderedSet.has(row))],storyAvailable:true,notice:mode==="story"?"ترتیب داستانی بر اساس روابط جهت‌دار Wikidata؛ آثار بدون رابطه در انتهای فهرست آمده‌اند.":"ترتیب پیشنهادی از روابط داستانی معتبر و تاریخ انتشار برای آثار بدون رابطه استفاده می‌کند."};
}
function openCollectionView(key){
  if (window.__collMode === "hub" || !window.__collMode){    navPush("hub", () => openCollectionsHub("collections"));
  }
  window.__collMode = "view"; window.__collKey = key;
  $("modal").classList.remove("archive-manage-view");
  setArchiveChrome(true);
  detailId = null;

  const orderMode=localStorage.getItem(KEY+":archiveOrder:"+key)||"release";
  const orderedCatalog=archiveSortCatalog(key,collectionCatalog(key),orderMode);
  const catalog=orderedCatalog.rows;
  const inLib = catalog.filter(x => x.inLib);
  let missing = catalog.filter(x => !x.inLib);
  // Clean recommendations: collapse bilingual/title aliases and exclude any library item.
  const cleanName=v=>String(v||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9\u0600-\u06ff]+/g," ").trim();
  const recSeen=new Set();
  missing=missing.filter(r=>{
    const en=cleanName(r.titleEn||r.title), fa=cleanName(r.titleFa||"");
    if(data.some(m=>isSameLibraryTitle(r.titleEn||r.title,r.titleFa||"",r.year,m.title,m.titleFa,m.year)))return false;
    const yr=String(r.year||"").trim();
    const keys=[en&&`${en}|${yr}`,fa&&`${fa}|${yr}`,en&&fa&&`${en}|${fa}`].filter(Boolean);
    if(keys.some(k=>recSeen.has(k)))return false;
    // Also catch bilingual variants with a strong title match (same year if both known).
    const duplicate=[...recSeen].some(k=>{const parts=k.split("|");const name=parts[0], oldYear=parts[1]||"";return (en&&titleMatchScore(en,name)>=90)||(fa&&titleMatchScore(fa,name)>=90)||((en&&fa&&titleMatchScore(en,fa)>=90)&&(!yr||!oldYear||yr===oldYear));});
    if(duplicate)return false; keys.forEach(k=>recSeen.add(k)); return true;
  });
  const watched = inLib.filter(x => x.status === "watched").length;
  const watching = inLib.filter(x => x.status === "watching").length;
  const planned = inLib.filter(x => x.status === "watchlist").length;
  const pct = inLib.length ? Math.round(watched / inLib.length * 100) : 0;
  const sgDens = localStorage.getItem(KEY+":sgDensity") || "comfy";
  const recDens = localStorage.getItem(KEY+":recDensity") || "medium";
  const posterPool=[];
  [...inLib,...missing].forEach(r=>{const p=normalizePosterUrl(r.poster||(r.m&&r.m.poster)||"");if(p&&!posterPool.includes(p))posterPool.push(p);});
  const heroBg=posterPool[0]||"";
  const libraryHTML=inLib.map(row=>{
    const m=row.m||row, poster=normalizePosterUrl(row.poster||m.poster||""), fa=m.titleFa||row.titleFa||"", en=m.title||row.titleEn||row.title||"";
    const titleFa=fa||en, titleEn=(en&&fa&&normName(fa)!==normName(en))?en:"";
    const year=m.year||row.year||"—", kind=(row.kind==="series"||isSeries(m))?"سریال":"فیلم", st=STATUS[row.status||m.status]||{label:"",cls:""};
    const rate=m.rate||row.rate||"";
    return `<article class="af6-card af6-library-card" data-open-detail="${m.id}" data-title-search="${esc((fa+" "+en).toLowerCase())}" data-status="${esc(row.status||m.status||"")}" data-year="${esc(year)}" data-rate="${esc(rate)}">
      <label class="af6-select-wrap" title="انتخاب عنوان"><input type="checkbox" data-af6-select="${m.id}"><span></span></label>
      <div class="af6-poster">${poster?`<img src="${esc(poster)}" loading="lazy" referrerpolicy="no-referrer" alt="">`:`<div class="af6-placeholder">🎬</div>`}</div>
      <div class="af6-card-info"><b>${esc(titleFa)}</b>${titleEn?`<small class="af6-title-en">${esc(titleEn)}</small>`:""}<span>${esc(String(year))} · ${kind}</span><em>${esc(st.label||"")}</em>${archiveMemberProofHTML(row,key)}</div></article>`;
  }).join("");
  const sugHTML=`<div class="af6-empty af6-poster-checking"><b>در حال بررسی و پیدا کردن پوسترهای معتبر…</b><p>هیچ پیشنهاد بدون کاور نمایش داده نمی‌شود.</p></div>`;
  const titleText=esc(key);
  const tiles=posterPool.slice(0,5).map((p,i)=>`<div class="af6-stack-poster af6-stack-${i}"><img src="${esc(p)}" loading="lazy" referrerpolicy="no-referrer" alt=""></div>`).join("");
  $("d-people").innerHTML=`
  <div class="af6-page">
    <header class="af6-topbar"><button class="af6-back" id="smart-back">‹ <span>آرشیوها</span></button><div class="af6-top-actions"><button type="button" class="af6-icon-btn" data-manage-collection="${esc(key)}" title="مدیریت">⚙</button><button type="button" class="af6-icon-btn" data-coll-refresh="${esc(key)}" title="به‌روزرسانی پیشنهادها">↻</button><button type="button" class="af6-icon-btn af6-delete" data-coll-delete-one="${esc(key)}" title="حذف مجموعه">⌫</button></div></header>
    <section class="af6-hero af6-hero-cinema" ${heroBg?`style="--af6-image:url('${esc(heroBg)}')"`:""}>
      <div class="af6-hero-backdrop"></div><div class="af6-hero-inner"><div class="af6-cover-feature">${heroBg?`<img src="${esc(heroBg)}" loading="lazy" referrerpolicy="no-referrer" alt="کاور مجموعه">`:`<div class="af6-stack-empty">🎬</div>`}<span class="af6-cover-shade"></span><span class="af6-cover-label">COLLECTION</span></div>
        <div class="af6-hero-copy"><span class="af6-eyebrow">PERSONAL CINEMA COLLECTION</span><h1>${titleText}</h1><p class="af6-desc">مجموعه‌ای از فیلم‌ها و سریال‌های انتخاب‌شده با حال‌وهوای مشترک.</p>
        <div class="af6-hero-buttons"><button type="button" class="af6-secondary" data-coll-refresh="${esc(key)}">⟳ به‌روزرسانی پیشنهادها</button></div></div>
    </section>
    <div class="af6-order-toolbar" style="display:flex;flex-wrap:wrap;align-items:center;gap:7px;margin:12px 0;padding:10px 12px;border:1px solid rgba(255,255,255,.09);border-radius:13px;background:rgba(255,255,255,.035)">
      <b style="font-size:.82rem">ترتیب آثار:</b>
      <button type="button" data-archive-order="release" class="af6-secondary ${orderMode==="release"?"active":""}">انتشار</button>
      <button type="button" data-archive-order="story" class="af6-secondary ${orderMode==="story"?"active":""}">داستانی</button>
      <button type="button" data-archive-order="suggested" class="af6-secondary ${orderMode==="suggested"?"active":""}">پیشنهادی</button>
      <small style="flex-basis:100%;opacity:.72">${esc(orderedCatalog.notice)}</small>
    </div>
    ${archiveIdentityInfo(key,[...inLib,...missing])}
    <section class="af6-section af6-library-section" data-af6-section="library"><div class="af6-section-heading af6-library-heading"><div><h2>فیلم‌های لیست من</h2><span class="af6-section-kicker">YOUR COLLECTION PICKS</span></div></div>
      <div class="af6-library-grid density-${sgDens}" id="af6-library-grid">${libraryHTML||`<div class="af6-empty"><b>این مجموعه هنوز خالیه</b><p>فیلم‌ها و سریال‌های موردنظرت را به این مجموعه اضافه کن.</p><button class="af6-primary" data-manage-collection="${esc(key)}">شروع افزودن عنوان</button></div>`}</div><div class="af6-no-results" id="af6-no-results" hidden>با این فیلتر عنوانی پیدا نشد.</div></section>
    <section class="af6-section af6-recommend-section" data-af6-section="recommendations"><div class="af6-section-heading"><div><h2>پیشنهادهای مرتبط</h2><p>فیلم‌هایی بیرون از لیست تو، مرتبط با فضای این مجموعه</p></div><div class="af6-heading-actions"><div class="af6-rec-density" aria-label="اندازه نمایش پیشنهادها"><button type="button" data-rec-density="compact" class="${recDens==="compact"?"active":""}" title="کوچک"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="4" height="5"/><rect x="9" y="3" width="4" height="5"/><rect x="15" y="3" width="4" height="5"/><rect x="3" y="10" width="4" height="5"/><rect x="9" y="10" width="4" height="5"/><rect x="15" y="10" width="4" height="5"/><rect x="3" y="17" width="4" height="4"/><rect x="9" y="17" width="4" height="4"/><rect x="15" y="17" width="4" height="4"/></svg></button><button type="button" data-rec-density="medium" class="${recDens==="medium"?"active":""}" title="متوسط"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="8" height="8"/><rect x="13" y="3" width="8" height="8"/><rect x="3" y="13" width="8" height="8"/><rect x="13" y="13" width="8" height="8"/></svg></button><button type="button" data-rec-density="large" class="${recDens==="large"?"active":""}" title="بزرگ"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="3" width="9" height="18"/><rect x="12.5" y="3" width="9" height="18"/></svg></button></div><button type="button" class="af6-secondary af6-mini" data-coll-refresh="${esc(key)}">↻ تازه‌سازی</button></div></div><div class="af6-recommend-grid rec-density-${recDens}" id="sgGrid">${sugHTML||`<div class="af6-empty"><b>پیشنهادی در این مجموعه نیست</b><p>برای یافتن عنوان‌های تازه، دکمه به‌روزرسانی را بزن.</p></div>`}</div></section>
    <div class="af6-bottom-close"><button type="button" data-close aria-label="بستن پنجره">×</button></div>
  </div>`;
  $("modal").classList.add("open");
  createArchiveFloatingToolbar("collection", key);
  const selectionHost=$("d-people");
  if(selectionHost.__af6SelectionStop)selectionHost.removeEventListener("click",selectionHost.__af6SelectionStop,true);
  selectionHost.__af6SelectionStop=e=>{if(e.target.closest(".af6-select-wrap"))e.stopPropagation();};
  selectionHost.addEventListener("click",selectionHost.__af6SelectionStop,true);

  // page controls: replace prior page-specific listener to avoid stacking
  const host=$("d-people"); if(host.__af6Handler)host.removeEventListener("click",host.__af6Handler); if(host.__af6Change)host.removeEventListener("change",host.__af6Change); if(host.__af6Input)host.removeEventListener("input",host.__af6Input);
  const applyFilters=()=>{
    const q=(host.querySelector("#af6-library-search")?.value||"").trim().toLowerCase(), status=host.querySelector("#af6-status-filter")?.value||"all", sort=host.querySelector("#af6-sort")?.value||"default", grid=host.querySelector("#af6-library-grid"); if(!grid)return;
    let cards=[...grid.querySelectorAll(".af6-library-card")]; cards.forEach(c=>{const hit=(!q||(c.dataset.titleSearch||"").includes(q))&&(status==="all"||c.dataset.status===status);c.hidden=!hit;});
    const visible=cards.filter(c=>!c.hidden); if(sort!=="default")visible.sort((a,b)=>{if(sort==="year-new")return Number(b.dataset.year||0)-Number(a.dataset.year||0);if(sort==="year-old")return Number(a.dataset.year||9999)-Number(b.dataset.year||9999);if(sort==="rate")return Number(b.dataset.rate||0)-Number(a.dataset.rate||0);return (a.textContent||"").localeCompare(b.textContent||"");}); visible.forEach(c=>grid.appendChild(c));
    const empty=host.querySelector("#af6-no-results");if(empty)empty.hidden=visible.length>0;
  };
  host.__af6Input=applyFilters;host.addEventListener("input",applyFilters);
  host.__af6Change=e=>{if(e.target.matches("#af6-status-filter,#af6-sort"))applyFilters();};host.addEventListener("change",host.__af6Change);
  host.__af6Handler=e=>{
    const order=e.target.closest("[data-archive-order]");
    if(order){const mode=order.dataset.archiveOrder||"release";try{localStorage.setItem(KEY+":archiveOrder:"+key,mode);}catch{}openCollectionView(key);return;}
    const rec=e.target.closest("[data-rec-density]");if(rec){const v=rec.dataset.recDensity||"medium",grid=host.querySelector("#sgGrid");try{localStorage.setItem(KEY+":recDensity",v);}catch{}if(grid){grid.classList.remove("rec-density-compact","rec-density-medium","rec-density-large");grid.classList.add("rec-density-"+v);}host.querySelectorAll("[data-rec-density]").forEach(b=>b.classList.toggle("active",b===rec));return;}
    const random=e.target.closest("[data-af6-random]");if(random){if(!inLib.length){toast("اول یک عنوان به این مجموعه اضافه کن");return;}const choice=inLib[Math.floor(Math.random()*inLib.length)];if(choice&&choice.m)openDetail(choice.m.id);return;}
  };
  host.addEventListener("click",host.__af6Handler);
  // Recommendations render immediately, regardless of poster availability. Poster resolution runs in the background.
  (async()=>{
    const grid=host.querySelector("#sgGrid"); if(!grid)return;
    const candidates=missing.slice(0,120);
    grid.innerHTML=candidates.map(renderCollMember).join("")||`<div class="af6-empty"><b>پیشنهادی در این مجموعه نیست</b><p>برای یافتن عنوان‌های تازه، دکمه به‌روزرسانی را بزن.</p></div>`;
    for(let i=0;i<candidates.length;i+=4){
      const batch=candidates.slice(i,i+4);
      await Promise.all(batch.map(async row=>{
        try{
          // English-first canonical title lookup for recommendation cards. Never drop a title if lookup fails.
          const hasLatinTitle = /[A-Za-z]/.test(String(row.titleEn||row.title||""));
          if(!hasLatinTitle){
            const apiKey=tmKey();
            if(apiKey){
              const isTv=row.kind==="series"||row.kind==="tv";
              const endpoint=isTv?"tv":"movie";
              const query=String(row.titleFa||row.titleEn||row.title||"").trim();
              const yr=String(row.year||"");
              let best=null;
              if(query){
                try{
                  // Persian query to identify the TMDB record; English details fetched by ID next.
                  const sr=await shotsGet(`https://api.themoviedb.org/3/search/${endpoint}?api_key=${apiKey}&query=${encodeURIComponent(query)}&language=fa-IR${yr?`&year=${encodeURIComponent(yr)}`:""}`,10000);
                  const results=sr?.results||[];
                  best=results.slice().sort((a,b)=>{
                    const ay=String(a.release_date||a.first_air_date||"").slice(0,4),by=String(b.release_date||b.first_air_date||"").slice(0,4);
                    return (Number(!!yr&&ay===yr)-Number(!!yr&&by===yr)) || (Number(b.popularity||0)-Number(a.popularity||0));
                  })[0]||null;
                }catch{}
              }
              if(best?.id){
                try{
                  const det=await shotsGet(`https://api.themoviedb.org/3/${endpoint}/${best.id}?api_key=${apiKey}&language=en-US`,10000);
                  const en=det?.title||det?.name||best.title||best.name||"";
                  if(en&&/[A-Za-z]/.test(en)){
                    row.titleEn=en;row.title=en;row.tmdbId=best.id;
                    const card=[...grid.querySelectorAll("[data-coll-preview]")].find(el=>(el.dataset.collTitle||"")===(query)||el.dataset.collFa===query);
                    if(card){card.dataset.collTitle=en;card.dataset.collName=en;card.dataset.collTmdb=String(best.id);const b=card.querySelector(".sg-title-open b");if(b)b.textContent=en;}
                  }
                }catch{}
              }
            }
          }
          const current=normalizePosterUrl(row.poster||"");if(current&&await recommendationPosterLoads(current))return;const poster=await recommendationPosterResolve(row);if(!poster)return;row.poster=poster;
          archiveExtrasStore(key,[{title:row.titleEn||row.title,titleFa:row.titleFa||"",year:row.year,poster,kind:row.kind,tmdbId:row.tmdbId}]);
          if(!host.isConnected||window.__collMode!=="view"||window.__collKey!==key)return;
          const cards=[...grid.querySelectorAll("[data-coll-preview]")],card=cards.find(el=>(el.dataset.collTitle||"")===(row.titleEn||row.title||""));
          if(card){const article=card.closest(".coll-suggest-card");const posterBtn=article?.querySelector(".sg-poster");if(posterBtn){posterBtn.innerHTML=`<img class="sg-poster-img" src="${esc(poster)}" alt="" loading="lazy" referrerpolicy="no-referrer">`;article.classList.remove("poster-pending");article.classList.add("has-poster");}}
        }catch{}
      }));
    }
  })();
}

function collectionCoverGet(name){
  /* فقط کاور آثار داخل لیست کاربر */
  const lib = data.filter(m => collectionHasItem(name, m) && m.poster);
  if (lib.length) return lib.sort((a,b)=>(b.rate||0)-(a.rate||0))[0].poster;
  if (meta.collectionCovers && meta.collectionCovers[name]){
    /* کاور دستی فقط اگر هنوز عضوی در لیست باشد */
    if (lib.length) return meta.collectionCovers[name];
  }
  return "";
}
function collectionIdsGet(name){return ((meta.collectionMemberships||{})[name]||[]).map(Number);}
function collectionMemberAdd(name,id){meta.collectionMemberships=meta.collectionMemberships||{};meta.collectionMemberships[name]=[...new Set([...(meta.collectionMemberships[name]||[]).map(Number),Number(id)])];saveMeta();}
function collectionMemberRemove(name,id){meta.collectionMemberships=meta.collectionMemberships||{};meta.collectionMemberships[name]=(meta.collectionMemberships[name]||[]).map(Number).filter(x=>x!==Number(id));saveMeta();}
function collectionHasItem(name,m){return m.collection===name||collectionIdsGet(name).includes(Number(m.id));}
function collectionManualExternal(name,entry){const sample=data.find(m=>m.collection===name);if(sample){sample._collectionParts=sample._collectionParts||[];if(!sample._collectionParts.some(x=>titleMatchScore(x.title,entry.title)>=90&&(!x.year||!entry.year||x.year===entry.year)))sample._collectionParts.push({...entry,collection:name});}else{meta.manualCollectionExternal=meta.manualCollectionExternal||{};meta.manualCollectionExternal[name]=meta.manualCollectionExternal[name]||[];meta.manualCollectionExternal[name].push(entry);meta.manualCollections=meta.manualCollections||[];if(!meta.manualCollections.includes(name))meta.manualCollections.push(name);}persist();saveMeta();}
function openCollectionCreate(){
 document.getElementById("cm2-overlay")?.remove();const ov=document.createElement("div");ov.id="cm2-overlay";ov.className="cm2-overlay cm2-create-redesign";
 ov.innerHTML=`<section class="cm2-panel cm2-modern-panel cm2-archive-window"><header class="cm2-modern-head cm2-archive-window-head"><div class="cm2-orb">✦</div><div class="cm2-head-copy"><h2>ساخت آرشیو</h2><small>یک مجموعه سینمایی شخصی بساز</small><div class="cm2-head-meta"><span>COLLECTION STUDIO</span><i></i><span>PERSONAL LIBRARY</span></div></div><div class="cm2-top-actions"><button type="button" class="cm2-top-action cm2-top-close" id="cm2-close-unsaved" title="بستن بدون ذخیره"><span class="cm2-action-icon">×</span><span>بستن</span></button><button type="button" class="cm2-top-action cm2-top-save" id="cm2-save" title="ذخیره آرشیو"><span class="cm2-action-icon">✓</span><span>ذخیره</span></button></div></header>
 <div class="cm2-modern-main cm2-archive-main"><div class="cm2-box cm2-identity"><div class="cm2-label-row"><label for="cm2-name">نام آرشیو</label></div><input id="cm2-name" class="cm2-search" placeholder="مثلاً دنیای مرد عنکبوتی"><div class="cm2-label-row"><label>کاور آرشیو</label></div><div class="cm2-cover-source"><label class="cm2-cover-file">▧ انتخاب تصویر<input type="file" id="cm2-cover-file" accept="image/*"></label><button type="button" class="btn btn-ghost btn-mini" id="cm2-cover-link-mode">↗ لینک تصویر</button></div><input id="cm2-cover-url" class="cm2-search" placeholder="آدرس مستقیم تصویر" style="display:none"><div id="cm2-cover-preview" class="cm2-cover-preview"></div></div>
 <div class="cm2-box cm2-pick-zone"><div class="cm2-label-row"><b>انتخاب از کتابخانه شخصی</b><span id="cm2-personal-count">${data.length.toLocaleString("fa-IR")} عنوان</span></div><div class="cm2-picker-launches"><button type="button" class="cm2-launch-card" data-open-personal-picker="movie"><span class="cm2-launch-symbol">▣</span><span><b>فیلم‌ها</b><small>انتخاب از فهرست فیلم‌های من</small></span><span class="cm2-launch-arrow">‹</span></button><button type="button" class="cm2-launch-card series" data-open-personal-picker="series"><span class="cm2-launch-symbol">▤</span><span><b>سریال‌ها</b><small>انتخاب از فهرست سریال‌های من</small></span><span class="cm2-launch-arrow">‹</span></button></div></div>
 <div class="cm2-box cm2-online-zone"><div class="cm2-label-row"><b>کشف عنوان‌های تازه</b><span>جستجوی چندمنبعی</span></div><div class="cm2-tools"><select id="cm2-web-kind" class="cm2-search"><option value="movie">فیلم</option><option value="series">سریال</option></select><div class="cm2-search-wrap"><span>⌕</span><input id="cm2-web-q" class="cm2-search" placeholder="نام فارسی یا انگلیسی را بنویس…" autocomplete="off"></div></div><div id="cm2-web-results" class="cm2-list"></div></div>
 <div class="cm2-box cm2-selected-zone"><div class="cm2-label-row"><b>عنوان‌های انتخاب‌شده</b><span id="cm2-selected-count">۰ عنوان</span></div><div id="cm2-selected-external" class="cm2-selected-grid"></div></div></div></section>`;
 document.body.appendChild(ov);let selected=new Set(),externalSelected=[],coverData="",searchTimer=null,searchStamp=0;
 const renderSelected=()=>{ov.querySelector("#cm2-selected-count").textContent=(selected.size+externalSelected.length).toLocaleString("fa-IR").replace(/\u0660/g,"۰")+" عنوان";const local=[...selected].map(id=>data.find(m=>Number(m.id)===Number(id))).filter(Boolean);const rows=[...local.map(m=>({title:m.titleFa||m.title,titleEn:m.title||"",year:m.year,kind:isSeries(m)?"series":"movie",poster:m.poster,localId:m.id})),...externalSelected.map((x,i)=>({...x,extIndex:i}))];ov.querySelector("#cm2-selected-external").innerHTML=rows.map(x=>`<article class="cm2-result cm2-picked-row"><img src="${esc(imgSrc(x.poster||""))}" alt=""><div class="cm2-result-info"><b>${esc(x.title)}</b>${x.titleEn&&normName(x.titleEn)!==normName(x.title)?`<small class="cm2-en-title">${esc(x.titleEn)}</small>`:""}<small>${x.kind==="series"?"سریال":"فیلم"} · ${esc(x.year||"")}${x.localId?" · کتابخانه من":" · آنلاین"}</small></div><button class="cm2-remove-pick" data-cm2-remove-selected="${x.localId?"local:"+x.localId:"ext:"+x.extIndex}" aria-label="حذف">×</button></article>`).join("")||`<div class="cm2-empty cm2-empty-selected">هنوز عنوانی انتخاب نشده<br><small>فیلم یا سریال را از کتابخانه انتخاب کن</small></div>`;};
 const normSearch=v=>normName(String(v||"")).toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim();
 const renderLocalPicker=kind=>{const pick=document.getElementById("cm2-personal-picker");if(!pick)return;const q=normSearch(pick.querySelector("#cm2-picker-q").value);const host=pick.querySelector("#cm2-picker-results");const list=data.filter(m=>(kind==="series"?isSeries(m):!isSeries(m))).filter(m=>{const fa=normSearch(m.titleFa||""),en=normSearch(m.title||""),queryTokens=q.split(/\s+/).filter(Boolean);return !q||fa.includes(q)||en.includes(q)||queryTokens.every(t=>fa.includes(t)||en.includes(t));});const count=pick.querySelector("#cm2-picker-count");count.textContent=list.length.toLocaleString("fa-IR")+" عنوان";host.innerHTML=list.map(m=>`<button type="button" class="cm2-picker-item ${pickSelected.has(Number(m.id))?"selected":""}" data-picker-id="${m.id}"><img src="${esc(imgSrc(m.poster||""))}" alt=""><span class="cm2-picker-item-titles"><b>${esc(m.titleFa||m.title||"بدون عنوان فارسی")}</b><small>${esc(m.title||"")}</small><i>${esc(m.year||"")} · ${STATUS[m.status]?.label||m.status||""}</i></span><span class="cm2-picker-check">${pickSelected.has(Number(m.id))?"✓":"＋"}</span></button>`).join("")||`<div class="cm2-empty">${q?"عنوانی با این جستجو پیدا نشد":"هنوز عنوانی در این دسته ندارید"}</div>`;};
 const openPicker=kind=>{document.getElementById("cm2-personal-picker")?.remove();pickSelected=new Set(selected);const label=kind==="series"?"سریال‌های من":"فیلم‌های من";const picker=document.createElement("div");picker.id="cm2-personal-picker";picker.className="cm2-picker-overlay";picker.innerHTML=`<section class="cm2-picker-window"><header class="cm2-picker-head"><div><b>${label}</b><small>عنوان‌ها را انتخاب کن؛ سپس انتخاب نهایی را بزن</small></div><button type="button" class="cm2-picker-close" data-picker-close>×</button></header><div class="cm2-picker-tools"><input id="cm2-picker-q" class="cm2-search" placeholder="جستجو فارسی یا انگلیسی…"><span id="cm2-picker-count"></span></div><div class="cm2-picker-results" id="cm2-picker-results"></div><footer class="cm2-picker-footer"><button type="button" class="cm2-picker-cancel" data-picker-close>بستن</button><button type="button" class="cm2-picker-confirm" data-picker-confirm>انتخاب نهایی <span id="cm2-picker-selected-count">۰</span></button></footer></section>`;ov.appendChild(picker);renderLocalPicker(kind);picker.querySelector("#cm2-picker-q").focus();picker.querySelector("#cm2-picker-selected-count").textContent=pickSelected.size.toLocaleString("fa-IR");picker.addEventListener("input",e=>{if(e.target.id==="cm2-picker-q")renderLocalPicker(kind);});picker.addEventListener("click",e=>{if(e.target.closest("[data-picker-close]")){picker.remove();return;}const item=e.target.closest("[data-picker-id]");if(item){const id=Number(item.dataset.pickerId);pickSelected.has(id)?pickSelected.delete(id):pickSelected.add(id);renderLocalPicker(kind);picker.querySelector("#cm2-picker-selected-count").textContent=pickSelected.size.toLocaleString("fa-IR");return;}if(e.target.closest("[data-picker-confirm]")){selected=new Set(pickSelected);renderSelected();picker.remove();}});};
 let pickSelected=new Set();
 const setCoverPreview=v=>{ov.querySelector("#cm2-cover-preview").style.backgroundImage=v?`url('${v.replace(/'/g,"\\'")}')`:"";};
 const onlineRow=x=>{const already=externalSelected.some(a=>(a.tmdbId&&x.tmdbId&&a.tmdbId===x.tmdbId)||(normSearch(a.title)===normSearch(x.title)&&a.year===x.year&&a.kind===x.kind));const fa=esc(x.title),en=esc(x.titleEn||""),poster=esc(x.poster||"");return `<article class="cm2-result cm2-online-result"><img src="${poster}" alt="" loading="lazy"><div class="cm2-result-info"><b>${fa}</b>${en&&normSearch(en)!==normSearch(fa)?`<small class="cm2-en-title">${en}</small>`:""}<small>${esc(x.year||"سال نامشخص")} · ${x.kind==="series"?"سریال":"فیلم"} · ${esc(x.source||"منبع")}</small></div><button class="cm2-online-add" data-cm2-pick-ext="${esc(String(x.id||""))}" data-cm2-title="${fa}" data-cm2-title-en="${en}" data-cm2-year="${esc(x.year||"")}" data-cm2-kind="${x.kind}" data-cm2-poster="${poster}" data-cm2-source="${x.source||"online"}">${already?"✓ انتخاب شد":"＋ انتخاب"}</button></article>`;};
 const renderOnline=async q=>{const stamp=++searchStamp,box=ov.querySelector("#cm2-web-results"),kind=ov.querySelector("#cm2-web-kind").value;if(!q||q.trim().length<2){box.innerHTML=q.trim()?`<div class="cm2-empty">حداقل دو حرف بنویس</div>`:"";return;}box.innerHTML=`<div class="cm2-search-state">در حال جستجوی چندمنبعی…</div>`;const enc=encodeURIComponent(q.trim());const jobs=[];const key=tmKey();if(key)jobs.push(safeJsonFetch(`${TM}/search/${kind==="series"?"tv":"movie"}?api_key=${key}&language=en-US&query=${enc}`,12000).then(j=>(j?.results||[]).map(x=>({id:x.id,title:x.title||x.name,titleEn:x.title||x.name,year:String(x.release_date||x.first_air_date||"").slice(0,4),poster:x.poster_path?TMI+"w342"+x.poster_path:"",tmdbId:x.id,kind,source:"TMDB"}))));
 jobs.push(fetch("https://v2.sg.media-imdb.com/suggestion/x/"+enc+".json").then(r=>r.ok?r.json():null).then(j=>(j?.d||[]).filter(x=>/^tt/.test(x.id||"")&&!/(tvEpisode|videoGame|podcast)/i.test(String(x.qid||""))).map(x=>({id:x.id,title:x.l,titleEn:x.l,year:String(x.y||x.year||"").slice(0,4),poster:x.i?.imageUrl||"",kind:/tvSeries|tvMiniSeries|tvSpecial/i.test(String(x.qid||""))?"series":/movie/i.test(String(x.qid||""))?"movie":kind,source:"IMDb",imdbId:x.id}))));
 jobs.push(fetch("https://v3-cinemeta.strem.io/catalog/"+(kind==="series"?"series":"movie")+"/top/search="+enc+".json").then(r=>r.ok?r.json():null).then(j=>(j?.metas||[]).map(x=>({id:x.imdb_id||x.id,title:x.name||x.title,titleEn:x.name||x.title,year:String(x.releaseInfo||"").match(/\d{4}/)?.[0]||"",poster:normalizePosterUrl(x.poster||""),kind,source:"Cinemeta",imdbId:x.imdb_id||x.id}))));
 if(kind==="series")jobs.push(fetch("https://api.tvmaze.com/search/shows?q="+enc).then(r=>r.ok?r.json():[]).then(j=>(j||[]).map(v=>({id:"tvmaze-"+v.show.id,title:v.show.name,titleEn:v.show.name,year:String(v.show.premiered||"").slice(0,4),poster:normalizePosterUrl(v.show.image?.medium||v.show.image?.original||""),kind,source:"TVMaze"}))));
 jobs.push(fetch("https://itunes.apple.com/search?media="+(kind==="series"?"tvShow":"movie")+"&entity="+(kind==="series"?"tvSeason":"movie")+"&limit=18&term="+enc).then(r=>r.ok?r.json():null).then(j=>(j?.results||[]).map(x=>({id:String(x.trackId||x.collectionId||""),title:x.trackName||x.collectionName,titleEn:x.trackName||x.collectionName,year:String(x.releaseDate||"").slice(0,4),poster:(x.artworkUrl100||"").replace("100x100bb","400x400bb"),kind,source:"iTunes"}))));
 jobs.push(fetch("https://www.wikidata.org/w/api.php?origin=*&action=wbsearchentities&format=json&language=en&type=item&limit=12&search="+enc).then(r=>r.ok?r.json():null).then(j=>(j?.search||[]).filter(x=>kind==="series"?/television|tv series|miniseries/i.test(x.description||""):/film|movie/i.test(x.description||"")).map(x=>({id:x.id,title:x.label,titleEn:x.label,year:(x.description||"").match(/\b(?:19|20)\d{2}\b/)?.[0]||"",poster:"",kind,source:"Wikidata"}))));
 const gathered=await Promise.allSettled(jobs);if(stamp!==searchStamp)return;let hits=gathered.flatMap(x=>x.status==="fulfilled"?x.value:[]).filter(x=>x.title&&x.kind===kind);const rank=x=>{const a=normSearch(x.title),b=normSearch(q);return(a===b?1000:a.startsWith(b)?500:a.includes(b)?250:0)+(x.poster?15:0)+(x.year?3:0)};hits.sort((a,b)=>rank(b)-rank(a));const dedup=[];const seen=new Set();for(const x of hits){const kx=normSearch(x.title)+"|"+x.year+"|"+x.kind;if(!seen.has(kx)){seen.add(kx);dedup.push(x);}}box.innerHTML=dedup.slice(0,24).map(onlineRow).join("")||`<div class="cm2-empty">هیچ نتیجه‌ای از منابع پاسخ‌گو دریافت نشد. عنوان را انگلیسی، کوتاه‌تر یا با سال امتحان کن.</div>`;};
 ov.querySelector("#cm2-cover-link-mode").addEventListener("click",()=>{const inp=ov.querySelector("#cm2-cover-url");inp.style.display=inp.style.display==="none"?"block":"none";});
 ov.addEventListener("input",e=>{if(e.target.id==="cm2-cover-url")setCoverPreview(coverData=e.target.value.trim());if(e.target.id==="cm2-web-q"){clearTimeout(searchTimer);searchTimer=setTimeout(()=>renderOnline(e.target.value.trim()),450);}});
 ov.addEventListener("change",e=>{if(e.target.id==="cm2-cover-file"){const f=e.target.files?.[0];if(!f)return;if(f.size>5*1024*1024){toast("تصویر کاور باید کمتر از ۵ مگابایت باشد");return;}const rd=new FileReader();rd.onload=()=>{coverData=String(rd.result||"");setCoverPreview(coverData);};rd.readAsDataURL(f);}});
 ov.addEventListener("click",e=>{if(e.target.closest("#cm2-close-unsaved")){ov.remove();return;}const launch=e.target.closest("[data-open-personal-picker]");if(launch){openPicker(launch.dataset.openPersonalPicker);return;}const rem=e.target.closest("[data-cm2-remove-selected]");if(rem){const val=rem.dataset.cm2RemoveSelected;if(val.startsWith("local:"))selected.delete(Number(val.slice(6)));else externalSelected.splice(Number(val.slice(4)),1);renderSelected();return;}const pick=e.target.closest("[data-cm2-pick-ext]");if(pick){const item={id:pick.dataset.cm2Source==="tvmaze"?Date.now():String(pick.dataset.cm2PickExt),tmdbId:pick.dataset.cm2Source==="TMDB"?Number(pick.dataset.cm2PickExt):null,title:pick.dataset.cm2Title,titleEn:pick.dataset.cm2TitleEn,year:pick.dataset.cm2Year,poster:pick.dataset.cm2Poster,kind:pick.dataset.cm2PickKind||pick.dataset.cm2Kind,source:pick.dataset.cm2Source||"online"};if(!externalSelected.some(x=>normSearch(x.title)===normSearch(item.title)&&x.kind===item.kind&&x.year===item.year))externalSelected.push(item);renderSelected();renderOnline(ov.querySelector("#cm2-web-q").value.trim());return;}if(e.target.closest("#cm2-save")){e.preventDefault();e.stopPropagation();void (async()=>{const name=cleanArchiveName(ov.querySelector("#cm2-name").value.trim());if(!name){toast("نام آرشیو را وارد کن");return;}const localPicked=[...selected].map(id=>data.find(x=>Number(x.id)===Number(id))).filter(Boolean);const distinct=new Map();localPicked.forEach(m=>distinct.set("local:"+Number(m.id),m));externalSelected.forEach(x=>{const match=data.find(m=>isSameLibraryTitle(x.title,x.titleFa,x.year,m.title,m.titleFa,m.year));distinct.set(match?"local:"+Number(match.id):"external:"+normSearch(x.title)+"|"+String(x.year||"")+"|"+x.kind,match||x);});if(distinct.size<2){toast("فقط یک عنوان انتخاب کرده‌ای؛ برای ساخت آرشیو حداقل دو فیلم یا سریال انتخاب کن");return;}const exists=(meta.manualCollections||[]).some(n=>cleanArchiveName(n)===name)||Object.keys(meta.manualCollectionExternal||{}).some(n=>cleanArchiveName(n)===name)||Object.keys(meta.collectionMemberships||{}).some(n=>cleanArchiveName(n)===name)||data.some(m=>cleanArchiveName(m.collection||"")===name);if(exists){toast("این نام آرشیو از قبل وجود دارد");return;}archiveCanRevive(name,"manual-create");ensureArchiveName(name);meta.manualCollections=meta.manualCollections||[];if(!meta.manualCollections.includes(name))meta.manualCollections.push(name);meta.collectionMemberships=meta.collectionMemberships||{};meta.collectionMemberships[name]=[];const localMembers=[];localPicked.forEach(m=>{collectionMemberAdd(name,m.id);if(!localMembers.some(y=>Number(y.id)===Number(m.id)))localMembers.push({...m});});const externalToStore=[];externalSelected.forEach(x=>{const existing=data.find(m=>isSameLibraryTitle(x.title,x.titleFa,x.year,m.title,m.titleFa,m.year));if(existing){collectionMemberAdd(name,existing.id);if(!localMembers.some(y=>Number(y.id)===Number(existing.id)))localMembers.push({...existing});}else if(!externalToStore.some(y=>normSearch(y.title)===normSearch(x.title)&&y.year===x.year&&y.kind===x.kind))externalToStore.push({...x});});meta.manualCollectionExternal=meta.manualCollectionExternal||{};meta.manualCollectionExternal[name]=externalToStore;if(coverData){meta.collectionCovers=meta.collectionCovers||{};meta.collectionCovers[name]=coverData;}else meta.collectionCovers=meta.collectionCovers||{};saveMeta();persist();const durable=await persistManualArchiveStore();let lsVerified=false;try{const snap=JSON.parse(localStorage.getItem(KEY+":"+MANUAL_ARCHIVE_STORE_KEY)||"null");lsVerified=!!snap&&Array.isArray(snap.archives)&&snap.archives.some(a=>cleanArchiveName(a.name)===name&&((a.memberIds||[]).length+(a.external||[]).length>=2));}catch{}const verified=(meta.manualCollections||[]).some(n=>cleanArchiveName(n)===name)&&collectionIdsGet(name).length+(meta.manualCollectionExternal[name]||[]).length>=2;if(!verified&&!lsVerified){toast("ذخیره تأیید نشد؛ آرشیو ثبت نشده است");return;}ov.remove();render();await openCollectionsHub("collections");toast("آرشیو ذخیره شد و به صفحه آرشیوها اضافه شد");})();return;}});
 renderSelected();
}
function openSingleCollectionManager(name){
 document.getElementById("cm2-overlay")?.remove();const ov=document.createElement("div");ov.id="cm2-overlay";ov.className="cm2-overlay";const libMembers=data.filter(m=>collectionHasItem(name,m));const cover=collectionCoverGet(name);
 ov.innerHTML=`<section class="cm2-panel"><div class="cm2-head"><div><h2 style="margin:0">مدیریت ${esc(name)}</h2><small style="color:var(--muted)">اعضا، کاور و جستجوی آثار این مجموعه</small></div><button class="btn btn-ghost" data-cm2-close>✕</button></div><div class="cm2-create-grid"><div class="cm2-box"><b>تنظیمات مجموعه</b><input id="cm2-rename" class="cm2-search" value="${esc(name)}" placeholder="نام آرشیو"><input id="cm2-cover-url" class="cm2-search" value="${esc(cover)}" placeholder="URL کاور آرشیو"><div id="cm2-cover-preview" class="cm2-cover-preview" style="${cover?`background-image:url('${esc(imgSrc(cover))}')`:''}"></div><div class="cm2-tools"><button class="btn btn-primary btn-mini" id="cm2-save-settings">ذخیره تنظیمات</button><button class="btn btn-danger btn-mini" id="cm2-delete-collection">حذف مجموعه</button></div></div><div class="cm2-box"><b>اعضای داخل آرشیو (${libMembers.length})</b><div class="cm2-list">${libMembers.map(m=>`<article class="cm2-result"><img src="${esc(imgSrc(m.poster||""))}" alt=""><div class="cm2-result-info"><b>${esc(m.titleFa||m.title)}</b><small>${isSeries(m)?"سریال":"فیلم"} · ${m.year||""}</small></div><button class="btn btn-ghost btn-mini" data-cm2-remove="${m.id}">حذف از مجموعه</button></article>`).join("")||`<div class="cm2-empty">هنوز عضوی نیست</div>`}</div></div></div><div class="cm2-box" style="margin-top:12px"><b>آثار خارج از آرشیو این مجموعه</b><div class="cm2-list">${collectionCatalog(name).filter(x=>!x.inLib).map(x=>`<article class="cm2-result"><img src="${esc(imgSrc(x.poster||""))}" alt=""><div class="cm2-result-info"><b>${esc(x.title)}</b><small>${x.kind==="series"?"سریال":"فیلم"} · ${x.year||""}</small></div><button class="btn btn-ghost btn-mini" data-cm2-remove-ext="${esc(x.tmdbId||x.title)}">حذف</button></article>`).join("")||`<div class="cm2-empty">هنوز اثر خارج از آرشیو ثبت نشده</div>`}</div></div><div class="cm2-grid" style="margin-top:12px"><div class="cm2-box"><b>افزودن از آرشیو</b><select id="cm2-kind" class="cm2-search"><option value="all">همه</option><option value="movie">فیلم</option><option value="series">سریال</option></select><input id="cm2-local-q" class="cm2-search" placeholder="جستجو در آرشیو خودت"><div id="cm2-local-results" class="cm2-list"></div></div><div class="cm2-box"><b>افزودن از جستجوی آنلاین</b><div class="cm2-tools"><select id="cm2-web-kind" class="cm2-search"><option value="movie">فیلم</option><option value="series">سریال</option></select><input id="cm2-web-q" class="cm2-search" placeholder="عنوان"><button class="btn btn-primary btn-mini" id="cm2-web-search">جستجو</button></div><div id="cm2-web-results" class="cm2-list"></div></div></div><div class="cm2-modal-footer"><button class="btn btn-ghost" data-cm2-close>بستن</button></div></section>`;
 document.body.appendChild(ov);let selected=new Set();
 const paint=()=>{const q=normName(ov.querySelector("#cm2-local-q").value).toLowerCase(),kind=ov.querySelector("#cm2-kind").value,arr=data.filter(m=>!collectionHasItem(name,m)&&(kind==="all"||(kind==="series"?isSeries(m):!isSeries(m)))&&(!q||normName((m.titleFa||"")+" "+m.title).toLowerCase().includes(q))).slice(0,70);ov.querySelector("#cm2-local-results").innerHTML=arr.map(m=>`<article class="cm2-result"><img src="${esc(imgSrc(m.poster||""))}" alt=""><div class="cm2-result-info"><b>${esc(m.titleFa||m.title)}</b><small>${isSeries(m)?"سریال":"فیلم"} · ${m.year||""}</small></div><button class="btn btn-primary btn-mini" data-cm2-add-lib="${m.id}">افزودن</button></article>`).join("")||`<div class="cm2-empty">نتیجه‌ای پیدا نشد</div>`;};
 ov.addEventListener("input",e=>{if(e.target.id==="cm2-local-q")paint();if(e.target.id==="cm2-cover-url")ov.querySelector("#cm2-cover-preview").style.backgroundImage=e.target.value?`url('${e.target.value.replace(/'/g,"\\'")}')`:"";});ov.addEventListener("change",e=>{if(e.target.id==="cm2-kind")paint();});paint();
 ov.addEventListener("click",async e=>{if(e.target.closest("[data-cm2-close]")){ov.remove();return;}const add=e.target.closest("[data-cm2-add-lib]");if(add){collectionMemberAdd(name,add.dataset.cm2AddLib);openSingleCollectionManager(name);return;}const rem=e.target.closest("[data-cm2-remove]");if(rem){const item=data.find(x=>Number(x.id)===Number(rem.dataset.cm2Remove));if(item&&item.collection===name){item.collection="";item.collectionId="";collectionMemberRemove(name,rem.dataset.cm2Remove);}else collectionMemberRemove(name,rem.dataset.cm2Remove);persist();openSingleCollectionManager(name);return;}if(e.target.id==="cm2-save-settings"){const nn=ov.querySelector("#cm2-rename").value.trim();if(!nn&&nn!==name){toast("نام معتبر نیست");return;}if(nn!==name){data.forEach(m=>{if(m.collection===name)m.collection=nn;});meta.manualCollections=(meta.manualCollections||[]).map(x=>x===name?nn:x);if(meta.collectionMemberships?.[name]){meta.collectionMemberships[nn]=meta.collectionMemberships[name];delete meta.collectionMemberships[name];}if(meta.collectionCovers?.[name]){meta.collectionCovers[nn]=meta.collectionCovers[name];delete meta.collectionCovers[name];}if(meta.manualCollectionExternal?.[name]){meta.manualCollectionExternal[nn]=meta.manualCollectionExternal[name];delete meta.manualCollectionExternal[name];}}const cv=ov.querySelector("#cm2-cover-url").value.trim();meta.collectionCovers=meta.collectionCovers||{};if(cv)meta.collectionCovers[nn]=cv;else delete meta.collectionCovers[nn];saveMeta();persist();ov.remove();render();openSingleCollectionManager(nn);toast("تنظیمات ذخیره شد");return;}if(e.target.id==="cm2-delete-collection"){if(!confirm(`مجموعه «${name}» کاملاً حذف شود؟ پیشنهادها و ردّ ذخیره‌شدهٔ همین آرشیو هم پاک می‌شود؛ فیلم‌ها و سریال‌های اصلی در لیست می‌مانند.`))return;deleteArchiveCompletely(name);ov.remove();render();openCollectionManager();toast("آرشیو و داده‌های وابسته پاک شد");return;}if(e.target.id==="cm2-web-search"){const q=ov.querySelector("#cm2-web-q").value.trim(),kind=ov.querySelector("#cm2-web-kind").value,box=ov.querySelector("#cm2-web-results");if(!q)return;box.innerHTML=`<div class="cm2-empty">در حال جستجو…</div>`;try{const key=tmKey();if(!key){box.innerHTML=`<div class="cm2-empty">کلید TMDB در تنظیمات ثبت نشده.</div>`;return;}const path=kind==="series"?"tv":"movie",res=await safeJsonFetch(`${TM}/search/${path}?api_key=${key}&language=fa-IR&query=${encodeURIComponent(q)}`,12000),hits=res?.results||[];box.innerHTML=hits.slice(0,12).map(x=>{const t=x.title||x.name||"",y=(x.release_date||x.first_air_date||"").slice(0,4),p=x.poster_path?TMI+"w342"+x.poster_path:"";return `<article class="cm2-result"><img src="${esc(p)}" alt=""><div class="cm2-result-info"><b>${esc(t)}</b><small>${y} · ${kind==="series"?"سریال":"فیلم"}</small></div><button class="btn btn-primary btn-mini" data-cm2-add-ext="1" data-cm2-title="${esc(t)}" data-cm2-year="${y}" data-cm2-kind="${kind}" data-cm2-poster="${esc(p)}" data-cm2-tmdb="${x.id}">افزودن</button></article>`;}).join("")||`<div class="cm2-empty">نتیجه‌ای پیدا نشد</div>`;}catch{box.innerHTML=`<div class="cm2-empty">جستجو خطا خورد</div>`;}return;}const remExt=e.target.closest("[data-cm2-remove-ext]");if(remExt){const ident=remExt.dataset.cm2RemoveExt;data.filter(m=>collectionHasItem(name,m)).forEach(m=>{m._collectionParts=(m._collectionParts||[]).filter(x=>String(x.tmdbId||x.id||x.title)!==ident);m.collectionMembers=(m.collectionMembers||[]).filter(x=>!String(x).includes(ident));});if(meta.manualCollectionExternal?.[name])meta.manualCollectionExternal[name]=meta.manualCollectionExternal[name].filter(x=>String(x.tmdbId||x.id||x.title)!==ident);persist();saveMeta();openSingleCollectionManager(name);return;}const ext=e.target.closest("[data-cm2-add-ext]");if(ext){collectionManualExternal(name,{title:ext.dataset.cm2Title,year:ext.dataset.cm2Year,kind:ext.dataset.cm2Kind,poster:ext.dataset.cm2Poster,tmdbId:Number(ext.dataset.cm2Tmdb),id:Number(ext.dataset.cm2Tmdb),source:"tmdb"});ext.disabled=true;ext.textContent="افزوده شد";return;}});
}
function deleteArchiveCompletely(name){
  const n=cleanArchiveName(name)||String(name||"").trim();if(!n)return false;
  const beforeIds=archiveMemberIds(n);
  // Remove only this archive's single-name link. Keep media rows, provider IDs,
  // provider relation metadata, suggestions embedded in media, and all personal fields.
  data.forEach(m=>{if(cleanArchiveName(m.collection||"")===n)m.collection="";});
  const removeArchiveKeys=bag=>{
    if(!bag||typeof bag!=="object")return;
    Object.keys(bag).forEach(k=>{if(cleanArchiveName(k)===n)delete bag[k];});
  };
  meta.manualCollections=(meta.manualCollections||[]).filter(x=>cleanArchiveName(x)!==n);
  removeArchiveKeys(meta.manualCollectionExternal);
  removeArchiveKeys(meta.collectionMemberships);
  removeArchiveKeys(meta.collectionCovers);
  removeArchiveKeys(meta.archiveLifecycle);
  removeArchiveKeys(meta.archiveRelations);
  removeArchiveKeys(meta.archiveDismissals);
  if(meta.dismissedSuggestions){
    const prefix=normName(n)+"|";
    Object.keys(meta.dismissedSuggestions).forEach(k=>{if(k.startsWith(prefix))delete meta.dismissedSuggestions[k];});
  }
  meta.deletedArchives=meta.deletedArchives||{};
  meta.deletedArchives[n]={at:Date.now(),memberIds:beforeIds,allowExplicitRebuild:true};
  const st=smartArchiveInit();
  st.selected=st.selected.filter(k=>cleanArchiveName(k)!==n);
  st.pinned=st.pinned.filter(k=>cleanArchiveName(k)!==n);
  st.legacyPinned=(st.legacyPinned||[]).filter(k=>cleanArchiveName(k)!==n);
  st.rejected=st.rejected.filter(k=>cleanArchiveName(k)!==n);
  if(st.overrides)Object.keys(st.overrides).forEach(k=>{if(cleanArchiveName(k)===n)delete st.overrides[k];});
  saveMeta();persist();
  return true;
}

function createArchiveFloatingToolbar(mode, archiveKey=""){
  document.getElementById("archiveFloatingTools")?.remove();
  const root=document.createElement("div");root.id="archiveFloatingTools";root.dataset.toolbarMode=mode;
  const actions=mode==="manage"?[
    ["cm-back","↶","بازگشت"],["cm-select-all","☑","انتخاب همه"],["cm-bulk-delete","⌫","پاک کردن انتخابی‌ها"],["cm-create","＋","ساخت آرشیو"]
  ]:[
    ["af6-back","↶","بازگشت"],["af6-select-all","☑","انتخاب همه"],["af6-bulk-delete","⌫","پاک کردن انتخابی‌ها"],["af6-create","＋","ساخت آرشیو"]
  ];
  root.innerHTML=`<div class="aft-actions">${actions.map(([id,icon,label])=>`<button type="button" id="${id}" title="${label}"><span class="aft-icon">${icon}</span><span>${label}</span></button>`).join("")}</div>`;
  document.body.appendChild(root);
  root.addEventListener("click",e=>{
    const b=e.target.closest("button");if(!b)return;e.preventDefault();e.stopPropagation();
    if(mode==="manage"){
      if(b.id==="cm-back"){openCollectionsHub("collections");return;}
      if(b.id==="cm-create"){openCollectionCreate();return;}
      if(b.id==="cm-select-all"){
        const boxes=[...document.querySelectorAll("[data-cm-pick]" )],allOn=boxes.length>0&&boxes.every(x=>x.checked);boxes.forEach(x=>x.checked=!allOn);return;
      }
      if(b.id==="cm-bulk-delete"){
        const picked=[...document.querySelectorAll("[data-cm-pick]:checked")].map(x=>x.dataset.cmPick).filter(Boolean);
        if(!picked.length){toast("اول چند آرشیو را تیک بزن");return;}
        if(!confirm(`${picked.length} آرشیو حذف شود؟ عنوان‌های لیست اصلی پاک نمی‌شوند.`))return;
        picked.forEach(deleteArchiveCompletely);saveMeta();persist();render();openCollectionManager();toast(`${picked.length} آرشیو حذف شد`);return;
      }
      return;
    }
    if(b.id==="af6-back"){openCollectionsHub("collections");return;}
    if(b.id==="af6-create"){openCollectionCreate();return;}
    const boxes=[...document.querySelectorAll("[data-af6-select]")];
    if(b.id==="af6-select-all"){const all=boxes.length&&boxes.every(x=>x.checked);boxes.forEach(x=>x.checked=!all);return;}
    if(b.id==="af6-bulk-delete"){
      const ids=boxes.filter(x=>x.checked).map(x=>Number(x.dataset.af6Select)).filter(Number.isFinite);
      if(!ids.length){toast("اول عنوان‌ها را انتخاب کن");return;}
      if(!confirm(`${ids.length} عنوان از این آرشیو حذف شود؟ فیلم‌ها و سریال‌ها در لیست اصلی باقی می‌مانند.`))return;
      ids.forEach(id=>{const m=data.find(x=>Number(x.id)===id);if(m&&m.collection===archiveKey){m.collection="";m.collectionId="";}collectionMemberRemove(archiveKey,id);});persist();openCollectionView(archiveKey);toast("عنوان‌های انتخاب‌شده از آرشیو حذف شدند");return;
    }
  });
}

function openCollectionManager(){
  window.__collMode = "manage";
  setArchiveChrome(true);
  $("modal").classList.add("archive-manage-view");

  const groups={};
  (meta.manualCollections||[]).forEach(n=>{ const k=cleanArchiveName(n)||n; if(k) groups[k]=groups[k]||[]; });
  Object.keys(meta.manualCollectionExternal||{}).forEach(n=>{ const k=cleanArchiveName(n)||n; if(k) groups[k]=groups[k]||[]; });
  Object.keys(meta.collectionMemberships||{}).forEach(n=>{ const k=cleanArchiveName(n)||n; if(k) groups[k]=groups[k]||[]; });
  data.forEach(m=>{
    if(!m.collection) return;
    const k=cleanArchiveName(m.collection)||m.collection;
    (groups[k]=groups[k]||[]).push(m);
  });
  Object.keys(meta.collectionMemberships||{}).forEach(n=>{
    const k=cleanArchiveName(n)||n;
    collectionIdsGet(n).forEach(id=>{
      const m=data.find(x=>Number(x.id)===id);
      if(m && !(groups[k]||[]).some(x=>x.id===m.id)) (groups[k]=groups[k]||[]).push(m);
    });
  });
  const keys=Object.keys(groups).filter(Boolean).sort((a,b)=>a.localeCompare(b,"fa"));
  const cards=keys.map(k=>{
    const arr=groups[k],catalog=collectionCatalog(k);
    const art=collectionCoverGet(k)||catalog.find(x=>x.inLib&&x.poster)?.poster||arr.find(x=>x.poster)?.poster||"";
    const strip=catalog.filter(x=>x.inLib&&x.poster).slice(0,4).map(x=>`<img src="${esc(imgSrc(x.poster))}" alt="${esc(x.title)}">`).join("");
    return `<article class="cm-manage-card">
      <label class="cm-pick"><input type="checkbox" data-cm-pick="${esc(k)}"><span></span></label>
      <div class="cm-manage-art" style="${art?`background-image:url('${esc(imgSrc(art))}')`:''}"><div>${strip}</div></div>
      <div class="cm-manage-main"><b>${esc(k)}</b>
      <small>${catalog.filter(x=>x.inLib).length} در لیست · ${catalog.filter(x=>!x.inLib).length} پیشنهاد</small>
      <div class="cm-manage-actions">
        <button class="btn btn-ghost btn-mini" data-cm-edit="${esc(k)}">ویرایش نام</button>
        <button class="btn btn-ghost btn-mini" data-cm-members="${esc(k)}">اعضا</button>
        <button class="btn btn-danger btn-mini" data-cm-delete="${esc(k)}">حذف</button>
        <button class="btn btn-primary btn-mini" data-collection-view="${esc(k)}">نمایش</button>
      </div></div></article>`;
  }).join("");
  $("d-title").textContent="مدیریت آرشیو";
  $("d-desc").textContent="";
  $("d-tags").innerHTML=`<div class="arch-top-tools arch-hub-sticky-tools cm-top-tools"><div class="arch-actions-row"><button type="button" class="btn btn-ghost btn-mini" id="cm-back" title="برگشت"><span class="arch-tool-icon" aria-hidden="true">↶</span><span>برگشت</span></button><button type="button" class="btn btn-ghost btn-mini" id="cm-select-all" title="انتخاب همه"><span class="arch-tool-icon" aria-hidden="true">☑</span><span>انتخاب همه</span></button><button type="button" class="btn btn-primary btn-mini" id="cm-bulk-delete" title="پاک کردن انتخابی‌ها"><span class="arch-tool-icon" aria-hidden="true">⌫</span><span>پاک کردن انتخابی‌ها</span></button><button type="button" class="btn btn-ghost btn-mini" id="cm-create" title="ساخت آرشیو"><span class="arch-tool-icon" aria-hidden="true">＋</span><span>ساخت آرشیو</span></button></div></div><input id="cm-filter" class="cm-filter" placeholder="جستجو بین آرشیوها…">
    <div class="cm-manage-list">${cards||`<div class="coll-empty-note">هنوز آرشیوی نیست.</div>`}</div>`;
  $("d-people").innerHTML=``;
  detailId=null;$ ("modal").classList.add("open");
  // مدیریت از همان نوار ابزار اصلی بالای صفحه استفاده می‌کند؛ نوار دوم ساخته نمی‌شود.
  const filter=$("cm-filter");if(filter)filter.oninput=()=>{const q=normName(filter.value);document.querySelectorAll(".cm-manage-card").forEach(c=>c.style.display=normName(c.innerText).includes(q)?"":"none");};
  // مدیریت از نوار شناور بالای صفحه استفاده می‌کند؛ منوی شناور تاشوی پایین حذف شد.
}
function setArchiveChrome(on){
  const modal=$("modal");
  if(modal){ modal.classList.toggle("archive-view", !!on); if(!on||window.__collMode!=="manage") modal.classList.remove("archive-manage-view"); }
  const box=modal&&modal.querySelector(".box.detail");
  if(box) box.classList.toggle("archive-view", !!on);
  const dock=document.querySelector("#modal .detail-dock.actions");
  if(dock) dock.style.display=on?"none":"";
  const rate=$("d-rate-box"); if(rate) rate.style.display=on?"none":"";
  if(on){
    ["d-title","d-desc","d-meta","d-kicker","d-resume","d-media-actions","d-related","d-shots","d-eps","d-note","d-tags"].forEach(id=>{
      const el=$(id); if(!el) return;
      if(id==="d-title"||id==="d-desc") el.textContent=""; else el.innerHTML="";
    });
    const poster=$("d-poster");
    if(poster){ poster.style.backgroundImage=""; poster.innerHTML=""; }
  }
}
function openCollectionExternalPreview(btn){
  const title = (btn.dataset.collTitle || "").trim();
  const year = btn.dataset.collYear || "";
  const kind = btn.dataset.collKind === "series" ? "series" : "movie";
  let poster = normalizePosterUrl(btn.dataset.collPoster || "");
  const key = btn.dataset.collName || window.__collKey || "";
  const cid = btn.dataset.collCid || "";
  const tmid = btn.dataset.collTmdb || "";
  const titleFa = btn.dataset.collFa || "";
  if (!title){ toast("عنوان نامعتبر است"); return; }
  window.__fromArchiveSuggest = true;
  window.__collReturnKey = key;
  if (key) navPush("arch-suggest", () => { window.__fromArchiveSuggest=false; applyArchiveSuggestChrome(false); try{$("addModal").classList.remove("open");}catch{} openCollectionView(key); });
  const item = {
    kind, title, titleFa, year, poster,
    tmdbId: tmid ? Number(tmid) : "",
    collection: key || "",
    collectionId: cid || "",
    genres: [], country: "", rate: "", desc: "",
    director: "", actors: "", tags: [], autoTags: [],
    status: "watchlist", progress: 0, myRate: 0,
    shots: [], season: 1, episode: 1, totalSeasons: 0, totalEpisodes: 0,
    watchedEpisodes: {}, seasonCounts: [], seasonDates: []
  };
  try{ $("modal").classList.remove("open"); }catch{}
  try{ $("addModal").classList.add("open"); }catch{}
  try{ openTarget(item); }catch(err){ console.warn(err); toast("باز کردن مشخصات ممکن نشد"); return; }
  applyArchiveSuggestChrome(true);
  // Add a suggestion-specific screenshot gallery directly into the title preview.
  const addBox=$("addModal")?.querySelector(".box");
  let shotsBox=addBox?.querySelector("#t-suggest-shots");
  if(!shotsBox && addBox){shotsBox=document.createElement("section");shotsBox.id="t-suggest-shots";shotsBox.className="t-suggest-shots";shotsBox.innerHTML=`<b>🎞 تصاویر و شات‌های مرتبط</b><div class="t-suggest-shots-row"><span class="t-suggest-shots-status">در حال جستجوی تصاویر…</span></div>`;const pv=addBox.querySelector("#t-movie-preview");if(pv)pv.insertAdjacentElement("afterend",shotsBox);else addBox.appendChild(shotsBox);}
  const paintSuggestShots=(urls,status)=>{if(!shotsBox||pending!==item)return;shotsBox.querySelector(".t-suggest-shots-row").innerHTML=urls.length?urls.slice(0,12).map(u=>`<img loading="lazy" src="${esc(imgSrc(u))}" alt="تصویر مرتبط ${esc(title)}">`).join(""):`<span class="t-suggest-shots-status">${esc(status||"تصاویر بیشتری پیدا نشد")}</span>`;};
  // Fetch screenshots immediately, independently of saving the recommendation.
  addShotsFor(item,{force:true}).then(()=>paintSuggestShots(item.shots||[],(item.shots||[]).length?"":"هنوز تصویر مرتبط پیدا نشد؛ بعداً دوباره تلاش کن" )).catch(()=>paintSuggestShots(item.shots||[],"دریافت تصاویر ناموفق بود"));
  {
    const previewRow={title,titleEn:title,titleFa,year,kind,poster:item.poster||""};
    Promise.resolve(item.poster?recommendationPosterLoads(item.poster):false).then(ok=>ok?item.poster:recommendationPosterResolve(previewRow)).then(p => {
      if (!p || pending !== item) return;
      item.poster = p;
      try{ $("t-cover").style.backgroundImage = `url('${esc(imgSrc(p))}')`; fill("t-poster", p); }catch{}
    }).catch(()=>{});
  }
}
function applyArchiveSuggestChrome(on){
  const box = $("addModal")?.querySelector(".box");
  if (box) box.classList.toggle("from-arch-suggest", !!on);
  const back = $("t-back");
  if (back) back.textContent = on ? "↩ بازگشت به آرشیو" : "↩ برگشت به نتایج";
  try{ const tabs = $("add-tabs"); if (tabs) tabs.style.display = on ? "none" : ""; }catch{}
  ["t-series","t-manual-meta","t-poster","t-rate"].forEach(id => {
    const el = $(id); if (!el) return;
    const field = el.closest(".field") || el;
    field.style.display = on ? "none" : "";
  });
  const posterField = $("t-poster")?.closest(".field");
  if (posterField) posterField.style.display = on ? "none" : "";
  const rateField = $("t-rate")?.closest(".field");
  if (rateField) rateField.style.display = on ? "none" : "";
}
function returnToArchiveFromSuggest(){
  const key = window.__collReturnKey || "";
  window.__fromArchiveSuggest = false;
  applyArchiveSuggestChrome(false);
  try{ $("addModal").classList.remove("open"); }catch{}
  if (key){ openCollectionView(key); }
  else { openCollectionsHub(); }
}


/* ===== آرشیو هوشمند v25: دو بخش مستقل، حافظه علاقه و کنترل دستی ===== */
function smartArchiveInit(){
  meta.smartArchiveState=meta.smartArchiveState||{history:[],selected:[],overrides:{},pinned:[],rejected:[]};
  const st=meta.smartArchiveState;st.history=st.history||[];st.selected=st.selected||[];st.overrides=st.overrides||{};st.pinned=st.pinned||[];st.rejected=st.rejected||[];return st;
}
function smartArchiveCandidates(){
  const counts=new Map(), st=smartArchiveInit(), pinned=new Set(st.pinned), overrides=st.overrides||{};
  const history=st.history.slice(-3);
  const add=(type,val,m)=>{val=String(val||'').trim();if(!val||val.length<2)return;const key=type+':'+normName(val);if(!counts.has(key))counts.set(key,{key,type,value:val,members:[],memberIds:new Set()});const a=counts.get(key),mid=Number(m.id);if(!a.memberIds.has(mid)){a.memberIds.add(mid);a.members.push(m);}};
  data.forEach(m=>{
    genresOf(m).forEach(v=>add('genre',v,m));
    const directors=String(m.director||m.directors||'').split(/[،,;|]/).map(x=>x.trim()).filter(Boolean);
    directors.forEach(v=>add('director',v,m));
    [...(m.tags||[]),...(m.autoTags||[])].forEach(v=>add('tag',v,m));
    const companies=m.productionCompanies||m.companies||m.company||m.studio||m.productionCompany||[];
    (Array.isArray(companies)?companies:String(companies).split(/[،,;|]/)).forEach(v=>add('company',typeof v==='string'?v:(v.name||v.title||''),m));
  });
  const total=Math.max(1,data.length);
  return [...counts.values()].map(c=>{
    const n=c.members.length,share=n/total;
    const prev=history.map(s=>s.counts?.[c.key]||0);
    const trend=prev.length?Math.max(-2,Math.min(3,n-prev[prev.length-1])):0;
    const ratingAvg=c.members.reduce((a,m)=>a+(Number(m.myRate||m.rate)||0),0)/n;
    const qualifies=n>=2&&(share>=.035||n>=3);
    const score=n*1.6+share*30+Math.max(0,trend)*1.8+ratingAvg*.18;
    c.count=n;c.share=share;c.trend=trend;c.score=score;c.qualifies=qualifies;
    c.reason=c.type==='genre'?`ژانر · ${n} عنوان از لیست شما`:c.type==='director'?`کارگردان · ${n} عنوان از لیست شما`:c.type==='company'?`کمپانی/استودیو · ${n} عنوان از لیست شما`:`برچسب · ${n} عنوان از لیست شما`;
    c.poster=c.members.find(m=>m.poster)?.poster||'';
    c.memberIds=undefined; /* internal speed index is not needed by UI */
    return c;
  }).filter(c=>c.qualifies||pinned.has(c.key)||!!overrides[c.key]);
}
function smartArchiveAnalyze(save=true){
  const st=smartArchiveInit(),candidates=smartArchiveCandidates().filter(c=>!st.rejected.includes(c.key)||!!st.overrides[c.key]||st.pinned.includes(c.key));
  const pinCandidates=candidates.filter(c=>st.pinned.includes(c.key));
  const prior=candidates.filter(c=>st.selected.includes(c.key)&&!st.pinned.includes(c.key));
  const fresh=candidates.filter(c=>!st.selected.includes(c.key)&&!st.pinned.includes(c.key)).sort((a,b)=>b.score-a.score);
  const overlapRatio=(a,b)=>{const ids=new Set(a.members.map(m=>String(m.id)));const shared=b.members.filter(m=>ids.has(String(m.id))).length;return shared/Math.max(1,Math.min(a.members.length,b.members.length));};
  const overlapsSelected=c=>chosen.some(x=>overlapRatio(x,c)>=.86);
  // Pin/archive stability: keep prior selections when close (within 18% of the current highest score).
  const maxScore=Math.max(0,...fresh.map(c=>c.score),...prior.map(c=>c.score));
  const chosen=[...pinCandidates];
  const stable=prior.filter(c=>c.score>=maxScore*.82).sort((a,b)=>b.score-a.score);
  stable.forEach(c=>{if(!overlapsSelected(c)&&chosen.length<10)chosen.push(c);});
  fresh.forEach(c=>{if(chosen.length<10&&!chosen.some(x=>x.key===c.key)&&!overlapsSelected(c))chosen.push(c);});
  if(chosen.length<10){prior.sort((a,b)=>b.score-a.score).forEach(c=>{if(chosen.length<10&&!chosen.some(x=>x.key===c.key)&&!overlapsSelected(c))chosen.push(c);});}
  // Pins can exceed the normal 3-item cap, by design.
  const selected=chosen.map(c=>c.key);
  if(save){
    st.selected=selected;
    st.history.push({at:Date.now(),counts:Object.fromEntries(candidates.map(c=>[c.key,c.count])),selected:selected.slice()});
    st.history=st.history.slice(-12);
    saveMeta();
  }
  return {candidates,selected};
}
function smartArchiveMembers(key){const c=smartArchiveCandidates().find(x=>x.key===key);return c?c.members:[];}
function smartArchiveTypeLabel(t){return ({genre:'ژانر',director:'کارگردان',company:'کمپانی/استودیو',tag:'برچسب'})[t]||'علاقه';}
function folderPosterStrip(members, fallbackPoster, limit=4){
  const posters=[];
  (members||[]).forEach(m=>{
    const p=m&&m.poster?imgSrc(m.poster):'';
    if(p && !posters.includes(p)) posters.push(p);
  });
  if(!posters.length && fallbackPoster){
    const p=imgSrc(fallbackPoster);
    if(p) posters.push(p);
  }
  return posters.slice(0,limit).map(p=>`<img src="${esc(p)}" alt="" loading="lazy">`).join('');
}
function smartArchiveCardHTML(c,location){
  const st=smartArchiveInit(),pinned=st.pinned.includes(c.key),count=c.members.length;
  const override=st.overrides[c.key];
  const destination=location==='interest'?'collections':'interest';
  const btnLabel=destination==='interest'?'علاقه':'مجموعه';
  const history=st.history.slice(-3).map(h=>h.counts?.[c.key]||0);
  const trendLabel=history.length>1&&history.at(-1)>history.at(-2)?'رو به رشد':history.length>1&&history.at(-1)<history.at(-2)?'کاهش':'پایدار';
  const typeLabel=smartArchiveTypeLabel(c.type);
  const art=c.poster?imgSrc(c.poster):(c.members.find(x=>x.poster)?.poster?imgSrc(c.members.find(x=>x.poster).poster):'');
  const strip=folderPosterStrip(c.members, c.poster, 4);
  const watched=(c.members||[]).filter(x=>x.status==='watched').length;
  const pct=count?Math.round(watched/count*100):0;
  return `<article class="collection-pro-card smart-archive-card" draggable="true" data-smart-archive="${esc(c.key)}" data-smart-location="${location}" data-collection-kind="smart">
    <div class="collection-card-art" style="${art?`background-image:url('${esc(art)}')`:''}"><div class="poster-strip">${strip}</div><span class="smart-count">${count.toLocaleString('fa-IR')}</span></div>
    <div class="collection-card-content">
      <div class="collection-head">
        <div>
          <h3>${esc(c.value||c.name||c.key)}</h3>
          <div class="collection-kicker">${esc(typeLabel)} · ${count.toLocaleString('fa-IR')} عنوان · ${esc(trendLabel)}</div>
        </div>
        <b class="collection-pct">${pct}٪</b>
      </div>
      <div class="collection-pro-bar"><i style="width:${pct}%"></i></div>
      <div class="collection-pro-stats">
        <span>${count.toLocaleString('fa-IR')} عضو</span>
        <span>${watched.toLocaleString('fa-IR')} دیده‌شده</span>
        ${override?`<span>دستی</span>`:''}
        ${pinned?`<span>پین</span>`:''}
      </div>
      <div class="collection-card-footer smart-actions">
        <button type="button" class="btn btn-ghost btn-mini" data-smart-pin="${esc(c.key)}" data-smart-location="${location}">${pinned?'📌':'پین'}</button>
        <button type="button" class="btn btn-ghost btn-mini" data-smart-move="${esc(c.key)}" data-smart-dest="${destination}">→ ${btnLabel}</button>
        <button type="button" class="btn btn-danger btn-mini" data-smart-reject="${esc(c.key)}">رد</button>
      </div>
    </div>
  </article>`;
}
function smartArchiveDetail(key){
  if(typeof allArchiveNames==='function' && allArchiveNames().includes(key) && !smartArchiveCandidates().some(x=>x.key===key)){
    openCollectionView(key); return;
  }
  const c=smartArchiveCandidates().find(x=>x.key===key);
  if(!c){
    if(data.some(m=>m.collection===key) || (meta.manualCollections||[]).includes(key)){ openCollectionView(key); return; }
    toast('این آرشیو دیگر معیار لازم را ندارد'); openCollectionsHub('interest'); return;
  }

  window.__collMode='smart-view'; window.__smartArchiveKey=key; setArchiveChrome(true); detailId=null;
  const st=smartArchiveInit();
  const smartLoc=st.overrides[key]==='collections'?'collections':'interest';
  const smartDest=smartLoc==='collections'?'interest':'collections';
  const members=[...(c.members||[])];
  const watched=members.filter(x=>x.status==='watched').length;
  const watching=members.filter(x=>x.status==='watching').length;
  const pct=members.length?Math.round(watched/members.length*100):0;
  const posters=[];
  members.forEach(m=>{ const p=m.poster?imgSrc(m.poster):''; if(p&&!posters.includes(p)) posters.push(p); });
  const heroBg=c.poster?imgSrc(c.poster):(posters[0]||'');

  const libHTML=members.map(m=>{
    const poster=m.poster?imgSrc(m.poster):'';
    const fa=m.titleFa||'', en=m.title||'';
    const title=(fa&&en&&normName(fa)!==normName(en))?`${esc(fa)}<span class="af-slash">/</span>${esc(en)}`:esc(fa||en);
    const kind=isSeries(m)?'سریال':'فیلم';
    const stt=STATUS[m.status]||{label:'',cls:''};
    return `<article class="af-card" data-open-detail="${m.id}">
      <div class="af-poster">${poster?`<img src="${esc(poster)}" alt="" loading="lazy" referrerpolicy="no-referrer">`:`<div class="af-ph">🎬</div>`}
        <span class="af-st ${stt.cls||''}">${esc(stt.label||'')}</span>
      </div>
      <div class="af-meta"><b>${title}</b><small>${esc(String(m.year||'—'))} · ${kind}</small></div>
    </article>`;
  }).join('');

  $("d-people").innerHTML=`
  <div class="af">
    <div class="af-nav">
      <button type="button" class="af-back" id="smart-back">
        <svg viewBox="0 0 24 24" width="18" height="18"><path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        <span>علاقه‌ها</span>
      </button>
      <div class="af-nav-actions">
        <button type="button" class="btn btn-ghost btn-mini" data-smart-pin="${esc(key)}" data-smart-location="${smartLoc}">${st.pinned.includes(key)?'برداشتن پین':'پین'}</button>
        <button type="button" class="btn btn-ghost btn-mini" data-smart-move="${esc(key)}" data-smart-dest="${smartDest}">${smartDest==='interest'?'→ علاقه':'→ مجموعه'}</button>
      </div>
    </div>
    <section class="af-hero"${heroBg?` style="--af-bg:url('${esc(heroBg)}')"`:''}>
      <div class="af-hero-bg"></div>
      <div class="af-hero-content">
        <div class="af-hero-stack">
          ${posters.slice(0,4).map(p=>`<img src="${esc(p)}" alt="" loading="lazy" referrerpolicy="no-referrer">`).join('')||`<div class="af-hero-empty">✨</div>`}
        </div>
        <div class="af-hero-copy">
          <span class="af-eyebrow">${esc(smartArchiveTypeLabel(c.type))}</span>
          <h1>${esc(c.value)}</h1>
          <div class="af-stats">
            <div><strong>${members.length.toLocaleString('fa-IR')}</strong><span>در لیست</span></div>
            <div><strong>${watched.toLocaleString('fa-IR')}</strong><span>دیده‌شده</span></div>
            <div><strong>${watching.toLocaleString('fa-IR')}</strong><span>در حال تماشا</span></div>
            <div><strong>${pct}٪</strong><span>پیشرفت</span></div>
          </div>
          <div class="af-bar"><i style="width:${pct}%"></i><em>${pct}٪ تکمیل</em></div>
        </div>
      </div>
    </section>
    <section class="af-section">
      <header class="af-sec-head">
        <div><h2>در لیست شما</h2><p>آثاری از آرشیو شخصی‌ات که با این علاقه هم‌خوانی دارند</p></div>
        <span class="af-count">${members.length.toLocaleString('fa-IR')}</span>
      </header>
      <div class="af-grid">${libHTML||`<div class="af-empty">عنوانی در این پوشه نیست.</div>`}</div>
    </section>
    <section class="af-section">
      <header class="af-sec-head">
        <div><h2>پیشنهاد بیرون از لیست</h2><p>آثار مرتبط که هنوز ثبت نکرده‌ای</p></div>
      </header>
      <div class="smart-recommendations" id="smartInterestRecommendations">
        <div class="smart-rec-grid"><div class="smart-rec-loading">در حال پیدا کردن پیشنهاد…</div></div>
      </div>
    </section>
  </div>`;
  $("modal").classList.add("open");
  smartArchiveLoadRecommendations(c);
}
function smartArchiveAlreadyInLibrary(item){
  const title=item.title||item.name||'',year=String(item.release_date||item.first_air_date||'').slice(0,4);
  return data.some(m=>{
    const same=dupNorm(m.title)===dupNorm(title)||(m.titleFa&&dupNorm(m.titleFa)===dupNorm(title));
    const sameYear=!year||!m.year||String(m.year).slice(0,4)===year;
    return same&&sameYear;
  });
}
async function smartArchiveLoadRecommendations(c){
  const host=$('smartInterestRecommendations');if(!host)return;
  const key=tmKey();if(!key){host.querySelector('.smart-rec-grid').innerHTML=`<div class="smart-rec-empty">برای پیشنهادهای آنلاین، کلید TMDB را در تنظیمات سینماخانه وارد کن. بعد از آن این بخش آثار مرتبطی را که در لیستت نیستند نمایش می‌دهد.</div>`;return;}
  const value=String(c.value||'').trim(),type=c.type,enc=x=>encodeURIComponent(x);
  const genreId=Object.entries(TM_G||{}).find(([id,label])=>normName(label)===normName(value))?.[0];
  let personId='',companyId='',keywordIds=[];
  if(type==='director'){
    const people=await safeJsonFetch(`${TM}/search/person?api_key=${key}&language=en-US&query=${enc(value)}`,10000);
    personId=(people?.results||[]).sort((a,b)=>(b.popularity||0)-(a.popularity||0))[0]?.id||'';
  }else if(type==='company'){
    const comps=await safeJsonFetch(`${TM}/search/company?api_key=${key}&query=${enc(value)}`,10000);
    companyId=(comps?.results||[])[0]?.id||'';
  }else if(type==='tag'){
    const kw=await safeJsonFetch(`${TM}/search/keyword?api_key=${key}&query=${enc(value)}`,10000);
    keywordIds=(kw?.results||[]).slice(0,3).map(x=>x.id);
  }
  const discover=media=>{
    const q=new URLSearchParams({api_key:key,language:'en-US',sort_by:'popularity.desc',include_adult:'false',page:'1'});
    if(type==='genre'&&genreId)q.set('with_genres',genreId);
    else if(type==='director'&&personId)q.set(media==='movie'?'with_crew':'with_people',String(personId));
    else if(type==='company'&&companyId&&media==='movie')q.set('with_companies',String(companyId));
    else if(type==='tag'&&keywordIds.length)q.set('with_keywords',keywordIds.join('|'));
    else q.set('query',value);
    return safeJsonFetch(`${TM}/discover/${media}?${q.toString()}`,11000).then(j=>j?.results||[]);
  };
  const [movies,tv]=await Promise.all([discover('movie'),discover('tv')]);
  let results=[...movies.map(x=>({...x,media:'movie'})),...tv.map(x=>({...x,media:'tv'}))]
    .filter(x=>!smartArchiveAlreadyInLibrary(x))
    .sort((a,b)=>(Number(b.popularity||0)-Number(a.popularity||0))||(Number(b.vote_count||0)-Number(a.vote_count||0)));
  const dedup=new Set();
  results=results.filter(x=>{const title=x.title||x.name||'',year=String(x.release_date||x.first_air_date||'').slice(0,4),id=dupNorm(title)+'|'+year;if(!title||dedup.has(id))return false;dedup.add(id);return true;}).slice(0,24);
  const grid=host.querySelector('.smart-rec-grid');if(!grid)return;
  if(!results.length){grid.innerHTML=`<div class="smart-rec-empty">پیشنهاد تازه‌ای پیدا نشد. ممکن است اتصال یا کلید TMDB مشکل داشته باشد، یا آثار این دسته در لیست تو باشند.</div>`;return;}
  grid.innerHTML=results.map(x=>{const title=x.title||x.name||'',year=String(x.release_date||x.first_air_date||'').slice(0,4),poster=x.poster_path?TMI+'w342'+x.poster_path:'',id=x.id,media=x.media,overview=x.overview||'';return `<article class="smart-rec-card"><button class="smart-rec-poster" type="button" data-tm="${media}:${id}" aria-label="جزئیات ${esc(title)}">${poster?`<img loading="lazy" src="${esc(poster)}" alt="${esc(title)}">`:`<div class="smart-rec-no-poster">🎬</div>`}<span class="smart-rec-poster-tag">${media==='tv'?'سریال':'فیلم'}</span></button><div class="smart-rec-content"><h4>${esc(title)}</h4><small>${esc(year||'')} · ${Number(x.vote_average||0)?'★ '+Number(x.vote_average).toFixed(1):'بدون امتیاز'}</small><p>${esc(overview||'توضیحات در دسترس نیست.')}</p><button class="btn btn-primary btn-mini smart-rec-add" type="button" data-tm="${media}:${id}">بررسی و افزودن به لیست</button></div></article>`;}).join('');
}
async function smartArchiveRefresh(){const result=smartArchiveAnalyze(true);const names=allArchiveNames();if(names.length){toast('علاقه‌ها تحلیل شد؛ در حال به‌روزرسانی پیشنهادهای مجموعه…');await refreshExistingArchives();}else{toast(`تحلیل علاقه‌ها انجام شد · ${result.selected.length} آرشیو منتخب`);openCollectionsHub('interest');}}
async function openCollectionsHub(preferred='collections'){
  // v31: heavy hub disabled — route to isolated lightweight page
  openArchivesPage();
  return;
  /* legacy hub body kept below but unreachable */

  // Show modal immediately so the UI does not appear frozen while we compute cards.
  window.__collMode='hub';window.__collKey='';
  setArchiveChrome(true);
  const modal=$("modal");
  if(modal && !modal.classList.contains("open")){
    $("d-title").textContent="آرشیوها";
    $("d-tags").innerHTML='<div class="arch-hub-loading" style="padding:28px 16px;text-align:center;opacity:.75">در حال آماده‌سازی آرشیوها…</div>';
    modal.classList.add("open","archive-view","cineva-archive-hub-mode");
  }
  await restoreManualArchiveStore();
  const st=smartArchiveInit();
  const {candidates,selected}=smartArchiveAnalyze(false);
  // Fast legacy map: use Sets to avoid O(n²) .some() checks when merging memberships.
  const legacy={};
  const legacyIdSets={};
  const ensureLegacy=(k)=>{
    if(!legacy[k]){legacy[k]=[];legacyIdSets[k]=new Set();}
    return legacyIdSets[k];
  };
  (meta.manualCollections||[]).forEach(k=>ensureLegacy(k));
  Object.keys(meta.manualCollectionExternal||{}).forEach(k=>ensureLegacy(k));
  data.forEach(m=>{
    if(!m.collection)return;
    const ids=ensureLegacy(m.collection);
    const mid=Number(m.id);
    if(!ids.has(mid)){ids.add(mid);legacy[m.collection].push(m);}
  });
  const libraryById=new Map(data.map(m=>[Number(m.id),m]));
  Object.keys(meta.collectionMemberships||{}).forEach(k=>{
    const ids=ensureLegacy(k);
    collectionIdsGet(k).forEach(id=>{
      const mid=Number(id);
      if(ids.has(mid))return;
      const m=libraryById.get(mid);
      if(m){ids.add(mid);legacy[k].push(m);}
    });
  });
  const legacyPins=st.legacyPinned||[], visibleArchiveNames=new Set(allArchiveNames());
  const legacyKeys=Object.keys(legacy).filter(Boolean)
    .filter(k=>!meta.deletedArchives?.[cleanArchiveName(k)]&&!meta.deletedArchives?.[k])
    .filter(k=>visibleArchiveNames.has(k))
    .sort((a,b)=>(legacyPins.includes(b)-legacyPins.includes(a))||legacy[b].length-legacy[a].length||a.localeCompare(b,'fa'));
  // One normalized library-title index is reused by every archive card.
  const archiveLibraryTitleIndex=new Set();
  data.forEach(m=>[m.title,m.titleFa].filter(Boolean).forEach(t=>archiveLibraryTitleIndex.add(normName(t).toLowerCase())));
  const assignedInterest=new Set(candidates.filter(c=>st.overrides[c.key]==='interest'||(!st.overrides[c.key]&&selected.includes(c.key))).map(c=>c.key));
  const assignedLegacy=new Set(legacyKeys.filter(k=>st.overrides[k]==='collections'||st.overrides[k]==='interest'&&false));
  // Smart tags are only selected/high-interest; user-pinned archives stay selected even beyond 3.
  const top=candidates.filter(c=>assignedInterest.has(c.key)).sort((a,b)=>selected.indexOf(a.key)-selected.indexOf(b.key)||b.score-a.score);
  const more=candidates.filter(c=>!assignedInterest.has(c.key)&&!st.overrides[c.key]&&!st.rejected.includes(c.key)).sort((a,b)=>b.score-a.score);
  const legacyCards=legacyKeys.filter(k=>st.overrides[k]!=='interest');
  const interestCards=top;
  const otherLegacy=legacyKeys.filter(k=>st.overrides[k]==='interest');
  const buildLegacyCard=(k,location='collections')=>{
    const arr=legacy[k]||[],libCount=arr.length;
    // Card summary only — never call collectionCatalog here.
    // Cap the work: we only need an approximate external count for the hub cards.
    const externalMap=new Map();
    const addExternal=p=>{
      if(externalMap.size>=40)return; // hard cap for hub card performance
      if(!p||!p.title||isDismissedSuggestion(k,p.title,p.year))return;
      const title=normName(p.title).toLowerCase(),fa=normName(p.titleFa||'').toLowerCase();
      if(!title||archiveLibraryTitleIndex.has(title)|| (fa&&archiveLibraryTitleIndex.has(fa)))return;
      const key=title+'|'+String(p.year||'');if(!externalMap.has(key))externalMap.set(key,p);
    };
    (meta.manualCollectionExternal?.[k]||[]).forEach(addExternal);
    // Only scan a limited number of members for embedded suggestions (enough for card count)
    const scanLimit=Math.min(arr.length,24);
    for(let i=0;i<scanLimit;i++){
      const m=arr[i];
      (m._collectionParts||[]).forEach(addExternal);
      if(externalMap.size>=40)break;
      (m.collectionMembers||[]).forEach(line=>addExternal(parseMemberLine(line)));
      if(externalMap.size>=40)break;
    }
    const externalCount=externalMap.size;
    const poster=collectionCoverGet(k)||arr.find(x=>x.poster)?.poster||'';
    const membersForArt=arr;
    const art=poster?imgSrc(poster):'';
    const strip=folderPosterStrip(membersForArt, poster, 4);
    const watched=membersForArt.filter(x=>x.status==='watched').length;
    const pct=libCount?Math.round(watched/libCount*100):0;
    return `<article class="collection-pro-card smart-archive-card" draggable="true" data-smart-archive="${esc(k)}" data-smart-location="${location}" data-collection-view="${esc(k)}" data-collection-kind="legacy">
      <div class="collection-card-art" style="${art?`background-image:url('${esc(art)}')`:''}"><div class="poster-strip">${strip}</div><span class="smart-count">${libCount.toLocaleString('fa-IR')}</span></div>
      <div class="collection-card-content">
        <div class="collection-head">
          <div>
            <h3>${esc(k)}</h3>
            <div class="collection-kicker">${libCount.toLocaleString('fa-IR')} در لیست · ${externalCount.toLocaleString('fa-IR')} پیشنهاد</div>
          </div>
          <b class="collection-pct">${pct}٪</b>
        </div>
        <div class="collection-pro-bar"><i style="width:${pct}%"></i></div>
        <div class="collection-pro-stats">
          <span>${libCount.toLocaleString('fa-IR')} عضو</span>
          <span>${externalCount.toLocaleString('fa-IR')} بیرون</span>
          ${legacyPins.includes(k)?`<span>پین</span>`:''}
        </div>
        <div class="collection-card-footer smart-actions">
          <button type="button" class="btn btn-ghost btn-mini" data-smart-move="${esc(k)}" data-smart-dest="${location==='interest'?'collections':'interest'}">جابه‌جا</button>
          <button type="button" class="btn btn-ghost btn-mini" data-legacy-pin="${esc(k)}">${legacyPins.includes(k)?'📌':'پین'}</button>
          <button type="button" class="btn btn-ghost btn-mini" data-manage-collection="${esc(k)}">مدیریت</button>
        </div>
      </div>
    </article>`;
  };
  const smartCard=(c,location='interest')=>smartArchiveCardHTML(c,location);
  const renderPanel=(section,title,sub,items,otherItems)=>`<section class="smart-archive-panel" data-archive-zone="${section}" ondragover="event.preventDefault()"><h3>${title}</h3><p class="panel-sub">${sub}</p><div class="collection-dashboard density-${density}" id="${section==="collections"?"archDashboard":"interestDashboard"}">${items.length?items.map(x=>typeof x==='string'?buildLegacyCard(x,section):smartCard(x,section)).join(''):`<div class="smart-archive-empty">فعلاً آرشیوی در این بخش نیست.</div>`}</div><div class="smart-archive-drop" data-archive-zone="${section==='interest'?'collections':'interest'}">آرشیو را اینجا رها کن تا به ${section==='interest'?'مجموعه‌ها':'علاقه‌ها'} منتقل شود</div></section>`;
  const movedSmartToCollections=candidates.filter(c=>st.overrides[c.key]==='collections');const collectionsSection=[...legacyCards,...movedSmartToCollections];const interestSection=[...interestCards,...otherLegacy];
  $('d-title').textContent='آرشیوها';$('d-poster').style.backgroundImage='';$('d-poster').innerHTML='';try{$('d-poster').parentElement.style.removeProperty('--pimg');}catch{};['d-shots','d-resume','d-media-actions','d-similar','d-kicker','d-related','d-eps','d-note'].forEach(id=>{const el=$(id);if(el)el.innerHTML='';});$('d-meta').innerHTML='';$('d-desc').textContent='';
  $('modal').classList.remove('archive-manage-view');
  $('modal').classList.add('archive-view','cineva-archive-hub-mode');
  $('modal').querySelector('.box.detail')?.classList.remove('archive-manage-view');
  const density=localStorage.getItem(KEY+':archDensity')||'cozy';
  $('d-tags').innerHTML=`<div class="arch-hub-toolbar"><div class="arch-view-title">آرشیوهای من</div><div class="smart-archive-switch"><button type="button" data-archive-tab="collections" class="${preferred==='collections'?'on':''}">بر اساس مجموعه<small>${collectionsSection.length.toLocaleString('fa-IR')} آرشیو</small></button><button type="button" data-archive-tab="interest" class="${preferred==='interest'?'on':''}">بر اساس علاقه<small>${interestSection.length.toLocaleString('fa-IR')} آرشیو</small></button></div><div class="arch-density-switch" id="archDensityBar" role="group" aria-label="اندازه نمایش"><button type="button" data-arch-density="comfy" class="${density==='comfy'?'on':''}">بزرگ</button><button type="button" data-arch-density="cozy" class="${density==='cozy'?'on':''}">متوسط</button><button type="button" data-arch-density="compact" class="${density==='compact'?'on':''}">کوچک</button><button type="button" data-arch-density="list" class="${density==='list'?'on':''}">لیستی</button></div></div>`;
  const interestRecBlock = preferred==='interest' ? `<section class="smart-recommendations" id="smartInterestRecommendations"><div class="smart-rec-heading"><div><h3>پیشنهاد بیرون از لیست تو</h3><p>بر اساس علاقه‌های منتخب؛ فقط آثاری که هنوز در آرشیوت ثبت نشده‌اند.</p></div><span class="smart-rec-badge">خارج از لیست</span></div><div class="smart-rec-grid"><div class="smart-rec-loading">در حال پیدا کردن پیشنهاد…</div></div></section>` : '';
  $('d-people').innerHTML=`<div class="arch-top-tools arch-hub-sticky-tools"><div class="arch-actions-row"><button type="button" class="btn btn-ghost btn-mini" id="coll-manage"><span class="arch-tool-icon" aria-hidden="true">🛠️</span><span>مدیریت</span></button><button type="button" class="btn btn-ghost btn-mini" id="smart-refresh"><span class="arch-tool-icon" aria-hidden="true">⚙️</span><span>بروزرسانی</span></button><button type="button" class="btn btn-primary btn-mini" id="coll-discover"><span class="arch-tool-icon" aria-hidden="true">🧩</span><span>کشف مجموعه</span></button><button type="button" class="btn btn-ghost btn-mini arch-hub-close" id="arch-hub-close" aria-label="خانه" title="خانه"><span class="arch-tool-icon" aria-hidden="true">⌂</span><span>خانه</span></button></div>${st.rejected.length?`<details class="smart-archive-other"><summary>آرشیوهای ردشده (${st.rejected.length})</summary>${st.rejected.map(k=>{const c=smartArchiveCandidates().find(x=>x.key===k);return `<span class="smart-archive-chip"><span>${esc(c?.value||k)}</span><button data-smart-unreject="${esc(k)}">بازگردانی</button></span>`;}).join('')}</details>`:''}</div><div class="smart-archive-hub density-${density}" id="smartArchiveHub">${preferred==='collections'?renderPanel('collections','مجموعه‌ها','فرنچایزها، دنباله‌ها و آرشیوهای مرتبط',collectionsSection,more):renderPanel('interest','علاقه‌های منتخب','بر اساس سابقه، ژانر، کارگردان، کمپانی و برچسب‌های پرتکرار',interestSection,more)}${interestRecBlock}</div>`;
  detailId=null;$('modal').classList.add('open');
  window.__cinevaInlineToolPages?.sync?.();
  document.getElementById('archiveFloatingTools')?.remove();
  const floatTools=document.createElement('div');floatTools.id='archiveFloatingTools';floatTools.innerHTML=`<div class="aft-actions"><button type="button" data-aft-action="manage">🛠 مدیریت آرشیو</button><button type="button" data-aft-action="discover">🧩 کشف مجموعه</button><button type="button" data-aft-action="refresh">↻ به‌روزرسانی</button><button type="button" data-aft-action="home">⌂ بازگشت به خانه</button></div><button type="button" class="aft-toggle" aria-label="ابزار شناور آرشیو">☰</button>`;
  document.body.appendChild(floatTools);floatTools.querySelector('.aft-toggle').onclick=()=>floatTools.classList.toggle('open');
  floatTools.addEventListener('click',ev=>{const a=ev.target.closest('[data-aft-action]');if(!a)return;floatTools.classList.remove('open');if(a.dataset.aftAction==='manage')openCollectionManager();else if(a.dataset.aftAction==='discover')discoverAllCollections();else if(a.dataset.aftAction==='refresh')smartArchiveRefresh();else if(a.dataset.aftAction==='home'){floatTools.remove();goHome();}});
  smartArchiveHandleDrag();
  if(preferred==='interest'){
    const seed = interestCards[0] || more[0] || null;
    if(seed) smartArchiveLoadRecommendations(seed);
    else {
      const host=$('smartInterestRecommendations');
      if(host){const g=host.querySelector('.smart-rec-grid'); if(g) g.innerHTML=`<div class="smart-rec-empty">هنوز علاقهٔ منتخبی نیست. اول آرشیو علاقه بساز یا پین کن تا پیشنهاد بیرون از لیست فعال شود.</div>`;}
    }
  }
}
function smartArchiveMove(key,dest){const st=smartArchiveInit();st.overrides[key]=dest;saveMeta();openCollectionsHub(dest==='interest'?'interest':'collections');toast('آرشیو جابه‌جا شد');}
function smartArchivePin(key,location='interest'){const st=smartArchiveInit();if(st.pinned.includes(key))st.pinned=st.pinned.filter(x=>x!==key);else{st.pinned.push(key);st.rejected=st.rejected.filter(x=>x!==key);}smartArchiveAnalyze(true);openCollectionsHub(location);toast(st.pinned.includes(key)?'آرشیو پین شد':'پین برداشته شد');}
function smartArchiveReject(key){const st=smartArchiveInit();st.rejected.push(key);st.rejected=[...new Set(st.rejected)];st.selected=st.selected.filter(x=>x!==key);st.pinned=st.pinned.filter(x=>x!==key);saveMeta();openCollectionsHub('interest');toast('این آرشیو از پیشنهادهای هوشمند کنار گذاشته شد');}
function smartArchiveUnreject(key){const st=smartArchiveInit();st.rejected=st.rejected.filter(x=>x!==key);saveMeta();smartArchiveAnalyze(true);openCollectionsHub('interest');}
function smartArchiveHandleDrag(){const hub=$('smartArchiveHub');if(!hub)return;hub.addEventListener('dragstart',e=>{const card=e.target.closest('[data-smart-archive]');if(card)e.dataTransfer.setData('text/plain',card.dataset.smartArchive);});hub.addEventListener('drop',e=>{const zone=e.target.closest('[data-archive-zone]');if(!zone)return;e.preventDefault();const key=e.dataTransfer.getData('text/plain');if(key)smartArchiveMove(key,zone.dataset.archiveZone);});}


/* ========== CINÉVA v31: fully isolated Archives page (no modal, no hub code) ========== */
function collectArchiveSummariesFast(){
  const byId=new Map(data.map(m=>[Number(m.id),m]));
  const map=new Map();
  const ensure=raw=>{
    const name=cleanArchiveName(raw);if(!name)return null;
    let rec=map.get(name);
    if(!rec){rec={name,ids:new Set(),watched:0,count:0,suggestions:0,posters:[]};map.set(name,rec);}
    return rec;
  };
  (meta.manualCollections||[]).forEach(ensure);
  Object.keys(meta.manualCollectionExternal||{}).forEach(ensure);
  Object.keys(meta.collectionMemberships||{}).forEach(name=>{
    const rec=ensure(name);if(!rec)return;
    (meta.collectionMemberships[name]||[]).forEach(id=>rec.ids.add(Number(id)));
  });
  data.forEach(m=>{
    if(!m.collection)return;
    const rec=ensure(m.collection);if(rec)rec.ids.add(Number(m.id));
  });
  const deleted=meta.deletedArchives||{},list=[];
  map.forEach(rec=>{
    if(deleted[rec.name]||deleted[cleanArchiveName(rec.name)])return;
    const members=[...rec.ids].map(id=>byId.get(Number(id))).filter(Boolean);
    rec.count=members.length;
    rec.watched=members.filter(m=>m.status==="watched").length;
    rec.suggestions=typeof archiveStoredSuggestions==="function"?archiveStoredSuggestions(rec.name).length:((meta.manualCollectionExternal||{})[rec.name]||[]).length;
    rec.posters=[...new Set(members.map(m=>normalizePosterUrl(m.poster||"")).filter(Boolean))].slice(0,4);
    if(rec.count>0||(meta.manualCollections||[]).some(n=>cleanArchiveName(n)===rec.name))list.push(rec);
  });
  list.sort((a,b)=>b.count-a.count||a.name.localeCompare(b.name,"fa"));
  return list;
}

function ensureIsolatedArchivesHost(){
  let host=document.getElementById("cinevaArchivesIsolated");
  if(host)return host;
  const main=document.querySelector("main");
  host=document.createElement("section");
  host.id="cinevaArchivesIsolated";
  host.setAttribute("dir","rtl");
  host.hidden=true;
  host.innerHTML=`
    <div class="cai-shell">
      <header class="cai-head">
        <div class="cai-heading">
          <span class="cai-eyebrow">CINÉVA · PERSONAL COLLECTIONS</span>
          <h1 class="cai-title">آرشیوهای من</h1>
          <p class="cai-description">مجموعه‌های سینمایی‌ات را یک‌جا ببین، مدیریت کن و ارتباط آثار تازه را کشف کن.</p>
          <div class="cai-sub" id="cai-sub">—</div>
        </div>
        <div class="cai-actions">
          <button type="button" class="cai-btn cai-btn-primary" data-cai="create">＋ ساخت آرشیو</button>
          <button type="button" class="cai-btn cai-btn-secondary" data-cai="discover">✦ کشف ارتباطات</button>
          <button type="button" class="cai-btn cai-btn-secondary" data-cai="refresh">↻ بازخوانی</button>
          <button type="button" class="cai-btn cai-btn-danger" data-cai="delete-all">حذف همه آرشیوها</button>
          <button type="button" class="cai-btn cai-btn-quiet" data-cai="home">خانه</button>
        </div>
      </header>
      <div class="cai-toolbar">
        <label class="cai-search-wrap" for="cai-search"><span aria-hidden="true">⌕</span><input id="cai-search" type="search" autocomplete="off" placeholder="جستجو در نام آرشیوها…" aria-label="جستجو در آرشیوها"></label>
        <span class="cai-toolbar-hint">برای مشاهده جزئیات، پوشه را باز کن.</span>
      </div>
      <div class="cai-grid" id="cai-grid"></div>
      <div class="cai-no-results" id="cai-no-results" hidden>آرشیوی با این نام پیدا نشد.</div>
    </div>
  `;
  if(main)main.insertBefore(host,main.firstChild);else document.body.appendChild(host);
  host.addEventListener("input",e=>{
    if(e.target?.id!=="cai-search")return;
    const q=normName(e.target.value||"").toLowerCase();
    let visible=0;
    host.querySelectorAll("[data-cai-card]").forEach(card=>{
      const hit=!q||String(card.dataset.caiSearch||"").toLowerCase().includes(q);
      card.hidden=!hit;if(hit)visible++;
    });
    const empty=host.querySelector("#cai-no-results");
    if(empty)empty.hidden=visible>0||!host.querySelector("[data-cai-card]");
  });
  host.addEventListener("click",e=>{
    const action=e.target.closest("[data-cai]");
    if(action){
      const act=action.dataset.cai;
      if(act==="home"){closeIsolatedArchivesPage();goHome();return;}
      if(act==="refresh"){openArchivesPage();return;}
      if(act==="create"){closeIsolatedArchivesPage();openCollectionCreate();return;}
      if(act==="discover"){
        closeIsolatedArchivesPage();
        if(typeof discoverAllCollections==="function")discoverAllCollections();
        else toast?.("موتور کشف آرشیو در دسترس نیست");
        return;
      }
      if(act==="delete-all"){
        const current=collectArchiveSummariesFast();
        if(!current.length){toast("آرشیوی برای حذف وجود ندارد");return;}
        if(!confirm(`تمام ${current.length.toLocaleString("fa-IR")} آرشیو حذف شوند؟ فیلم‌ها و سریال‌های کتابخانه و اطلاعات شخصی آن‌ها باقی می‌مانند. با اجرای دوباره کشف یا ساخت دستی، آرشیو قابل ایجاد مجدد است.`))return;
        current.forEach(item=>deleteArchiveCompletely(item.name));
        render();openArchivesPage();toast("همه پوشه‌های آرشیو پاک شدند؛ آثار کتابخانه حفظ شدند");return;
      }
    }
    const del=e.target.closest("[data-cai-delete]");
    if(del){
      const name=del.dataset.caiDelete||"";
      if(!confirm(`پوشه «${name}» حذف شود؟ فیلم‌ها و سریال‌های داخل کتابخانه و وضعیت تماشای آن‌ها حذف نمی‌شوند. بعداً می‌توانی این آرشیو را دوباره بسازی.`))return;
      if(deleteArchiveCompletely(name)){render();openArchivesPage();toast("پوشه آرشیو حذف شد؛ اطلاعات فیلم‌ها حفظ شدند");}
      return;
    }
    const open=e.target.closest("[data-cai-open]");
    if(open){
      const name=open.dataset.caiOpen||"";
      closeIsolatedArchivesPage();
      if(name&&typeof openCollectionView==="function")requestAnimationFrame(()=>openCollectionView(name));
    }
  });
  return host;
}

function isolateArchiveMainContent(host){
  const main=host?.parentElement||document.querySelector("main");
  if(!main||!host||Array.isArray(host.__cinevaMainVisibilityState))return;
  host.__cinevaMainVisibilityState=[...main.children].filter(node=>node!==host).map(node=>({
    node,
    hidden:node.hidden,
    ariaHidden:node.getAttribute("aria-hidden"),
    display:node.style.getPropertyValue("display"),
    displayPriority:node.style.getPropertyPriority("display")
  }));
  host.__cinevaMainVisibilityState.forEach(({node})=>{
    node.hidden=true;
    node.setAttribute("aria-hidden","true");
    node.style.setProperty("display","none","important");
  });
}
function restoreArchiveMainContent(host){
  const saved=host?.__cinevaMainVisibilityState;
  if(!Array.isArray(saved))return;
  saved.forEach(({node,hidden,ariaHidden,display,displayPriority})=>{
    if(!node)return;
    node.hidden=hidden;
    if(ariaHidden===null)node.removeAttribute("aria-hidden");
    else node.setAttribute("aria-hidden",ariaHidden);
    if(display)node.style.setProperty("display",display,displayPriority);
    else node.style.removeProperty("display");
  });
  delete host.__cinevaMainVisibilityState;
}

function closeIsolatedArchivesPage(){
  const host = document.getElementById("cinevaArchivesIsolated");
  if (host) {
    restoreArchiveMainContent(host);
    host.hidden = true;
    host.style.display = "none";
  }
  document.body.classList.remove("cineva-archives-isolated-active");
  if (window.__collMode === "simple-hub") window.__collMode = "";
  try { window.__cinevaInlineToolPages?.close?.(); } catch {}
}
// Always dismiss isolated archives when leaving via drawer tools or library tabs.
if (!window.__cinevaArchivesNavGuard) {
  window.__cinevaArchivesNavGuard = true;
  document.addEventListener("click", function cinevaArchivesNavGuard(e) {
    if (!document.body.classList.contains("cineva-archives-isolated-active")) return;
    const t = e.target;
    if (!(t instanceof Element)) return;
    // Keep interactions inside the isolated page itself
    if (t.closest("#cinevaArchivesIsolated")) return;
    // Any other drawer destination (except archives button) closes the page
    const nav = t.closest("#drawer .nav-item");
    if (nav && nav.id !== "collectionsBtn") {
      closeIsolatedArchivesPage();
      return;
    }
    // Dock actions / brand / settings also leave archives
    if (t.closest("#drawer .dock-action, #drawer .cineva-brand, #setBtn, #settingsBtn")) {
      closeIsolatedArchivesPage();
    }
  }, true);
}

function openArchivesPage(){
  try{window.__cinevaInlineToolPages?.close?.();}catch{}
  ["modal","editor","addModal","peopleModal","pickModal","shotMgrModal","bulkModal"].forEach(id=>{
    const el=document.getElementById(id);if(el)el.classList.remove("open");
  });
  document.getElementById("modal")?.classList.remove("cineva-archive-hub-mode","archive-view","archive-manage-view");
  window.__collMode="simple-hub";window.__collKey="";detailId=null;
  let host=ensureIsolatedArchivesHost();
  if(!host.querySelector("#cai-grid")){restoreArchiveMainContent(host);host.remove();host=ensureIsolatedArchivesHost();}
  const grid=host.querySelector("#cai-grid"),sub=host.querySelector("#cai-sub");
  let list=[];
  try{list=collectArchiveSummariesFast();}catch(err){console.error("collectArchiveSummariesFast",err);}
  const totalTitles=new Set(list.flatMap(r=>[...r.ids])).size;
  if(sub)sub.textContent=list.length
    ?`${list.length.toLocaleString("fa-IR")} پوشه · ${totalTitles.toLocaleString("fa-IR")} عنوان یکتا در کتابخانه`
    :"هنوز آرشیویی ساخته نشده است";
  const parts=list.map(r=>{
    const pct=r.count?Math.round(r.watched/r.count*100):0;
    const posters=(r.posters||[]).slice(0,4);
    const art=posters.length
      ?`<div class="cai-art-grid">${posters.map((p,i)=>`<img class="cai-poster cai-poster-${i+1}" src="${esc(imgSrc(p))}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">`).join("")}</div>`
      :`<div class="cai-art-empty"><span>✦</span><small>CINÉVA COLLECTION</small></div>`;
    return `<article class="cai-card" data-cai-card data-cai-search="${esc(normName(r.name).toLowerCase())}">
      <div class="cai-art">${art}<span class="cai-art-shade"></span><span class="cai-art-index">${String(r.count).padStart(2,"0")}</span></div>
      <div class="cai-card-body">
        <div class="cai-card-title-row"><div><span class="cai-card-kicker">PERSONAL COLLECTION</span><h2>${esc(r.name)}</h2></div><span class="cai-progress-number">${pct.toLocaleString("fa-IR")}٪</span></div>
        <div class="cai-card-meta"><span>${r.count.toLocaleString("fa-IR")} عنوان در کتابخانه</span><span>${r.suggestions.toLocaleString("fa-IR")} پیشنهاد</span></div>
        <div class="cai-progress"><i style="width:${pct}%"></i></div>
        <div class="cai-progress-caption"><span>${r.watched.toLocaleString("fa-IR")} تماشا شده</span><span>${Math.max(0,r.count-r.watched).toLocaleString("fa-IR")} باقی‌مانده</span></div>
        <div class="cai-card-actions"><button type="button" class="cai-open-btn" data-cai-open="${esc(r.name)}">مشاهده پوشه <span aria-hidden="true">←</span></button><button type="button" class="cai-delete-btn" data-cai-delete="${esc(r.name)}" aria-label="حذف آرشیو ${esc(r.name)}" title="حذف پوشه">حذف</button></div>
      </div>
    </article>`;
  });
  grid.innerHTML=parts.length?parts.join(""):`<section class="cai-empty"><div class="cai-empty-mark">✦</div><h2>هنوز آرشیوی نداری</h2><p>از کتابخانه‌ات یک مجموعه شخصی بساز یا ارتباط‌های معتبر عنوان‌ها را کشف کن.</p><div class="cai-empty-actions"><button type="button" class="cai-btn cai-btn-primary" data-cai="create">＋ ساخت اولین آرشیو</button><button type="button" class="cai-btn cai-btn-secondary" data-cai="discover">✦ کشف آرشیوها</button></div></section>`;
  const noResults=host.querySelector("#cai-no-results");if(noResults)noResults.hidden=true;
  const search=host.querySelector("#cai-search");if(search&&search.value)search.dispatchEvent(new Event("input",{bubbles:true}));
  isolateArchiveMainContent(host);
  host.hidden=false;host.style.display="";document.body.classList.add("cineva-archives-isolated-active");
}

$("collectionsBtn").onclick = () => {
  try { openArchivesPage(); }
  catch (err) {
    console.error("openArchivesPage failed", err);
    toast?.("خطا در باز کردن آرشیوها");
  }
};



document.addEventListener("click", async e => {
  // Skip all legacy archive-hub handlers while the isolated archives page is active.
  if (window.__collMode === "simple-hub") return;
  // Clicking anywhere on an archive card opens it; controls inside the card keep their own actions.
  const smartCard=e.target.closest(".smart-archive-card[data-smart-archive], .collection-pro-card[data-smart-archive], .collection-pro-card[data-collection-view]");
  if(smartCard && !e.target.closest("button,a,input,[data-smart-move],[data-smart-pin],[data-smart-reject],[data-manage-collection],[data-legacy-pin],[data-cm-delete]")){
    const kind=smartCard.dataset.collectionKind||'';
    const key=smartCard.dataset.smartArchive||smartCard.dataset.collectionView||'';
    if(!key) return;
    if(kind==='legacy' || smartCard.hasAttribute('data-collection-view') && kind!=='smart'){
      openCollectionView(smartCard.dataset.collectionView||key);
    } else {
      smartArchiveDetail(key);
    }
    return;
  }
  const smartOpen=e.target.closest("[data-smart-open]");if(smartOpen){smartArchiveDetail(smartOpen.dataset.smartOpen);return;}
  const smartMove=e.target.closest("[data-smart-move]");if(smartMove){smartArchiveMove(smartMove.dataset.smartMove,smartMove.dataset.smartDest||"interest");return;}
  const smartPin=e.target.closest("[data-smart-pin]");if(smartPin){smartArchivePin(smartPin.dataset.smartPin,smartPin.dataset.smartLocation||'interest');return;}
  const smartReject=e.target.closest("[data-smart-reject]");if(smartReject){smartArchiveReject(smartReject.dataset.smartReject);return;}
  const smartUnreject=e.target.closest("[data-smart-unreject]");if(smartUnreject){smartArchiveUnreject(smartUnreject.dataset.smartUnreject);return;}
  const legacyPin=e.target.closest("[data-legacy-pin]");if(legacyPin){const st=smartArchiveInit();st.legacyPinned=st.legacyPinned||[];const key=legacyPin.dataset.legacyPin;st.legacyPinned.includes(key)?st.legacyPinned=st.legacyPinned.filter(x=>x!==key):st.legacyPinned.push(key);saveMeta();openCollectionsHub('collections');return;}
  if(e.target.closest("[data-archive-tab]")){const tab=e.target.closest("[data-archive-tab]").dataset.archiveTab;openCollectionsHub(tab);return;}
  if(e.target.closest("#smart-back")){
    if(window.__collMode==="view") openCollectionsHub("collections");
    else if(window.__collMode==="smart-view") openCollectionsHub("interest");
    else openCollectionsHub("interest");
    return;
  }
  if(e.target.closest("#smart-refresh")){smartArchiveRefresh();return;}
  const dis=e.target.closest("[data-coll-dismiss]");
  if(dis){
    e.preventDefault(); e.stopPropagation();
    const title=dis.dataset.collTitle||"", year=dis.dataset.collYear||"", name=dis.dataset.collName||window.__collKey||"";
    dismissSuggestion(name, title, year);
    if(meta.manualCollectionExternal&&meta.manualCollectionExternal[name]){
      meta.manualCollectionExternal[name]=meta.manualCollectionExternal[name].filter(x=>normName(x.title)!==normName(title));
      saveMeta();
    }
    /* حذف آنی از UI */
    const card = dis.closest(".coll-suggest-card, .coll-member");
    if (card){
      card.style.transition = "opacity .2s, transform .2s";
      card.style.opacity = "0";
      card.style.transform = "scale(.92)";
      setTimeout(() => card.remove(), 200);
    }
    toast("حذف شد");
    return;
  }
  const preview=e.target.closest("[data-coll-preview]");if(preview){openCollectionExternalPreview(preview);return;}
  if (e.target.closest("#back-collections")){ openCollectionsHub(); return; }
  const delOne = e.target.closest("[data-coll-delete-one]");
  if (delOne){
    const name = delOne.dataset.collDeleteOne || window.__collKey || "";
    if (!name) return;
    if (!confirm(`«${name}» حذف شود؟ عنوان‌های لیست اصلی می‌مانند.`)) return;
    deleteArchiveCompletely(name);
    saveMeta(); persist(); render();
    openCollectionsHub();
    toast("آرشیو حذف شد");
    return;
  }
  if (e.target.closest("#arch-hub-close")){ e.preventDefault(); goHome(); return; }
  if (e.target.closest("#coll-discover")){ discoverAllCollections(); return; }
  if (e.target.closest("#coll-refresh-existing")){ refreshExistingArchives(); return; }
  if (e.target.closest("#coll-manage")){ try{ openCollectionManager(); }catch(err){ console.error(err); toast("خطا در باز کردن مدیریت آرشیو"); } return; }
  const ad = e.target.closest("[data-arch-density]");
  if (ad){
    const v = ad.dataset.archDensity || "comfy";
    try{ localStorage.setItem(KEY+":archDensity", v); }catch{}
    document.querySelectorAll("[data-arch-density]").forEach(b => b.classList.toggle("on", b.dataset.archDensity===v));
    document.querySelectorAll(".collection-dashboard, #smartArchiveHub").forEach(el=>{
      el.classList.remove("density-comfy","density-cozy","density-compact","density-list");
      el.classList.add("density-"+v);
    });
    return;
  }
  const sd = e.target.closest("[data-sg-density]");
  if (sd){
    const v = sd.dataset.sgDensity || "cozy";
    try{ localStorage.setItem(KEY+":sgDensity", v); }catch{}
    document.querySelectorAll("[data-sg-density]").forEach(b => b.classList.toggle("on", b.dataset.sgDensity===v));
    const grid = $("sgGrid");
    if (grid){
      grid.classList.remove("density-comfy","density-cozy","density-compact","density-list");
      grid.classList.add("density-"+v);
    }
    return;
  }
  const mc=e.target.closest("[data-manage-collection]");if(mc){openSingleCollectionManager(mc.dataset.manageCollection);return;}
  if (e.target.closest("#cm-current-manage")){ toast("در صفحه مدیریت آرشیو هستی"); return; }
  if (e.target.closest("#cm-back")){ openCollectionsHub(); return; }
  if (e.target.closest("#cm-create")){ openCollectionCreate(); return; }
  const edit=e.target.closest("[data-cm-edit]");if(edit){openSingleCollectionManager(edit.dataset.cmEdit);return;}
  const artClick=e.target.closest(".cm-manage-card .cm-manage-art");
  if(artClick){
    const card=artClick.closest(".cm-manage-card");
    const cb=card&&card.querySelector("[data-cm-pick]");
    if(cb){cb.checked=!cb.checked;}
    return;
  }
  if (e.target.closest("#cm-select-all")){
    const boxes=[...document.querySelectorAll("[data-cm-pick]")];
    const allOn=boxes.every(b=>b.checked);
    boxes.forEach(b=>b.checked=!allOn);
    return;
  }
  if (e.target.closest("#cm-bulk-delete")){
    const picked = [...document.querySelectorAll("[data-cm-pick]:checked")].map(x => x.dataset.cmPick).filter(Boolean);
    if (!picked.length){ toast("اول چند آرشیو را تیک بزن"); return; }
    if (!confirm(picked.length.toLocaleString("fa-IR") + " آرشیو حذف شود؟ عنوان‌های لیست اصلی پاک نمی‌شوند.")) return;
    picked.forEach(deleteArchiveCompletely);
    saveMeta(); persist(); render(); openCollectionManager();
    toast(picked.length.toLocaleString("fa-IR") + " آرشیو حذف شد");
    return;
  }
  const del=e.target.closest("[data-cm-delete]");
  if(del){
    const name=del.dataset.cmDelete;
    if(!confirm(`«${name}» حذف شود؟ عنوان‌های لیست اصلی می‌مانند.`)) return;
    deleteArchiveCompletely(name);
    saveMeta(); persist(); render(); openCollectionManager();
    toast("حذف شد");
    return;
  }
  const mem=e.target.closest("[data-cm-members]");if(mem){openSingleCollectionManager(mem.dataset.cmMembers);return;}
  if (e.target.closest("[data-cm-delete],[data-manage-collection],[data-cm-edit],[data-cm-members],[data-coll-delete-one],[data-coll-refresh]")){
    /* دکمه‌های فرعی کارت — نه باز کردن آرشیو */
  } else {
    const view = e.target.closest("[data-collection-view]");
    if (view){ openCollectionView(view.dataset.collectionView); return; }
  }
  const ref = e.target.closest("[data-coll-refresh]");
  if (ref){
    const key = ref.dataset.collRefresh;
    const members = data.filter(m => m.collection === key);
    await refreshCollectionOnly(key);
    return;
  }
  const add = e.target.closest("[data-coll-add]");
  if (add){
    const title = add.dataset.collTitle || "";
    const year = add.dataset.collYear || "";
    if (!title) return;
    if (findInLibrary(title, year)){ toast("این عنوان از قبل در لیست است"); return; }
    const st = add.dataset.collAdd === "watched" ? "watched" : "watchlist";
    const archName = cleanArchiveName(add.dataset.collName || "");
    const rec = {
      id: Date.now(), kind: add.dataset.collKind === "series" ? "series" : "movie",
      title, titleFa: add.dataset.collFa || "", year, poster: add.dataset.collPoster || "",
      status: st, added: Date.now(), progress: st === "watched" ? 100 : 0, watchedAt: st === "watched" ? Date.now() : 0,
      date: st === "watched" ? todayFa() : "", genres: [], country: "", rate: "", myRate: 0, desc: "", actors: "", director: "",
      tags: [], autoTags: [], collection: archName, collectionId: add.dataset.collCid || "",
      tmdbId: add.dataset.collTmdb ? Number(add.dataset.collTmdb) : "", shots: [], season: 1, episode: 1,
      totalSeasons: 0, totalEpisodes: 0, watchedEpisodes: {}, seasonCounts: [], seasonDates: []
    };
    data.unshift(rec);
    if (archName) putInArchive(rec, archName);
    persist(); render();
    toast("در حال تکمیل اطلاعات…");
    jobStart("add", "افزودن از آرشیو", rec.titleFa || rec.title);
    try{
      if (rec.kind === "series") await refreshOneTitle(rec.id);
      else await completeMovie(rec);
      if (prefs.autoShots !== false) await addShotsFor(rec);
    }catch(err){ console.warn(err); }
    persist(); render();
    jobDone("add", "✓ افزوده و تکمیل شد", 2200);
    toast(st === "watched" ? "به تماشا‌شده‌ها افزوده شد" : "به صف تماشا افزوده شد");
    if (archName) openCollectionView(archName);
  }
});

/* ---------- کارگردانان و بازیگران (با عکس) ---------- */
const normName = n => String(n).replace(/ي/g,"ی").replace(/ك/g,"ک").replace(/\s+/g," ").trim();
const photoOf = n => photos[normName(n)] || "";
const avatar = (n, big) => `<div class="av ${big?"big":""}" style="${photoOf(n)?`background-image:url('${esc(imgSrc(photoOf(n)))}')`:""}">${photoOf(n)?"":esc(n.charAt(0))}</div>`;
let curPerson = "";
function collectPeople(role){
  const map = new Map();
  data.forEach(m => splitNames(m[role]).forEach(n => {
    const k = normName(n); if (!map.has(k)) map.set(k, { name:n, count:0 }); map.get(k).count++;
  }));
  return [...map.values()].sort((a,b) => b.count - a.count || a.name.localeCompare(b.name,"fa"));
}
let peopleRole = "";
function showPeople(role){
  peopleRole = role || ""; curPerson = "";
  const dirs = collectPeople("director"), acts = collectPeople("actors");
  if (!peopleRole){
    $("pp-body").innerHTML = `<h2>🎭 کدام را می‌خواهی ببینی؟</h2>
      <div class="actions" style="gap:14px;margin-top:18px">
        <button class="btn btn-primary" style="flex:1;padding:26px 10px;font-size:1.05rem" data-role="director">🎬 کارگردانان (${dirs.length})</button>
        <button class="btn btn-primary" style="flex:1;padding:26px 10px;font-size:1.05rem" data-role="actors">⭐ بازیگران (${acts.length})</button>
      </div>`;
  } else {
    const list = peopleRole === "director" ? dirs : acts;
    $("pp-body").innerHTML = `<button class="btn btn-ghost btn-mini" data-people-home>↩ انتخاب</button>
      <h2 style="margin:12px 0 4px">${peopleRole === "director" ? "🎬 کارگردانان" : "⭐ بازیگران"} (${list.length})</h2>
      <small class="hint">روی هر نفر بزن: فیلم‌هایش را می‌بینی و می‌توانی عکسش را بگذاری.</small>` +
      (list.length ? `<div class="pgrid">${list.map(p => `<div class="ptile" data-person="${esc(p.name)}">${avatar(p.name)}${esc(p.name)} <b>${p.count}</b></div>`).join("")}</div>`
        : `<div class="note" style="margin-top:12px">هنوز اسمی ثبت نشده. هنگام افزودن یا ویرایش، اسم‌ها را وارد کن.</div>`);
  }
  $("peopleModal").classList.add("open");
  window.__cinevaInlineToolPages?.sync?.();
}
function showPerson(name){
  curPerson = name; const k = normName(name);
  const films = data.map(m => {
    const roles = [];
    if (splitNames(m.director).some(n => normName(n) === k)) roles.push("کارگردان");
    if (splitNames(m.actors).some(n => normName(n) === k)) roles.push("بازیگر");
    return roles.length ? { m, roles } : null;
  }).filter(Boolean).sort((a,b) => String(b.m.year).localeCompare(String(a.m.year)));
  $("pp-body").innerHTML = `<button class="btn btn-ghost btn-mini" data-people-back>↩ همه</button>
    <div style="display:flex;gap:16px;align-items:center;margin:14px 0;flex-wrap:wrap">${avatar(name,true)}
      <div><h2>${esc(name)}</h2><small class="hint">${films.length} فیلم/سریال در آرشیو تو</small>
      <div class="actions" style="margin-top:8px"><button class="btn btn-ghost btn-mini" data-photo-up>📷 عکس از گوشی</button>
      <button class="btn btn-ghost btn-mini" data-photo-url>🔗 آدرس عکس</button>${photoOf(name)?`<button class="btn btn-ghost btn-mini" data-photo-rm>✕ حذف عکس</button>`:""}</div></div></div>
    <div class="grid" id="pp-films">${films.map(({m,roles},i) => `<div class="pfilm">${card(m,i)}
      <div class="meta2"><b>${roles.join(" و ")}</b>${m.director?` • کارگردان: ${esc(m.director)}`:""}${m.actors?`<br>بازیگران: ${esc(m.actors)}`:""}</div></div>`).join("")}</div>`;
  $("pp-films").querySelectorAll(".card").forEach(el => {
    const m = data.find(x => x.id === Number(el.dataset.id)), pz = el.querySelector(".poster");
    if (m && pz) paintPoster(pz, m, Number(pz.dataset.idx));
  });
}
function setPhoto(url){
  if (!curPerson) return;
  if (url) photos[normName(curPerson)] = url; else delete photos[normName(curPerson)];
  try{ localStorage.setItem(KEY+":photos", JSON.stringify(photos)); }catch{ toast("حافظه پر است"); }
  persist(); showPerson(curPerson);
}
const toThumb = (file, size = 180) => new Promise(ok => { const im = new Image(); im.onload = () => {
  const c = document.createElement("canvas"), sc = Math.min(1, size/Math.min(im.width, im.height));
  c.width = Math.round(im.width*sc); c.height = Math.round(im.height*sc);
  c.getContext("2d").drawImage(im,0,0,c.width,c.height); URL.revokeObjectURL(im.src); ok(c.toDataURL("image/jpeg",.72)); };
  im.src = URL.createObjectURL(file); });
document.addEventListener("click", async e => {
  const b = e.target.closest("[data-fa-find]"); if (!b) return;
  const pf = b.dataset.faFind, t = $(pf + "-title").value.trim();
  if (!t) return toast("اول نام اصلی را بنویس");
  toast("در حال جست‌وجو در ویکی‌پدیا فارسی...");
  const r = await faInfo(t, $(pf + "-year").value.trim(), $(pf + "-kind") ? $(pf + "-kind").value : "movie");
  if (!r) return toast("پیدا نشد؛ نام انگلیسی را دقیق‌تر بنویس یا دستی وارد کن");
  $(pf + "-titlefa").value = r.titleFa;
  if (r.descFa && (!$(pf + "-desc").value.trim() || confirm("توضیحات فعلی با نسخهٔ فارسی عوض شود؟"))) $(pf + "-desc").value = r.descFa;
  toast("پیدا شد ✓");
});
let posterTarget = "";
$("posterIn").onchange = async e => { const f = e.target.files[0]; e.target.value = ""; if (!f || !posterTarget) return;
  const k = "idb:" + Date.now(); await imgPut(k, await toThumb(f, 360)); $(posterTarget).value = k; toast("عکس داخل برنامه ذخیره شد ✓"); };
document.addEventListener("click", e => { const b = e.target.closest("[data-poster-up]"); if (b){ posterTarget = b.dataset.posterUp; $("posterIn").click(); } });
$("photoIn").onchange = async e => { const f = e.target.files[0]; if (f) setPhoto(await toThumb(f)); e.target.value = ""; };
$("peopleBtn").onclick = () => { try { closeIsolatedArchivesPage?.(); } catch {} showPeople(); };
document.addEventListener("click", e => {
  const p = e.target.closest("[data-person]"); if (p){ showPerson(p.dataset.person); return; }
  if (e.target.closest("[data-people-back]")){ showPeople(peopleRole); return; }
  if (e.target.closest("[data-people-home]")){ showPeople(); return; }
  const ro = e.target.closest("[data-role]"); if (ro){ showPeople(ro.dataset.role); return; }
  if (e.target.closest("[data-photo-up]")){ $("photoIn").click(); return; }
  if (e.target.closest("[data-photo-url]")){ const u = prompt("آدرس عکس (https://...)"); if (u) setPhoto(u.trim()); return; }
  if (e.target.closest("[data-photo-rm]")){ setPhoto(""); return; }
  const mv = e.target.closest("[data-mv]");
  if (mv){
    const q = data.filter(m => m.status === "watchlist").sort((a,b) => (a.prio ?? 1e9)-(b.prio ?? 1e9));
    q.forEach((m,i) => m.prio = i);
    const i = q.findIndex(x => x.id === Number(mv.dataset.id)), j = mv.dataset.mv === "up" ? i-1 : mv.dataset.mv === "down" ? i+1 : 0;
    if (i < 0 || j < 0 || j >= q.length || i === j) return;
    const [x] = q.splice(i,1); q.splice(j,0,x); q.forEach((m,n) => m.prio = n);
    persist(); render();
  }
});

/* ---------- برنامهٔ پخش ---------- */
const DAYS = ["یکشنبه","دوشنبه","سه‌شنبه","چهارشنبه","پنجشنبه","جمعه","شنبه"];
const EN_DAY = { Sunday:0, Monday:1, Tuesday:2, Wednesday:3, Thursday:4, Friday:5, Saturday:6 };
function nextAirDate(m){
  const t0 = new Date(); t0.setHours(0,0,0,0);
  // Only a specific future date from a source; no weekly/date prediction.
  if (m.nextAir){ const d = new Date(m.nextAir + "T00:00:00"); if (!Number.isNaN(d.getTime()) && d >= t0) return d; }
  return null;
}
const fmtFa = d => new Intl.DateTimeFormat("fa-IR-u-ca-persian", { weekday:"long", day:"numeric", month:"long", year:"numeric" }).format(d);
function announcedSeasonPremieres(t0=new Date()){
  const today=new Date(t0);today.setHours(0,0,0,0);const out=[];
  data.filter(isSeries).forEach(m=>{
    const seasonRows=Array.isArray(m.seasonCounts)?m.seasonCounts:[];
    const knownDates=new Map((Array.isArray(m.seasonDates)?m.seasonDates:[]).map(x=>[Number(x.season),String(x.date||'')]));
    // totalSeasons/show.seasons may include a not-yet-aired season. Never use it
    // as the latest aired season. Prefer an explicit value, then dates/episodes.
    const datedAired=seasonRows.filter(x=>Number(x.episodes)>0).filter(x=>{
      const raw=String(x.airDate||knownDates.get(Number(x.season))||'');
      return !raw || new Date(raw+'T12:00:00')<today;
    }).map(x=>Number(x.season)).filter(Number.isFinite);
    const latestAired=Number.isFinite(Number(m.latestAiredSeason))&&Number(m.latestAiredSeason)>0
      ? Number(m.latestAiredSeason)
      : datedAired.length?Math.max(...datedAired):Math.max(0,Number(m.season)||0);
    const candidates=[];
    const add=(rawDate,season)=>{
      const sn=Number(season),raw=String(rawDate||'').trim();
      if(!raw||!Number.isInteger(sn)||sn<=latestAired)return;
      const d=new Date(raw+'T12:00:00');
      if(!Number.isNaN(d.getTime())&&d>=today&&!candidates.some(x=>x.season===sn&&x.d.toDateString()===d.toDateString()))candidates.push({d,season:sn});
    };
    if(Number(m.nextSeasonNum)>latestAired)add(m.nextSeasonAir,m.nextSeasonNum);
    if(Array.isArray(m.seasonDates))m.seasonDates.forEach(sd=>add(sd.date,sd.season));
    if(Number(m.nextAirEpisode)===1&&Number(m.nextAirSeason)>latestAired)add(m.nextAir,m.nextAirSeason);
    if(!candidates.length)return;
    candidates.sort((a,b)=>a.d-b.d||a.season-b.season);
    const first=candidates[0];
    if(!out.some(x=>x.m.id===m.id&&x.d.toDateString()===first.d.toDateString()&&x.season===first.season))out.push({m,d:first.d,season:first.season,rate:Number(m.rate)||0,episode:1});
  });
  return out.sort((a,b)=>a.d-b.d);
}
function schedItems(t0){
  const items = [];
  data.filter(m => isSeries(m)).forEach(m => { const d = nextAirDate(m);
    if (d && m.nextAirName && m.nextAirSeason && m.nextAirEpisode) items.push({ title:m.title, titleFa:m.titleFa, d, mid:m.id, rep:false, film:false, ep:Number(m.nextAirEpisode) }); });
  // Announced season premieres belong in both the all-upcoming agenda and the next-season board.
  announcedSeasonPremieres(t0).forEach(({m,d,season})=>{
    const same=items.find(x=>x.mid===m.id&&x.d.toDateString()===d.toDateString()&&Number(x.ep)===1);
    if(same){same.season=season;same.seasonPremiere=true;}
    else items.push({title:m.title,titleFa:m.titleFa,d,mid:m.id,rep:false,film:false,ep:1,season,seasonPremiere:true});
  });
  sched.forEach(c => { const d = new Date(c.date + "T00:00:00"), rep = c.type === "series";
    if (d >= t0) items.push({ title:c.title, d, cid:c.id, rep:false, film:!rep }); });
  items.sort((a,b) => a.d - b.d || (a.seasonPremiere?-1:0));
  return items;
}
let schedDay = "", schedForm = false, schedCache = [];
const isoL = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
const WD_SHORT = ["ی","د","س","چ","پ","ج","ش"];

/* Upcoming theatrical releases for announcement board (movies only) */
const FALLBACK_UPCOMING_MOVIES = [
  { title:"Avatar: Fire and Ash", titleFa:"آواتار: آتش و خاکستر", date:"2025-12-19", popularity:99 },
  { title:"Zootopia 2", titleFa:"زوتوپیا ۲", date:"2025-11-26", popularity:98 },
  { title:"Wicked: For Good", titleFa:"ویکد: به خاطر نیکی", date:"2025-11-21", popularity:97 },
  { title:"Five Nights at Freddy's 2", titleFa:"پنج شب در فردی ۲", date:"2025-12-05", popularity:90 },
  { title:"The SpongeBob Movie: Search for SquarePants", titleFa:"باب‌اسفنجی", date:"2025-12-19", popularity:80 },
  { title:"Anaconda", titleFa:"آناکوندا", date:"2025-12-25", popularity:78 },
  { title:"Mercy", titleFa:"رحمت", date:"2026-01-23", popularity:70 },
  { title:"Send Help", titleFa:"کمک بفرست", date:"2026-01-30", popularity:68 },
  { title:"Crime 101", titleFa:"جرم ۱۰۱", date:"2026-02-13", popularity:72 },
  { title:"Wuthering Heights", titleFa:"بلندی‌های بادگیر", date:"2026-02-13", popularity:75 },
  { title:"Hoppers", titleFa:"هاپرز", date:"2026-03-06", popularity:74 },
  { title:"The Bride!", titleFa:"عروس", date:"2026-03-06", popularity:71 },
  { title:"Project Hail Mary", titleFa:"پروژه هیل مری", date:"2026-03-20", popularity:92 },
  { title:"Street Fighter", titleFa:"استریت فایتر", date:"2026-03-20", popularity:76 },
  { title:"Michael", titleFa:"مایکل", date:"2026-04-24", popularity:85 },
  { title:"Mansion", titleFa:"عمارت", date:"2026-04-17", popularity:65 },
  { title:"The Devil Wears Prada 2", titleFa:"شیطان پرادا می‌پوشد ۲", date:"2026-05-01", popularity:88 },
  { title:"Remain", titleFa:"باقی‌مانده", date:"2026-05-15", popularity:66 },
  { title:"Animal Friends", titleFa:"دوستان حیوانی", date:"2026-05-15", popularity:67 },
  { title:"The Mandalorian and Grogu", titleFa:"مندلورین و گروگو", date:"2026-05-22", popularity:94 },
  { title:"Masters of the Universe", titleFa:"اربابان جهان", date:"2026-06-05", popularity:82 },
  { title:"Toy Story 5", titleFa:"داستان اسباب‌بازی ۵", date:"2026-06-19", popularity:96 },
  { title:"Dynamic Duo", titleFa:"دوئت پویا", date:"2026-06-26", popularity:73 },
  { title:"Supergirl: Woman of Tomorrow", titleFa:"سوپرگرل", date:"2026-06-26", popularity:89 },
  { title:"Shrek 5", titleFa:"شرک ۵", date:"2026-07-01", popularity:93 },
  { title:"Moana", titleFa:"موآنا", date:"2026-07-10", popularity:91 },
  { title:"The Odyssey", titleFa:"ادیسه", date:"2026-07-17", popularity:95 },
  { title:"Spider-Man: Brand New Day", titleFa:"مرد عنکبوتی: روزی نو", date:"2026-07-31", popularity:99 },
  { title:"Clayface", titleFa:"کلی‌فیس", date:"2026-09-11", popularity:77 },
  { title:"Practical Magic 2", titleFa:"جادوی عملی ۲", date:"2026-09-01", popularity:70 },
  { title:"The Batman Part II", titleFa:"بتمن ۲", date:"2026-10-02", popularity:97 },
  { title:"Blade", titleFa:"بلید", date:"2026-11-07", popularity:86 },
  { title:"The Hunger Games: Sunrise on the Reaping", titleFa:"بازی‌های گرسنگی", date:"2026-11-20", popularity:90 },
  { title:"Avengers: Doomsday", titleFa:"انتقام‌جویان: روز قیامت", date:"2026-12-18", popularity:100 },
  { title:"Dune: Part Three", titleFa:"تلماسه ۳", date:"2026-12-18", popularity:94 },
  { title:"Star Wars: Starfighter", titleFa:"جنگ ستارگان: استارفایتر", date:"2027-05-28", popularity:92 },
  { title:"The Legend of Zelda", titleFa:"افسانه زلدا", date:"2027-05-07", popularity:91 },
  { title:"Godzilla x Kong: Supernova", titleFa:"گودزیلا و کینگ‌کونگ", date:"2027-03-26", popularity:88 },
  { title:"Minecraft Movie 2", titleFa:"ماینکرفت ۲", date:"2027-07-23", popularity:87 },
  { title:"Frozen 3", titleFa:"یخ‌زده ۳", date:"2027-11-24", popularity:96 },
  { title:"Superman", titleFa:"سوپرمن", date:"2025-07-11", popularity:95 },
  { title:"Fantastic Four: First Steps", titleFa:"چهار شگفت‌انگیز", date:"2025-07-25", popularity:93 },
  { title:"Jurassic World: Rebirth", titleFa:"دنیای ژوراسیک", date:"2025-07-02", popularity:92 },
  { title:"How to Train Your Dragon", titleFa:"چگونه اژدهای خود را تربیت کنیم", date:"2025-06-13", popularity:90 },
  { title:"F1", titleFa:"فرمول یک", date:"2025-06-27", popularity:89 },
  { title:"Tron: Ares", titleFa:"ترون: آرس", date:"2025-10-10", popularity:84 },
  { title:"Now You See Me 3", titleFa:"حالا من را می‌بینی ۳", date:"2025-11-14", popularity:83 },
  { title:"The Naked Gun", titleFa:"اسلحه برهنه", date:"2025-08-01", popularity:80 },
  { title:"Elio", titleFa:"الیو", date:"2025-06-13", popularity:79 },
  { title:"A Minecraft Movie", titleFa:"ماینکرفت", date:"2025-04-04", popularity:88 },
  { title:"Thunderbolts*", titleFa:"تاندربولتز", date:"2025-05-02", popularity:91 },
  { title:"Captain America: Brave New World", titleFa:"کاپیتان آمریکا", date:"2025-02-14", popularity:90 },
  { title:"Snow White", titleFa:"سفیدبرفی", date:"2025-03-21", popularity:82 },
  { title:"The Amateur", titleFa:"آماتور", date:"2025-04-11", popularity:75 },
  { title:"Sinners", titleFa:"گناهکاران", date:"2025-04-18", popularity:86 },
  { title:"Mission: Impossible – The Final Reckoning", titleFa:"مأموریت غیرممکن", date:"2025-05-23", popularity:94 },
  { title:"Karate Kid: Legends", titleFa:"بچه کاراته‌کار", date:"2025-05-30", popularity:81 },
  { title:"Ballerina", titleFa:"بالرین", date:"2025-06-06", popularity:85 },
  { title:"28 Years Later", titleFa:"۲۸ سال بعد", date:"2025-06-20", popularity:87 },
  { title:"F1 The Movie", titleFa:"فرمول یک", date:"2025-06-27", popularity:89 },
  { title:"The Bad Guys 2", titleFa:"بدها ۲", date:"2025-08-01", popularity:84 },
  { title:"The Conjuring: Last Rites", titleFa:"احضار", date:"2025-09-05", popularity:86 },
  { title:"Downton Abbey: The Grand Finale", titleFa:"دانتون ابی", date:"2025-09-12", popularity:78 },
  { title:"The Smashing Machine", titleFa:"ماشین درهم‌کوبنده", date:"2025-10-03", popularity:80 },
  { title:"Springsteen: Deliver Me from Nowhere", titleFa:"اسپرینگستین", date:"2025-10-24", popularity:77 },
  { title:"Bugonia", titleFa:"بوگونیا", date:"2025-10-31", popularity:76 },
  { title:"Predator: Badlands", titleFa:"غارتگر", date:"2025-11-07", popularity:88 },
  { title:"Running Man", titleFa:"مرد دونده", date:"2025-11-14", popularity:85 },
  { title:"Whal", titleFa:"وال", date:"2026-01-16", popularity:70 },
  { title:"Flowervale Street", titleFa:"خیابان فلاورویل", date:"2026-03-13", popularity:72 },
  { title:"The Drama", titleFa:"درام", date:"2026-04-03", popularity:71 },
  { title:"The Verge of Summer", titleFa:"آستانه تابستان", date:"2026-08-01", popularity:68 },
  { title:"Greenland 2: Migration", titleFa:"گرینلند ۲", date:"2026-01-09", popularity:83 },
  { title:"PAW Patrol: The Dino Movie", titleFa:"پاو پاترول", date:"2026-07-31", popularity:75 },
  { title:"Minions 3", titleFa:"مینیون‌ها ۳", date:"2027-07-01", popularity:90 },
  { title:"Untitled Pixar Film", titleFa:"فیلم پیکسار", date:"2026-06-19", popularity:80 },
  { title:"Untitled Illumination Film", titleFa:"انیمیشن ایلومینیشن", date:"2026-07-01", popularity:78 },
  { title:"Children of Blood and Bone", titleFa:"فرزندان خون و استخوان", date:"2027-01-15", popularity:82 },
  { title:"Mamma Mia 3", titleFa:"ماما میا ۳", date:"2027-07-01", popularity:79 },
  { title:"Untitled Joker Sequel", titleFa:"جوکر", date:"2026-10-01", popularity:84 },
  { title:"The Social Network Part II", titleFa:"شبکه اجتماعی ۲", date:"2026-11-01", popularity:77 }
]

async function refreshUpcomingMovies(force){
  if(!force && meta.upcomingMovies && meta.upcomingMovies.at && (Date.now()-meta.upcomingMovies.at)<864e5*1 && (meta.upcomingMovies.items?.length||0) >= 40)
    return meta.upcomingMovies.items;
  const today=new Date(); today.setHours(0,0,0,0);
  const byKey=new Map();
  const addItem=(it)=>{
    if(!it||!it.date||!it.title) return;
    const d=new Date(it.date+"T12:00:00");
    if(Number.isNaN(d.getTime())||d<today) return;
    const key=normName(it.title)+"|"+it.date;
    if(!byKey.has(key)) byKey.set(key, it);
  };

  // 1) Famous theatrical slate
  FALLBACK_UPCOMING_MOVIES.forEach(addItem);

  // 2) TMDB upcoming + discover — چند منطقه و صفحه بیشتر
  const k=tmKey();
  if(k){
    try{
      const regions = ["US","GB","DE","FR","JP","KR","IN","IR"];
      const urls = [];
      for (const region of regions){
        for (const p of [1,2,3]){
          urls.push(`${TM}/movie/upcoming?api_key=${k}&language=en-US&page=${p}&region=${region}`);
        }
      }
      // discover: فیلم‌های آینده محبوب در کل دنیا
      const from = isoL(today);
      const toDate = new Date(today); toDate.setFullYear(toDate.getFullYear()+2);
      const to = isoL(toDate);
      for (const p of [1,2,3,4,5,6,7,8,9,10]){
        urls.push(`${TM}/discover/movie?api_key=${k}&language=en-US&region=US&sort_by=popularity.desc&primary_release_date.gte=${from}&primary_release_date.lte=${to}&page=${p}&with_release_type=2|3`);
        urls.push(`${TM}/discover/movie?api_key=${k}&language=en-US&sort_by=popularity.desc&primary_release_date.gte=${from}&primary_release_date.lte=${to}&page=${p}`);
        urls.push(`${TM}/discover/movie?api_key=${k}&language=en-US&sort_by=vote_count.desc&primary_release_date.gte=${from}&primary_release_date.lte=${to}&page=${p}&vote_count.gte=20`);
        urls.push(`${TM}/discover/movie?api_key=${k}&language=en-US&sort_by=primary_release_date.asc&primary_release_date.gte=${from}&primary_release_date.lte=${to}&page=${p}&with_release_type=2|3`);
      }
      for (const region of ["US","GB","DE","FR","JP","KR","BR","AU","CA","TR"]){
        urls.push(`${TM}/movie/upcoming?api_key=${k}&language=en-US&page=1&region=${region}`);
        urls.push(`${TM}/movie/upcoming?api_key=${k}&language=en-US&page=2&region=${region}`);
      }
      const pages = new Array(urls.length);
      let cursor=0;
      const workers=Array.from({length:6},async()=>{while(true){const i=cursor++;if(i>=urls.length)return;pages[i]=await safeJsonFetch(urls[i],10000).catch(()=>null);}});
      await Promise.all(workers);
      for (const j of pages){
        for (const m of (j?.results||[])){
          if (!m.release_date) continue;
          addItem({
            id: m.id,
            title: m.title,
            titleFa: "",
            date: m.release_date,
            poster: m.poster_path ? TMI + "w185" + m.poster_path : "",
            relatedTo: "",
            popularity: m.popularity || 0,
            rate: m.vote_average || 0
          });
        }
      }
    }catch(e){ console.warn("upcoming TMDB", e); }
  }

  // 3) Sequels / related films for movies already in the user's archive.
  // Run a small worker pool: never fan out one request per archive entry at once.
  const archivedMovies=data.filter(x=>!isSeries(x));
  archivedMovies.forEach(m=>{
    (m.collectionMembers||[]).forEach(line=>{
      const value=String(line),match=value.match(/\((\d{4})\)/),year=match?Number(match[1]):0;
      if(year>=today.getFullYear()){
        const title=value.replace(/\s*\([^)]*\)\s*(←.*)?$/,'').replace(/\s*←.*$/,'').trim();
        if(title&&normName(title)!==normName(m.title))addItem({title,titleFa:'',date:`${year}-01-01`,relatedTo:m.titleFa||m.title,note:'مرتبط با آرشیو تو'});
      }
    });
  });
  if(k){
    let movieCursor=0;
    await Promise.all(Array.from({length:4},async()=>{
      while(true){
        const index=movieCursor++;if(index>=archivedMovies.length)return;
        const m=archivedMovies[index];if(!m.tmdbId)continue;
        try{
          const detail=await safeJsonFetch(`${TM}/movie/${m.tmdbId}?api_key=${k}&language=en-US`,9000);
          const collectionId=detail?.belongs_to_collection?.id;if(!collectionId)continue;
          const collection=await safeJsonFetch(`${TM}/collection/${collectionId}?api_key=${k}&language=en-US`,9000);
          for(const part of (collection?.parts||[])){
            if(!part.release_date||Number(part.id)===Number(m.tmdbId))continue;
            const date=new Date(part.release_date+'T12:00:00');if(date<today)continue;
            addItem({id:part.id,title:part.title,titleFa:'',date:part.release_date,poster:part.poster_path?TMI+'w185'+part.poster_path:'',relatedTo:m.titleFa||m.title,note:'ادامه / مرتبط با آرشیو تو'});
          }
        }catch{}
      }
    }));
  }

  // Persian titles for top items (TMDB)
  let items=[...byKey.values()].sort((a,b)=>String(a.date).localeCompare(String(b.date)));
  if(k){
    const needsFa=items.filter(x=>x.id && !x.titleFa).slice(0,60);let faCursor=0;
    await Promise.all(Array.from({length:5},async()=>{while(true){const i=faCursor++;if(i>=needsFa.length)return;const it=needsFa[i];try{const fa=await safeJsonFetch(`${TM}/movie/${it.id}?api_key=${k}&language=fa-IR`,8000);if(fa?.title&&/[\u0600-\u06ff]/.test(fa.title))it.titleFa=fa.title;}catch{}}}));
  }

  // Prefer related-to-library items first, then by date — keep more entries
  items=items.sort((a,b)=>{
    const ar=a.relatedTo?0:1, br=b.relatedTo?0:1;
    if(ar!==br) return ar-br;
    const ap=Number(a.popularity)||0, bp=Number(b.popularity)||0;
    if(ap!==bp && (ap||bp)) return bp-ap;
    return String(a.date).localeCompare(String(b.date));
  }).slice(0,300);

  meta.upcomingMovies={ at:Date.now(), items };
  saveMeta();
  return items;
}


/* ---------- شات‌های فیلم و سریال (تصاویر صحنه) ---------- */
let SHOTS_WANT = 8;
const shotsGet = async (url, ms=12000) => { try{ const r = await fetchWithTimeout(url,{},ms); return r.ok ? await r.json() : null; }catch{ return null; } };

/* کلید نرمال عکس: فقط همان فایل را یکی می‌کند (سایز/http فرق کند)، شات متفاوت را نگه می‌دارد */
function shotNormKey(u){
  u = String(u||"").trim().replace(/^http:/i,"https:");
  if (!u) return "";
  // TMDB: w185/w500/w780 یک فایل‌اند
  const tm = u.match(/image\.tmdb\.org\/t\/p\/w\d+\/(.+)$/i);
  if (tm) return "tmdb:" + tm[1].split("?")[0].toLowerCase();
  // IMDb: اندازه در نام فایل
  let s = u.replace(/\._V1_[^./]+\./i, "._V1_.");
  // ویکی‌پدیا thumb
  s = s.replace(/\/thumb\//i,"/").replace(/\/\d+px-[^/]+$/i, m => {
    const base = s.split("/").pop() || "";
    return "";
  });
  s = s.replace(/\/\d+px-/i, "/");
  // query و اسلش آخر
  s = s.split("#")[0].split("?")[0].replace(/\/$/,"").toLowerCase();
  return s;
}
function dedupeShotList(arr){
  const out = [], seen = new Set();
  for (const raw of (arr||[])){
    const u = String(raw||"").replace(/^http:/i,"https:").trim();
    if (!u) continue;
    const k = shotNormKey(u);
    if (!k || seen.has(k)) continue;
    seen.add(k);
    out.push(u);
  }
  return out;
}
/** فقط تکراریِ قطعی را برمی‌دارد؛ تعداد حذف‌شده را برمی‌گرداند */
function dedupeShotsInPlace(m){
  if (!m || !Array.isArray(m.shots) || m.shots.length < 2) return 0;
  const before = m.shots.length;
  m.shots = dedupeShotList(m.shots);
  return Math.max(0, before - m.shots.length);
}

async function addShotsFor(m, opts={}){
  /* هر تصویر مربوط به همین عنوان — اگر از قبل شات دارد دوباره سرچ کامل نکن */
  const have = Array.isArray(m.shots) ? m.shots.filter(Boolean) : [];
  /* force=true حتی با shotsEdited همه منابع را می‌گردد */
  if (m.shotsEdited && !opts.force) return 0;
  const blocked = new Set((m.shotsBlocked || []).map(shotNormKey));
  const ser = isSeries(m), k = tmKey(), found = [];
  const seen = new Set(have.map(shotNormKey).filter(Boolean));
  const push = u => {
    u = String(u||"").replace(/^http:/i,"https:").trim();
    if (!u) return;
    if (/logo|icon|sprite|wordmark|favicon|placeholder/i.test(u)) return;
    const key = shotNormKey(u);
    if (!key || blocked.has(key) || seen.has(key)) return;
    seen.add(key);
    found.push(u);
  };
  const nz = v => normName(v||"").toLowerCase().replace(/[^a-z0-9\u0600-\u06ff]+/g," ").trim();
  const same = (a,b) => !!nz(a) && nz(a) === nz(b);

  if (m.poster && /^https?:/i.test(m.poster)) push(m.poster);

  /* ---- Cinemeta: پوستر و تصاویر عنوان ---- */
  try{
    let cid = m.imdbId || "";
    if (!cid && m.title){
      const hits = await cinemetaSearch(m.title);
      const n = v => normName(v||"");
      const hit = (hits||[]).find(x => n(x.name) === n(m.title)) || hits?.[0];
      if (hit?.id){ cid = hit.id; if (!m.imdbId) m.imdbId = hit.id; }
    }
    if (cid){
      const type = isSeries(m) ? "series" : "movie";
      let meta = null;
      try{
        const j = await shotsGet(CINEMETA + "/meta/" + type + "/" + cid + ".json", 10000);
        meta = j?.meta || null;
      }catch{}
      if (!meta && type === "series"){
        try{ const j = await shotsGet(CINEMETA + "/meta/movie/" + cid + ".json", 8000); meta = j?.meta; }catch{}
      }
      if (meta){
        if (meta.poster) push(meta.poster);
        if (meta.posterURL) push(meta.posterURL);
        if (meta.background) push(meta.background);
        if (meta.logo) push(meta.logo);
        if (Array.isArray(meta.videos)) meta.videos.forEach(v => { if (v?.thumbnail) push(v.thumbnail); });
        (meta.links||[]).forEach(l => { if (l?.thumbnail) push(l.thumbnail); });
      }
    }
  }catch(e){ console.warn("cinemeta shots", e); }

  /* ---- Fanart.tv ---- */
  try{
    if (m.imdbId){
      const imgs = await srcFanartImages(m.imdbId, isSeries(m) ? "series" : "movie");
      imgs.forEach(u => push(u));
    }
  }catch(e){ console.warn("fanart shots", e); }

  /* ---- Archive.org / Jikan / AniList پوستر ---- */
  try{
    if (m.title){
      const ar = await srcArchiveSearch(m.title);
      const n = v => normName(v||"");
      const hit = (ar||[]).find(x => n(x.title)===n(m.title)) || ar?.[0];
      if (hit?.poster) push(hit.poster);
      if (hit?.id) push("https://archive.org/services/img/"+hit.id);
    }
  }catch{}
  try{
    if (m.title && (!(m.shots||[]).length || opts.force)){
      const js = await srcJikanSearch(m.title);
      const n = v => normName(v||"");
      const hit = (js||[]).find(x => n(x.title)===n(m.title));
      if (hit?.poster) push(hit.poster);
      const al = await srcAniListSearch(m.title);
      const hit2 = (al||[]).find(x => n(x.title)===n(m.title));
      if (hit2?.poster) push(hit2.poster);
    }
  }catch{}

  /* ---- TMDB: فقط id همین عنوان ---- */
  if (k){
    try{
      const type = ser ? "tv" : "movie";
      let id = m.tmdbId || "";
      if (!id){
        const yr = m.year ? (ser ? `&first_air_date_year=${m.year}` : `&year=${m.year}`) : "";
        const sr = await shotsGet(`${TM}/search/${type}?api_key=${k}&query=${encodeURIComponent(m.title)}${yr}`);
        const yOk = x => { const y = Number(String(x.release_date||x.first_air_date||"").slice(0,4)); return !m.year || !y || Math.abs(y - Number(m.year)) <= 1; };
        const hit = (sr?.results||[]).find(x => yOk(x) && (same(x.title||x.name, m.title) || same(x.original_title||x.original_name, m.title)));
        id = hit?.id || "";
        if (id) m.tmdbId = id;
        if (hit?.poster_path){ const p = TMI + "w500" + hit.poster_path; if (!m.poster) m.poster = p; push(p); }
        if (hit?.backdrop_path) push(TMI + "w780" + hit.backdrop_path);
      }
      if (id){
        const im = await shotsGet(`${TM}/${type}/${id}/images?api_key=${k}&include_image_language=en,null,fa`);
        (im?.backdrops||[]).forEach(b => { if (b.file_path) push(TMI + "w780" + b.file_path); });
        (im?.posters||[]).forEach(p => { if (p.file_path) push(TMI + "w500" + p.file_path); });
        (im?.logos||[]).forEach(p => { /* skip pure logos usually */ });
        if (!m.poster){
          const pp = (im?.posters||[]).find(p => p.file_path);
          if (pp) m.poster = TMI + "w500" + pp.file_path;
        }
        /* عکس بازیگران/عوامل همین عنوان */
        try{
          const cr = await shotsGet(`${TM}/${type}/${id}/credits?api_key=${k}`);
          const people = [...(cr?.cast||[]).slice(0,20), ...(cr?.crew||[]).filter(x => /director|writer|creator/i.test(x.job||"")).slice(0,8)];
          people.forEach(p => { if (p.profile_path) push(TMI + "w185" + p.profile_path); });
        }catch{}
      }
    }catch(e){ console.warn("tmdb shots", e); }
  }

  /* ---- سریال: TVmaze فقط show با نام دقیق ---- */
  if (ser){
    try{
      let sid = m.tvmazeId;
      if (!sid){
        const hits = await shotsGet(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent(m.title)}`);
        const hit = (hits||[]).find(x => same(x.show?.name, m.title));
        sid = hit?.show?.id;
        if (hit?.show?.image){
          const p = hit.show.image.original || hit.show.image.medium;
          if (p){ if (!m.poster) m.poster = p; push(p); }
        }
      }
      if (sid){
        m.tvmazeId = sid;
        const show = await shotsGet(`https://api.tvmaze.com/shows/${sid}`);
        if (show?.image){ const p = show.image.original || show.image.medium; if (p){ if (!m.poster) m.poster = p; push(p); } }
        const imgs = await shotsGet(`https://api.tvmaze.com/shows/${sid}/images`) || [];
        imgs.forEach(i => push(i.resolutions?.original?.url || i.main));
        const eps = opts.eps || await shotsGet(`https://api.tvmaze.com/shows/${sid}/episodes`) || [];
        (eps||[]).forEach(e => { const u = e.image?.original || e.image?.medium; if (u) push(u); });
        try{
          const cast = await shotsGet(`https://api.tvmaze.com/shows/${sid}/cast`) || [];
          cast.forEach(c => { const u = c.person?.image?.original || c.person?.image?.medium || c.character?.image?.original; if (u) push(u); });
        }catch{}
      }
    }catch(e){ console.warn("tvmaze shots", e); }
  }

  /* ---- فیلم: IMDb فقط با imdbId دقیق همین عنوان ---- */
  if (!ser){
    try{
      const id = await imdbIdFor(m);
      if (id){
        (await imdbShotsFor(m)).forEach(push);
        try{
          const info = await shotsGet(`https://api.imdbapi.dev/titles/${id}`, 9000);
          const pu = info?.primaryImage?.url || info?.primary_image?.url;
          if (pu){ const p = imdbImg(pu, 600); if (!m.poster) m.poster = p; push(p); }
        }catch{}
        /* عوامل همین عنوان از credits */
        try{
          const cj = await shotsGet(`https://api.imdbapi.dev/titles/${id}/credits?pageSize=30`, 9000);
          (cj?.credits || []).forEach(c => {
            const img = c.name?.primaryImage?.url || c.primaryImage?.url || c.name?.image || c.image;
            const url = typeof img === "string" ? img : (img?.url || "");
            if (url) push(imdbImg(url, 300));
          });
        }catch{}
      }
    }catch(e){ console.warn("imdb shots", e); }
  }

  /* ---- ویکی‌پدیا: فقط صفحهٔ همین فیلم/سریال (نه جستجوی آزاد) ---- */
  try{
    const titles = [];
    if (m.wikiTitle) titles.push(m.wikiTitle);
    if (ser){
      if (m.year) titles.push(`${m.title} (${m.year} TV series)`);
      titles.push(`${m.title} (TV series)`, `${m.title} (miniseries)`);
    } else {
      if (m.year) titles.push(`${m.title} (${m.year} film)`);
      titles.push(`${m.title} (film)`);
    }
    for (const ti of titles){
      const j = await shotsGet(`https://en.wikipedia.org/w/api.php?origin=*&format=json&action=query&prop=images|pageimages&piprop=thumbnail&pithumbsize=800&imlimit=50&redirects=1&titles=${encodeURIComponent(ti)}`, 10000);
      const pg = Object.values(j?.query?.pages||{})[0];
      if (!pg || pg.missing !== undefined) continue;
      if (pg.thumbnail?.source) push(pg.thumbnail.source);
      const files = (pg.images||[]).map(x => x.title).filter(t =>
        /\.(jpe?g|png|webp)$/i.test(t) &&
        !/logo|icon|symbol|wordmark|banner|flag|coat of arms|\.svg|crystal|edit-clear|commons-logo|wiki.?letter/i.test(t)
      );
      if (!files.length){ if (found.length > have.length) break; continue; }
      const ii = await shotsGet(`https://en.wikipedia.org/w/api.php?origin=*&format=json&action=query&prop=imageinfo&iiprop=url|size|mime&iiurlwidth=1280&titles=${encodeURIComponent(files.slice(0,40).join("|"))}`, 12000);
      Object.values(ii?.query?.pages||{}).forEach(p => {
        const info = p.imageinfo && p.imageinfo[0];
        if (!info || !info.url) return;
        if (info.mime && !/^image\//i.test(info.mime)) return;
        if ((info.width||0) < 200) return;
        push(info.thumburl || info.url);
      });
      m.wikiTitle = m.wikiTitle || ti;
      break; /* فقط اولین صفحهٔ معتبر همین عنوان */
    }
  }catch(e){ console.warn("wiki shots", e); }

  if (!found.length){
    const removed = dedupeShotsInPlace(m);
    if (removed) m.shotsUpdatedAt = Date.now();
    return 0;
  }
  m.shots = dedupeShotList([...have, ...found]);
  m.shotsUpdatedAt = Date.now();
  return found.length;
}
/* منبع رایگان و بدون کلید برای شات فیلم‌ها: فقط تصویرهای «صحنه» همین عنوان از IMDb (با شناسه‌ی دقیق) */
const imdbImg = (u, w) => String(u||"").replace(/(\._V1_[^\/]*?)?\.(jpg|jpeg|png)$/i, `._V1_QL75_UX${w}_.jpg`);

/* —— تطبیق سخت‌گیرانه عنوان برای جلوگیری از داده و شات اشتباه —— */
const coreTitle = t => normName(t||"").toLowerCase()
  .replace(/[\u200c\u200f\u200e]/g,"")
  .replace(/\s*\([^)]*\)\s*/g," ")
  .replace(/\s+(the|a|an|film|movie|series|tv|show|miniseries|television|official|complete)\b/gi," ")
  .replace(/[^a-z0-9\u0600-\u06ff ]+/g," ")
  .replace(/\s+/g," ").trim();
const titleMatchScore = (a, b) => {
  const x = coreTitle(a), y = coreTitle(b);
  if (!x || !y) return 0;
  if (x === y) return 100;
  if (x.startsWith(y + " ") || y.startsWith(x + " ")) {
    const ratio = Math.min(x.length,y.length)/Math.max(x.length,y.length);
    return ratio >= 0.7 ? 90 : 72;
  }
  if (x.startsWith(y) || y.startsWith(x)) {
    const ratio = Math.min(x.length,y.length)/Math.max(x.length,y.length);
    return ratio >= 0.85 ? 86 : ratio >= 0.7 ? 74 : 50;
  }
  const tx = x.split(" ").filter(w => w.length > 1);
  const ty = new Set(y.split(" ").filter(w => w.length > 1));
  if (tx.length >= 2 && ty.size >= 2) {
    const hit = tx.filter(w => ty.has(w)).length;
    const cov = hit / Math.max(tx.length, ty.size);
    if (cov >= 0.9) return 84;
    if (cov >= 0.75) return 70;
  }
  return 0;
};
const yearClose = (a, b) => {
  const ya = parseInt(String(a||"").match(/\d{4}/)?.[0]||"", 10);
  const yb = parseInt(String(b||"").match(/\d{4}/)?.[0]||"", 10);
  if (!ya || !yb) return true;
  return Math.abs(ya - yb) <= 1;
};
const pickStrictHit = (list, wantTitle, wantYear, minScore) => {
  const need = minScore != null ? minScore : 86;
  const scored = (list||[]).map(item => {
    const t = item.title || item.name || item.label || item.t || "";
    const y = item.year || item.y || item.startYear || "";
    let sc = titleMatchScore(t, wantTitle);
    if (wantYear && yearClose(y, wantYear)) sc += 6;
    else if (wantYear && y && !yearClose(y, wantYear)) sc -= 20;
    return { item, sc, t, y };
  }).filter(x => x.sc >= need && (!wantYear || !x.y || yearClose(x.y, wantYear) || x.sc >= 96));
  scored.sort((a,b) => b.sc - a.sc);
  return scored[0] || null;
};
const STRICT_TITLE = 90;

async function imdbIdFor(m){
  if (/^tt\d+$/.test(m.imdbId||"")) return m.imdbId;
  const q = (typeof enTitleForSearch === "function") ? (await enTitleForSearch(m).catch(()=>m.title)) : m.title;
  const j = await shotsGet(`https://v2.sg.media-imdb.com/suggestion/x/${encodeURIComponent(q||m.title)}.json`, 8000);
  const rows = (j?.d||[]).filter(x => /^tt/.test(x.id||"") && !/tvEpisode|tvSpecial|videoGame|podcastEpisode/i.test(String(x.qid||"")));
  const wantSeries = isSeries(m);
  const scored = rows.map(x => {
    let sc = titleMatchScore(x.l, m.title);
    if (sc < 90) sc = Math.max(sc, titleMatchScore(x.l, q||""));
    if (wantSeries && !/tvSeries|tvMiniSeries/i.test(String(x.qid||""))) sc -= 15;
    if (!wantSeries && /tvSeries|tvMiniSeries/i.test(String(x.qid||""))) sc -= 15;
    if (m.year && x.y && yearClose(x.y, m.year)) sc += 8;
    else if (m.year && x.y && !yearClose(x.y, m.year)) sc -= 25;
    return { x, sc };
  }).filter(r => r.sc >= 90).sort((a,b) => b.sc - a.sc);
  const hit = scored[0]?.x;
  if (hit){ m.imdbId = hit.id; return hit.id; }
  return "";
}
async function imdbShotsFor(m){
  const id = await imdbIdFor(m); if (!id) return [];
  const out = [];
  const push = u => { if (u && !out.includes(u)) out.push(u); };
  /* همهٔ انواع تصویر ثبت‌شده برای همین عنوان: صحنه، پوستر، پشت‌صحنه، … */
  for (const types of ["STILL_FRAME", "POSTER", "BEHIND_THE_SCENES", "EVENT", "PUBLICITY", ""]){
    try{
      const q = types ? `types=${types}&pageSize=50` : `pageSize=50`;
      const j = await shotsGet(`https://api.imdbapi.dev/titles/${id}/images?${q}`, 12000);
      (j?.images || j?.items || []).forEach(img => {
        if (!img?.url) return;
        push(imdbImg(img.url, (img.width||0) >= 800 ? 1000 : 600));
      });
    }catch{}
  }
  try{
    const sg = await shotsGet(`https://v2.sg.media-imdb.com/suggestion/t/${id}.json`, 8000);
    const t = (sg?.d||[]).find(x => x.id === id);
    if (t?.i?.imageUrl) push(imdbImg(t.i.imageUrl, 600));
    (t?.v||[]).forEach(v => { if (v?.i?.imageUrl) push(imdbImg(v.i.imageUrl, 800)); });
  }catch{}
  return out;
}
function shotsHTML(m){
 const sh=dedupeShotList(Array.isArray(m.shots)?m.shots:[]);
 const add='<div class="shot-add" data-shot-add="'+m.id+'" role="group" aria-label="افزودن شات" title="افزودن شات"><span class="shot-add-plus">＋</span><span class="shot-add-label">افزودن شات</span></div>';
 const mgr='<button type="button" class="cineva-shot-manage" data-shot-mgr="'+m.id+'">مدیریت شات‌ها</button>';
 if(!sh.length)return '<section class="shots-box cineva-shot-stack cineva-shot-empty-state"><header class="cineva-stack-heading"><b>شات‌های اثر</b><span data-stack-count>۰ عکس</span></header><div class="cineva-stack-empty">هنوز تصویری برای نمایش ثبت نشده است</div><div class="cineva-stack-tools">'+add+mgr+'<button class="shots-get" data-get-shots="'+m.id+'">دریافت خودکار شات‌ها</button></div></section>';
 const safeData=JSON.stringify(sh).replace(/</g,String.fromCharCode(92)+'u003c');
 return '<section class="shots-box cineva-shot-stack" data-stack-owner="'+m.id+'" data-stack-title="'+esc(m.titleFa||m.title||'CINÉVA')+'"><header class="cineva-stack-heading"><b>شات‌های '+esc(m.titleFa||m.title||'CINÉVA')+'</b><span data-stack-count>'+sh.length.toLocaleString('fa-IR')+' عکس</span></header><div class="cineva-photo-pile" role="group" aria-label="عکس رویی را به چپ یا راست بکشید"><div class="cineva-pile-cards" data-pile-cards></div></div><div class="cineva-stack-tools">'+add+mgr+'</div><script type="application/json" class="cineva-stack-data">'+safeData+'</script></section>';
}
let shotMgrId = null;
function openShotManager(id){
  const m = data.find(x => x.id === Number(id)); if (!m) return;
  shotMgrId = m.id;
  const sh = Array.isArray(m.shots) ? m.shots.filter(Boolean) : [];
  const keyCount = {};
  sh.forEach(u => { const k = shotNormKey(u); if (k) keyCount[k] = (keyCount[k]||0)+1; });
  $("shot-mgr-title").textContent = `«${m.titleFa||m.title}» · ${sh.length.toLocaleString("fa-IR")} شات — تیک بزن و حذف کن`;
  $("shot-mgr-grid").innerHTML = sh.map((u,i) => {
    const k = shotNormKey(u);
    const dup = k && keyCount[k] > 1;
    return `<label class="shot-mgr-item${dup?" dup":""}" data-sm-i="${i}">
      <input class="sm-ck" type="checkbox" data-sm-check="${i}">
      <img src="${esc(imgSrc(u))}" alt="" loading="lazy" referrerpolicy="no-referrer">
      <span class="sm-i">${(i+1).toLocaleString("fa-IR")}</span>
      ${dup?`<span class="sm-badge">تکراری پیشنهادی</span>`:""}
    </label>`;
  }).join("") || `<div class="hint">شاتی نیست</div>`;
  closeAll();
  $("shotMgrModal").classList.add("open");
}
function shotMgrSelected(){
  return [...document.querySelectorAll("#shot-mgr-grid [data-sm-check]:checked")].map(x => Number(x.dataset.smCheck)).filter(n => n>=0);
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-shot-mgr]"); if (b){ openShotManager(b.dataset.shotMgr); return; }
  if (e.target.id === "shot-mgr-all"){
    document.querySelectorAll("#shot-mgr-grid [data-sm-check]").forEach(c => { c.checked = true; c.closest(".shot-mgr-item")?.classList.add("on"); });
    return;
  }
  if (e.target.id === "shot-mgr-none"){
    document.querySelectorAll("#shot-mgr-grid [data-sm-check]").forEach(c => { c.checked = false; c.closest(".shot-mgr-item")?.classList.remove("on"); });
    return;
  }
  if (e.target.id === "shot-mgr-dup"){
    const m = data.find(x => x.id === shotMgrId); if (!m) return;
    const sh = m.shots||[];
    const keyCount = {};
    sh.forEach(u => { const k = shotNormKey(u); if (k) keyCount[k] = (keyCount[k]||0)+1; });
    const first = new Set();
    sh.forEach((u,i) => {
      const k = shotNormKey(u);
      const ck = document.querySelector(`#shot-mgr-grid [data-sm-check="${i}"]`);
      if (!ck) return;
      if (k && keyCount[k] > 1){
        if (first.has(k)){ ck.checked = true; ck.closest(".shot-mgr-item")?.classList.add("on"); }
        else { first.add(k); ck.checked = false; ck.closest(".shot-mgr-item")?.classList.remove("on"); }
      } else { ck.checked = false; ck.closest(".shot-mgr-item")?.classList.remove("on"); }
    });
    toast("اولین نسخهٔ هر گروه مانده؛ بقیه تیک خورد — بررسی کن بعد حذف کن");
    return;
  }
  if (e.target.id === "shot-mgr-del"){
    const m = data.find(x => x.id === shotMgrId); if (!m) return;
    const idxs = shotMgrSelected().sort((a,b)=>b-a);
    if (!idxs.length) return toast("چیزی انتخاب نشده");
    if (!confirm(`${idxs.length.toLocaleString("fa-IR")} شات حذف شود؟`)) return;
    idxs.forEach(i => {
      const [u] = (m.shots||[]).splice(i,1);
      if (u) m.shotsBlocked = [...new Set([...(m.shotsBlocked||[]), u])];
    });
    m.shotsEdited = true;
    persist();
    openShotManager(m.id);
    shotsDone(m);
    toast("حذف شد ✓");
    return;
  }
  const item = e.target.closest("#shot-mgr-grid .shot-mgr-item");
  if (item && !e.target.matches("input")){
    const ck = item.querySelector("[data-sm-check]");
    if (ck){ ck.checked = !ck.checked; item.classList.toggle("on", ck.checked); }
  }
});

function shotsDone(m){ persist(); const el = $("d-shots"); if (el && $("modal").classList.contains("open") && Number(detailId) === m.id){el.innerHTML = shotsHTML(m);cinevaPilePrime(el);} }
function autoShots(m){ if (prefs.autoShots === false) return; addShotsFor(m,{force:false}).then(n => { if (n) shotsDone(m); else shotsDone(m); }).catch(()=>{}); }
let shotList = [], shotIdx = 0, shotOwner = 0, shotCtx = null, eShots = [], eShotsRemoved = [];
function showShot(i){ const v = $("shotView"); shotIdx = (i + shotList.length) % shotList.length; v.querySelector("img").src = imgSrc(shotList[shotIdx]); v.querySelector(".sv-c").textContent = `${(shotIdx+1).toLocaleString("fa-IR")} / ${shotList.length.toLocaleString("fa-IR")}`; }
function openShot(list,i,owner){
  let v = $("shotView");
  if (!v){ v = document.createElement("div"); v.id = "shotView"; v.className = "shot-view"; v.innerHTML = `<button class="sv-x" aria-label="بستن">✕</button><button class="sv-d" aria-label="حذف این شات" title="حذف این شات">🗑</button><button class="sv-p" aria-label="قبلی">›</button><img alt=""><button class="sv-n" aria-label="بعدی">‹</button><div class="sv-c"></div>`; document.body.appendChild(v);
    v.addEventListener("click", e => {
      if (e.target.closest(".sv-n")) showShot(shotIdx+1);
      else if (e.target.closest(".sv-p")) showShot(shotIdx-1);
      else if (e.target.closest(".sv-d")){
        const m = data.find(x => x.id === shotOwner); if (!m || !confirm("این شات حذف شود؟")) return;
        const [u] = m.shots.splice(shotIdx,1); m.shotsBlocked = [...new Set([...(m.shotsBlocked||[]), u])]; m.shotsEdited = true; shotsDone(m);
        if (!m.shots.length) v.classList.remove("open"); else showShot(shotIdx);
      } else v.classList.remove("open"); }); }
  shotList = list; shotOwner = owner || 0; v.classList.add("open"); showShot(i);
}
document.addEventListener("keydown", e => { const v = $("shotView"); if (!v || !v.classList.contains("open")) return; if (e.key === "Escape") v.classList.remove("open"); if (e.key === "ArrowLeft") showShot(shotIdx+1); if (e.key === "ArrowRight") showShot(shotIdx-1); });
function paintEShots(){
  const box = $("e-shots"); if (!box) return;
  box.innerHTML = eShots.map((u,i) => `<div class="se-item"><img src="${esc(imgSrc(u))}" alt=""><button type="button" class="se-x" data-se-del="${i}" aria-label="حذف">✕</button></div>`).join("") + `<div class="shot-add" data-shot-add="edit" role="group" aria-label="افزودن شات" title="افزودن شات"><span class="shot-add-plus">＋</span><span class="shot-add-label">افزودن</span></div>`;
}
function pushShot(ctx, u){
  if (!ctx) return;
  if (ctx.mode === "edit"){ if (!eShots.includes(u)) eShots.push(u); paintEShots(); }
  else { const m = data.find(x => x.id === ctx.id); if (!m) return; m.shots = [...(m.shots||[]), u]; m.shotsEdited = true; shotsDone(m); }
}
$("shotIn").onchange = async e => {
  const files = [...e.target.files]; e.target.value = ""; if (!files.length || !shotCtx) return;
  let n = 0; for (const f of files){ const k = "idb:shot" + Date.now() + "_" + (n++); await imgPut(k, await toThumb(f, 720)); pushShot(shotCtx, k); }
  toast(`${files.length} شات اضافه شد ✓`);
};
document.addEventListener("click", async e => {
  const del = e.target.closest("[data-se-del]");
  if (del){ const [u] = eShots.splice(Number(del.dataset.seDel),1); if (u) eShotsRemoved.push(u); paintEShots(); return; }
  const ad = e.target.closest("[data-shot-add]");
  if (ad){
    if (e.target.closest("[data-shot-url]")){
      ad.innerHTML = `<form class="shot-url-form" novalidate><label for="shot-url-input">پیوند تصویر</label><input id="shot-url-input" type="url" inputmode="url" dir="ltr" placeholder="https://..." autocomplete="url"><div class="shot-url-form-actions"><button type="button" data-shot-url-save>افزودن</button><button type="button" data-shot-cancel>انصراف</button></div></form>`;
      ad.querySelector("#shot-url-input")?.focus(); return;
    }
    if (e.target.closest("[data-shot-url-save]")){
      const raw=ad.querySelector("#shot-url-input")?.value.trim()||"", u=normalizeCinevaMediaUrl(raw);
      if(!u)return toast("پیوند تصویر معتبر نیست؛ نشانی باید با http یا https شروع شود");
      pushShot(shotCtx,u); return;
    }
    if (e.target.closest("[data-shot-cancel]")){ad.innerHTML='<span class="shot-add-plus">＋</span><span class="shot-add-label">افزودن شات</span>';shotCtx=null;return;}
    if (e.target.closest("[data-shot-file]")){ $("shotIn").click(); return; }
    shotCtx = ad.dataset.shotAdd === "edit" ? { mode:"edit" } : { mode:"detail", id:Number(ad.dataset.shotAdd) };
    ad.innerHTML = `<div class="shot-add-menu"><button type="button" data-shot-url>پیوند تصویر</button><button type="button" data-shot-file>انتخاب فایل</button></div>`; return;
  }
  const im = e.target.closest("[data-shot]");
  if (im){ const mm = data.find(x => x.id === Number(im.dataset.shotOf)); if (mm) openShot(mm.shots, Number(im.dataset.shot), mm.id); return; }
  const g = e.target.closest("[data-get-shots]");
  if (g){ const mm = data.find(x => x.id === Number(g.dataset.getShots)); if (!mm) return; g.disabled = true; g.textContent = "در حال دریافت…";
    const n = await addShotsFor(mm,{force:true}); shotsDone(mm);
    if (!n && !(mm.shots||[]).length){ toast("شات معتبری پیدا نشد؛ با ＋ خودت می‌توانی اضافه کنی"); const el = $("d-shots"); if (el){el.innerHTML = shotsHTML(mm);cinevaPilePrime(el);} } }
});
/* ---------- هشدار تکراری ---------- */
const dupNorm = v => normName(v||"").toLowerCase().replace(/[^a-z0-9؀-ۿ]+/g," ").trim();
function isSameLibraryTitle(aTitle, aFa, aYear, bTitle, bFa, bYear){
  const item = { title: aTitle||"", titleFa: aFa||"", year: aYear||"" };
  const fake = { title: bTitle||"", titleFa: bFa||"", year: bYear||"", kind: "movie" };
  /* مقایسهٔ سخت مثل findDuplicate بدون kind */
  const y = String(aYear||"").replace(/\D/g,"").slice(0,4);
  const xy = String(bYear||"").replace(/\D/g,"").slice(0,4);
  if (y && xy && Math.abs(Number(y)-Number(xy)) > 1) return false;
  const scores = [];
  if (aTitle) { scores.push(titleMatchScore(bTitle||"", aTitle)); scores.push(titleMatchScore(bFa||"", aTitle)); }
  if (aFa) { scores.push(titleMatchScore(bTitle||"", aFa)); scores.push(titleMatchScore(bFa||"", aFa)); }
  const sc = scores.length ? Math.max(...scores) : 0;
  if (sc >= 96) return true;
  if (sc >= 92 && y && xy && y === xy) return true;
  const a = [dupNorm(aTitle), dupNorm(aFa)].filter(s=>s&&s.length>=2);
  const b = [dupNorm(bTitle), dupNorm(bFa)].filter(s=>s&&s.length>=2);
  return a.some(s => b.includes(s)) && (!y || !xy || y === xy);
}
function findDuplicate(item){
  if (!item) return null;
  const ser = (item.kind === "series") || isSeries(item);
  const y = String(item.year || "").replace(/\D/g,"").slice(0,4);
  const tEn = (item.title || "").trim();
  const tFa = (item.titleFa || "").trim();
  return data.find(x => {
    if (isSeries(x) !== ser) return false;
    /* شناسه یکسان = قطعی */
    if (item.imdbId && x.imdbId && item.imdbId === x.imdbId) return true;
    if (item.tvmazeId && x.tvmazeId && Number(item.tvmazeId) === Number(x.tvmazeId)) return true;
    if (item.tmdbId && x.tmdbId && String(item.tmdbId) === String(x.tmdbId)) return true;
    const xy = String(x.year || "").replace(/\D/g,"").slice(0,4);
    /* سال اگر هر دو دارند باید نزدیک باشد */
    const yearOk = !y || !xy || Math.abs(Number(y) - Number(xy)) <= 1;
    if (!yearOk) return false;
    const scores = [];
    if (tEn) {
      scores.push(titleMatchScore(x.title, tEn));
      scores.push(titleMatchScore(x.titleFa || "", tEn));
    }
    if (tFa) {
      scores.push(titleMatchScore(x.title, tFa));
      scores.push(titleMatchScore(x.titleFa || "", tFa));
    }
    const sc = scores.length ? Math.max(...scores) : 0;
    /* فقط تطبیق خیلی قوی + سال */
    if (sc >= 96 && yearOk) return true;
    if (sc >= 92 && y && xy && y === xy) return true;
    /* برابری نرمال‌شدهٔ دقیق نام انگلیسی یا فارسی */
    const a = [dupNorm(x.title), dupNorm(x.titleFa||"")].filter(s => s && s.length >= 2);
    const b = [dupNorm(tEn), dupNorm(tFa)].filter(s => s && s.length >= 2);
    if (a.some(s => b.includes(s)) && yearOk && (y && xy ? y === xy || Math.abs(Number(y)-Number(xy))<=0 : sc >= 90)) {
      /* نام دقیق یکسان فقط وقتی سال هم می‌خواند یا یکی سال ندارد و امتیاز بالاست */
      if (y && xy) return Math.abs(Number(y)-Number(xy)) <= 1 && (a.includes(dupNorm(tEn)) || a.includes(dupNorm(tFa)));
      return sc >= 94;
    }
    return false;
  }) || null;
}

const statusLabelOf = m => (STATUS[m.status] || {}).label || "";
function watchDatesOf(m){
  const out = [];
  if (m.date) out.push(String(m.date));
  (Array.isArray(m.rewatch) ? m.rewatch : []).forEach(d => { if (d && !out.includes(String(d))) out.push(String(d)); });
  return out;
}
function watchCountOf(m){
  const n = watchDatesOf(m).length;
  if (n) return n;
  return m.status === "watched" ? 1 : 0;
}
function registerRewatch(m){
  if (!m) return;
  const t = todayFa();
  m.rewatch = Array.isArray(m.rewatch) ? m.rewatch.slice() : [];
  m.rewatch.push(t);
  m.status = "watched";
  m.progress = 100;
  m.watchedAt = Date.now();
  if (!m.date) m.date = t;
  persist(); render();
}
function updateDupBanner(item){
  const box = $("t-dup"), btn = $("t-save"); if (!box) return;
  const d = findDuplicate(item);
  if (!d){
    box.style.display = "none"; box.innerHTML = "";
    if (btn && !btn.disabled){ btn.textContent = "تأیید و افزودن به لیست"; btn.dataset.dupMode = ""; }
    return;
  }
  const dates = watchDatesOf(d);
  const cnt = Math.max(watchCountOf(d), dates.length);
  box.style.display = "block";
  box.innerHTML = `<b>این عنوان از قبل در آرشیو است</b> و دوباره افزوده نمی‌شود.
    <div class="dup-meta">وضعیت فعلی: ${esc(statusLabelOf(d))}
    · تعداد ثبت تماشا: ${cnt.toLocaleString("fa-IR")}
    ${dates.length ? `<br>تاریخ‌ها: ${esc(dates.join("، "))}` : ""}</div>
    <div class="dup-actions">
      <button type="button" class="btn btn-primary btn-mini" data-dup-rewatch="${d.id}">ثبت تماشای دوباره</button>
      <button type="button" class="btn btn-ghost btn-mini" data-dup-open="${d.id}">مشاهده در آرشیو</button>
    </div>`;
  if (btn && !btn.disabled){ btn.textContent = "ثبت تماشای دوباره"; btn.dataset.dupMode = "rewatch"; btn.dataset.dupId = String(d.id); }
}
document.addEventListener("click", e => {
  const open = e.target.closest("[data-dup-open]");
  if (open){ closeAll(); openDetail(Number(open.dataset.dupOpen)); return; }
  const rw = e.target.closest("[data-dup-rewatch]");
  if (rw){
    const m = data.find(x => x.id === Number(rw.dataset.dupRewatch));
    if (!m) return;
    registerRewatch(m);
    closeAll();
    openDetail(m.id);
    toast("تماشای دوباره ثبت شد");
  }
});

/* ---------- ادامه از همین‌جا ---------- */
const fmtResume = v => { const s0 = Math.max(0, Math.round(Number(v)||0)), h = Math.floor(s0/3600), mi = Math.floor(s0%3600/60), se = s0%60, p = n => String(n).padStart(2,"0"); return h ? `${h}:${p(mi)}:${p(se)}` : `${mi}:${p(se)}`; };
const parseResume = (v, runtime) => {
  v = String(v||"").trim().replace(/[۰-۹]/g, d => "۰۱۲۳۴۵۶۷۸۹".indexOf(d)).replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d));
  if (!v) return 0;
  const a = v.split(/[:٫]/).map(x => Number(x.trim()));
  if (a.some(n => Number.isNaN(n) || n < 0)) return NaN;
  if (a.length === 1) return a[0]*60;
  if (a.length === 2){ const hm = a[0]*3600 + a[1]*60, ms = a[0]*60 + a[1]; return runtime ? (hm <= runtime*60 ? hm : ms) : (a[0] <= 5 ? hm : ms); }
  return a[0]*3600 + a[1]*60 + a[2];
};
function resumeParts(sec){
  sec = Math.max(0, Math.round(Number(sec)||0));
  return { h: Math.floor(sec/3600), m: Math.floor((sec%3600)/60), s: sec%60 };
}
function resumeHTML(m){
  if (isSeries(m)) return "";
  if (m.status === "watched") return "";
  const p = resumeParts(m.resumeSec||0);
  const has = m.resumeSec > 0;
  const pct = has && m.runtime ? Math.min(99, Math.round(m.resumeSec/(m.runtime*60)*100)) : 0;
  return `<div class="resume-box" data-resume-id="${m.id}">
    <div class="resume-head">${has
      ? `⏱ ادامه از <b>${faDigits(fmtResume(m.resumeSec))}</b>${pct?` <span class="resume-pct">(${faDigits(pct)}٪)</span>`:""}`
      : `⏱ نقطهٔ توقف تماشا`}</div>
    <div class="resume-time">
      <label>ساعت<input type="number" inputmode="numeric" min="0" max="9" step="1" data-rh="${m.id}" value="${has && p.h ? p.h : ""}" placeholder="—"></label>
      <span class="resume-colon">:</span>
      <label>دقیقه<input type="number" inputmode="numeric" min="0" max="59" step="1" data-rm="${m.id}" value="${has && (p.h || p.m || p.s) ? p.m : ""}" placeholder="—"></label>
      <span class="resume-colon">:</span>
      <label>ثانیه<input type="number" inputmode="numeric" min="0" max="59" step="1" data-rs="${m.id}" value="${has && (p.h || p.m || p.s) ? p.s : ""}" placeholder="—"></label>
    </div>
    <div class="resume-actions">
      <button type="button" class="resume-btn primary" data-resume-save="${m.id}">ثبت زمان</button>
      ${has?`<button type="button" class="resume-btn" data-resume-clear="${m.id}">پاک کردن</button>`:""}
    </div>
  </div>`;
}
document.addEventListener("click", e => {
  const bc = e.target.closest("[data-resume-clear]");
  const bs = e.target.closest("[data-resume-save]");
  if (!bc && !bs) return;
  const id = Number(bc ? bc.dataset.resumeClear : bs.dataset.resumeSave);
  const m = data.find(x => x.id === id); if (!m) return;
  if (bc){ delete m.resumeSec; persist(); render(); openDetail(m.id); toast("نقطهٔ توقف پاک شد"); return; }
  const h = Math.max(0, Number(document.querySelector(`[data-rh="${id}"]`)?.value)||0);
  const mi = Math.max(0, Math.min(59, Number(document.querySelector(`[data-rm="${id}"]`)?.value)||0));
  const se = Math.max(0, Math.min(59, Number(document.querySelector(`[data-rs="${id}"]`)?.value)||0));
  const sec = h*3600 + mi*60 + se;
  if (sec <= 0){ delete m.resumeSec; }
  else {
    if (m.runtime && sec > m.runtime*60) return toast("این زمان از مدت فیلم بیشتر است");
    m.resumeSec = sec;
    if (m.runtime) m.progress = Math.min(99, Math.max(1, Math.round(sec/(m.runtime*60)*100)));
    if (m.status === "watchlist"){ m.status = "watching"; if (!m.date) m.date = todayFa(); }
  }
  persist(); render(); openDetail(m.id);
  toast(sec > 0 ? "نقطهٔ توقف ثبت شد" : "پاک شد");
});

/* ---------- افزودن گروهی ---------- */
function parseCSV(text){
  const rows = []; let row = [], cell = "", q = false;
  for (let i = 0; i < text.length; i++){ const c = text[i];
    if (q){ if (c === '"'){ if (text[i+1] === '"'){ cell += '"'; i++; } else q = false; } else cell += c; }
    else if (c === '"') q = true;
    else if (c === ","){ row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r"){ if (c === "\r" && text[i+1] === "\n") i++; row.push(cell); cell = ""; if (row.some(x => x !== "")) rows.push(row); row = []; }
    else cell += c; }
  row.push(cell); if (row.some(x => x !== "")) rows.push(row);
  return rows;
}
function bulkFromCSV(text){
  const rows = parseCSV(text.replace(/^\uFEFF/,"")); if (rows.length < 2) return [];
  const head = rows[0].map(h => h.trim().toLowerCase()), col = n => head.indexOf(n);
  const cConst = col("const"), cTitle = col("title") >= 0 ? col("title") : col("name"), cYear = col("year"), cType = col("title type");
  if (cTitle < 0) return [];
  return rows.slice(1).map(r => ({
    imdbId: cConst >= 0 && /^tt\d+$/.test((r[cConst]||"").trim()) ? r[cConst].trim() : "",
    title: (r[cTitle]||"").trim(), year: (r[cYear]||"").trim().slice(0,4),
    kind: cType >= 0 ? (/series/i.test(r[cType]||"") ? "series" : (r[cType] ? "movie" : "")) : ""
  })).filter(x => x.title || x.imdbId);
}
function bulkFromText(text){
  return text.split(/\n/).map(l => l.trim()).filter(Boolean).slice(0,300).map(l => {
    const idm = l.match(/\btt\d{6,}\b/); let kind = "";
    if (/(^|\s)(series|tv|سریال)(\s|$)/i.test(l)){ kind = "series"; l = l.replace(/(^|\s)(series|tv|سریال)(?=\s|$)/ig," "); }
    else if (/(^|\s)(movie|film|فیلم)(\s|$)/i.test(l)){ kind = "movie"; l = l.replace(/(^|\s)(movie|film|فیلم)(?=\s|$)/ig," "); }
    let year = ""; const my = l.match(/\(?\b((?:19|20)\d{2})\b\)?\s*$/); if (my){ year = my[1]; l = l.slice(0, my.index); }
    return { title: l.replace(/\s+/g," ").trim(), year, kind, imdbId: idm ? idm[0] : "" };
  }).filter(x => x.title || x.imdbId);
}
async function bulkSeries(base){
  try{
    let show = await fetchWithTimeout(`https://api.tvmaze.com/lookup/shows?imdb=${base.imdbId}`,{},10000).then(r => r.ok ? r.json() : null).catch(() => null);
    if (!show){ const found = await shotsGet(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent(base.title)}`, 10000); show = (found||[]).find(x => dupNorm(x.show?.name) === dupNorm(base.title))?.show || null; }
    if (!show) return base;
    const [full, eps, seasonsInfo] = await Promise.all([shotsGet(`https://api.tvmaze.com/shows/${show.id}?embed[]=cast&embed[]=nextepisode`,12000), shotsGet(`https://api.tvmaze.com/shows/${show.id}/episodes`,12000), shotsGet(`https://api.tvmaze.com/shows/${show.id}/seasons`,12000)]);
    const sh = full || show, list = eps || [];
    const seasonDates = (seasonsInfo||[]).map(x => ({ season:Number(x.number), date:x.premiereDate||"" }));
    const today = new Date(); today.setHours(0,0,0,0);
    const next = list.filter(ep => ep.airdate && new Date(ep.airdate+"T12:00:00") >= today).sort((a,b) => a.airdate.localeCompare(b.airdate))[0] || sh._embedded?.nextepisode;
    const counts = {}; list.forEach(ep => { if (ep.season && ep.number) counts[ep.season] = Math.max(counts[ep.season]||0, Number(ep.number)); });
    const cn = sh.network?.country?.name || sh.webChannel?.country?.name || "";
    return Object.assign(base, {
      title: sh.name || base.title, year: (sh.premiered || base.year || "").slice(0,4),
      genres: (sh.genres||[]).map(g => TV_GENRE[g]).filter(g => GENRES.includes(g)), country: faCountryFromEn(cn) || cn, rate: sh.rating?.average || "",
      poster: sh.image?.original || sh.image?.medium || base.poster, desc: (sh.summary||"").replace(/<[^>]*>/g,""),
      actors: (sh._embedded?.cast||[]).slice(0,10).map(c => c.person.name).join("، "), tvmazeId: sh.id,
      totalSeasons: sh.seasons || Math.max(0, ...list.map(x => x.season||0)), totalEpisodes: list.length,
      seasonCounts: Object.keys(counts).map(season => ({ season:Number(season), episodes:counts[season], airDate:(seasonDates.find(x => x.season === Number(season))||{}).date||"" })), seasonDates,
      nextAir: next?.airdate||"", nextAirStamp: next?.airstamp||"", nextAirName: next?.name||"", nextAirSeason: next?.season||0, nextAirEpisode: next?.number||0,
      airDay: next?.airdate ? new Date(next.airdate+"T12:00:00").getDay() : null });
  }catch{ return base; }
}
async function bulkResolve(e, defKind){
  const want = e.kind || (defKind !== "auto" ? defKind : "");
  const kindOf = x => /tvSeries|tvMiniSeries/i.test(String(x.qid||"")) ? "series" : "movie";
  let hit = null;
  const id = e.imdbId || "";
  if (id){
    try{
      const j = await shotsGet(`https://v2.sg.media-imdb.com/suggestion/t/${id}.json`, 9000);
      hit = (j?.d||[]).find(x => x.id === id) || null;
    }catch{}
    if (!hit){
      try{
        const j2 = await shotsGet(`https://v2.sg.media-imdb.com/suggestion/x/${encodeURIComponent(e.title||id)}.json`, 9000);
        hit = (j2?.d||[]).find(x => x.id === id) || null;
      }catch{}
    }
  }
  if (!hit && e.title){
    try{
      const j = await shotsGet(`https://v2.sg.media-imdb.com/suggestion/x/${encodeURIComponent(e.title)}.json`, 9000);
      const yOk = x => !e.year || !x.y || Math.abs(Number(x.y) - Number(e.year)) <= 1;
      const ds = (j?.d||[]).filter(x => /^tt/.test(x.id||""));
      hit = ds.find(x => dupNorm(x.l) === dupNorm(e.title) && yOk(x) && (!want || kindOf(x) === want))
         || ds.find(x => dupNorm(x.l) === dupNorm(e.title) && (!want || kindOf(x) === want))
         || ds.find(x => yOk(x) && (dupNorm(x.l).includes(dupNorm(e.title)) || dupNorm(e.title).includes(dupNorm(x.l))) && (!want || kindOf(x) === want))
         || ds[0] || null;
    }catch{}
  }
  /* سریال از TVmaze اگر IMDb نبود */
  if (!hit && (want === "series" || e.kind === "series" || e.tvmazeId) && e.title){
    try{
      const hits = await shotsGet(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent(e.title)}`);
      const sh = e.tvmazeId ? (hits||[]).find(x => x.show?.id === e.tvmazeId)?.show : (hits||[]).find(x => dupNorm(x.show?.name)===dupNorm(e.title))?.show;
      if (sh){
        const base = { kind:"series", title:sh.name, year:String((sh.premiered||"").slice(0,4)||e.year||""), poster:sh.image?.original||sh.image?.medium||"", genres:[], country:"", rate:sh.rating?.average?String(sh.rating.average):"", myRate:0, desc:"", actors:"", director:"", tags:[], collection:"", autoTags:[], collectionMembers:[], imdbId:"", tvmazeId:sh.id };
        return await bulkSeries(base);
      }
    }catch{}
  }
  if (!hit){
    /* حداقل با عنوان انتخاب‌شده بساز تا خالی نماند */
    if (e.title){
      const kind = want || e.kind || "movie";
      const base = { kind, title:e.title, year:String(e.year||""), poster:e.poster||"", genres:[], country:"", rate:"", myRate:0, desc:"", actors:"", director:"", tags:[], collection:"", autoTags:[], collectionMembers:[], imdbId:e.imdbId||"", tvmazeId:e.tvmazeId||"" };
      return kind === "series" ? await bulkSeries(base) : base;
    }
    return null;
  }
  const kind = want || kindOf(hit);
  const base = { kind, title:hit.l, year:String(hit.y || e.year || ""), poster:hit.i?.imageUrl ? imdbImg(hit.i.imageUrl, 500) : (e.poster||""), genres:[], country:"", rate:"", myRate:0, desc:"", actors:"", director:"", tags:[], collection:"", autoTags:[], collectionMembers:[], imdbId:hit.id };
  return kind === "series" ? await bulkSeries(base) : base;
}
function bulkRecord(source, where){
  const ser = source.kind === "series";
  const m = Object.assign({}, source, { id: Date.now() + Math.floor(Math.random()*1000), status: where, added: Date.now(), poster: source.poster||"", genres: source.genres||[], rate: source.rate||"", season:1, episode:1,
    totalSeasons: ser ? (source.totalSeasons||0) : 0, totalEpisodes: ser ? (source.totalEpisodes||0) : 0, progress:0, _parts: undefined, metaPromise: undefined,
    watchedEpisodes: Object.assign({}, source.watchedEpisodes||{}), seasonCounts: Array.isArray(source.seasonCounts) ? source.seasonCounts : [], seasonDates: Array.isArray(source.seasonDates) ? source.seasonDates : [] });
  if (where === "watched"){
    m.progress = 100; m.watchedAt = Date.now();
    if (ser){ m.watchedEpisodes = m.watchedEpisodes || {}; seasonCounts(m).forEach(c => { for (let ep=1; ep<=Number(c.episodes||0); ep++) m.watchedEpisodes[epKey(c.season,ep)] = true; });
      if (m.totalSeasons) m.season = m.totalSeasons; const last = seasonCounts(m).slice().sort((a,b) => Number(a.season)-Number(b.season)).pop(); if (last) m.episode = Number(last.episodes)||m.episode||1; }
  } else if (ser){ markWatchedBefore(m, m.season, m.episode); ensureEpisodeMap(m); syncSeriesCursor(m); m.progress = seriesProgress(m); }
  if (where === "watching" && !m.date) m.date = todayFa();
  return m;
}
let bulkStop = false, bulkBusy = false, bulkPreset = null, bulkPresetText = "";
async function bulkRun(entries, where, defKind){
  const log = $("bk-log"), line = (cls, txt) => { if (!log) return; const d = document.createElement("div"); d.className = "bk-l " + cls; d.textContent = txt; log.prepend(d); };
  let added = 0, dup = 0, miss = 0, at = 0;
  bulkBusy = true; bulkStop = false; if (log) log.innerHTML = ""; if ($("bk-go")) $("bk-go").disabled = true; if ($("bk-stop")) $("bk-stop").style.display = "";
  try{ $("bulkModal")?.classList.remove("open"); }catch{}
  jobStart("bulk", "📦 افزودن گروهی", `شروع · ${entries.length.toLocaleString("fa-IR")} عنوان`);
  for (let i = 0; i < entries.length && !bulkStop; i++){
    const e = entries[i];
    const label = e.title || e.imdbId || "…";
    const prog = `در حال افزودن ${(i+1).toLocaleString("fa-IR")} از ${entries.length.toLocaleString("fa-IR")}: ${label}`;
    if ($("bk-prog")) $("bk-prog").textContent = prog;
    jobUpdate("bulk", prog, (i / Math.max(1,entries.length)) * 100);
    try{
      const src = await bulkResolve(e, defKind);
      if (!src){ miss++; line("no", `✗ پیدا نشد: ${label}`); jobUpdate("bulk", `✗ پیدا نشد: ${label} · ${(i+1).toLocaleString("fa-IR")}/${entries.length.toLocaleString("fa-IR")}`, ((i+1)/entries.length)*100); continue; }
      if (findDuplicate(src)){ dup++; line("dup", `⏭ تکراری: ${src.title}`); continue; }
      if (src.kind !== "series"){ try{ await Promise.race([enrichMovieMeta(src,{silent:true,timeout:12000}), new Promise(r => setTimeout(r,25000))]); }catch{} try{ await addShotsFor(src); }catch{} } ensureKindTags(src);
      try{ const r = await faInfo(src.title, src.year, src.kind); if (r){ if (r.titleFa) src.titleFa = r.titleFa; if (r.descFa) src.desc = r.descFa; } }catch{}
      if (findDuplicate(src)){ dup++; line("dup", `⏭ تکراری: ${src.title}`); continue; }
      const rec = bulkRecord(src, where);
      data.splice(at++, 0, rec); persist(); render();
      try{ await localizeNames(rec); }catch{}
      try{ await addShotsFor(rec); }catch{}
      persist(); added++; line("ok", `✓ ${rec.title}${rec.year ? ` (${rec.year})` : ""}`);
      jobUpdate("bulk", `✓ ${rec.title} · ${added.toLocaleString("fa-IR")} اضافه شد`, ((i+1)/entries.length)*100);
    }catch(err){ miss++; line("no", `✗ خطا در: ${label}`); }
    await new Promise(r => setTimeout(r,250));
  }
  bulkBusy = false; if ($("bk-go")) $("bk-go").disabled = false; if ($("bk-stop")) $("bk-stop").style.display = "none"; render();
  const sum = `پایان گروهی: ${added.toLocaleString("fa-IR")} اضافه · ${dup.toLocaleString("fa-IR")} تکراری · ${miss.toLocaleString("fa-IR")} ناموفق${bulkStop ? " (متوقف شد)" : ""}`;
  if ($("bk-prog")) $("bk-prog").textContent = sum; toast(sum);
  try{ setTimeout(() => offerTelegramBackup(""), 800); }catch{} jobDone("bulk", sum, 3000);
  bulkSel = []; try{ paintBulkSel(); }catch{}
}
let bulkSel = [];
function paintBulkSel(){
  const box = $("bk-sel"), cnt = $("bk-count"); if (!box) return;
  if (cnt) cnt.textContent = bulkSel.length.toLocaleString("fa-IR");
  if (!bulkSel.length){ box.innerHTML = `<div class="bulk-empty"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5h8l3 3V20H7a2 2 0 0 1-2-2V6.5a2 2 0 0 1 2-2Z"/><path d="M15 4.5v4h4M9 12h6M9 16h6"/></svg><b>هنوز عنوانی انتخاب نشده است</b><small>نتیجه‌های جست‌وجو را به این فهرست اضافه کنید.</small></div>`; return; }
  box.innerHTML = bulkSel.map((x,i) => {
    const img = x.poster ? `<img src="${esc(x.poster)}" alt="" loading="lazy" referrerpolicy="no-referrer">` : `<img alt="">`;
    const kind = x.kind === "series" ? "سریال" : "فیلم";
    return `<div class="bk-sel-item">${img}<b>${esc(x.title)}${x.year?" ("+esc(String(x.year))+")":""} <small style="color:var(--muted);font-weight:700">· ${kind}</small></b><button type="button" data-bk-rm="${i}" title="حذف">×</button></div>`;
  }).join("");
}
async function bulkSearchLive(q){
  const box = $("bk-suggest"); if (!box) return;
  q = String(q||"").trim();
  if (q.length < 2){ box.hidden = true; box.innerHTML = ""; return; }
  const req = (window.__bkReq = (window.__bkReq||0) + 1);
  box.hidden = false; box.innerHTML = `<div class="hint" style="padding:8px">در حال جست‌وجوی فیلم و سریال…</div>`;
  const kind = $("bk-kind")?.value || "movie";
  const jobs = [];
  // همان فرمول افزودن تکی: IMDb + TVmaze + ویکی
  jobs.push(fetch("https://v2.sg.media-imdb.com/suggestion/x/"+encodeURIComponent(q)+".json").then(r=>r.ok?r.json():null).then(j=>(j?.d||[]).filter(x=>/^tt/.test(x.id||"")).map(x=>({
    title:x.l, year:x.y||x.year||"", kind:/tvSeries|tvMiniSeries|tvEpisode|tvSpecial|tvShort/i.test(String(x.qid||""))?"series":"movie",
    poster:x.i?.imageUrl||"", subtitle:x.s||"IMDb", source:"imdb", imdbId:x.id
  }))).catch(()=>[]));
  jobs.push(fetch("https://api.tvmaze.com/search/shows?q="+encodeURIComponent(q).replace(/%20/g,"+")).then(r=>r.ok?r.json():[]).then(j=>(j||[]).slice(0,10).map(({show})=>({
    title:show.name, year:(show.premiered||"").slice(0,4), kind:"series",
    poster:show.image?.medium||show.image?.original||"", subtitle:(show.genres||[]).slice(0,2).join(" / ")||"TVmaze", source:"tvmaze", imdbId:"", tvmazeId:show.id
  }))).catch(()=>[]));
  jobs.push(fetch("https://en.wikipedia.org/w/api.php?origin=*&action=query&format=json&list=search&srlimit=8&srsearch="+encodeURIComponent(q+" film")).then(r=>r.ok?r.json():null).then(async j=>{
    const hits = j?.query?.search||[]; const out=[];
    for (const h of hits.slice(0,5)){
      try{
        const s = await fetch("https://en.wikipedia.org/api/rest_v1/page/summary/"+encodeURIComponent(h.title)).then(r=>r.ok?r.json():null);
        if (!s) continue;
        const title = String(s.title||h.title).replace(/\s*\((?:film|movie|\d{4} film|TV series|miniseries)\)\s*$/i,"");
        const isSer = /television|TV series|miniseries|web series/i.test(h.title+String(s.description||""));
        out.push({ title, year:(String(s.title).match(/\b(?:19|20)\d{2}\b/)||[])[0]||"", kind:isSer?"series":"movie", poster:s.thumbnail?.source||"", subtitle:"Wikipedia", source:"wiki", imdbId:"" });
      }catch{}
    }
    return out;
  }).catch(()=>[]));

  const gathered = (await Promise.all(jobs)).flat().filter(Boolean);
  if (req !== window.__bkReq) return; // تایپ جدیدتر آمده

  const seen = new Set();
  let all = [];
  for (const x of gathered){
    const k = (x.imdbId || (dupNorm(x.title)+"|"+String(x.year||"")+"|"+x.kind));
    if (seen.has(k)) continue; seen.add(k);
    if (kind === "movie" && x.kind === "series") continue;
    if (kind === "series" && x.kind !== "series") continue;
    all.push(x);
  }
  all = all.slice(0, 16);
  if (!all.length){ box.innerHTML = `<div class="hint" style="padding:8px">چیزی پیدا نشد — املای انگلیسی را امتحان کن</div>`; return; }

  box.dataset.items = JSON.stringify(all.map(x => ({
    title: x.title, year: x.year||"", kind: x.kind||"movie",
    poster: x.poster ? (String(x.poster).includes("amazon") ? imdbImg(x.poster, 200) : x.poster) : "",
    imdbId: x.imdbId||"", tvmazeId: x.tvmazeId||""
  })));
  box.innerHTML = all.map((x,i) => {
    const poster = x.poster ? (String(x.poster).includes("amazon") ? imdbImg(x.poster, 200) : x.poster) : "";
    const img = poster ? `<img src="${esc(poster)}" alt="" loading="lazy" referrerpolicy="no-referrer">` : `<img alt="">`;
    return `<div class="bk-sug" data-bk-pick="${i}">${img}<div class="bk-meta"><b>${esc(x.title)}</b><small>${x.year||""}${x.subtitle?" · "+esc(x.subtitle):""}</small></div><span class="bk-type">${x.kind==="series"?"سریال":"فیلم"}</span></div>`;
  }).join("");
}
function bulkAddPick(item){
  if (!item || !item.title) return;
  if (item.imdbId && bulkSel.some(s => s.imdbId === item.imdbId)) return toast("قبلاً به لیست انتخاب اضافه شده");
  if (!item.imdbId && bulkSel.some(s => dupNorm(s.title)===dupNorm(item.title) && String(s.year||"")===String(item.year||""))) return toast("قبلاً انتخاب شده");
  bulkSel.push({ title: item.title, year: String(item.year||""), kind: item.kind||"movie", poster: item.poster||"", imdbId: item.imdbId||"", tvmazeId: item.tvmazeId||"" });
  paintBulkSel();
  const q = $("bk-q"); if (q){ q.value = ""; q.focus(); }
  const box = $("bk-suggest"); if (box){ box.hidden = true; box.innerHTML = ""; }
  toast(`«${item.title}» انتخاب شد · بعدی را بنویس`);
}
$("a-bulk").onclick = (e) => {
  try{ e.preventDefault(); e.stopPropagation(); }catch{}
  closeAll();
  setTimeout(() => { $("bulkModal").classList.add("open"); paintBulkSel(); $("bk-q")?.focus(); }, 30);
};
document.addEventListener("click",e=>{
 const b=e.target.closest("[data-bk-kind]"); if(!b)return;
 const kind=b.dataset.bkKind||"auto",sel=$("bk-kind"); if(sel)sel.value=kind;
 document.querySelectorAll("#bulkModal [data-bk-kind]").forEach(x=>{const on=x===b;x.classList.toggle("is-active",on);x.setAttribute("aria-pressed",on?"true":"false");});
});
document.addEventListener("input", e => {
  if (e.target && e.target.id === "bk-q"){ clearTimeout(window.__bkTimer); window.__bkTimer = setTimeout(() => bulkSearchLive(e.target.value), 300); }
});
document.addEventListener("click", e => {
  const pick = e.target.closest("[data-bk-pick]"); if (pick){
    const items = JSON.parse($("bk-suggest")?.dataset.items || "[]");
    bulkAddPick(items[Number(pick.dataset.bkPick)]); return;
  }
  const rm = e.target.closest("[data-bk-rm]"); if (rm){ bulkSel.splice(Number(rm.dataset.bkRm),1); paintBulkSel(); return; }
});
$("bk-file").onchange = async e => {
  const f = e.target.files[0]; e.target.value = ""; if (!f) return;
  const list = bulkFromCSV(await f.text()); if (!list.length) return toast("فایل شناخته نشد");
  list.slice(0,300).forEach(x => {
    if (x.imdbId && bulkSel.some(s => s.imdbId === x.imdbId)) return;
    if (!bulkSel.some(s => dupNorm(s.title)===dupNorm(x.title))) bulkSel.push({ title:x.title, year:String(x.year||""), kind:x.kind||"movie", poster:"", imdbId:x.imdbId||"" });
  });
  paintBulkSel(); toast(`${list.length.toLocaleString("fa-IR")} عنوان به انتخاب‌ها اضافه شد`);
};
document.addEventListener("click", e => {
  if (e.target && e.target.id === "bk-from-text"){
    const list = bulkFromText($("bk-text")?.value||""); if (!list.length) return toast("حداقل یک عنوان بنویس");
    list.forEach(x => { if (!bulkSel.some(s => dupNorm(s.title)===dupNorm(x.title))) bulkSel.push({ title:x.title, year:String(x.year||""), kind:x.kind||"movie", poster:"", imdbId:"" }); });
    paintBulkSel(); toast("به انتخاب‌ها اضافه شد");
  }
  if (e.target && e.target.id === "bk-clear-sel"){ bulkSel = []; paintBulkSel(); }
});
$("bk-stop").onclick = () => { bulkStop = true; toast("بعد از مورد فعلی متوقف می‌شود"); };
$("bk-go").onclick = () => {
  if (bulkBusy) return toast("یک افزودن گروهی در حال اجراست");
  let entries = bulkSel.slice();
  if (!entries.length){
    const list = bulkFromText($("bk-text")?.value||"");
    if (!list.length) return toast("اول چند عنوان انتخاب کن");
    entries = list;
  }
  const defKind = $("bk-kind")?.value || "movie";
  window.__pendingBulkAdd = { entries, defKind };
  const chooser = $("bulkStatusChoice");
  if (chooser){
    chooser.classList.remove("closing"); chooser.classList.add("open");
    chooser.setAttribute("aria-hidden","false");
    chooser.closest(".bulk-add-anchor")?.classList.add("chooser-open");
    document.body.classList.add("bulk-choice-lock");
  }
};

// انتخاب مقصد از دل دکمه افزودن، با باز و بسته‌شدن هم‌زمان و معکوس.
(()=>{
 const layer=$("bulkStatusChoice"), go=$("bk-go");
 if(!layer||!go||layer.dataset.bound)return; layer.dataset.bound="1";
 const anchor=document.createElement("span"); anchor.className="bulk-add-anchor";
 const card=layer.querySelector(".bulk-status-card");
 if(card){card.setAttribute("role","group");card.removeAttribute("aria-modal");card.setAttribute("aria-label","انتخاب مقصد افزودن");}
 go.parentNode.insertBefore(anchor,go); anchor.appendChild(go); anchor.appendChild(layer);
 let closeTimer=null;
 const close=(clear=true)=>{
   if(!layer.classList.contains("open"))return;
   layer.classList.remove("open"); layer.classList.add("closing");
   layer.setAttribute("aria-hidden","true");
   if(closeTimer)clearTimeout(closeTimer);
   closeTimer=setTimeout(()=>{
     layer.classList.remove("closing"); anchor.classList.remove("chooser-open");
     document.body.classList.remove("bulk-choice-lock");
     if(clear)window.__pendingBulkAdd=null;
     closeTimer=null;
   },900);
 };
 window.__closeBulkStatusChoice=close;
 layer.addEventListener("click",e=>{
   const btn=e.target.closest("[data-bulk-status]"); if(!btn)return;
   const pending=window.__pendingBulkAdd; if(!pending)return;
   const status=btn.dataset.bulkStatus; close(false);
   setTimeout(()=>{window.__pendingBulkAdd=null;bulkRun(pending.entries,status,pending.defKind);},860);
 });
 // لمس هر نقطه‌ای به‌جز خود دو گزینه، انتخابگر را با انیمیشن معکوس می‌بندد.
 document.addEventListener("pointerdown",e=>{
   if(layer.classList.contains("open")&&!e.target.closest("[data-bulk-status]")){
     e.preventDefault(); e.stopPropagation(); close(true);
   }
 },true);
 document.addEventListener("keydown",e=>{
   if(e.key==="Escape"&&layer.classList.contains("open")){e.preventDefault();close(true);}
 });
})();

/* ---------- تنظیمات و ترجیحات ---------- */
let prefs = {}; try{ prefs = JSON.parse(localStorage.getItem(KEY+":prefs") || "{}") || {}; }catch{}
const savePrefs = () => { try{ localStorage.setItem(KEY+":prefs", JSON.stringify(prefs)); }catch{} };
const DENSITY_MODES = [
  {id:"comfy", label:"بزرگ", title:"کارت‌های بزرگ با جزئیات"},
  {id:"cozy", label:"متوسط", title:"تعادل جزئیات و تعداد"},
  {id:"compact", label:"کوچک", title:"کاور و نام"},
  {id:"list", label:"لیست", title:"ردیف فشرده برای مرور سریع"}
];
function densityOf(){
  let d = prefs.density || "cozy";
  if (d === "micro") d = "compact"; // حالت ریز حذف شد
  return DENSITY_MODES.some(x=>x.id===d) ? d : "cozy";
}
function applyDensity(){
  const g = $("grid"); if (!g) return;
  const d = densityOf();
  g.classList.remove("density-comfy","density-cozy","density-compact","density-micro","density-list");
  g.classList.add("density-" + d);
}
function densitySwitchHTML(){
  const cur = densityOf();
  return `<div class="density-switch" role="group" aria-label="اندازه نمایش">
    <span class="label">نمایش</span>
    ${DENSITY_MODES.map(m => `<button type="button" class="${cur===m.id?"on":""}" data-density="${m.id}" title="${m.title}">${m.label}</button>`).join("")}
  </div>`;
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-density]"); if (!b) return;
  const id = b.dataset.density; if (!id) return;
  const previousDensity = densityOf();
  prefs.density = id; savePrefs(); applyDensity();
  document.querySelectorAll("[data-density]").forEach(x => x.classList.toggle("on", x.dataset.density === id));
  // حالت لیست ساختار HTML متفاوتی دارد؛ هنگام ورود/خروج از آن باید فهرست دوباره ساخته شود.
  if (tab === "issues" || (tab !== "issues" && (id === "list" || previousDensity === "list"))) render();
});

SHOTS_WANT = Number(prefs.shotsWant) || 8;
window.fillOpts = () => { $("op-shots").checked = prefs.autoShots !== false; $("op-coll").checked = true; $("op-coll").disabled = true; if($("op-sim")) $("op-sim").checked = false; };
$("op-shots").onchange = e => { prefs.autoShots = e.target.checked; savePrefs(); };
$("op-coll").onchange = () => { $("op-coll").checked = true; };
if ($("op-sim")) $("op-sim").onchange = e => { prefs.similar = false; savePrefs(); };
$("series-refresh-settings").onclick = () => refreshAllSeries($("series-refresh-settings"));
window.fillOpts();


/* ---------- Cinemeta + فیلتر کیفیت پیشنهاد ---------- */
const CINEMETA = "https://v3-cinemeta.strem.io";
const CINEMETA_GENRE = {
  "ترسناک":"Horror","درام":"Drama","کمدی":"Comedy","اکشن":"Action","عاشقانه":"Romance",
  "علمی-تخیلی":"Science Fiction","معمایی":"Mystery","جنایی":"Crime","هیجان‌انگیز":"Thriller",
  "فانتزی":"Fantasy","انیمیشن":"Animation","جنگی":"War","مستند":"Documentary","وسترن":"Western",
  "بیوگرافی":"Biography","ماجراجویی":"Adventure","خانوادگی":"Family","تاریخی":"History",
  "موزیکال":"Music","نوآر":"Film-Noir","بقا":"Thriller","قتل":"Crime","روانشناسی":"Thriller",
  "جاسوسی":"Thriller","مافیا":"Crime","زامبی":"Horror","فضایی":"Science Fiction","سفر در زمان":"Science Fiction",
  "کمدی رمانتیک":"Romance","انیمه":"Animation","عشق":"Romance"
};
async function cinemetaCatalog(path){
  try{
    const j = await shotsGet(CINEMETA + "/catalog/movie/" + path + ".json", 12000);
    return Array.isArray(j?.metas) ? j.metas : [];
  }catch{ return []; }
}
async function cinemetaSearch(q){
  q = String(q||"").trim(); if (q.length < 2) return [];
  return cinemetaCatalog("top/search=" + encodeURIComponent(q));
}
async function cinemetaByGenre(enGenre){
  const g = encodeURIComponent(enGenre);
  const a = await cinemetaCatalog("imdbRating/genre=" + g);
  const b = await cinemetaCatalog("top/genre=" + g);
  const map = new Map();
  [...a, ...b].forEach(m => { if (m && m.id) map.set(m.id, m); });
  return [...map.values()];
}
async function cinemetaMeta(imdbId){
  if (!imdbId || !/^tt\d+/i.test(imdbId)) return null;
  try{
    const j = await shotsGet(CINEMETA + "/meta/movie/" + imdbId + ".json", 10000);
    return j?.meta || null;
  }catch{ return null; }
}
function cinemetaToCard(m){
  if (!m || !m.name) return null;
  const y = String(m.releaseInfo || m.year || "").match(/\d{4}/)?.[0] || "";
  const rate = m.imdbRating ? String(m.imdbRating) : "";
  const runtime = Number(String(m.runtime||"").replace(/\D/g,"")) || 0;
  return {
    t: m.name, tf: "", y, p: m.poster || m.posterURL || "", rate, votes: 0,
    desc: m.description || "", imdbId: m.id || "", th: m.genres || [],
    runtime, source: "cinemeta", relationType:"unknown", confidence:"unverified"
  };
}
function qualityCardFilter(c, yearNow){
  if (!c || !c.t) return false;
  const y = Number(c.y) || 0;
  const rate = Number(c.rate) || 0;
  const rt = Number(c.runtime) || 0;
  if (rt && rt < 60) return false; /* فیلم کوتاه نه */
  if (/\bshort\b|TV episode|video game|podcast|music video|#shorts|fan film/i.test(c.t)) return false;
  if (y && y < yearNow - 10) return false; /* فقط تا ۱۰ سال */
  if (!rate || rate < 6.8) return false; /* بدون امتیاز یا ضعیف */
  return true;
}
/** آیا کارت واقعاً به ژانرهای خواسته‌شده می‌خورد؟ */
function cardMatchesGenres(c, wantFa, wantEn){
  if (!wantFa.length && !wantEn.length) return true;
  const g = (c.th || c.genres || []).map(x => String(x).toLowerCase());
  if (!g.length) return false; /* بدون ژانر مشخص = رد برای دقت */
  const enLow = wantEn.map(x => x.toLowerCase());
  const faMap = { horror:"horror", drama:"drama", comedy:"comedy", action:"action", romance:"romance",
    "science fiction":"science", "sci-fi":"science", mystery:"mystery", crime:"crime", thriller:"thriller",
    fantasy:"fantasy", animation:"animation", war:"war", documentary:"documentary", western:"western",
    biography:"biography", adventure:"adventure", family:"family", history:"history", music:"music", "film-noir":"noir" };
  if (enLow.some(en => g.some(x => x.includes(en) || (faMap[en] && x.includes(faMap[en]))))) return true;
  /* فارسی در themes کارت */
  const blob = g.join(" ") + " " + (c.th||[]).join(" ").toLowerCase();
  return wantFa.some(f => blob.includes(String(f).toLowerCase()));
}

function rankQualityCards(cards, yearNow){
  return cards.slice().sort((a,b) => {
    const ra = Number(a.rate)||0, rb = Number(b.rate)||0;
    const ya = Number(a.y)||0, yb = Number(b.y)||0;
    const recA = ya >= yearNow - 3 ? 2 : ya >= yearNow - 7 ? 1 : 0;
    const recB = yb >= yearNow - 3 ? 2 : yb >= yearNow - 7 ? 1 : 0;
    if (recB !== recA) return recB - recA;
    if (rb !== ra) return rb - ra;
    return yb - ya;
  });
}

/* ---------- چند منبع برای اطلاعات فیلم (IMDb + ویکی‌پدیا + TMDB + Cinemeta) ---------- */
async function imdbApiInfo(m){
  const id = await imdbIdFor(m); if (!id) return null;
  const j = await shotsGet(`https://api.imdbapi.dev/titles/${id}`, 9000);
  if (!j || typeof j !== "object") return null;
  const pk = (o, ...ks) => { for (const k of ks) if (o && o[k] !== undefined && o[k] !== null && o[k] !== "") return o[k]; return undefined; };
  const nm = x => pk(x, "displayName", "display_name", "name");
  const primaryTitle = pk(j, "primaryTitle", "primary_title", "originalTitle", "original_title", "title") || "";
  if (primaryTitle && titleMatchScore(primaryTitle, m.title) < 90 && titleMatchScore(primaryTitle, m.titleFa||"") < 90){
    /* شناسه اشتباه بوده */
    return null;
  }
  const out = { imdbId: id };
  const yr = pk(j, "startYear", "start_year"); if (yr) out.year = String(yr);
  const rs = pk(j, "runtimeSeconds", "runtime_seconds"); if (rs) out.runtime = Math.round(Number(rs)/60);
  const rt = j.rating || {}, ag = pk(rt, "aggregateRating", "aggregate_rating"); if (ag) out.rate = Number(ag).toFixed(1);
  const vc = pk(rt, "voteCount", "vote_count"); if (vc) out.imdbVotes = Number(vc);
  if (Array.isArray(j.genres)){ const g = faGenres(j.genres.join(", ")).filter(x => GENRES.includes(x)); if (g.length) out.genres = g; }
  const oc = (pk(j, "originCountries", "origin_countries") || []).map(c => faCountry(pk(c, "code") || "", pk(c, "name") || "")).filter(Boolean);
  if (oc.length) out.country = [...new Set(oc)].slice(0,3).join("، ");
  const dirs = (j.directors || []).map(nm).filter(Boolean); if (dirs.length) out.director = dirs.join("، ");
  let stars = (j.stars || []).map(nm).filter(Boolean);
  try{
    const cj = await shotsGet(`https://api.imdbapi.dev/titles/${id}/credits?categories=ACTOR&categories=ACTRESS&pageSize=20`, 9000);
    const arr = (cj?.credits || []).map(c => nm(c.name || c)).filter(Boolean);
    if (arr.length) stars = [...new Set([...stars, ...arr])];
  }catch{}
  if (stars.length) out.actors = stars.slice(0,15).join("، ");
  const pl = pk(j, "plot"); if (pl) out.plot = String(pl);
  const pi = pk(j, "primaryImage", "primary_image"); if (pi && pi.url) out.poster = imdbImg(pi.url, 500);
  const rd = pk(j, "releaseDate", "release_date", "startDate", "start_date");
  if (rd) out.releaseDate = String(rd).slice(0,10);
  else if (yr) out.releaseDate = String(yr) + "-07-01";
  return out;
}
async function fillFromImdbApi(item){
  const need = ["rate","genres","country","runtime","director","actors","year","poster","releaseDate"].filter(k => { const v = item[k]; return Array.isArray(v) ? !v.length : !v; });
  const needDesc = !item.desc || !/[؀-ۿ]/.test(String(item.desc));
  if (!need.length && !needDesc && item.imdbId) return false;
  const info = await imdbApiInfo(item); if (!info) return false;
  let n = 0; need.forEach(k => { const v = info[k]; if (v && (!Array.isArray(v) || v.length)){ item[k] = v; n++; } });
  if (info.releaseDate && !item.releaseDate){ item.releaseDate = String(info.releaseDate).slice(0,10); n++; }
  if (info.plot && needDesc){ item.desc = info.plot; n++; }
  if (info.imdbId && !item.imdbId) item.imdbId = info.imdbId;
  if (info.rate && !item.rateSource) item.rateSource = "IMDb";
  if (n) item.metaSource = (item.metaSource ? item.metaSource + " + " : "") + "IMDb";
  return n > 0;
}
async function enrichMovieMeta(item, opts={}){
  let ok = false;
  try{ ok = await enrichMovieMetaCore(item, opts); }catch(e){ console.warn("meta core", e); }
  try{
    if (await fillFromImdbApi(item)){
      ok = true; item.metaError = ""; item.metaLoading = false; if (!item.metaUpdatedAt) item.metaUpdatedAt = Date.now();
      try{ await localizeNames(item); }catch{}
      if (pending === item) renderMoviePreview(item);
    }
  }catch(e){ console.warn("imdb fill", e); }
  try{
    let id = item.imdbId;
    if (!id && item.title){
      const hits = await cinemetaSearch(item.title);
      const n = v => normName(v||"");
      const hit = (hits||[]).find(x => n(x.name) === n(item.title)) || hits?.[0];
      if (hit?.id) id = hit.id;
    }
    if (id){
      const meta = await cinemetaMeta(id);
      if (meta){
        if (!item.imdbId && meta.id) item.imdbId = meta.id;
        if (!item.poster && (meta.poster||meta.posterURL)) item.poster = meta.poster || meta.posterURL;
        if (!item.rate && meta.imdbRating) item.rate = String(meta.imdbRating);
        if (meta.description && (!item.desc || String(meta.description).length > String(item.desc).length + 30)) item.desc = meta.description;
        if (!item.year && meta.releaseInfo) item.year = String(meta.releaseInfo).match(/\d{4}/)?.[0] || item.year;
        if (!(item.genres||[]).length && Array.isArray(meta.genres)) item.genres = meta.genres.slice(0,6);
        if (!item.director && Array.isArray(meta.director)) item.director = meta.director.slice(0,3).join(", ");
        else if (!item.director && typeof meta.director === "string") item.director = meta.director;
        if (!item.actors && Array.isArray(meta.cast)) item.actors = meta.cast.slice(0,8).join(", ");
        item.metaSource = (item.metaSource ? item.metaSource + " + " : "") + "Cinemeta";
        ok = true; item.metaUpdatedAt = Date.now();
        try{ await localizeNames(item); }catch{}
        if (pending === item) renderMoviePreview(item);
      }
    }
  }catch(e){ console.warn("cinemeta fill", e); }
  try{ if (await fillFromOmdb(item)) ok = true; }catch(e){ console.warn("omdb fill", e); }
  /* iTunes — پوستر/سال کمکی */
  try{
    if ((!item.poster || !item.year) && item.title){
      const j = await shotsGet("https://itunes.apple.com/search?media="+(isSeries(item)?"tvShow":"movie")+"&entity="+(isSeries(item)?"tvSeason":"movie")+"&limit=5&term="+encodeURIComponent(item.title), 8000);
      const hit = (j?.results||[]).find(x => normName(x.trackName||x.collectionName||"") === normName(item.title)) || (j?.results||[])[0];
      if (hit){
        if (!item.poster && hit.artworkUrl100) item.poster = String(hit.artworkUrl100).replace("100x100bb","600x600bb");
        if (!item.year && hit.releaseDate) item.year = String(hit.releaseDate).slice(0,4);
        if (!item.desc && hit.longDescription) item.desc = hit.longDescription;
        item.metaSource = (item.metaSource ? item.metaSource + " + " : "") + "iTunes";
        ok = true;
      }
    }
  }catch(e){ console.warn("itunes fill", e); }
  return ok;
}
function movieGaps(m){
  const g = [], has = v => Array.isArray(v) ? v.length > 0 : !!v;
  if (!m.poster) g.push("poster"); if (!m.year) g.push("year"); if (!m.runtime) g.push("runtime"); if (!m.rate) g.push("rate");
  if (!has(m.genres)) g.push("genres"); if (!m.country) g.push("country"); if (!m.desc) g.push("desc");
  if (!m.director) g.push("director"); if (!m.actors) g.push("actors");
  if (!has(m.tags) && !has(m.autoTags)) g.push("tags");
  if (tmKey() && !has(m.facts)) g.push("facts");
  if (!m.faTried && !m.titleFa) g.push("titleFa");
  if (!m.shotsEdited && !(m.shots||[]).length) g.push("shots");
  return g;
}
function mergeGaps(m, src, gaps){
  if (!src) return 0; let n = 0;
  const has = v => Array.isArray(v) ? v.length > 0 : !!v;
  gaps.forEach(g => {
    if (g === "tags"){ const t = [...(src.tags||[]), ...(src.autoTags||[])]; if (t.length){ m.autoTags = [...new Set([...(m.autoTags||[]), ...(src.autoTags||[])])]; m.tags = [...new Set([...(m.tags||[]), ...t])]; n++; } return; }
    if (g === "shots" || g === "titleFa") return;
    if (has(src[g]) && !has(m[g])){ m[g] = src[g]; n++; }
  });
  ["tmdbId","imdbId","tmdbVotes","imdbVotes","collection","collectionId","collectionMembers","collectionList","awards","honorSource","wikiTitle","releaseDate"].forEach(k => { if (has(src[k]) && !has(m[k])) m[k] = src[k]; });
  if (n){ m.metaUpdatedAt = Date.now(); m.metaError = ""; if (src.metaSource) m.metaSource = src.metaSource; }
  return n;
}
function ensureKindTags(m){
  if (!m) return;
  const tag = isSeries(m) ? "سریال" : "فیلم";
  const other = isSeries(m) ? "فیلم" : "سریال";
  const clean = arr => [...new Set((arr||[]).map(x => String(x).trim()).filter(Boolean).filter(t => t !== other))];
  m.tags = clean(m.tags);
  if (!m.tags.includes(tag)) m.tags.unshift(tag);
  m.autoTags = clean(m.autoTags);
}
async function completeMovie(m){
  if (!m) return { filled:0, shots:0, left:[], skipped:true };
  let filled = 0, shotsAdded = 0;
  const take = (field, val) => {
    if (val == null || val === "") return false;
    if (Array.isArray(val) && !val.length) return false;
    const cur = m[field];
    const empty = Array.isArray(cur) ? !cur.length : (cur == null || String(cur).trim()==="");
    const replaceInvalidRuntime = field === "runtime" && !runtimeIsValid(cur) && runtimeIsValid(val);
    if (empty || replaceInvalidRuntime){ m[field] = val; filled++; return true; }
    return false;
  };
  const preferLongerDesc = (val) => {
    if (!val) return;
    const cur = String(m.desc||"");
    const next = String(val);
    const curFa = /[\u0600-\u06ff]/.test(cur);
    const nextFa = /[\u0600-\u06ff]/.test(next);
    if (!cur){ m.desc = next; filled++; return; }
    if (!curFa && nextFa){ m.desc = next; filled++; return; }
    if (curFa === nextFa && next.length > cur.length + 40){ m.desc = next; filled++; return; }
  };

  /* ۱) همه منابع متا */
  try{
    const tmp = JSON.parse(JSON.stringify({ ...m, shots: [], metaPromise: undefined }));
    try{ await Promise.race([enrichMovieMeta(tmp, { silent:true, timeout:16000 }), new Promise(r => setTimeout(r, 50000))]); }catch{}
    ["poster","rate","genres","country","runtime","director","actors","year","imdbId","tmdbId","releaseDate"].forEach(k => {
      if (tmp[k] != null && tmp[k] !== "") take(k, tmp[k]);
    });
    if (tmp.desc) preferLongerDesc(tmp.desc);
    if ((tmp.genres||[]).length && !(m.genres||[]).length){ m.genres = tmp.genres; filled++; }
    if (runtimeIsValid(tmp.runtime) && !runtimeIsValid(m.runtime)){ m.runtime = Number(tmp.runtime); filled++; }
  }catch(e){ console.warn("complete enrich", e); }

  /* ۲) IMDb API مستقیم */
  try{
    const info = await imdbApiInfo(m);
    if (info){
      take("year", info.year); take("rate", info.rate); take("runtime", info.runtime);
      take("director", info.director); take("actors", info.actors); take("country", info.country);
      take("poster", info.poster); take("imdbId", info.imdbId);
      if ((info.genres||[]).length && !(m.genres||[]).length){ m.genres = info.genres; filled++; }
      if (info.plot) preferLongerDesc(info.plot);
      if (info.releaseDate && !m.releaseDate) m.releaseDate = info.releaseDate;
      m.metaSource = (m.metaSource ? m.metaSource.replace(/ \+ IMDb$/,"") + " + " : "") + "IMDb";
    }
  }catch{}

  /* ۳) OMDb / Cinemeta دوباره اگر هنوز کم است */
  try{ await fillFromOmdb(m); }catch{}
  try{
    let id = m.imdbId;
    if (!id && m.title){
      const hits = await cinemetaSearch(m.title);
      const n = v => normName(v||"");
      const hit = (hits||[]).find(x => n(x.name)===n(m.title)) || hits?.[0];
      if (hit?.id) id = hit.id;
    }
    if (id){
      const meta = await cinemetaMeta(id);
      if (meta){
        take("imdbId", meta.id); take("poster", meta.poster||meta.posterURL);
        take("rate", meta.imdbRating ? String(meta.imdbRating) : "");
        if (meta.description) preferLongerDesc(meta.description);
        if (meta.releaseInfo) take("year", String(meta.releaseInfo).match(/\d{4}/)?.[0]||"");
        if (Array.isArray(meta.genres) && !(m.genres||[]).length){ m.genres = meta.genres.slice(0,6); filled++; }
        if (!m.director && meta.director) m.director = Array.isArray(meta.director)?meta.director.slice(0,3).join(", "):String(meta.director);
        if (!m.actors && meta.cast) m.actors = Array.isArray(meta.cast)?meta.cast.slice(0,8).join(", "):String(meta.cast);
      }
    }
  }catch{}

  /* ۴) توضیح و نام فارسی — همیشه تلاش */
  try{
    const r = await faInfo(m.title, m.year, isSeries(m)?"series":"movie");
    m.faTried = true;
    if (r){
      if (r.descFa) preferLongerDesc(r.descFa);
      if (r.titleFa && !m.titleFa){ m.titleFa = r.titleFa; filled++; }
    }
  }catch{}

  /* ۵) اگر توضیح هنوز انگلیسی/خالی است یک‌بار دیگر ویکی فارسی */
  try{
    if (!m.desc || !/[\u0600-\u06ff]/.test(String(m.desc))){
      const r = await faInfo(m.title, m.year, isSeries(m)?"series":"movie");
      if (r?.descFa) preferLongerDesc(r.descFa);
    }
  }catch{}

  /* ۶) شات‌ها */
  if (!m.shotsEdited){
    try{ shotsAdded = await addShotsFor(m, { force:true }); }catch{}
    m.shotsTriedAt = Date.now();
  }

  try{ await localizeNames(m, "en"); }catch{}
  try{ ensureKindTags(m); }catch{}
  m.completeTriedAt = Date.now();
  m.metaUpdatedAt = Date.now();
  const still = movieGaps(m);
  const skipped = !filled && !shotsAdded && !still.filter(g => g !== "shots").length;
  return { filled, shots: shotsAdded, left: still, skipped };
}

/* ---------- موتور پیشنهاد فیلم از ویکی‌پدیا (رایگان، بدون ثبت‌نام) ---------- */
const wpApi = q => shotsGet("https://en.wikipedia.org/w/api.php?origin=*&format=json&" + q, 12000);
const THEMES = [
 ["روانشناسی","روانشناس|روانی|ذهنی",["Psychological thriller films","Psychological drama films","Films about psychiatry","Films about mental health"]],
 ["پیچیده و ذهن‌درگیرکن","پیچیده|پیچ در پیچ|ذهن.?پیچ|گیج|غیرخطی|مغزپیچ|فلسفی",["Nonlinear narrative films","Films about dreams","Films about amnesia","Philosophical films"]],
 ["معمایی","معما|رازآلود|مرموز|راز\\b",["Mystery films","Mystery thriller films"]],
 ["قتل","قتل|قاتل|جنایت",["Films about murder","Crime thriller films","Serial killer films"]],
 ["قاتل زنجیره‌ای","زنجیره",["Serial killer films"]],
 ["کارآگاهی","کارآگاه|پلیس",["Detective films","Neo-noir films"]],
 ["نوآر","نوآر",["Neo-noir films","Film noir"]],
 ["سرقت","سرقت|دزدی|هیست",["Heist films"]],
 ["مافیا و باندهای تبهکار","مافیا|گانگستر|باند",["Gangster films","Films about organized crime"]],
 ["زندان","زندان",["Prison films"]],
 ["دادگاه و قانون","دادگاه|وکیل|حقوقی",["Legal drama films","Courtroom films"]],
 ["جاسوسی","جاسوس",["Spy films","Spy thriller films"]],
 ["سیاسی","سیاس",["Political thriller films","Political drama films"]],
 ["آدم‌ربایی","آدم.?ربا|گروگان",["Films about kidnapping"]],
 ["انتقام","انتقام",["Revenge films"]],
 ["مواد مخدر","مواد مخدر|اعتیاد|قاچاق",["Films about drugs"]],
 ["عاشقانه","عاشقانه|عشق|رمانتیک",["Romantic drama films","Romance films"]],
 ["کمدی عاشقانه","کمدی عاشقانه",["Romantic comedy films"]],
 ["ازدواج","ازدواج|عروسی",["Films about weddings","Films about marriage"]],
 ["خیانت","خیانت",["Films about infidelity","Films about adultery"]],
 ["خانوادگی","خانواد",["Family drama films","Films about families"]],
 ["دوستی","دوستی|رفاقت",["Buddy films","Films about friendship"]],
 ["بلوغ و نوجوانی","نوجوان|بلوغ",["Coming-of-age films","Teen films"]],
 ["مرگ و سوگ","مرگ|سوگ|غم",["Films about death","Films about grieving"]],
 ["خودکشی","خودکشی",["Films about suicide"]],
 ["بیماری","بیماری|سرطان",["Films about cancer"]],
 ["ترسناک","ترس|وحشت",["Horror films","Psychological horror films"]],
 ["ماورایی","ماوراء|ماورا|روح|خانه.?ی? تسخیر",["Supernatural horror films","Ghost films","Haunted house films"]],
 ["زامبی","زامبی",["Zombie films"]],
 ["خون‌آشام","خون.?آشام",["Vampire films"]],
 ["اسلشر","اسلشر",["Slasher films"]],
 ["علمی-تخیلی","علمی|تخیلی",["Science fiction films"]],
 ["سفر در زمان","سفر در زمان",["Time travel films"]],
 ["جهان‌های موازی","موازی|چندجهانی",["Films about parallel universes"]],
 ["هوش مصنوعی","هوش مصنوعی|ربات",["Films about artificial intelligence","Films about robots"]],
 ["فضا","فضا|سیاره|کهکشان",["Films about outer space","Films about astronauts","Space adventure films"]],
 ["موجودات فضایی","بیگانه|موجودات فضایی",["Films about extraterrestrial life"]],
 ["ویران‌شهر و پساآخرالزمان","ویران|دیستوپی|آخرالزمان",["Dystopian films","Post-apocalyptic films"]],
 ["فاجعه","فاجعه|زلزله|سیل",["Disaster films"]],
 ["بقا","بقا|زنده ماندن",["Survival films"]],
 ["جنگی","جنگ",["War drama films","War films"]],
 ["جنگ جهانی","جنگ جهانی",["World War II films","World War I films"]],
 ["هولوکاست","هولوکاست|نازی",["Holocaust films"]],
 ["تاریخی","تاریخ",["Historical drama films"]],
 ["زندگی‌نامه","بیوگرافی|زندگی.?نامه",["Biographical films"]],
 ["بر اساس داستان واقعی","داستان واقعی|واقعی",["Films based on actual events"]],
 ["اکشن","اکشن",["Action thriller films","Action films"]],
 ["ماجراجویی","ماجراجویی|ماجرا",["Adventure films"]],
 ["فانتزی","فانتزی|جادو",["Fantasy films"]],
 ["ابرقهرمانی","ابرقهرمان",["Superhero films"]],
 ["هنرهای رزمی","رزمی|کونگ",["Martial arts films"]],
 ["وسترن","وسترن|کابوی",["Western (genre) films"]],
 ["کمدی","کمدی|خنده",["Comedy films"]],
 ["کمدی سیاه","کمدی سیاه",["Black comedy films"]],
 ["طنز اجتماعی","طنز",["Satirical films","Parody films"]],
 ["انیمیشن","انیمیشن|کارتون",["Animated feature films"]],
 ["مستند","مستند",["Documentary films"]],
 ["موزیکال","موزیکال|موسیقی",["Musical films","Films about musicians"]],
 ["ورزشی","ورزش|فوتبال|بوکس",["Sports films","Boxing films"]],
 ["قمار","قمار|پوکر",["Gambling films"]],
 ["سفر جاده‌ای","جاده",["Road movies"]],
 ["دزدان دریایی","دزد دریایی|دریا",["Pirate films","Submarine films"]],
 ["نژادپرستی","نژاد",["Films about racism"]],
 ["فقر و تضاد طبقاتی","فقر|طبقاتی|طبقه",["Films about poverty","Films about social class"]],
 ["مهاجرت","مهاجر",["Films about immigration"]],
 ["حقوق زنان","زنان|فمینیس",["Feminist films","Films about women"]],
 ["برده‌داری","برده",["Films about slavery"]],
 ["دین و ایمان","دین|مذهب|ایمان",["Films about religion"]],
 ["هنر و هنرمند","هنرمند|نقاش",["Films about painters","Films about artists"]],
 ["نویسندگی","نویسنده",["Films about writers"]],
 ["رؤیا","رویا|رؤیا|خواب",["Films about dreams"]],
 ["حافظه و فراموشی","فراموشی|حافظه",["Films about amnesia"]],
 ["تروریسم","تروریسم|تروریست|بمب",["Films about terrorism"]],
 ["روزنامه‌نگاری","روزنامه|خبرنگار",["Films about journalists"]]
];
const CAT_FA = {}; THEMES.forEach(t => t[2].forEach(c => { if (!CAT_FA[c]) CAT_FA[c] = t[0]; }));
const CAT_OK = /thriller|drama|comedy|horror|mystery|crime|romance|romantic|science fiction|fantasy|adventure|action|\bwar\b|western|musical|animated|biograph|historical|sport|superhero|dystopi|apocalyptic|noir|heist|slasher|zombie|vampire|ghost|supernatural|survival|disaster|spy|political|legal|prison|coming-of-age|black comedy|satir|parody|time travel|nonlinear|dream|^Films about|LGBT|feminist|road movies|martial arts|space|alien|robot|artificial intelligence|psychological|teen|family|religio|gangster|detective|police|amnesia|serial killer|murder|kidnapping|revenge|found footage|haunted|exorcism|werewolf|pirate|holocaust|world war/i;
const CAT_BAD = /\d{4}|language films?|^Films (?:directed|produced|scored|shot|set|based|featuring|with|using|postponed|impacted|distributed)|(?:American|British|English|French|German|Italian|Japanese|Korean|Indian|Canadian|Australian|Chinese|Spanish|Russian|Iranian|Mexican|Swedish|Danish|Norwegian|Irish|Polish|Turkish|Brazilian|Argentine|Dutch|Belgian|Israeli|Hong Kong|Soviet|Thai|South African|Nigerian|Egyptian|Filipino|Finnish|Greek|Czech|Hungarian|Austrian|Swiss|Taiwanese|Indonesian|Pakistani|Lebanese|Colombian|Chilean|Ukrainian|Romanian|Portuguese|Scottish|Welsh|New Zealand) |Pictures|Studios|Productions|Entertainment|Inc\.|Ltd|Universal|Paramount|Disney|Warner|Netflix|Amazon|Marvel|DC |Academy Award|Awards|Golden|IMAX|3D|Dolby|film series|remakes|sequels|adaptations|^Films about the|Films by|Wikipedia/i;
const topicalCat = c => CAT_OK.test(c) && !CAT_BAD.test(c) && c.length < 60;
async function wpSearchTitles(query, limit){
  const j = await wpApi(`action=query&list=search&srnamespace=0&srlimit=${limit}&srprop=&srsearch=${encodeURIComponent(query)}`);
  return (j?.query?.search || []).map(x => x.title);
}
async function wpViews(titles){
  const out = {}, chunks = []; for (let i = 0; i < titles.length; i += 50) chunks.push(titles.slice(i, i+50));
  await Promise.all(chunks.map(async ch => {
    const j = await wpApi(`action=query&prop=pageviews&pvipdays=30&redirects=1&titles=${encodeURIComponent(ch.join("|"))}`);
    Object.values(j?.query?.pages || {}).forEach(p => { out[p.title] = Object.values(p.pageviews || {}).reduce((a,b) => a + (b||0), 0); });
  }));
  return out;
}
async function wpFilmCards(titles){
  const chunks = []; for (let i = 0; i < titles.length; i += 20) chunks.push(titles.slice(i, i+20));
  const pages = {};
  await Promise.all(chunks.map(async ch => {
    const j = await wpApi(`action=query&prop=pageimages|extracts|langlinks&piprop=thumbnail&pithumbsize=400&exintro=1&explaintext=1&exsentences=2&exlimit=max&lllang=fa&lllimit=max&redirects=1&titles=${encodeURIComponent(ch.join("|"))}`);
    const back = {}; (j?.query?.normalized||[]).forEach(x => back[x.to] = x.from); (j?.query?.redirects||[]).forEach(x => back[x.to] = x.from);
    Object.values(j?.query?.pages || {}).forEach(p => { pages[p.title] = p; if (back[p.title]) pages[back[p.title]] = p; });
  }));
  return titles.map(ti => {
    const p = pages[ti]; if (!p || p.missing !== undefined) return null;
    const ex = p.extract || ""; if (!/\b(film|movie)\b/i.test(ex)) return null;
    const y = (ti.match(/\((\d{4})[^)]*film\)/) || [])[1] || (ex.match(/\b((?:18|19|20)\d{2})\b/) || [])[1] || "";
    const t = ti.replace(/\s*\((?:\d{4} )?(?:[A-Za-z\- ]+ )?film\)$/i, "").trim();
    const tf = (p.langlinks?.[0]?.["*"] || "").replace(/\s*\([^)]*\)\s*$/, "").trim();
    return { w: ti, t, tf, y, p: p.thumbnail?.source || "" };
  }).filter(Boolean);
}
async function themeSearch(text){
  const raw = String(text||"").trim();
  const terms = raw.split(/\s*(?:و|,|،|\+|\/)\s*|\s{2,}/).map(x => x.trim()).filter(Boolean);
  const useTerms = terms.length ? terms : (raw ? [raw] : []);

  // key: Persian label → English slug for Category:YYYY_<slug>_films + seeds
  const G = {
    "ترسناک": { slug:"horror", seeds:["Talk to Me (2022 film)","Barbarian (2022 film)","Hereditary","Midsommar","Get Out","The Witch (2015 film)","X (2022 film)","Pearl (2022 film)","Smile (2022 film)","Longlegs","The Substance","Nosferatu (2024 film)","A Quiet Place","It Follows","The Babadook","Sinners (2025 film)","Weapons (2025 film)"] },
    "درام": { slug:"drama", seeds:["Oppenheimer (film)","Everything Everywhere All at Once","The Whale (2022 film)","Past Lives","Anatomy of a Fall","Killers of the Flower Moon","Manchester by the Sea","Moonlight (2016 film)","Parasite (2019 film)"] },
    "کمدی": { slug:"comedy", seeds:["Barbie (film)","The Grand Budapest Hotel","Superbad","Knives Out","Glass Onion","Poor Things","The Menu (2022 film)"] },
    "اکشن": { slug:"action", seeds:["Mad Max: Fury Road","John Wick","Top Gun: Maverick","Mission: Impossible – Dead Reckoning Part One","The Batman (film)","Extraction (2020 film)","Furiosa: A Mad Max Saga","Dune: Part Two"] },
    "عاشقانه": { slug:"romance", seeds:["Past Lives","La La Land","Portrait of a Lady on Fire","Normal People","Anyone But You","Challengers (film)"] },
    "علمی-تخیلی": { slug:"science_fiction", seeds:["Dune (2021 film)","Dune: Part Two","Interstellar","Blade Runner 2049","Arrival (film)","Ex Machina","The Martian (film)","Everything Everywhere All at Once"] },
    "علمی تخیلی": { slug:"science_fiction", seeds:["Dune: Part Two","Interstellar","Arrival (film)"] },
    "معمایی": { slug:"mystery", seeds:["Knives Out","Glass Onion","Gone Girl","Prisoners (2013 film)","Shutter Island","The Invisible Guest"] },
    "جنایی": { slug:"crime", seeds:["The Godfather","Goodfellas","The Departed","Prisoners (2013 film)","Zodiac (film)","Joker (2019 film)"] },
    "هیجان‌انگیز": { slug:"thriller", seeds:["Gone Girl","Prisoners (2013 film)","Nightcrawler (film)","The Silence of the Lambs","Se7en","Parasite (2019 film)"] },
    "هیجانی": { slug:"thriller", seeds:["Gone Girl","Se7en","Prisoners (2013 film)"] },
    "فانتزی": { slug:"fantasy", seeds:["The Lord of the Rings: The Fellowship of the Ring","Pan's Labyrinth","The Shape of Water","Poor Things","Barbie (film)"] },
    "انیمیشن": { slug:"animated", seeds:["Spider-Man: Across the Spider-Verse","Soul (2020 film)","Inside Out 2","Flow (2024 film)","Klaus (film)"] },
    "جنگی": { slug:"war", seeds:["1917 (2019 film)","Dunkirk (2017 film)","All Quiet on the Western Front (2022 film)","Hacksaw Ridge"] },
    "مستند": { slug:"documentary", seeds:["Free Solo","The Social Dilemma","13th (film)"] },
    "ابرقهرمانی": { slug:"superhero", seeds:["The Dark Knight","Spider-Man: Across the Spider-Verse","Logan (film)","The Batman (film)","Joker (2019 film)"] },
    "وسترن": { slug:"western", seeds:["The Hateful Eight","Django Unchained","No Country for Old Men","The Power of the Dog"] },
    "بیوگرافی": { slug:"biographical", seeds:["Oppenheimer (film)","Bohemian Rhapsody (film)","The Social Network","A Beautiful Mind (film)"] },
    "ماجراجویی": { slug:"adventure", seeds:["Dune: Part Two","Mad Max: Fury Road","The Revenant","Indiana Jones and the Dial of Destiny"] },
    "خانوادگی": { slug:"family", seeds:["Paddington 2","Coco (2017 film)","Inside Out 2"] },
    "تاریخی": { slug:"historical", seeds:["Oppenheimer (film)","The Zone of Interest","Schindler's List"] },
    "موزیکال": { slug:"musical", seeds:["La La Land","Whiplash (2014 film)","Tick, Tick... Boom!"] },
    "نوآر": { slug:"neo-noir", seeds:["Nightcrawler (film)","Blade Runner 2049","Chinatown (1974 film)"] },
    "بقا": { slug:"survival", seeds:["The Revenant","127 Hours","Cast Away","Society of the Snow"] },
    "قتل": { slug:"crime", seeds:["Zodiac (film)","Memories of Murder","Prisoners (2013 film)","Gone Girl"] },
    "قاتل زنجیره‌ای": { slug:"horror", seeds:["Zodiac (film)","The Silence of the Lambs","Monster (2003 film)","Longlegs"] },
    "روانشناسی": { slug:"thriller", seeds:["Black Swan (film)","Shutter Island","Fight Club","Whiplash (2014 film)","The Substance"] },
    "جاسوسی": { slug:"spy", seeds:["Tinker Tailor Soldier Spy (film)","Skyfall","The Bourne Ultimatum"] },
    "مافیا": { slug:"crime", seeds:["The Godfather","Goodfellas","The Irishman","Casino (1995 film)"] },
    "زامبی": { slug:"horror", seeds:["28 Days Later","Train to Busan","World War Z (film)"] },
    "فضایی": { slug:"science_fiction", seeds:["Interstellar","Gravity (2013 film)","The Martian (film)","Ad Astra (film)"] },
    "سفر در زمان": { slug:"science_fiction", seeds:["Interstellar","Primer (film)","About Time (2013 film)","Looper (film)"] },
    "کمدی رمانتیک": { slug:"romantic_comedy", seeds:["Anyone But You","Crazy Rich Asians","La La Land"] },
    "انیمه": { slug:"anime", seeds:["Your Name","Spirited Away","Suzume","The Boy and the Heron"] },
    "عشق": { slug:"romance", seeds:["Past Lives","Portrait of a Lady on Fire","Call Me by Your Name"] }
  };

  // match THEMES moods to extra seeds via their categories
  const themes = [];
  const matched = []; // {label, slug, seeds}
  for (const term of useTerms){
    const t = normName(term);
    let hit = null;
    for (const fa of Object.keys(G)){
      if (t === normName(fa) || t.includes(normName(fa)) || normName(fa).includes(t)){
        hit = { label: fa, ...G[fa] }; break;
      }
    }
    if (!hit){
      // THEMES list
      const th = THEMES.find(x => {
        try{ return new RegExp(x[1],"i").test(t) || t.includes(normName(x[0])); }catch{ return t.includes(normName(x[0])); }
      });
      if (th){
        hit = { label: th[0], slug: "drama", seeds: [] };
        // pull category search from theme
        themes.push(th[0]);
      }
    }
    if (hit){
      if (!themes.includes(hit.label)) themes.push(hit.label);
      matched.push(hit);
    } else {
      themes.push(term);
      matched.push({ label: term, slug: term.replace(/\s+/g,"_").toLowerCase(), seeds: [] });
    }
  }

  const cand = {}; // title -> meta
  const add = (ti, score, yearHint, th) => {
    if (!ti || /^List of /i.test(ti) || /filmography|soundtrack|franchise/i.test(ti)) return;
    const c = cand[ti] || (cand[ti] = { n:0, year:0, th:[] });
    c.n += score;
    const ym = ti.match(/\((\d{4})/);
    if (ym) c.year = Math.max(c.year, Number(ym[1]));
    if (yearHint) c.year = Math.max(c.year, yearHint);
    (th||[]).forEach(x => { if (x && !c.th.includes(x)) c.th.push(x); });
  };

  const yearNow = new Date().getFullYear();
  const years = [];
  for (let y = yearNow + 1; y >= 2010; y--) years.push(y); // new → old

  // 1) seeds (known quality)
  matched.forEach(m => (m.seeds||[]).forEach(ti => add(ti, 50, 0, [m.label])));

  // 2) year-genre categories + search (new → old)
  const jobs = [];
  for (const m of matched){
    const slug = m.slug;
    // year categories for main slugs
    for (const y of years.slice(0, 16)){ // 2010..now
      const catVariants = [
        `Category:${y}_${slug}_films`,
        slug === "science_fiction" ? `Category:${y}_science_fiction_films` : null,
        slug === "animated" ? `Category:${y}_animated_films` : null,
        slug === "biographical" ? `Category:${y}_biographical_films` : null,
        slug === "romantic_comedy" ? `Category:${y}_romantic_comedy_films` : null,
      ].filter(Boolean);
      for (const cat of catVariants){
        jobs.push((async () => {
          try{
            const j = await wpApi(`action=query&list=categorymembers&cmtitle=${encodeURIComponent(cat)}&cmlimit=40&cmnamespace=0`);
            const mem = j?.query?.categorymembers || [];
            mem.forEach((x,i) => add(x.title, 12 - Math.min(i,10)*0.2, y, [m.label]));
          }catch{}
        })());
      }
      // relevance search for that year+genre
      jobs.push((async () => {
        try{
          const q = `${y} ${slug.replace(/_/g," ")} film`;
          const arr = await wpSearchTitles(q, 12);
          (arr||[]).forEach((ti,i) => add(ti, 15 - i, y, [m.label]));
        }catch{}
      })());
    }
    // theme categories if any
    const th = THEMES.find(x => x[0] === m.label);
    if (th){
      for (const cat of (th[2]||[]).slice(0,3)){
        jobs.push((async () => {
          try{
            const arr = await wpSearchTitles(`incategory:"${cat}"`, 25);
            (arr||[]).forEach((ti,i) => add(ti, 8, 0, [m.label]));
          }catch{}
        })());
      }
    }
  }
  // limit parallel somewhat
  const chunk = (arr,n) => { const o=[]; for(let i=0;i<arr.length;i+=n) o.push(arr.slice(i,i+n)); return o; };
  for (const ch of chunk(jobs, 10)) await Promise.all(ch);

  let list = Object.keys(cand);
  if (!list.length) return { themes, cards: [] };

  // pageviews for popularity
  let views = {};
  try{ views = await wpViews(list.slice(0, 80)); }catch{}
  list.forEach(ti => { cand[ti].views = views[ti] || 0; });

  // rank: year (new first) + popularity + seed score
  list.sort((a,b) => {
    const ca = cand[a], cb = cand[b];
    const ya = ca.year||0, yb = cb.year||0;
    if (yb !== ya) return yb - ya;
    if ((cb.views||0) !== (ca.views||0)) return (cb.views||0) - (ca.views||0);
    return cb.n - ca.n;
  });

  // keep notable: high views OR high seed score OR recent with any views
  const filtered = list.filter(ti => {
    const c = cand[ti];
    return (c.n >= 40) || (c.views >= 100) || (c.year >= yearNow - 5 && c.views >= 20) || (c.year >= yearNow - 2);
  });
  const top = (filtered.length >= 10 ? filtered : list).slice(0, 30);

  let cards = [];
  try{ cards = await wpFilmCards(top); }catch{ cards = []; }
  cards = (cards||[]).map(c => {
    let p = c.p || "";
    if (p.startsWith("//")) p = "https:" + p;
    if (p.startsWith("http:")) p = p.replace(/^http:/, "https:");
    const meta = cand[c.w] || {};
    const y = Number(c.y) || meta.year || 0;
    return { ...c, p, y: y ? String(y) : (c.y||""), th: meta.th || themes.slice(0,3), views: meta.views||0, score: meta.n||0, desc:"", rate:"" };
  });

  // IMDb poster + rating for every card
  await Promise.all(cards.map(async c => {
    try{
      const j = await shotsGet(`https://v2.sg.media-imdb.com/suggestion/x/${encodeURIComponent(c.t)}.json`, 8000);
      const n = v => normName(v||"").toLowerCase().replace(/[^a-z0-9\u0600-\u06ff]+/g," ").trim();
      const nt = n(c.t);
      const ds = (j?.d||[]).filter(x => /^tt/.test(x.id||"") && !/tvSeries|tvMiniSeries|tvEpisode|videoGame|podcastSeries/i.test(String(x.qid||"")));
      const yNum = Number(c.y)||0;
      const yOk = x => !yNum || !x.y || Math.abs(Number(x.y) - yNum) <= 1;
      const hit = ds.find(x => n(x.l)===nt && yOk(x)) || ds.find(x => n(x.l)===nt) || ds.find(x => yOk(x) && n(x.l).includes(nt));
      if (!hit) return;
      c.imdbId = hit.id;
      if (hit.i?.imageUrl) c.p = imdbImg(hit.i.imageUrl, 420);
      if (hit.y && !c.y) c.y = String(hit.y);
      try{
        const info = await shotsGet(`https://api.imdbapi.dev/titles/${hit.id}`, 8000);
        const ag = info?.rating?.aggregateRating || info?.rating?.aggregate_rating;
        if (ag) c.rate = Number(ag).toFixed(1);
        const votes = info?.rating?.voteCount || info?.rating?.vote_count || 0;
        c.votes = Number(votes)||0;
        if (!c.p){
          const u = info?.primaryImage?.url || info?.primary_image?.url;
          if (u) c.p = imdbImg(u, 420);
        }
      }catch{}
    }catch{}
  }));

  // Persian summary for each
  await Promise.all(cards.map(async c => {
    try{
      // 1) FA wiki via langlink title
      if (c.tf){
        const j = await shotsGet(`https://fa.wikipedia.org/w/api.php?origin=*&format=json&action=query&prop=extracts&exintro=1&explaintext=1&exsentences=4&redirects=1&titles=${encodeURIComponent(c.tf)}`, 9000);
        const pg = Object.values(j?.query?.pages||{})[0];
        const ex = (pg?.extract||"").replace(/\s+/g," ").trim();
        if (ex.length > 50){ c.desc = ex.slice(0, 360); return; }
      }
      // 2) faInfo helper
      const r = await faInfo(c.t, c.y, "movie");
      if (r?.descFa) c.desc = String(r.descFa).replace(/\s+/g," ").trim().slice(0, 360);
      if (r?.titleFa && !c.tf) c.tf = r.titleFa;
      // 3) English extract as last resort - translate not available; skip
    }catch{}
  }));

  // Prefer high quality: rating >= 6 OR many votes OR high views
  cards.sort((a,b) => {
    const ya = Number(a.y)||0, yb = Number(b.y)||0;
    if (yb !== ya) return yb - ya; // NEW → OLD
    const ra = Number(a.rate)||0, rb = Number(b.rate)||0;
    if (rb !== ra) return rb - ra;
    return (b.votes||0) - (a.votes||0) || (b.views||0) - (a.views||0);
  });

  // quality gate: if enough good films, drop weak ones
  const quality = cards.filter(c => (Number(c.rate)||0) >= 6.0 || (c.votes||0) > 20000 || (c.views||0) > 400 || (Number(c.y)||0) >= yearNow - 1);
  if (quality.length >= 8) cards = quality;

  // —— اولویت با Cinemeta و تطبیق دقیق ژانر ——
  try{
    const yearNow = new Date().getFullYear();
    const terms = (themes.length ? themes : useTerms).map(t => String(t).trim()).filter(Boolean);
    const genreEns = [];
    for (const t of terms){
      const en = CINEMETA_GENRE[t] || CINEMETA_GENRE[String(t).trim()];
      if (en && !genreEns.includes(en)) genreEns.push(en);
    }
    const cmMap = new Map();
    /* فقط کاتالوگ همان ژانر — نه جست‌وجوی آزاد مخلوط */
    if (genreEns.length){
      const lists = await Promise.all(genreEns.slice(0,5).map(g => cinemetaByGenre(g)));
      lists.forEach((list, idx) => {
        const needEn = genreEns[idx];
        (list||[]).forEach(m => {
          const card = cinemetaToCard(m);
          if (!card || !card.imdbId) return;
          card.th = Array.isArray(m.genres) ? m.genres : (card.th || []);
          if (!card.th.length) card.th = [needEn];
          if (!qualityCardFilter(card, yearNow)) return;
          if (!cardMatchesGenres(card, terms, genreEns)) return;
          const prev = cmMap.get(card.imdbId);
          if (!prev || Number(card.rate) > Number(prev.rate||0)) cmMap.set(card.imdbId, card);
        });
      });
    } else {
      /* بدون ژانر شناخته‌شده: جست‌وجوی محدود */
      const lists = await Promise.all(terms.slice(0,3).map(t => cinemetaSearch(t)));
      lists.flat().forEach(m => {
        const card = cinemetaToCard(m);
        if (!card || !qualityCardFilter(card, yearNow)) return;
        cmMap.set(card.imdbId || card.t, card);
      });
    }
    let cmCards = rankQualityCards([...cmMap.values()], yearNow);
    /* ادغام کمکی فقط اگر همان ژانر را داشته باشند */
    const byId = new Map(cmCards.map(c => [c.imdbId || c.t, c]));
    (cards||[]).forEach(c => {
      if (!c || !qualityCardFilter(c, yearNow)) return;
      if (genreEns.length && !cardMatchesGenres(c, terms, genreEns)) return;
      const k = c.imdbId || ("t:" + dupNorm(c.t));
      if (byId.has(k)){
        const base = byId.get(k);
        byId.set(k, { ...base, tf: c.tf || base.tf, desc: c.desc || base.desc, p: c.p || base.p });
      } else if (cmCards.length < 8) {
        byId.set(k, c);
      }
    });
    cards = rankQualityCards([...byId.values()], yearNow)
      .filter(c => qualityCardFilter(c, yearNow))
      .filter(c => !genreEns.length || cardMatchesGenres(c, terms, genreEns));
  }catch(e){ console.warn("cinemeta theme", e); }

  cards = (cards||[]).filter(c => c.imdbId && c.rate && Number(c.rate) >= 6.8);
  return { themes: themes.length ? themes : useTerms, cards: cards.slice(0, 14) };
}

async function wpFindFilm(m){
  const j = await wpApi(`action=query&list=search&srnamespace=0&srlimit=6&srprop=snippet&srsearch=${encodeURIComponent(`${m.title} ${m.year||""} film`)}`);
  const c = j?.query?.search || [], base = x => dupNorm(x.title.replace(/\s*\([^)]*\)\s*$/, ""));
  const hit = c.find(x => base(x) === dupNorm(m.title) && (!m.year || new RegExp(`\\(${m.year}[^)]*film\\)`).test(x.title) || (x.snippet||"").includes(m.year))) || c.find(x => base(x) === dupNorm(m.title) && /film\)/i.test(x.title));
  return hit?.title || "";
}
async function similarFor(m){
  const title = await wpFindFilm(m); if (!title) return { cards: [], basis: [] };
  const cj = await wpApi(`action=query&prop=categories&cllimit=max&clshow=!hidden&titles=${encodeURIComponent(title)}`);
  const cats = (Object.values(cj?.query?.pages || {})[0]?.categories || []).map(c => c.title.replace(/^Category:/, "")).filter(topicalCat);
  const broad = /^(Drama|Comedy|Thriller|Action|Horror|Romance|Crime|Mystery|Adventure|Fantasy|Science fiction) films$/i;
  const pick = cats.sort((a,b) => ((/^Films about/.test(b)?3:0) + b.split(" ").length - (broad.test(b)?5:0)) - ((/^Films about/.test(a)?3:0) + a.split(" ").length - (broad.test(a)?5:0))).slice(0,5);
  if (!pick.length) return { cards: [], basis: [] };
  const res = {};
  await Promise.all(pick.map(async cat => { (await wpSearchTitles(`incategory:"${cat}"`, 50)).forEach((x,i) => { if (x === title) return; const r = res[x] || (res[x] = { n:0, rank:0 }); r.n++; r.rank += i; }); }));
  const cand = Object.keys(res).filter(x => !/^List of /i.test(x)).sort((a,b) => res[b].n - res[a].n || res[a].rank - res[b].rank).slice(0,30);
  const views = await wpViews(cand);
  const top = cand.sort((a,b) => res[b].n - res[a].n || (views[b]||0) - (views[a]||0)).slice(0,12);
  const cards = (await wpFilmCards(top)).filter(c => dupNorm(c.t) !== dupNorm(m.title)).slice(0,8);
  const basis = [...new Set(pick.map(c => CAT_FA[c]).filter(Boolean))].slice(0,4);
  return { cards, basis };
}
/* ---- کارت پیشنهاد + افزودن ---- */
const sugReg = new Map(); let sugN = 0;
function sugCard(c, mode){
  const id = "sg" + (++sugN); sugReg.set(id, c);
  const dup = findDuplicate({ kind:"movie", title:c.t, titleFa:c.tf, year:c.y });
  const act = dup ? `<span class="rel-no">✓ در آرشیو (${esc(statusLabelOf(dup))})</span>` : `<button type="button" class="rel-go" data-sug-add="${id}">${mode==="strip"?"＋ افزودن":"＋ افزودن به لیست تماشا"}</button>`;
  const bg = c.p ? `style="background-image:url('${esc(c.p)}')"` : "";
  if (mode === "strip") return `<div class="sim-c"><div class="sim-p" ${bg}></div><b>${esc(c.tf || c.t)}</b><small>${esc(c.y || "")}</small>${act}</div>`;
  return `<div class="sug"><div class="sug-p" ${bg}></div><div class="sug-t"><b>${esc(c.tf || c.t)}</b><small>${esc(c.t)}${c.y ? " • " + esc(c.y) : ""}</small>${(c.th||[]).length ? `<div class="qg">${c.th.map(x => `<span>${esc(x)}</span>`).join("")}</div>` : ""}</div><div class="sug-a">${act}</div></div>`;
}
async function addEntry(e, where, defKind){
  const src = await bulkResolve(e, defKind);
  if (!src) return { st:"miss" };
  if (findDuplicate(src)) return { st:"dup", src };
  if (src.kind !== "series"){ try{ await Promise.race([enrichMovieMeta(src, { silent:true, timeout:12000 }), new Promise(r => setTimeout(r, 25000))]); }catch{} }
  try{ const r = await faInfo(src.title, src.year, src.kind); if (r){ if (r.titleFa) src.titleFa = r.titleFa; if (r.descFa) src.desc = r.descFa; } }catch{}
  if (findDuplicate(src)) return { st:"dup", src };
  return { st:"ok", rec: bulkRecord(src, where) };
}
async function addSuggested(c, btn){
  btn.disabled = true; const old = btn.textContent; btn.textContent = "در حال افزودن…";
  try{
    let r = await addEntry({ title:c.t, year:c.y, kind:"movie", relaxed:true, imdbId:c.imdbId||"", poster:c.p||"", titleFa:c.tf||"" }, "watchlist", "movie");
    if (r.st === "miss"){
      // fallback: seed from card and enrich (for امشب چی ببینم)
      const src = { kind:"movie", title:c.t, titleFa:c.tf||"", year:String(c.y||""), poster:c.p||"", genres:[], country:"", rate:"", myRate:0, desc:"", actors:"", director:"", tags:[], collection:"", autoTags:[], collectionMembers:[], imdbId:c.imdbId||"" };
      try{ await Promise.race([enrichMovieMeta(src,{silent:true,timeout:12000}), new Promise(res=>setTimeout(res,20000))]); }catch{}
      try{ const fa = await faInfo(src.title, src.year, "movie"); if (fa){ if (fa.titleFa) src.titleFa = fa.titleFa; if (fa.descFa) src.desc = fa.descFa; } }catch{}
      if (findDuplicate(src)) r = { st:"dup", src };
      else r = { st:"ok", rec: bulkRecord(src, "watchlist") };
    }
    if (r.st === "ok"){
      data.unshift(r.rec); persist(); render(); btn.textContent = "✓ اضافه شد"; toast(`«${r.rec.title}» به لیست تماشا اضافه شد ✓`);
      try{ await localizeNames(r.rec); }catch{} try{ if (prefs.autoShots !== false) await addShotsFor(r.rec); }catch{} ensureKindTags(r.rec); persist(); render();
    } else if (r.st === "dup"){ btn.textContent = "✓ قبلاً در آرشیو"; toast("این فیلم از قبل در آرشیو هست"); }
    else { btn.disabled = false; btn.textContent = old; toast("افزودن ممکن نشد؛ از «افزودن» با جست‌وجو امتحان کن"); }
  }catch(err){ console.warn(err); btn.disabled = false; btn.textContent = old; toast("افزودن ممکن نشد؛ اینترنت را بررسی کن"); }
}
document.addEventListener("click", e => { const b = e.target.closest("[data-sug-add]"); if (!b) return; const c = sugReg.get(b.dataset.sugAdd); if (c) addSuggested(c, b); });

/* ---- پیشنهاد تماشا: آرشیو / حال‌وهوا / ژانر ---- */
function pkShowTab(id){
  document.querySelectorAll("#pickModal .pk-tab").forEach(t => t.classList.toggle("on", t.dataset.pkTab === id));
  document.querySelectorAll("#pickModal .pk-pane").forEach(p => p.classList.toggle("on", p.dataset.pkPane === id));
  $("pk-status").textContent = "";
  if (id === "genre") setTimeout(() => $("pk-q")?.focus(), 100);
}
const PK_MOODS = [
  { id:"calm", label:"آرام و سبک", q:"feel-good drama comedy gentle" },
  { id:"tense", label:"پرتنش و نفس‌گیر", q:"thriller suspense intense" },
  { id:"dark", label:"تاریک و جدی", q:"dark drama psychological" },
  { id:"fun", label:"سرگرم‌کننده", q:"comedy adventure fun" },
  { id:"romance", label:"رمانتیک", q:"romance love story" },
  { id:"mind", label:"فکری و پیچیده", q:"mind-bending mystery philosophical" },
  { id:"horror", label:"ترسناک", q:"horror scary" },
  { id:"epic", label:"حماسی و باشکوه", q:"epic adventure fantasy" },
  { id:"space", label:"فضایی و علمی", q:"science fiction space" },
  { id:"crime", label:"جنایی و معمایی", q:"crime mystery detective" }
];
let pkMood = "calm";
function pkMoodChips(){
  const box = $("pk-mood-chips"); if (!box) return;
  box.innerHTML = PK_MOODS.map(m =>
    `<button type="button" data-pk-mood="${m.id}" class="${pkMood===m.id?"on":""}">${esc(m.label)}</button>`
  ).join("");
}
function archivePool(scope, kind){
  let list = data.slice();
  if (kind === "movie") list = list.filter(m => !isSeries(m));
  if (kind === "series") list = list.filter(m => isSeries(m));
  if (scope === "watchlist") list = list.filter(m => m.status === "watchlist");
  else if (scope === "watching") list = list.filter(m => m.status === "watching");
  else if (scope === "fav") list = list.filter(m => m.fav);
  else if (scope === "unseen") list = list.filter(m => m.status !== "watched");
  return list;
}
function archiveToCard(m){
  return {
    t: m.title, tf: m.titleFa || "", y: m.year || "", p: m.poster || "",
    rate: m.rate || "", desc: m.desc || "", mid: m.id,
    kind: isSeries(m) ? "series" : "movie",
    why: m.status === "watching"
      ? (isSeries(m) ? `ادامه از فصل ${m.season||1}، قسمت ${m.episode||1}` : "در حال تماشا")
      : (m.status === "watchlist" ? "در صف تماشای شما" : (m.fav ? "در فهرست محبوب‌ها" : "از آرشیو شما"))
  };
}
function renderPkCards(cards, opts={}){
  const res = $("pk-res"); if (!res) return;
  if (!cards.length){
    res.innerHTML = `<div class="cd-empty">${opts.empty || "موردی یافت نشد."}</div>`;
    return;
  }
  res.innerHTML = cards.map(c => {
    if (c.mid){
      const src = c.p ? String(c.p).replace(/^http:/,"https:") : "";
      const poster = src ? `<img src="${esc(src)}" alt="" loading="lazy" referrerpolicy="no-referrer">` : "";
      return `<div class="pk-res-card" data-open-detail="${c.mid}">
        <div class="pk-poster">${poster}<div class="pk-ph" style="${src?"display:none":""}">🎬</div></div>
        <div class="pk-body">
          <b>${esc(c.tf || c.t)}</b>
          ${c.tf && c.t && c.tf!==c.t ? `<div class="en">${esc(c.t)}</div>` : ""}
          <div class="meta">${c.y?`<span>${esc(String(c.y))}</span>`:""}${c.rate?`<span>★ ${esc(String(c.rate))}</span>`:""}<span>${c.kind==="series"?"سریال":"فیلم"}</span></div>
          ${c.why?`<div class="pk-why">${esc(c.why)}</div>`:""}
          ${c.desc?`<div class="pk-desc">${esc(c.desc)}</div>`:""}
        </div>
        <div class="pk-act"><button type="button" class="rel-go" data-open-detail="${c.mid}">مشاهده</button></div>
      </div>`;
    }
    const dup = data.some(m => dupNorm(m.title) === dupNorm(c.t) || (c.tf && m.titleFa && dupNorm(m.titleFa) === dupNorm(c.tf)));
    return pkCardHTML(c, dup);
  }).join("");
}
function suggestFromArchive(one){
  /* بدون پرسش: سریال‌های ناتمام + فیلم‌های دیده‌نشده */
  const watching = data.filter(m => m.status === "watching");
  const watchlist = data.filter(m => m.status === "watchlist");
  const unseenMovies = data.filter(m => !isSeries(m) && m.status !== "watched");
  const halfSeries = data.filter(m => isSeries(m) && m.status !== "watched" && (m.status === "watching" || (Number(m.progress)||0) > 0));
  let list = [];
  const seen = new Set();
  const push = m => { if (!m || seen.has(m.id)) return; seen.add(m.id); list.push(m); };
  watching.forEach(push);
  halfSeries.forEach(push);
  watchlist.forEach(push);
  unseenMovies.forEach(push);
  list = list.slice().sort((a,b) => {
    const w = x => x.status === "watching" ? 0 : x.status === "watchlist" ? 1 : 2;
    if (w(a) !== w(b)) return w(a) - w(b);
    return (Number(b.rate)||0) - (Number(a.rate)||0);
  });
  if (!list.length){
    $("pk-status").textContent = "مورد ناتمام یا دیده‌نشده‌ای در آرشیو نیست.";
    renderPkCards([], { empty: "سریال ناتمام یا فیلم دیده‌نشده‌ای برای پیشنهاد وجود ندارد." });
    return;
  }
  if (one){
    const pool = list.slice(0, Math.min(15, list.length));
    const m = pool[Math.floor(Math.random() * pool.length)];
    $("pk-status").textContent = "یک عنوان مناسب از آرشیو پیشنهاد شد.";
    renderPkCards([archiveToCard(m)]);
    return;
  }
  const pick = list.slice(0, 10).map(archiveToCard);
  $("pk-status").textContent = `${pick.length.toLocaleString("fa-IR")} پیشنهاد از موارد ناتمام و دیده‌نشده.`;
  renderPkCards(pick);
}
async function suggestFromMood(){
  const mood = PK_MOODS.find(m => m.id === pkMood) || PK_MOODS[0];
  const st = $("pk-status"), res = $("pk-res");
  st.textContent = "در حال آماده‌سازی پیشنهاد…";
  res.innerHTML = "";
  const yearNow = new Date().getFullYear();
  try{
    const genreMap = {
      calm: ["Drama","Romance"], tense: ["Thriller","Action"], dark: ["Thriller","Horror","Drama"],
      fun: ["Comedy","Adventure"], romance: ["Romance"], mind: ["Mystery","Science Fiction"],
      horror: ["Horror"], epic: ["Adventure","Fantasy"], space: ["Science Fiction"], crime: ["Crime","Mystery"]
    };
    const gens = genreMap[mood.id] || ["Drama"];
    const map = new Map();
    for (const g of gens){
      const list = await cinemetaByGenre(g);
      (list||[]).forEach(m => {
        const c = cinemetaToCard(m);
        if (!c) return;
        c.th = Array.isArray(m.genres) ? m.genres : [g];
        if (!qualityCardFilter(c, yearNow)) return;
        if (!cardMatchesGenres(c, [], gens)) return;
        map.set(c.imdbId || c.t, c);
      });
    }
    let cards = rankQualityCards([...map.values()], yearNow).slice(0, 12);
    if (!cards.length){
      st.textContent = "عنوان شاخصی برای این حال‌وهوا یافت نشد.";
      renderPkCards([], { empty: "مورد مناسبی در کاتالوگ یافت نشد." });
      return;
    }
    st.textContent = `پیشنهادهای منتخب برای «${mood.label}».`;
    renderPkCards(cards.map(c => ({ ...c, why: `متناسب با حال‌وهوای «${mood.label}»` })));
  }catch(e){
    console.warn(e);
    st.textContent = "دریافت پیشنهاد ممکن نشد.";
  }
}

/* ---- پنجره‌ی امشب چی ببینم ---- */
let pkSelected = [];
function pkPaintSel(){
  const bar = $("pk-sel"); if (!bar) return;
  if (!pkSelected.length){ bar.innerHTML = `<span class="hint" style="font-size:.75rem">ژانری انتخاب نشده است</span>`; return; }
  bar.innerHTML = pkSelected.map((t,i) => `<span class="pk-tag">${esc(t)}<button type="button" data-pk-rm="${i}" title="حذف">×</button></span>`).join("");
  const q = $("pk-q"); if (q) q.value = pkSelected.join(" و ");
  document.querySelectorAll("#pk-chips [data-pk-chip]").forEach(x => x.classList.toggle("on", pkSelected.includes(x.dataset.pkChip)));
}
function pkChips(){
  const box = $("pk-chips"); if (!box) return;
  const genres = ["ترسناک","درام","کمدی","اکشن","عاشقانه","علمی-تخیلی","معمایی","جنایی","هیجان‌انگیز","فانتزی","انیمیشن","جنگی","مستند","ابرقهرمانی","وسترن","بیوگرافی","ماجراجویی","خانوادگی","تاریخی","موزیکال","نوآر","بقا"];
  const moods = [
    "قتل","قاتل زنجیره‌ای","روانشناسی","جاسوسی","مافیا","زامبی","سفر در زمان","فضایی","کمدی رمانتیک","انیمه",
    ...THEMES.slice(0, 20).map(t => t[0])
  ];
  // unique moods
  const seen = new Set(genres); const moodList = [];
  moods.forEach(m => { if (!seen.has(m)){ seen.add(m); moodList.push(m); } });
  box.innerHTML =
    `<div class="pk-sec">ژانر</div>` +
    genres.map(g => `<button type="button" data-pk-chip="${esc(g)}">${esc(g)}</button>`).join("") +
    `<div class="pk-sec">موضوع</div>` +
    moodList.map(g => `<button type="button" data-pk-chip="${esc(g)}">${esc(g)}</button>`).join("");
  pkPaintSel();
}
function pkCardHTML(c, dup){
  const id = "sg" + (++sugN); sugReg.set(id, c);
  const src = c.p ? String(c.p).replace(/^http:/,"https:") : "";
  const poster = src
    ? `<img src="${esc(src)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.style.display='none';const ph=this.parentNode.querySelector('.pk-ph');if(ph)ph.style.display='grid'">`
    : "";
  const act = dup
    ? `<span class="rel-no">✓ در آرشیو</span>`
    : `<button type="button" class="rel-go" data-sug-add="${id}">افزودن به فهرست</button>`;
  const fa = (c.tf && c.tf !== c.t) ? c.tf : "";
  const titleMain = fa || c.t;
  const titleSub = fa ? c.t : (c.t || "");
  const rate = c.rate ? `<span class="pk-rate">★ ${esc(c.rate)}</span>` : "";
  const desc = c.desc ? `<div class="pk-desc">${esc(c.desc)}</div>` : "";
  return `<div class="pk-res-card">
    <div class="pk-poster">${poster}<div class="pk-ph" style="${src?"display:none":""}">🎬</div></div>
    <div class="pk-body">
      <b>${esc(titleMain)}</b>
      ${titleSub && titleSub !== titleMain ? `<div class="en">${esc(titleSub)}</div>` : ""}
      <div class="meta">${c.y ? `<span>${esc(c.y)}</span>` : ""}${rate}${(c.th||[]).slice(0,3).map(x => `<span>${esc(x)}</span>`).join("")}</div>
      ${desc}
    </div>
    <div class="pk-act">${act}</div>
  </div>`;
}
document.addEventListener("click", e => {
  const rm = e.target.closest("[data-pk-rm]");
  if (rm){
    pkSelected.splice(Number(rm.dataset.pkRm), 1);
    pkPaintSel();
    return;
  }
  const b = e.target.closest("#pk-chips [data-pk-chip]"); if (!b) return;
  const val = b.dataset.pkChip;
  const i = pkSelected.indexOf(val);
  if (i >= 0) pkSelected.splice(i, 1);
  else pkSelected.push(val);
  pkPaintSel();
  // auto search when at least one selected
  if (pkSelected.length) $("pk-go").click();
});
if ($("pk-arch-go")) $("pk-arch-go").onclick = () => suggestFromArchive(false);
if ($("pk-arch-one")) $("pk-arch-one").onclick = () => suggestFromArchive(true);
if ($("pk-mood-go")) $("pk-mood-go").onclick = () => suggestFromMood();
document.addEventListener("click", e => {
  const tab = e.target.closest("[data-pk-tab]"); if (tab){ pkShowTab(tab.dataset.pkTab); return; }
  const mood = e.target.closest("[data-pk-mood]"); if (mood){
    pkMood = mood.dataset.pkMood;
    document.querySelectorAll("#pk-mood-chips [data-pk-mood]").forEach(x => x.classList.toggle("on", x.dataset.pkMood === pkMood));
    return;
  }
});
$("pk-q").addEventListener("keydown", e => { if (e.key === "Enter"){ e.preventDefault(); $("pk-go").click(); } });
$("pk-go").onclick = async () => {
  let q = pkSelected.length ? pkSelected.join(" و ") : $("pk-q").value.trim();
  if (!q) return toast("لطفاً دست‌کم یک ژانر یا موضوع مشخص کنید");
  if (pkSelected.length) $("pk-q").value = q;
  const st = $("pk-status"), res = $("pk-res");
  res.innerHTML = ""; $("pk-go").disabled = true;
  st.textContent = "در حال جست‌وجوی آثار شاخص…";
  try{
    const r = await themeSearch(q);
    let cards = r.cards || [];
    const yearNow = new Date().getFullYear();
    cards = rankQualityCards(cards.filter(c => qualityCardFilter(c, yearNow)), yearNow);
    if (!cards.length){
      st.textContent = "عنوان شاخصی مطابق معیار یافت نشد.";
      res.innerHTML = "";
    } else {
      const withDup = cards.map(c => ({ c, dup: findDuplicate({ kind:"movie", title:c.t, titleFa:c.tf, year:c.y, imdbId:c.imdbId }) }));
      const fresh = withDup.filter(x => !x.dup);
      const older = withDup.filter(x => x.dup);
      const sorted = [...fresh, ...older].slice(0, 16);
      st.textContent = `${(r.themes||[]).join(" · ") || q} — ${sorted.length.toLocaleString("fa-IR")} عنوان منتخب`;
      res.innerHTML = sorted.map(x => pkCardHTML(x.c, x.dup)).join("");
    }
  }catch(err){
    console.warn(err);
    st.textContent = "جست‌وجو در دسترس نیست؛ اتصال شبکه را بررسی کنید.";
  }
  $("pk-go").disabled = false;
};
/* ---- فیلم‌های مشابه پایین صفحه‌ی فیلم ---- */
const simCache = new Map();
function simHTML(m, res){
  const cards = res.cards || [];
  if (!cards.length) return `<div class="sim-box"><b>🎯 فیلم‌های مشابه</b><small class="hint" style="display:block;margin-top:4px">مورد مشابهی پیدا نشد.</small></div>`;
  return `<div class="sim-box"><b>🎯 فیلم‌های مشابه</b>${res.basis?.length ? `<small class="hint" style="display:block;margin-top:2px">بر اساس: ${res.basis.map(esc).join(" · ")}</small>` : ""}<div class="sim-strip">${cards.map(c => sugCard(c, "strip")).join("")}</div></div>`;
}
function similarInit(m){ const box=$("d-similar"); if(box) box.innerHTML=""; }

/* ---------- یکنواخت‌سازی نام بازیگران و کارگردان‌ها (همه فارسی یا همه انگلیسی) ---------- */
const nameLang = () => "en"; try{ localStorage.setItem(KEY+":namelang","en"); }catch{}
let nameMap = {}; try{ nameMap = JSON.parse(localStorage.getItem(KEY+":names") || "{}") || {}; }catch{}
const saveNameMap = () => { try{ localStorage.setItem(KEY+":names", JSON.stringify(nameMap)); }catch{} };
const hasFaChars = s => /[\u0600-\u06ff]/.test(s), hasLatinChars = s => /[A-Za-z]/.test(s);
const nameKey = (n,to) => to + ":" + normName(n).toLowerCase();
const stripParen = v => String(v||"").replace(/\s*\([^)]*\)\s*$/,"").trim();
async function wikiLangTitles(host, titles, lang){
  const out = {};
  for (let i = 0; i < titles.length; i += 40){
    const chunk = titles.slice(i, i+40);
    const j = await shotsGet(`https://${host}/w/api.php?origin=*&action=query&format=json&redirects=1&prop=langlinks&lllang=${lang}&lllimit=500&titles=${encodeURIComponent(chunk.join("|"))}`, 12000);
    const q = j?.query; if (!q) continue;
    const norm = {}, red = {}, byTitle = {};
    (q.normalized||[]).forEach(x => norm[x.from] = x.to); (q.redirects||[]).forEach(x => red[x.from] = x.to);
    Object.values(q.pages||{}).forEach(p => { const l = p.langlinks?.[0]?.["*"]; if (l) byTitle[p.title] = l; });
    chunk.forEach(t => { let c = norm[t] || t; c = red[c] || c; if (byTitle[c]) out[t] = byTitle[c]; });
  }
  return out;
}
async function resolveNames(list, to){
  const need = [...new Set(list.map(x => String(x).trim()).filter(n => n && (to === "fa" ? (hasLatinChars(n) && !hasFaChars(n)) : (hasFaChars(n) && !hasLatinChars(n)))))]
    .filter(n => nameMap[nameKey(n,to)] === undefined);
  if (need.length){
    const set = (n,v) => { v = stripParen(v); if (v) nameMap[nameKey(n,to)] = v; };
    if (to === "fa"){
      const r1 = await wikiLangTitles("en.wikipedia.org", need, "fa");
      need.forEach(n => { if (r1[n]) set(n, r1[n]); });
      let miss = need.filter(n => nameMap[nameKey(n,to)] === undefined);
      if (miss.length){
        const suf = ["actor","actress","director","filmmaker","film director","screenwriter","composer","cinematographer"], cands = [];
        miss.forEach(n => suf.forEach(x => cands.push(`${n} (${x})`)));
        const r2 = await wikiLangTitles("en.wikipedia.org", cands, "fa");
        miss.forEach(n => { for (const x of suf){ const v = r2[`${n} (${x})`]; if (v){ set(n, v); break; } } });
        miss = need.filter(n => nameMap[nameKey(n,to)] === undefined);
      }
      for (const n of miss.slice(0,12)){
        const sr = await shotsGet(`https://www.wikidata.org/w/api.php?origin=*&action=wbsearchentities&format=json&language=en&type=item&limit=6&search=${encodeURIComponent(n)}`, 8000);
        const hit = (sr?.search||[]).find(x => normName(x.label||"").toLowerCase() === normName(n).toLowerCase() && /actor|actress|director|film|screenwriter|producer|composer|cinematograph|television|writer/i.test(x.description||""));
        if (!hit) continue;
        const e = await shotsGet(`https://www.wikidata.org/w/api.php?origin=*&action=wbgetentities&format=json&props=labels&languages=fa&ids=${hit.id}`, 8000);
        const fa = e?.entities?.[hit.id]?.labels?.fa?.value; if (fa) set(n, fa);
      }
    } else {
      const r1 = await wikiLangTitles("fa.wikipedia.org", need, "en");
      need.forEach(n => { if (r1[n]) set(n, r1[n]); });
    }
    saveNameMap();
  }
  const out = {}; list.forEach(n => { const v = nameMap[nameKey(String(n).trim(),to)]; if (v) out[n] = v; }); return out;
}
async function localizeNames(item, lang = nameLang()){
  const split = v => String(v||"").split(/[،,]/).map(x => x.trim()).filter(Boolean);
  const factRe = /^(✍️ نویسنده: |🎼 آهنگساز: |🎥 فیلم‌بردار: )(.*)$/u;
  const groups = { director: split(item.director), actors: split(item.actors) };
  const factNames = []; (item.facts||[]).forEach(f => { const mm = String(f).match(factRe); if (mm) factNames.push(...split(mm[2])); });
  const map = await resolveNames([...groups.director, ...groups.actors, ...factNames], lang);
  if (groups.director.length) item.director = groups.director.map(n => map[n] || n).join("، ");
  if (groups.actors.length) item.actors = groups.actors.map(n => map[n] || n).join("، ");
  if (factNames.length) item.facts = item.facts.map(f => { const mm = String(f).match(factRe); return mm ? mm[1] + split(mm[2]).map(n => map[n] || n).join("، ") : f; });
  item.namesMissing = [...groups.director, ...groups.actors].filter(n => { const v = map[n] || n; return lang === "fa" ? !hasFaChars(v) : (hasFaChars(v) || !hasLatinChars(v)); }).length;
  item.namesLang = lang;
}
/* ---------- کاور کامل و واضح در صفحه جزئیات ---------- */
function hiPosterUrl(u){
  u = String(u||"");
  if (/image\.tmdb\.org\/t\/p\/w\d+\//.test(u)) return u.replace(/\/t\/p\/w\d+\//,"/t/p/w780/");
  if (/media-amazon\.com|imdb\.com/.test(u)) return u.replace(/\._V1_[^\/]*?\.(jpg|jpeg|png)$/i,"._V1_.$1");
  if (/static\.tvmaze\.com\/.*\/(medium_portrait|medium_landscape|medium)\//.test(u)) return u.replace(/\/(medium_portrait|medium_landscape|medium)\//,"/original_untouched/");
  if (/upload\.wikimedia\.org\/.*\/thumb\//.test(u)) return u.replace(/\/(\d+)px-([^\/]+)$/,"/600px-$2");
  return u;
}
function detailCover(m){
  const dp = $("d-poster"), hero = dp.parentElement;
  hero.style.removeProperty("--pimg");
  dp.style.removeProperty("aspect-ratio"); dp.style.removeProperty("width");
  const base=imgSrc(m.poster),hi=hiPosterUrl(m.poster);
  const preferred=hi && hi!==base && /^https?:/.test(hi) ? hi : base;
  if(!preferred) return;
  const im=new Image();
  im.onload=()=>{
    if(Number(detailId)!==m.id) return;
    const u=preferred;
    const cssUrl="url("+JSON.stringify(u).slice(1,-1)+")";
    dp.style.backgroundImage=cssUrl;
    dp.querySelector(".fallback")?.remove();
    hero.style.setProperty("--pimg",cssUrl);
    const r=im.naturalWidth/im.naturalHeight;
    if(r>0){const rr=Math.min(1.9,Math.max(.55,r));dp.style.setProperty("aspect-ratio",String(rr),"important");dp.style.setProperty("width",rr>1?"min(92%,420px)":"min(54vw,230px)","important");}
  };
  im.onerror=()=>{if(preferred!==base){im.onerror=null;im.src=base;}};
  im.src=preferred;
}
/* ---------- لحظه‌شمار تابلو اعلانات ---------- */
const faDigits = v => String(v).replace(/\d/g, d => "۰۱۲۳۴۵۶۷۸۹"[d]);
function cdText(ts, dateOnly){
  const ms = Number(ts) - Date.now();
  if (ms <= 0) return dateOnly && ms > -864e5 ? "امروز" : "پخش شد";
  const s = Math.floor(ms/1000), d = Math.floor(s/86400), h = Math.floor(s%86400/3600), mi = Math.floor(s%3600/60), se = s%60, p = n => String(n).padStart(2,"0");
  return faDigits(`${d ? d + " روز و " : ""}${p(h)}:${p(mi)}:${p(se)}`);
}
setInterval(() => { document.querySelectorAll("[data-cd]").forEach(el => { el.textContent = cdText(el.dataset.cd, el.dataset.cdd); }); }, 1000);


function seriesUpdatesBoardHTML(){
  const today = new Date(); today.setHours(0,0,0,0);
  const toFa = d => d ? new Intl.DateTimeFormat("fa-IR-u-ca-persian",{year:"numeric",month:"long",day:"numeric"}).format(d) : "";
  const daysLeft = d => { const x = new Date(d); x.setHours(0,0,0,0); return Math.max(0, Math.ceil((x - today) / 864e5)); };

  /* ——— فیلم‌های مهم اکران ——— */
  let movies = (meta.upcomingMovies && Array.isArray(meta.upcomingMovies.items) ? meta.upcomingMovies.items : [])
    .filter(x => {
      if (!x || !x.date) return false;
      const d = new Date(x.date + "T12:00:00");
      return !Number.isNaN(d.getTime()) && d >= today;
    })
    .sort((a, b) => {
      /* اکران زودتر همیشه بالاتر؛ محبوبیت فقط در تاریخ برابر معیار دوم است */
      const byDate = String(a.date).localeCompare(String(b.date));
      if (byDate) return byDate;
      return (Number(b.popularity)||0) - (Number(a.popularity)||0);
    })
    .slice(0, 300);

  /* ——— فصل‌های جدید با تاریخ مشخص قسمت اول؛ همین داده در جدول پیش‌رو هم استفاده می‌شود ——— */
  const seriesNext = announcedSeasonPremieres(today);
  const filmCards = movies.map(x => {
    const d = new Date(x.date + "T12:00:00");
    const n = daysLeft(d);
    const img = x.poster
      ? `<img class="cd-cover" src="${esc(x.poster)}" alt="" loading="lazy" referrerpolicy="no-referrer">`
      : `<div class="cd-cover ph">🎬</div>`;
    return `<article class="cd-item">${img}<div class="cd-meta"><b>${esc(x.titleFa || x.title)}</b>${x.titleFa && x.title && x.titleFa !== x.title ? `<small class="en">${esc(x.title)}</small>` : ""}${x.relatedTo ? `<small>مرتبط: ${esc(x.relatedTo)}</small>` : ""}<small>${toFa(d)}</small></div><span class="cd-day">${n === 0 ? "امروز" : n === 1 ? "فردا" : n + " روز"}</span></article>`;
  }).join("");

  const serCards = seriesNext.slice(0, 300).map(({ m, d, season, rate, episode }) => {
    const n = daysLeft(d);
    const img = m.poster
      ? `<img class="cd-cover" src="${esc((typeof imgSrc === "function" ? imgSrc(m.poster) : m.poster))}" alt="" loading="lazy" referrerpolicy="no-referrer">`
      : `<div class="cd-cover ph">📺</div>`;
    return `<article class="cd-item" data-open-detail="${m.id}">${img}<div class="cd-meta"><b>${ttl(m)}</b><small>فصل ${Number(season).toLocaleString("fa-IR")} · قسمت ${Number(episode||1).toLocaleString("fa-IR")} · آغاز فصل جدید${rate ? ` · امتیاز ${rate}` : ""}</small><small>${toFa(d)}</small></div><span class="cd-day">${n === 0 ? "امروز" : n === 1 ? "فردا" : n + " روز"}</span></article>`;
  }).join("");

  const openFilm = localStorage.getItem(KEY + ":cd-film") === "1";
  const openSer = localStorage.getItem(KEY + ":cd-ser") === "1";

  return `<div class="coming-dock">
    <details class="cd-panel ${openFilm ? "is-open" : ""}" id="cd-film" ${openFilm ? "open" : ""}>
      <summary aria-expanded="${openFilm ? "true" : "false"}">
        <span class="cd-sum-main"><span class="cd-arrow">▾</span> جدول اکران آثار سینمایی</span>
        <span class="cd-sum-count">${movies.length.toLocaleString("fa-IR")}</span>
      </summary>
      <div class="cd-clip"><div class="cd-inner"><div class="cd-body">
        ${filmCards
          ? filmCards
          : `<div class="cd-empty">${tmKey()?"فعلاً عنوانی با تاریخ آینده از منابع دریافت نشد؛ فهرست را دوباره به‌روزرسانی کن.":"برای دریافت فهرست گسترده و به‌روز فیلم‌های آینده، کلید TMDB را در تنظیمات برنامه ثبت کن."}</div>`}
        <button type="button" class="btn btn-ghost btn-mini" id="cd-refresh-movies" style="margin-top:8px">به‌روزرسانی فهرست</button>
      </div></div></div>
    </details>
    <details class="cd-panel ${openSer ? "is-open" : ""}" id="cd-ser" ${openSer ? "open" : ""}>
      <summary aria-expanded="${openSer ? "true" : "false"}">
        <span class="cd-sum-main"><span class="cd-arrow">▾</span> نوبت پخش فصل‌های بعد</span>
        <span class="cd-sum-count">${seriesNext.length.toLocaleString("fa-IR")}</span>
      </summary>
      <div class="cd-clip"><div class="cd-inner"><div class="cd-body">
        ${serCards
          ? serCards
          : `<div class="cd-empty">برای پیدا کردن فصل‌های آینده، «به‌روزرسانی اطلاعات سریال‌ها» را اجرا کن. فقط تاریخ مشخص قسمت اول فصل پذیرفته می‌شود.</div>`}
        <button type="button" class="btn btn-ghost btn-mini" id="cd-refresh-series" style="margin-top:8px">به‌روزرسانی اطلاعات سریال‌های فهرست من</button>
      </div></div></div>
    </details>
  </div>`;
}
let schedWeekMap = Object.create(null), schedWeekDates = [], schedFeatureIndex = 0;
function scheduleFeatureHTML(){
  const all = schedCache;
  const dates = Object.keys(schedWeekMap).sort();
  const featureDateKey = schedDay || dates[0] || "";
  const featureItems = featureDateKey ? (schedWeekMap[featureDateKey] || []) : [];
  if (!featureItems.length) return `<section class="sc-feature sc-feature-empty"><div><span class="sc-feature-kicker">YOUR NEXT SCREENING</span><h3>هنوز نوبت بعدی مشخص نشده</h3><p>یک فیلم یا سریال به برنامه‌ات اضافه کن تا اینجا نمایش داده شود.</p></div><span class="sc-empty-mark">✦</span></section>`;
  schedFeatureIndex = ((schedFeatureIndex % featureItems.length) + featureItems.length) % featureItems.length;
  const featured = featureItems[schedFeatureIndex];
  const featuredIndex = all.indexOf(featured);
  const t0 = new Date(); t0.setHours(0,0,0,0);
  const featuredDate = new Date(featured.d);
  const featuredDays = Math.max(0, Math.round((featuredDate-t0)/864e5));
  const poster = `<div class="sc-feature-poster sposter" data-si="${featuredIndex}"></div>`;
  return `<section class="sc-feature" ${featured.mid?`data-open-detail="${featured.mid}"`:""} data-feature-index="${schedFeatureIndex}" data-feature-count="${featureItems.length}">
    <div class="sc-feature-copy"><span class="sc-feature-kicker"><i></i> NEXT IN YOUR LINEUP</span><small>نوبت بعدی تماشا</small><h3>${ttl(featured)}</h3>
      <div class="sc-feature-tags"><span>${featured.film?"فیلم سینمایی":"سریال"}</span>${featured.ep?`<span>قسمت ${Number(featured.ep).toLocaleString("fa-IR")}</span>`:""}</div>
      <div class="sc-feature-date"><b>${featuredDays===0?"امروز":featuredDays===1?"فردا":`${featuredDays.toLocaleString("fa-IR")} روز دیگر`}</b><span>${fmtFa(featuredDate)}</span></div>
      ${featureItems.length>1?`<span class="sc-feature-position">${(schedFeatureIndex+1).toLocaleString("fa-IR")} / ${featureItems.length.toLocaleString("fa-IR")}</span>`:""}
    </div>${poster}<div class="sc-feature-glow"></div>
  </section>`;
}
function scheduleAgendaHTML(){
  const fa = n => Number(n).toLocaleString("fa-IR"), t0 = new Date(); t0.setHours(0,0,0,0);
  const keys = Object.keys(schedWeekMap).sort();
  let serial = 0;
  const groups = keys.map(k => {
    const d = new Date(k + "T00:00:00"), n = Math.round((d - t0)/864e5), rows = schedWeekMap[k] || [];
    const count = rows.length;
    const items = rows.map(x => {
      const i = schedCache.indexOf(x), number = ++serial;
      const openDelay=Math.min(number-1,36)*45,closeDelay=Math.min(schedCache.length-number,36)*45;
      return `<article class="ag-row ${n<=1?"soon":""} ${x.film?"is-film":"is-series"} ${x.seasonPremiere?"is-season-premiere":""}" style="--agenda-open-delay:${openDelay}ms;--agenda-close-delay:${closeDelay}ms" ${x.mid?`data-open-detail="${x.mid}"`:""}>
        <span class="ag-number" aria-label="ردیف ${fa(number)}">${fa(number)}</span>
        <span class="sc-rail" aria-hidden="true"></span><div class="sposter" data-si="${i}"></div>
        <div class="ag-m"><div class="ag-t">${ttl(x)}</div>
          <div class="ag-b"><span class="bd ${x.film?"f":"s"}">${x.film?"فیلم سینمایی":"سریال"}</span>${x.rep?`<span class="bd">تکرارشونده</span>`:x.film?`<span class="bd">یک‌بار</span>`:""}${x.seasonPremiere?`<span class="bd season">فصل جدید · قسمت ۱</span>`:x.ep?`<span class="bd">قسمت ${fa(x.ep)}</span>`:""}</div></div>
        <div class="cd ${n<=1?"hot":""}">${n===0?"<b>امروز</b>":n===1?"<b>فردا</b>":`<b>${fa(n)}</b><small>روز دیگر</small>`}</div>
        ${x.cid?`<button class="ag-x" data-sc-del="${x.cid}" title="حذف" aria-label="حذف از برنامه">✕</button>`:""}</article>`;
    }).join("");
    return `<section class="ag-date-group"><header class="ag-date"><div><b>${n===0?"امروز":n===1?"فردا":fa(n)+" روز دیگر"}</b><span>${fmtFa(d)}</span></div><strong class="ag-date-count">${fa(count)} عنوان</strong></header><div class="ag-date-rows">${items}</div></section>`;
  }).join("");
  const total = schedCache.length;
  return groups ? `<section class="ag-board"><header class="ag-board-head"><div><span class="ag-board-kicker">CINÉVA · RELEASE SCHEDULE</span><b>جدول زمان‌بندی آثار پیش‌رو</b></div><strong class="ag-board-total"><small>مجموع برنامه‌ها</small><span>${fa(total)}</span></strong></header><div class="ag-board-groups">${groups}</div></section>`
    : `<div class="sc-empty"><div class="sc-empty-symbol">⌁</div><b>هنوز برنامه‌ای برای نمایش ثبت نشده</b><small>با افزودن یک عنوان و تعیین تاریخ دقیق، برنامه تماشایت را بساز.</small></div>`;
}
function paintSchedulePosters(scope){
  scope.querySelectorAll(".sposter[data-si]").forEach(el=>{const x=schedCache[Number(el.dataset.si)];if(x)paintPoster(el,x.pm,Number(el.dataset.si));});
}
function refreshScheduleFeature(){
  const root=document.querySelector(".sc-command");if(!root)return;
  const old=root.querySelector(".sc-feature");if(!old)return;
  old.outerHTML=scheduleFeatureHTML();
  const fresh=root.querySelector(".sc-feature");if(fresh){fresh.classList.add("sc-feature-enter");paintSchedulePosters(fresh);}
}
function positionScheduleIndicator(nav,activeKey,animate=false,originKey=""){
  if(!nav)return;
  const buttons=[...nav.querySelectorAll("[data-sday]")],
    target=buttons.find(b=>b.dataset.sday===activeKey)||buttons.find(b=>b.classList.contains("today"))||buttons[0],
    indicator=nav.querySelector(".wd-indicator");
  if(!target||!indicator)return;
  const origin=originKey?buttons.find(b=>b.dataset.sday===originKey):null;
  const nextX=target.offsetLeft,oldX=Number.parseFloat(nav.style.getPropertyValue("--sc-indicator-x"));
  const hasOld=Number.isFinite(oldX),delta=hasOld?nextX-oldX:0;
  if(nav._venomCleanupTimer){clearTimeout(nav._venomCleanupTimer);nav._venomCleanupTimer=0;}
  nav.querySelectorAll(".wd-venom-piece").forEach(el=>el.remove());
  buttons.forEach(b=>b.classList.remove("venom-origin","venom-target"));
  nav.classList.remove("is-moving");
  nav.style.setProperty("--sc-indicator-width",target.offsetWidth+"px");
  nav.style.setProperty("--sc-indicator-x",nextX+"px");
  if(!animate||!origin||origin===target||Math.abs(delta)<2)return;

  origin.classList.add("venom-origin");target.classList.add("venom-target");
  const x1=origin.offsetLeft+origin.offsetWidth/2, x2=target.offsetLeft+target.offsetWidth/2;
  const y1=origin.offsetTop+origin.offsetHeight/2, y2=target.offsetTop+target.offsetHeight/2;
  const distance=Math.abs(x2-x1), count=Math.min(9,Math.max(3,Math.ceil(distance/24)));
  const direction=x2>=x1?1:-1;
  for(let i=0;i<count;i++){
    const t=(i+1)/(count+1), wobble=Math.sin((i+1)*2.13)*7;
    const x=x1+(x2-x1)*t, y=y1+(y2-y1)*t+wobble;
    const width=Math.max(15,Math.min(34,distance/(count+0.3)*(1.08+(i%3)*.13)));
    const piece=document.createElement("i");
    piece.className="wd-venom-piece";
    piece.style.left=(x-width/2)+"px";
    piece.style.top=(y-3+(i%2?2:-1))+"px";
    piece.style.width=width+"px";
    piece.style.setProperty("--venom-delay",(i*58)+"ms");
    piece.style.setProperty("--venom-tilt",((Math.sin(i*1.7)*11)+(direction<0?-3:3))+"deg");
    nav.appendChild(piece);
  }
  nav.classList.add("is-moving");
  nav._venomCleanupTimer=window.setTimeout(()=>{
    nav.querySelectorAll(".wd-venom-piece").forEach(el=>el.remove());
    buttons.forEach(b=>b.classList.remove("venom-origin","venom-target"));
    nav.classList.remove("is-moving");nav._venomCleanupTimer=0;
  },1050);
}
function updateScheduleSelection(originKey=""){
  const root=document.querySelector(".sc-command");if(!root)return;
  const nav=root.querySelector("#sc-week-nav");
  const t0=new Date();t0.setHours(0,0,0,0);
  const activeKey=schedDay||isoL(t0);
  if(nav){const idx=Math.max(0,schedWeekDates.indexOf(activeKey));if(nav.active!==idx)nav.active=idx;}
  schedFeatureIndex=0;refreshScheduleFeature();
}
function stepScheduleFeature(step){
  const root=document.querySelector(".sc-command");if(!root)return;
  const key=schedDay||Object.keys(schedWeekMap).sort()[0];const group=key?(schedWeekMap[key]||[]):[];
  if(group.length<2)return;
  schedFeatureIndex=(schedFeatureIndex+step+group.length)%group.length;
  refreshScheduleFeature();
}
function scheduleHTML(){
  const fa = n => Number(n).toLocaleString("fa-IR"), t0 = new Date(); t0.setHours(0,0,0,0);
  const items = schedItems(t0);
  schedCache = items.map(x => ({ ...x, pm: data.find(m => m.id === x.mid) || data.find(m => m.title === x.title || (m.titleFa && m.titleFa === x.title)) || { title:x.title, poster:"" } }));
  schedWeekMap = Object.create(null); schedCache.forEach(x => (schedWeekMap[isoL(x.d)] = schedWeekMap[isoL(x.d)] || []).push(x));
  const weekOffset=(t0.getDay()+1)%7, weekStart=new Date(t0);weekStart.setDate(weekStart.getDate()-weekOffset);
  schedWeekDates=Array.from({length:7},(_,i)=>{const d=new Date(weekStart);d.setDate(d.getDate()+i);return isoL(d);});
  const weekEnd=new Date(weekStart);weekEnd.setDate(weekEnd.getDate()+7);
  const weekCount=items.filter(x=>x.d>=weekStart&&x.d<weekEnd).length;
  const todayKey=isoL(t0), activeKey=schedDay||todayKey;
  const weekNavDays = schedWeekDates.map((k,i) => {
    const d=new Date(k+"T00:00:00"),c=(schedWeekMap[k]||[]).length,j=J.toJ(d.getFullYear(),d.getMonth()+1,d.getDate());
    const names=["شنبه","یکشنبه","دوشنبه","سه‌شنبه","چهارشنبه","پنجشنبه","جمعه"];
    return { date:k, day:names[i], number:fa(j[2]), count:c };
  });
  const activeIndex=Math.max(0,schedWeekDates.indexOf(activeKey));
  const titles = [...new Set(data.filter(isSeries).flatMap(m => [m.title, m.titleFa].filter(Boolean)))];
  const filmCount = items.filter(x=>x.film).length, seriesCount = items.length-filmCount;
  return `<section class="dcard sched sc-command" style="grid-column:1/-1">
    <header class="sc-head sc-command-head"><div class="sc-title-wrap"><span class="sc-eyebrow"><i></i> CINEVA · WATCH CONTROL</span><h5>برنامه پخش</h5><p>تاریکی سالن، روشنایی خیال</p></div>
      <button class="sc-add-trigger" id="sc-toggle" type="button">${schedForm ? "✕ بستن" : `<span>＋</span> افزودن برنامه`}</button></header>
    <div class="sc-stats" aria-label="خلاصه برنامه پخش"><div><small>در صف پخش</small><b>${fa(items.length)}</b><span>عنوان</span></div><div><small>فیلم سینمایی</small><b>${fa(filmCount)}</b><span>فیلم</span></div><div><small>قسمت سریال</small><b>${fa(seriesCount)}</b><span>سریال</span></div></div>
    ${scheduleFeatureHTML()}
    <div class="sc-week-heading"><div><span class="sc-eyebrow">YOUR WEEK</span><b>نمای هفته</b></div><span class="sc-week-count">${fa(weekCount)} برنامه</span></div>
    <sinova-week-nav id="sc-week-nav" variant="04" dir="rtl" active="${activeIndex}" days="${esc(JSON.stringify(weekNavDays))}"></sinova-week-nav>
    <details class="sc-agenda-panel ${localStorage.getItem(KEY+":sc-agenda-open")==="1"?"is-open":""}" id="sc-agenda" ${localStorage.getItem(KEY+":sc-agenda-open")==="1"?"open":""}>
      <summary class="sc-agenda-heading" aria-expanded="${localStorage.getItem(KEY+":sc-agenda-open")==="1"?"true":"false"}"><b>تمام برنامه‌های پیش‌رو</b><span class="sc-agenda-count">${new Set(schedCache.filter(x=>!x.film).map(x=>x.mid||x.title)).size.toLocaleString("fa-IR")}</span></summary>
      <div class="sc-agenda-clip"><div class="sc-agenda-content">${scheduleAgendaHTML()}</div></div>
    </details>
    ${schedForm ? `<div class="sc-form"><div class="sc-form-heading"><span>＋</span><div><b>افزودن به برنامه پخش</b><small>تاریخ دقیق نمایش را ثبت کن</small></div></div>
      <div class="field"><select id="sc-type"><option value="series">📺 سریال — تاریخ ثبت‌شده فقط یک‌بار</option><option value="film">🎬 فیلم — فقط یک‌بار، با شمارش معکوس</option></select></div>
      <div class="field"><input id="sc-title" list="sc-list" placeholder="نام سریال یا فیلم"><datalist id="sc-list">${titles.map(t => `<option value="${esc(t)}">`).join("")}</datalist></div>
      <div class="field"><div id="sc-date-box"></div></div><button class="chip click on" id="sc-add">✓ ثبت در برنامه</button></div>` : ""}
  </section>`;
}
document.addEventListener("click", e => {
  if (e.target.closest("#sc-toggle")){ schedForm = !schedForm; render(); }
});
document.addEventListener("click",e=>{
  const summary=e.target.closest("details.cd-panel > summary, details.sc-agenda-panel > summary");
  if(!summary)return;
  e.preventDefault();
  const panel=summary.parentElement;
  if(panel.dataset.animating==='1')return;
  const storageKey=panel.id==='sc-agenda'?KEY+':sc-agenda-open':KEY+(panel.id==='cd-film'?':cd-film':':cd-ser');
  const save=value=>{try{localStorage.setItem(storageKey,value?'1':'0')}catch{}};
  const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const duration=reduced?0:115;
  if(!panel.open){
    panel.dataset.animating='1';
    panel.open=true;
    panel.classList.remove('is-closing');
    panel.classList.add('is-opening');
    summary.setAttribute('aria-expanded','true');
    requestAnimationFrame(()=>panel.classList.add('is-open'));
    window.setTimeout(()=>{panel.classList.remove('is-opening');panel.dataset.animating='0';save(true)},duration+20);
  }else{
    panel.dataset.animating='1';
    panel.classList.remove('is-opening','is-open');
    panel.classList.add('is-closing');
    summary.setAttribute('aria-expanded','false');
    window.setTimeout(()=>{
      panel.open=false;
      panel.classList.remove('is-closing');
      panel.dataset.animating='0';
      save(false);
    },duration);
  }
},true);

document.addEventListener("sinova-week-change", e => {
  const idx=Number(e.detail?.active);const key=schedWeekDates[idx];if(!key)return;
  const todayKey=isoL(new Date());schedDay=key===todayKey?"":key;updateScheduleSelection();
});
// Clicking anywhere except the weekly selector or its featured screening card
// returns the selector to the device's current local day.
document.addEventListener("pointerdown",e=>{
  if(e.target.closest("#sc-week-nav,.sc-feature"))return;
  if(!schedDay)return;
  schedDay="";
  updateScheduleSelection();
},true);
// Keep the default selection aligned with the device's local day at midnight,
// even if a different day had been selected manually before midnight.
let schedObservedToday=isoL(new Date());
window.setInterval(()=>{
  const today=isoL(new Date());
  if(today!==schedObservedToday){schedObservedToday=today;schedDay="";render();}
},30000);
let schedSwipeStart=null;
document.addEventListener("pointerdown",e=>{const card=e.target.closest(".sc-feature");if(!card||card.classList.contains("sc-feature-empty"))return;schedSwipeStart={x:e.clientX,y:e.clientY};},{passive:true});
document.addEventListener("pointerup",e=>{if(!schedSwipeStart)return;const dx=e.clientX-schedSwipeStart.x,dy=e.clientY-schedSwipeStart.y;schedSwipeStart=null;if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.25){window.__scSkipFeatureClick=true;window.setTimeout(()=>{window.__scSkipFeatureClick=false;},500);stepScheduleFeature(dx<0?1:-1);}}, {passive:true});
document.addEventListener("pointercancel",()=>{schedSwipeStart=null;},{passive:true});
document.addEventListener("animationend",e=>{if(e.target.classList?.contains("wd-indicator"))e.target.parentElement?.classList.remove("is-moving");},{passive:true});
async function refreshAir(manual){
 let updated=0, addedNews=[]; const today=new Date(); today.setHours(0,0,0,0);
 for(const m of data.filter(x=>x.kind==="series")){
  try{
   let show=null, hadId=!!m.tvmazeId;
   if(m.tvmazeId) show=await fetch(`https://api.tvmaze.com/shows/${m.tvmazeId}`).then(r=>r.ok?r.json():null);
   else {
    if(m.imdbId){const imdb=await fetch(`https://api.tvmaze.com/lookup/shows?imdb=${encodeURIComponent(m.imdbId)}`).then(r=>r.ok?r.json():null).catch(()=>null);if(imdb)show=imdb;}
    if(!show){const found=await fetch(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent(m.title)}`).then(r=>r.ok?r.json():[]);show=found.find(x=>normName(x.show?.name||"").toLowerCase()===normName(m.title).toLowerCase())?.show||null;}
    if(show)m.tvmazeId=show.id;
   }
   if(!show && m.tmdbId && tmKey()){
    try{
     const tmShow=await safeJsonFetch(`${TM}/tv/${m.tmdbId}?api_key=${tmKey()}&language=en-US`,10000);
     const aired=Math.max(0,Number(m.latestAiredSeason)||Number(m.season)||0);
     const futureSeasons=(tmShow?.seasons||[]).filter(x=>Number(x.season_number)>aired&&x.air_date&&new Date(x.air_date+"T12:00:00")>=today).sort((a,b)=>String(a.air_date).localeCompare(String(b.air_date)));
     for(const season of futureSeasons.slice(0,3)){
      const detail=await safeJsonFetch(`${TM}/tv/${m.tmdbId}/season/${Number(season.season_number)}?api_key=${tmKey()}&language=en-US`,10000);
      const first=(detail?.episodes||[]).find(ep=>Number(ep.episode_number)===1&&ep.air_date);
      if(first&&new Date(first.air_date+"T12:00:00")>=today){
       m.latestAiredSeason=aired;m.nextSeasonAir=first.air_date;m.nextSeasonNum=Number(season.season_number);
       m.seasonDates=Array.isArray(m.seasonDates)?m.seasonDates:[];
       const at=m.seasonDates.findIndex(x=>Number(x.season)===m.nextSeasonNum);
       if(at>=0)m.seasonDates[at].date=first.air_date;else m.seasonDates.push({season:m.nextSeasonNum,date:first.air_date});
       if(!m.poster&&tmShow.poster_path)m.poster=TMI+"w500"+tmShow.poster_path;
       m.updatedAt=Date.now();updated++;break;
      }
     }
    }catch(e){console.warn("TMDB season fallback",m.title,e);}
   }
   if(!show)continue;
   const [eps,seasons]=await Promise.all([
    fetch(`https://api.tvmaze.com/shows/${show.id}/episodes`).then(r=>r.ok?r.json():[]),
    fetch(`https://api.tvmaze.com/shows/${show.id}/seasons`).then(r=>r.ok?r.json():[]).catch(()=>[])
   ]);
   const arr=Array.isArray(eps)?eps:[], seasonRows=Array.isArray(seasons)?seasons:[], counts={},firstAirBySeason={};
   arr.forEach(ep=>{const sn=Number(ep.season||0),num=Number(ep.number||0),dt=String(ep.airdate||"");if(sn&&num)counts[sn]=Math.max(counts[sn]||0,num);if(sn&&dt&&(!firstAirBySeason[sn]||dt<firstAirBySeason[sn]))firstAirBySeason[sn]=dt;});
   const dateMap=new Map((Array.isArray(m.seasonDates)?m.seasonDates:[]).map(x=>[Number(x.season),String(x.date||"")]));
   seasonRows.forEach(row=>{const sn=Number(row.number);if(sn&&row.premiereDate)dateMap.set(sn,String(row.premiereDate));});
   Object.keys(firstAirBySeason).forEach(sn=>{const n=Number(sn);if(!dateMap.get(n))dateMap.set(n,firstAirBySeason[sn]);});
   const allSeasonNums=[...new Set([...Object.keys(counts).map(Number),...seasonRows.map(x=>Number(x.number)),...dateMap.keys()])].filter(Number.isFinite).sort((a,b)=>a-b);
   const seasonList=allSeasonNums.map(season=>({season,episodes:Number(counts[season]||0),airDate:dateMap.get(season)||firstAirBySeason[season]||""}));
   const oldSeasons=Number(m.totalSeasons||0), newSeasons=Math.max(Number(show.seasons||0),...allSeasonNums,oldSeasons);
   m.seasonCounts=seasonList.length?seasonList:m.seasonCounts||[];m.seasonDates=allSeasonNums.map(season=>({season,date:dateMap.get(season)||firstAirBySeason[season]||""}));m.totalSeasons=newSeasons;m.totalEpisodes=arr.length||m.totalEpisodes||0;
   const airedBySeason={};
   arr.forEach(ep=>{const sn=Number(ep.season||0),dt=String(ep.airdate||"");if(sn&&dt&&dt<isoL(today))airedBySeason[sn]=true;});
   const latestAired=Object.keys(airedBySeason).map(Number).reduce((max,n)=>Math.max(max,n),0)||Math.max(0,Number(m.season)||0);
   m.latestAiredSeason=latestAired;
   const next=arr.filter(ep=>ep.airdate&&new Date(ep.airdate+"T12:00:00")>=today).sort((a,b)=>String(a.airdate).localeCompare(String(b.airdate)))[0]||show._embedded?.nextepisode;
   m.nextAir=next?.airdate||"";m.nextAirName=next?.name||"";m.nextAirSeason=next?.season||0;m.nextAirEpisode=next?.number||0;
   const nextSeasonCandidates=allSeasonNums.map(sn=>({number:sn,premiereDate:dateMap.get(sn)||firstAirBySeason[sn]||""}))
     .filter(row=>Number(row.number)>latestAired&&row.premiereDate&&new Date(row.premiereDate+"T12:00:00")>=today)
     .sort((a,b)=>String(a.premiereDate).localeCompare(String(b.premiereDate)));
   const nextSeason=nextSeasonCandidates[0];
   m.nextSeasonAir=nextSeason?.premiereDate||"";m.nextSeasonNum=Number(nextSeason?.number)||0;
   const day=show.schedule?.days?.[0];if(day in EN_DAY)m.airDay=EN_DAY[day];m.updatedAt=Date.now();updated++;
  }catch{}
 }
 if(addedNews.length){meta.seriesNews=[...addedNews,...(meta.seriesNews||[])].slice(0,12);if(meta.notify&&typeof Notification!=="undefined"&&Notification.permission==="granted")addedNews.forEach(x=>{try{new Notification("CINÉVA: فصل جدید",{body:x.title+" — "+x.message});}catch{}});}
 updated+=await refreshTmdb();if(updated){persist();render();}
 meta.air=Date.now();saveMeta();if(manual)toast(updated?`اطلاعات ${updated} سریال بررسی و به‌روزرسانی شد ✓`:`اطلاعات جدیدی دریافت نشد؛ اتصال اینترنت یا عنوان‌ها را بررسی کن`);
}
document.addEventListener("click", e => {
  const seriesRefresh=e.target.closest("#cd-refresh-series");
  if(seriesRefresh){
    if(seriesRefresh.disabled)return;
    seriesRefresh.disabled=true;seriesRefresh.textContent="در حال بررسی فصل‌های آینده…";
    refreshAir(true).finally(()=>{if(document.body.contains(seriesRefresh)){seriesRefresh.disabled=false;seriesRefresh.textContent="به‌روزرسانی اطلاعات سریال‌های فهرست من";}});
    return;
  }
  const movieRefresh=e.target.closest("#cd-refresh-movies");
  if(movieRefresh){
    if(movieRefresh.disabled)return;
    movieRefresh.disabled=true;
    const oldLabel=movieRefresh.textContent;
    movieRefresh.textContent="در حال دریافت فیلم‌های آینده…";
    refreshUpcomingMovies(true).then(items=>{
      const count=Array.isArray(items)?items.length:0;
      render();
      toast(`فهرست فیلم‌های آینده بررسی شد؛ ${count.toLocaleString("fa-IR")} عنوان ثبت شد${tmKey()?" ✓":" · فهرست پایه؛ برای دریافت آنلاین کلید TMDB لازم است"}`);
    }).catch(()=>{
      movieRefresh.disabled=false;movieRefresh.textContent=oldLabel;
      toast("به‌روزرسانی فیلم‌ها انجام نشد؛ اتصال اینترنت یا کلید TMDB را بررسی کن");
    });
    return;
  }
  if (e.target.closest("#air-refresh")){ refreshAir(true); refreshUpcomingMovies(true).then(()=>render()).catch(()=>{}); return; }
  if (e.target.closest("#sc-add")){
    const t = $("sc-title").value.trim(), d = scDate.get();
    if (!t || !d) return toast("نام و تاریخ (سال، ماه، روز) را وارد کن");
    sched.push({ id:Date.now(), title:t, date:d, type:$("sc-type").value }); schedForm = false; persist(); render(); toast("به برنامهٔ پخش اضافه شد ✓"); return;
  }
  const sd = e.target.closest("[data-sc-del]");
  if (sd){ e.stopPropagation(); sched = sched.filter(x => x.id !== Number(sd.dataset.scDel)); persist(); render(); return; }
  if(window.__scSkipFeatureClick && e.target.closest(".sc-feature")){window.__scSkipFeatureClick=false;e.preventDefault();e.stopPropagation();return;}
  const o = e.target.closest("[data-open-detail]"); if (o) {
    if (window.__collMode==="view" && window.__collKey){
      window.__detailReturnArch = window.__collKey;
      const k = window.__collKey;
      navPush("arch-view", () => openCollectionView(k));
    }
    openDetail(Number(o.dataset.openDetail));
  }
});

/* ---------- بکاپ ---------- */
function backupBanner(){
  if (bkOk()) return "";
  return `<div class="dcard warn" style="grid-column:1/-1"><h5>⚠ اطلاعاتت بکاپ بیرونی ندارد!</h5>
    <div class="empty-hint">${meta.file ? `آخرین بکاپ فایل: ${Math.floor((Date.now()-meta.file)/864e5)} روز پیش • ${meta.sinceFile||0} تغییر از آن موقع` : "هنوز هیچ بکاپ فایلی نگرفته‌ای. اگر اطلاعات مرورگر پاک شود، همه‌چیز از بین می‌رود."}</div>
    <div class="actions"><button class="btn btn-primary" data-open-settings>🛡 همین الان بکاپ بگیر</button></div></div>`;
}
function paintSetAppearance(){
  const dark = !document.body.classList.contains("light");
  if ($("theme-dark")) $("theme-dark").classList.toggle("on", dark);
  if ($("theme-light")) $("theme-light").classList.toggle("on", !dark);
  const host = $("set-density");
  if (host){
    const html = densitySwitchHTML();
    host.outerHTML = html.replace('class="density-switch"', 'id="set-density" class="density-switch"');
  }
  if ($("op-reduce-motion")) $("op-reduce-motion").checked = !!prefs.reduceMotion;
}
async function fillSettings(){
  const snaps = await snapList();
  $("bk-box").classList.toggle("warn", !bkOk());
  $("bk-box").innerHTML = `<b>${bkOk() ? "✓ بکاپ بیرونی به‌روز است" : "⚠ بکاپ بیرونی ندارید یا قدیمی شده"}</b><br>
    آخرین بکاپ فایل/پوشه: ${meta.file ? new Date(meta.file).toLocaleString("fa-IR") : "هرگز"} • تغییر بعد از آن: ${meta.sinceFile||0}<br>
    ${data.length} مورد در آرشیو است. داخل مرورگر حداکثر ۱۰ نسخه چرخشی نگه داشته می‌شود. برای امنیت واقعی پوشه بکاپ یا ارسال به تلگرام/درایو را روشن کن.`;
  if ($("bk-folder-box")) $("bk-folder-box").innerHTML = folderBackupStatusHTML();
  try{ if ($("bk-box")) $("bk-box").innerHTML = ""; }catch{}
  $("cl-token").value = cloud.token || ""; if($("tm-key")) $("tm-key").value = tmKey(); if($("omdb-key")) $("omdb-key").value = omdbKey(); if($("trakt-key")) $("trakt-key").value = traktKey(); if($("fanart-key")) $("fanart-key").value = fanartKey();
  try{
    const c = tgCfg();
    if ($("tg-on")) $("tg-on").checked = !!c.on;
    if ($("tg-token")) $("tg-token").value = c.token;
    if ($("tg-chat")) $("tg-chat").value = c.chat;
    if ($("tg-status")) $("tg-status").textContent = tgStatusText() + (meta.tgLastErr ? " · " + meta.tgLastErr : "");
    bindTgSettings();
/* v157: accordion events are managed once by the dedicated controller. */
  }catch{}
  if (window.fillGd) window.fillGd();
  if (window.fillOpts) window.fillOpts();
  try{ paintAlertSettings(); }catch{}
  $("cl-status").textContent = !cloud.token ? "متصل نیست." : meta.cloudErr ? "⚠ " + meta.cloudErr : meta.cloud ? "✓ آخرین بکاپ ابری: " + new Date(meta.cloud).toLocaleString("fa-IR") : "در انتظار اولین بکاپ...";
  try{ paintSetAppearance(); }catch{}
  $("snap-list").innerHTML = snaps.length ? snaps.slice(0,BK_SLOTS).map(x => `<div class="srow"><span>${new Date(x.t).toLocaleString("fa-IR")}</span><span>${x.n} مورد • ${esc(x.label)}${x.slot!=null?` • اسلات ${x.slot}`:""}</span>
    <button type="button" class="btn btn-ghost btn-mini" data-snap="${x.t}">بازگردانی</button></div>`).join("") : `<small class="hint">هنوز نسخه‌ای ساخته نشده.</small>`;
}
let v67SettingsScrollY=0,v67SettingsLocked=false;
function v67SyncSettingsLock(){
 /* V109: عمداً هیچ قفل یا تغییری روی اسکرول و استایل بدنهٔ سایت اعمال نمی‌شود. */
}
const v67SettingsObserver=new MutationObserver(v67SyncSettingsLock);
v67SettingsObserver.observe($("setPanel"),{attributes:true,attributeFilter:["class"]});
/* V111: پنل تنظیمات مستقل از لایهٔ مودال و بدون دستکاری پس‌زمینهٔ صفحه */
const v111SettingsPanel=$("setPanel");
const v111SettingsBox=v111SettingsPanel?.querySelector(".set-box");
function v111PlaceSettingsPanel(){
  if(!v111SettingsPanel||!v111SettingsBox)return;
  const header=document.querySelector("header");
  const headerBottom=header?Math.ceil(header.getBoundingClientRect().bottom):0;
  /* 1.0.1: same dimmed, blurred backdrop as the primary Add dialog. */
  v111SettingsPanel.style.setProperty("background","rgba(2,7,10,.66)","important");
  v111SettingsPanel.style.setProperty("background-color","rgba(2,7,10,.66)","important");
  v111SettingsPanel.style.setProperty("background-image","none","important");
  v111SettingsPanel.style.setProperty("backdrop-filter","blur(10px) saturate(115%)","important");
  v111SettingsPanel.style.setProperty("-webkit-backdrop-filter","blur(10px) saturate(115%)","important");
  v111SettingsPanel.style.setProperty("filter","none","important");
  v111SettingsPanel.style.setProperty("box-shadow","none","important");
  v111SettingsPanel.style.setProperty("pointer-events","none","important");
  v111SettingsBox.style.setProperty("left","8px","important");
  v111SettingsBox.style.setProperty("right","auto","important");
  v111SettingsBox.style.setProperty("top",Math.max(8,headerBottom+8)+"px","important");
  v111SettingsBox.style.setProperty("width","min(340px, calc(100vw - 18px))","important");
  v111SettingsBox.style.setProperty("max-width","340px","important");
  v111SettingsBox.style.setProperty("max-height","84vh","important");
  v111SettingsBox.style.setProperty("overflow-y","auto","important");
  v111SettingsBox.style.setProperty("pointer-events","auto","important");
  const settingsSections=[...v111SettingsPanel.querySelectorAll("details.set-sec")];
  settingsSections.forEach((section,index)=>{
    section.style.setProperty("--v114-delay",(0.08+index*0.11)+"s");
    section.style.setProperty("--v114-icon-delay",(0.13+index*0.11)+"s");
    /* v157: no per-open duplicate toggle listener here. */
  });
}
function v111OpenSettings(){
  if(!v111SettingsPanel)return;
  /* هر بار ورود به تنظیمات، تمام آکاردئون‌ها از نو بسته می‌شوند. */
  v111SettingsPanel.querySelectorAll("details").forEach(section=>{section.open=false;});
  v111PlaceSettingsPanel();
  v111SettingsPanel.classList.add("open","v114-settings-opening");
  $("settingsBtn")?.classList.add("v114-settings-active");
  window.clearTimeout(v111SettingsPanel._v114EntranceTimer);
  const entranceSections=v111SettingsPanel.querySelectorAll("details.set-sec").length;
  const entranceDuration=900+entranceSections*120;
  v111SettingsPanel._v114EntranceTimer=window.setTimeout(()=>v111SettingsPanel.classList.remove("v114-settings-opening"),entranceDuration);
  v67SyncSettingsLock();
  fillSettings();
  requestAnimationFrame(v111PlaceSettingsPanel);
}
const openSettings = v111OpenSettings;
$("settingsBtn").onclick = () => {
  /* v152: کلیک دوباره روی آیکون تنظیمات، پنل باز را نمی‌بندد. */
  if(!v111SettingsPanel.classList.contains("open")) v111OpenSettings();
};
window.addEventListener("resize",()=>{if(v111SettingsPanel?.classList.contains("open"))v111PlaceSettingsPanel();},{passive:true});
/* Sticky header keeps the fixed settings panel anchored during scroll; resize is sufficient. */
/* v156: outside-close logic is centralized in the final settings controller. */

document.addEventListener("keydown",e=>{if(e.key==="Escape"&&v111SettingsPanel?.classList.contains("open")){if(window.__cinevaUniversalModalLock?.closeLayer)window.__cinevaUniversalModalLock.closeLayer("settings");else{v111SettingsPanel.classList.remove("open","v114-settings-opening");$("settingsBtn")?.classList.remove("v114-settings-active");v67SyncSettingsLock();}}});

document.addEventListener("click", async e => {
  if (e.target.closest("[data-open-settings]")){ openSettings(); return; }
  const sn = e.target.closest("[data-snap]"); if (!sn) return;
  const x = (await snapList()).find(r => String(r.t) === sn.dataset.snap);
  if (x && confirm("به این نسخه برگردیم؟ (وضعیت فعلی هم قبلش ذخیره می‌شود)")){ await applyPack(JSON.parse(x.json)); toast("بازگردانی شد ✓"); openSettings(); }
});

/* ---------- بکاپ ابری (GitHub Gist) ---------- */
const CF = "cinema-backup.json";
const saveCloud = () => { try{ localStorage.setItem(KEY+":cloud", JSON.stringify(cloud)); }catch{} };
const GH = (path, opt = {}) => fetch("https://api.github.com" + path, { ...opt, headers:{ Accept:"application/vnd.github+json", Authorization:"Bearer " + cloud.token, ...(opt.body ? { "Content-Type":"application/json" } : {}) } });
async function cloudPush(){
  if (!cloud.token || cloudBusy) return; cloudBusy = true;
  try{
    const content = JSON.stringify(pack(false));
    const r = cloud.gist
      ? await GH("/gists/" + cloud.gist, { method:"PATCH", body:JSON.stringify({ files:{ [CF]:{ content } } }) })
      : await GH("/gists", { method:"POST", body:JSON.stringify({ description:"cinema backup (auto)", public:false, files:{ [CF]:{ content } } }) });
    if (!r.ok) throw new Error(r.status === 401 ? "توکن نامعتبر است" : "خطای GitHub " + r.status);
    cloud.gist = (await r.json()).id; saveCloud(); meta.cloud = Date.now(); delete meta.cloudErr;
  }catch(e){ meta.cloudErr = String(e.message || "اینترنت قطع است").slice(0,80); }
  cloudBusy = false; saveMeta(); paintBackupDot();
  if ($("setPanel").classList.contains("open")) fillSettings();
}
async function cloudRestore(){
  try{
    const j = await (await GH("/gists/" + cloud.gist)).json(), f = j.files[CF];
    restoreText(f.truncated ? await (await fetch(f.raw_url)).text() : f.content);
  }catch{ toast("بازیابی از ابر ممکن نشد"); }
}
$("cl-connect").onclick = async () => {
  const t = $("cl-token").value.trim(); if (!t) return toast("توکن را وارد کن");
  cloud = { token:t };
  try{
    const r = await GH("/gists?per_page=100"); if (!r.ok) throw 0;
    const f = (await r.json()).find(g => g.files && g.files[CF]);
    if (f){ cloud.gist = f.id; saveCloud();
      if (confirm("یک بکاپ ابری قبلی پیدا شد. اول از آن بازیابی کنم؟\n\nتأیید = بازیابی\nانصراف = از این به بعد جایگزینش شود")){ await cloudRestore(); return fillSettings(); } }
    saveCloud(); await cloudPush(); toast(meta.cloudErr ? "⚠ " + meta.cloudErr : "بکاپ ابری فعال شد ✓");
  }catch{ cloud = {}; toast("اتصال ناموفق — توکن یا اینترنت را بررسی کن"); }
  fillSettings();
};
$("cl-restore").onclick = () => cloud.gist ? cloudRestore() : toast("هنوز بکاپ ابری ساخته نشده");
$("cl-off").onclick = () => { cloud = {}; saveCloud(); fillSettings(); toast("قطع شد (فایل روی GitHub می‌ماند)"); };
window.addEventListener("online", () => { if (cloud.token && meta.cloudErr) cloudPush(); });

/* ---------- ذخیره در حساب گوگل (Google Drive، پوشه‌ی مخفی برنامه) ---------- */
let gd = {}; try{ gd = JSON.parse(localStorage.getItem(KEY+":gd") || "{}") || {}; }catch{}
const saveGd = () => { try{ localStorage.setItem(KEY+":gd", JSON.stringify(gd)); }catch{} };
let gdBusy = false, gdTimer = null;
const GD_FILE = "cinema-backup.json";
function gdLoadLib(){
  return new Promise((res, rej) => {
    if (window.google?.accounts?.oauth2) return res();
    const sc = document.createElement("script"); sc.src = "https://accounts.google.com/gsi/client"; sc.onload = res; sc.onerror = () => rej(new Error("بارگذاری کتابخانه‌ی گوگل ممکن نشد"));
    document.head.appendChild(sc);
  });
}
async function gdToken(interactive){
  if (gd.token && gd.exp > Date.now() + 60000) return gd.token;
  if (!gd.clientId) throw new Error("Client ID وارد نشده");
  await gdLoadLib();
  return new Promise((res, rej) => {
    const tc = google.accounts.oauth2.initTokenClient({
      client_id: gd.clientId, scope: "https://www.googleapis.com/auth/drive.appdata",
      callback: r => { if (r.error) return rej(new Error(r.error === "access_denied" ? "دسترسی داده نشد" : "نیاز به اتصال دوباره")); gd.token = r.access_token; gd.exp = Date.now() + Number(r.expires_in||3600)*1000; saveGd(); res(gd.token); },
      error_callback: e => rej(new Error(e?.type === "popup_closed" ? "پنجره‌ی گوگل بسته شد" : "نیاز به اتصال دوباره"))
    });
    tc.requestAccessToken({ prompt: interactive ? "" : "none" });
  });
}
const GDF = (path, opt, token) => fetch("https://www.googleapis.com" + path, { ...opt, headers:{ Authorization:"Bearer " + token, ...((opt && opt.headers) || {}) } });
async function gdFind(token){
  const r = await GDF(`/drive/v3/files?spaces=appDataFolder&q=${encodeURIComponent(`name='${GD_FILE}'`)}&fields=files(id,modifiedTime)`, {}, token);
  if (!r.ok) throw new Error("خطای Drive " + r.status);
  return (await r.json()).files?.[0] || null;
}
async function gdPush(interactive = false){
  if (!gd.clientId || gdBusy) return; gdBusy = true;
  try{
    const token = await gdToken(interactive), content = JSON.stringify(pack(false));
    let id = gd.fileId; if (!id){ const f = await gdFind(token); id = f?.id; }
    const bd = "cinema" + Date.now();
    const body = `--${bd}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify(id ? {} : { name:GD_FILE, parents:["appDataFolder"] })}\r\n--${bd}\r\nContent-Type: application/json\r\n\r\n${content}\r\n--${bd}--`;
    const r = await GDF(id ? `/upload/drive/v3/files/${id}?uploadType=multipart` : `/upload/drive/v3/files?uploadType=multipart`, { method: id ? "PATCH" : "POST", headers:{ "Content-Type":`multipart/related; boundary=${bd}` }, body }, token);
    if (!r.ok){ if (r.status === 404) gd.fileId = ""; if (r.status === 401) gd.token = ""; throw new Error(r.status === 401 ? "نیاز به اتصال دوباره" : "خطای Drive " + r.status); }
    gd.fileId = (await r.json()).id; gd.last = Date.now(); delete gd.err; saveGd();
  }catch(e){ gd.err = String(e.message || "اینترنت قطع است").slice(0,80); saveGd(); }
  gdBusy = false; if ($("setPanel").classList.contains("open")) fillSettings();
}
async function gdRestore(){
  try{
    const token = await gdToken(true), f = gd.fileId ? { id:gd.fileId } : await gdFind(token);
    if (!f) return toast("بکاپی روی Google Drive پیدا نشد");
    gd.fileId = f.id; saveGd();
    const r = await GDF(`/drive/v3/files/${f.id}?alt=media`, {}, token); if (!r.ok) throw 0;
    restoreText(await r.text());
  }catch(e){ toast("بازیابی از Google Drive ممکن نشد" + (e && e.message ? " — " + e.message : "")); }
}
window.gdSchedule = () => { if (!gd.clientId) return; clearTimeout(gdTimer); gdTimer = setTimeout(() => gdPush(false), 8000); };
window.fillGd = () => {
  $("gd-client").value = gd.clientId || "";
  $("gd-status").textContent = !gd.clientId ? "متصل نیست." : gd.err ? "⚠ " + gd.err : gd.last ? "✓ آخرین ذخیره در Google Drive: " + new Date(gd.last).toLocaleString("fa-IR") : "در انتظار اولین ذخیره...";
};
$("gd-connect").onclick = async () => {
  const id = $("gd-client").value.trim(); if (!id) return toast("Client ID را وارد کن");
  if (location.protocol === "file:") return toast("گوگل روی فایل محلی کار نمی‌کند؛ برنامه باید از آدرس https یا localhost باز شود");
  gd = { clientId:id }; saveGd();
  try{
    const token = await gdToken(true), f = await gdFind(token);
    if (f){ gd.fileId = f.id; saveGd();
      if (confirm("یک بکاپ قبلی روی Google Drive پیدا شد. اول از آن بازیابی کنم؟\n\nتأیید = بازیابی\nانصراف = از این به بعد جایگزینش شود")){ await gdRestore(); return fillSettings(); } }
    await gdPush(true); toast(gd.err ? "⚠ " + gd.err : "ذخیره در Google Drive فعال شد ✓");
  }catch(e){ gd = {}; saveGd(); toast("اتصال ناموفق: " + (e.message || "")); }
  fillSettings();
};
$("gd-restore").onclick = () => gd.clientId ? gdRestore() : toast("اول به گوگل وصل شو");
$("gd-off").onclick = () => { gd = {}; saveGd(); fillSettings(); toast("قطع شد (فایل روی Drive می‌ماند)"); };
window.addEventListener("online", () => { if (gd.clientId && gd.err) gdPush(false); });

/* درخواست‌های شبکه با سقف زمان: هیچ مرحله‌ای نباید افزودن فیلم را برای همیشه متوقف کند. */
async function fetchWithTimeout(url, options={}, timeoutMs=9000){
 const controller=new AbortController(); const timer=setTimeout(()=>controller.abort(),timeoutMs);
 try{const response=await fetch(url,{...options,signal:controller.signal});return response;}finally{clearTimeout(timer);}
}
async function safeJsonFetch(url, timeoutMs=9000){try{const r=await fetchWithTimeout(url,{},timeoutMs);return r.ok?await r.json():null;}catch{return null;}}
/* ---------- TMDB: فیلم و سریال با نام و توضیحات فارسی ---------- */
const traktKey = () => localStorage.getItem(KEY+":trakt") || "";
const fanartKey = () => localStorage.getItem(KEY+":fanart") || "";
$("tm-key") && ($("tm-key").onchange = e => { localStorage.setItem(KEY+":tmdb", e.target.value.trim()); toast("کلید TMDB ذخیره شد"); });
$("omdb-key") && ($("omdb-key").onchange = e => { localStorage.setItem(KEY+":omdb", e.target.value.trim()); toast("کلید OMDb ذخیره شد"); });
$("trakt-key") && ($("trakt-key").onchange = e => { localStorage.setItem(KEY+":trakt", e.target.value.trim()); toast("کلید Trakt ذخیره شد"); });
$("fanart-key") && ($("fanart-key").onchange = e => { localStorage.setItem(KEY+":fanart", e.target.value.trim()); toast("کلید Fanart ذخیره شد"); });
function bindTgSettings(){
  const on = $("tg-on"), tok = $("tg-token"), chat = $("tg-chat"), btn = $("tg-send-now");
  if (on && !on.dataset.bound){
    on.dataset.bound = "1";
    on.addEventListener("change", () => { saveTgCfg({ on: on.checked }); });
  }
  if (tok && !tok.dataset.bound){
    tok.dataset.bound = "1";
    const save = () => saveTgCfg({ token: tok.value.trim() });
    tok.addEventListener("change", save);
    tok.addEventListener("blur", save);
    tok.addEventListener("input", () => { clearTimeout(tok._t); tok._t = setTimeout(save, 400); });
  }
  if (chat && !chat.dataset.bound){
    chat.dataset.bound = "1";
    const save = () => saveTgCfg({ chat: chat.value.trim() });
    chat.addEventListener("change", save);
    chat.addEventListener("blur", save);
    chat.addEventListener("input", () => { clearTimeout(chat._t); chat._t = setTimeout(save, 400); });
  }
  if (btn && !btn.dataset.bound){
    btn.dataset.bound = "1";
    btn.addEventListener("click", async () => {
      saveTgCfg({
        on: $("tg-on") ? $("tg-on").checked : true,
        token: $("tg-token") ? $("tg-token").value.trim() : "",
        chat: $("tg-chat") ? $("tg-chat").value.trim() : ""
      });
      await telegramBackupSend("manual");
    });
  }
}
bindTgSettings();
const TM = "https://api.themoviedb.org/3", TMI = "https://image.tmdb.org/t/p/";
const TM_G = {28:"اکشن",12:"ماجراجویی",16:"انیمیشن",35:"کمدی",80:"جنایی",99:"مستند",18:"درام",10751:"خانوادگی",14:"فانتزی",36:"تاریخی",27:"ترسناک",10402:"موزیکال",9648:"معمایی",10749:"عاشقانه",878:"علمی-تخیلی",53:"هیجان‌انگیز",10752:"جنگی",37:"وسترن",10759:"اکشن",10765:"علمی-تخیلی",10768:"جنگی"};
// جستجوی TMDB کلیددار حذف شد؛ جستجوی رایگان جایگزین آن شده.

document.addEventListener("click", async e => {
  const r = e.target.closest("[data-tm]"); if (!r) return;
  const [type, id] = r.dataset.tm.split(":"), k = tmKey(); toast("در حال گرفتن اطلاعات...");
  try{
    const [en, fa] = await Promise.all([fetch(`${TM}/${type}/${id}?api_key=${k}&language=en-US&append_to_response=credits`).then(x => x.json()), fetch(`${TM}/${type}/${id}?api_key=${k}&language=fa-IR`).then(x => x.json())]);
    const cast = (en.credits && en.credits.cast || []).slice(0,10);
    cast.forEach(c => { const kk = normName(c.name); if (!photos[kk] && c.profile_path) photos[kk] = TMI + "w185" + c.profile_path; });
    try{ localStorage.setItem(KEY+":photos", JSON.stringify(photos)); }catch{}
    const dirs = type === "tv" ? (en.created_by || []).map(x => x.name) : (en.credits.crew || []).filter(x => x.job === "Director").map(x => x.name);
    const ne = en.next_episode_to_air, tEn = en.title || en.name, tFa = fa.title || fa.name, pc = en.production_countries && en.production_countries[0];
    openTarget({
      kind: type === "tv" ? "series" : "movie", title:tEn, titleFa: (tFa && isFa(tFa) && tFa !== tEn) ? tFa : "",
      year: yearFrom((en.release_date || en.first_air_date || "").slice(0,4)),
      genres: [...new Set((en.genres || []).map(g => TM_G[g.id]).filter(g => g && GENRES.includes(g)))],
      country: countryFrom([(pc && pc.iso_3166_1) || (en.origin_country && en.origin_country[0]), pc && pc.name]),
      rate: en.vote_average ? en.vote_average.toFixed(1) : "", myRate:0, poster: en.poster_path ? TMI + "w500" + en.poster_path : "",
      desc: fa.overview || en.overview || "", director: dirs.join("، "), actors: cast.map(c => c.name).join("، "),
      runtime: en.runtime || (en.episode_run_time && en.episode_run_time[0]) || 0,
      tags:[], collection:"", quote:"", note:"", withWhom:"", date:"",
      totalSeasons: type === "tv" ? (en.number_of_seasons || 0) : 0, tmdbId: type === "tv" ? Number(id) : 0,
      airDay: ne ? new Date(ne.air_date + "T12:00:00").getDay() : null, nextAir: ne ? ne.air_date : ""
    });
  }catch{ toast("اتصال برقرار نشد — کلید یا اینترنت را بررسی کن"); }
});
async function refreshTmdb(){
  const k = tmKey(); if (!k) return 0; let n = 0;
  for (const m of data.filter(x => x.tmdbId && x.status !== "watched")){
    try{ const j = await (await fetch(`${TM}/tv/${m.tmdbId}?api_key=${k}`)).json(), ne = j.next_episode_to_air;
      m.nextAir = ne ? ne.air_date : ""; if (ne) m.airDay = new Date(ne.air_date + "T12:00:00").getDay(); n++; }catch{}
  }
  return n;
}

/* ---------- علاقه‌مندی، تماشای مجدد ---------- */
document.addEventListener("click", e => {
  const f = e.target.closest("[data-fav]");
  if (f){ const m = data.find(x => x.id === Number(f.dataset.fav)); if (m){ m.fav = !m.fav; persist(); render(); } return; }
});
$("d-fav").onclick = () => {
  const m=data.find(x=>x.id===Number(detailId));if(!m)return;
  m.fav=!m.fav;persist();render();openDetail(m.id);
  if(m.fav){const heart=$("d-fav");heart.classList.remove("heart-pulse");void heart.offsetWidth;heart.classList.add("heart-pulse");heart.addEventListener("animationend",()=>heart.classList.remove("heart-pulse"),{once:true});}
};


function runtimeIsValid(v){ const n=Number(v); return Number.isFinite(n) && n>=1 && n<=1000; }
function detectIssues(m){
  if (!m) return [];
  const out = [];
  const has = v => Array.isArray(v) ? v.length > 0 : !!(v != null && String(v).trim());
  const soft = (k, label) => { out.push({ k, label, soft:true }); };
  const hard = (k, label) => { out.push({ k, label, soft:false }); };
  const placeholder = v => !has(v) || /^(?:n\/?a|unknown|not available|tbd|—|-|\?+|نامشخص|بدون اطلاعات)$/i.test(String(v||'').trim());
  if (placeholder(m.title)) hard("title", "عنوان اصلی ندارد");
  if (placeholder(m.poster)) hard("poster", "پوستر معتبر ندارد");
  const year = Number(String(m.year||'').match(/\d{4}/)?.[0]||0);
  if (!year || year < 1888 || year > new Date().getFullYear()+2) hard("year", "سال انتشار معتبر ندارد");
  const rate = Number(String(m.rate||'').replace(',', '.'));
  if (!Number.isFinite(rate) || rate <= 0 || rate > 10) hard("rate", "امتیاز جهانی معتبر ندارد");
  else if (!has(m.rateSource)) hard("rateSource", "منبع امتیاز جهانی تأیید نشده");
  if (!has(m.genres)) hard("genres", "ژانر ندارد");
  if (placeholder(m.desc)) hard("desc", "توضیحات ندارد");
  else if (!hasFaChars(String(m.desc)) || String(m.desc).trim().length < 35) hard("descFa", "توضیح فارسی معتبر/کافی ندارد");
  if (placeholder(m.director)) hard("director", "کارگردان معتبر ندارد");
  if (placeholder(m.actors)) hard("actors", "بازیگران معتبر ندارد");
  if (placeholder(m.country)) hard("country", "کشور تولید مشخص نیست");
  const faTitle = String(m.titleFa||'').trim();
  const faOk = /[\u0600-\u06ff]/.test(faTitle) && normName(faTitle)!==normName(m.title||'') && !/^(?:unknown|n\/a|نامشخص|بدون نام|عنوان نامشخص)$/i.test(faTitle);
  if (!faOk) hard("titleFa", "نام فارسی دقیق ندارد");
  if (!has(m.imdbId) && !has(m.tmdbId) && !has(m.tvmazeId)) hard("id", "شناسه معتبر ندارد");
  if (!(m.shots||[]).length && !m.shotsEdited) hard("shots", "تصاویر صحنه ندارد");
  // مدت زمان نامعتبر عمداً در فهرست ناقص‌ها نمایش داده نمی‌شود؛ در بروزرسانی کلی اصلاح می‌شود.
  // تاریخ انتشار: برای فیلم سخت‌گیرانه؛ برای سریال نرم (چون تاریخ فصل‌ها جداست)
  if (!has(m.releaseDate)){
    if (isSeries(m)) soft("releaseDate", "تاریخ انتشار دقیق ثبت نشده");
    else hard("releaseDate", "تاریخ انتشار دقیق ثبت نشده");
  }
  if (isSeries(m)){
    if (!Number(m.totalSeasons) || Number(m.totalSeasons)<=0) hard("seasons", "تعداد فصل مشخص نیست");
    if (!Number(m.totalEpisodes) || Number(m.totalEpisodes)<=0) hard("episodes", "تعداد قسمت مشخص نیست");
  }
  const need = isSeries(m) ? "سریال" : "فیلم";
  if (!(m.tags||[]).includes(need)) hard("tag", "برچسب نوع عنوان ندارد");
  return out;
}
function hasHardIssues(m){  return detectIssues(m).some(x => !x.soft);
}
function incompleteList(){  // Optional/soft fields (e.g. precise release date) must not keep an otherwise complete title in this list.
  return data.filter(m => hasHardIssues(m))
    .map(m => ({ m, issues: detectIssues(m) }))    .sort((a,b) => b.issues.filter(x=>!x.soft).length - a.issues.filter(x=>!x.soft).length || b.issues.length - a.issues.length);
}
function issuesPanelHTML(list){  if (!list.length){
    return `<div class="iss-empty">همهٔ عنوان‌ها از نظر اطلاعات اصلی کامل به‌نظر می‌رسند.<br><small>با افزودن فیلم جدید، موارد ناقص دوباره اینجا می‌آیند.</small></div>`;
  }  const dens = (typeof densityOf === "function") ? densityOf() : "cozy";
  const compactLike = dens === "compact" || dens === "micro";
  const listLike = dens === "list";  return list.map(({m, issues}) => {
    const hard = issues.filter(x => !x.soft);
    const softs = issues.filter(x => x.soft);    const name = ttl(m);
    const kindLabel = isSeries(m) ? "سریال" : "فیلم";
    // حالت کوچک: کارت شبکه‌ای با کاور + نام + دکمه کوتاه تکمیل
    if (compactLike){
      const poster = m.poster ? `background-image:url('${esc(imgSrc(m.poster))}')` : "";
      return `<div class="iss-card iss-compact" data-id="${m.id}" title="${esc(String(m.titleFa||m.title||""))} · ${hard.length} کمبود">
        <div class="iss-poster" style="${poster}"></div>
        <div class="iss-body">
          <b>${name}</b>
          <button type="button" class="iss-fix-mini" data-iss-fix="${m.id}">تکمیل</button>
        </div>
      </div>`;
    }
    // حالت لیست: بدون کاور، ردیف متنی فشرده
    if (listLike){
      const chips = hard.slice(0, 4).map(x => `<span class="iss-chip">${esc(x.label)}</span>`).join("");
      const more = hard.length > 4 ? `<span class="iss-chip soft">+${hard.length-4}</span>` : "";
      return `<div class="iss-card iss-listrow" data-id="${m.id}">
        <div class="iss-body">
          <b>${name}</b>
          <span class="iss-kind-dot">${kindLabel}</span>
          <div class="iss-chips">${chips}${more}</div>
        </div>
        <button type="button" class="btn btn-primary btn-mini iss-list-fix" data-iss-fix="${m.id}">تکمیل</button>
      </div>`;
    }
    // بزرگ / متوسط: کامل
    const chips = [...hard, ...softs].map(x => `<span class="iss-chip ${x.soft?"soft":""}">${esc(x.label)}</span>`).join("");
    const st = STATUS[m.status]?.label || m.status || "";
    const poster = m.poster ? `background-image:url('${esc(imgSrc(m.poster))}')` : "";
    return `<div class="iss-card" data-id="${m.id}">
      <div class="iss-poster" style="${poster}"></div>
      <div class="iss-body">
        <b>${name}</b>
        <div class="meta">${kindLabel} · ${esc(st)} · ${esc(m.year||"—")}</div>
        <div class="iss-chips">${chips}</div>
        <div class="iss-actions">
          <button type="button" class="btn btn-ghost btn-mini" data-iss-open="${m.id}">مشاهده</button>
          <button type="button" class="btn btn-primary btn-mini" data-iss-fix="${m.id}">تکمیل همین</button>
        </div>
      </div>
    </div>`;
  }).join("");
}
let incompleteBusy = false;


/* —— ویکی‌دیتا: کشور / بازیگر / کارگردان / مدت / امتیاز —— */
async function wikidataEntityByImdb(imdbId){
  if (!imdbId) return null;
  try{
    const j = await shotsGet("https://www.wikidata.org/w/api.php?origin=*&action=query&format=json&list=search&srsearch="+encodeURIComponent("haswbstatement:P345="+imdbId)+"&srlimit=3", 9000);
    return j?.query?.search?.[0]?.title || null;
  }catch{ return null; }
}
async function wikidataEntityByTitle(title, year, isSer){
  try{
    const q = title + (year ? " "+year : "") + (isSer ? " television series" : " film");
    const j = await shotsGet("https://www.wikidata.org/w/api.php?origin=*&action=wbsearchentities&format=json&language=en&type=item&limit=8&search="+encodeURIComponent(q), 9000);
    const hits = j?.search || [];
    const n = v => normName(v||"");
    const want = n(title);
    const scored = hits.map(h => {
      const d = String(h.description||"").toLowerCase();
      let s = 0;
      if (n(h.label)===want) s += 50;
      if (n(h.label).startsWith(want) || want.startsWith(n(h.label))) s += 25;
      if (isSer ? /television|tv series|miniseries/.test(d) : /film|movie|motion picture/.test(d)) s += 30;
      if (year && d.includes(String(year))) s += 15;
      return { id:h.id, s };
    }).filter(x => x.s >= 40).sort((a,b)=>b.s-a.s);
    return scored[0]?.id || null;
  }catch{ return null; }
}
async function wikidataLabels(ids){
  if (!ids.length) return {};
  const map = {};
  for (let i = 0; i < ids.length; i += 40){
    const batch = ids.slice(i, i+40);
    try{
      const j = await shotsGet("https://www.wikidata.org/w/api.php?origin=*&action=wbgetentities&format=json&props=labels&languages=en|fa&ids="+batch.join("|"), 10000);
      Object.values(j?.entities||{}).forEach(e => {
        if (!e || e.missing != null) return;
        map[e.id] = e.labels?.en?.value || e.labels?.fa?.value || "";
      });
    }catch{}
  }
  return map;
}
async function fillFromWikidata(m){
  try{
    let eid = null;
    if (m.imdbId) eid = await wikidataEntityByImdb(m.imdbId);
    if (!eid){
      const q = (typeof enTitleForSearch === "function") ? await enTitleForSearch(m) : m.title;
      eid = await wikidataEntityByTitle(q || m.title, m.year, isSeries(m));
    }
    if (!eid) return false;
    const ent = await shotsGet("https://www.wikidata.org/w/api.php?origin=*&action=wbgetentities&format=json&props=claims|labels&languages=en|fa&ids="+eid, 12000);
    const entity = ent?.entities?.[eid];
    if (!entity?.claims) return false;
    const claims = entity.claims;
    const vals = pid => (claims[pid]||[]).map(c => c?.mainsnak?.datavalue?.value).filter(Boolean);
    const ids = pid => vals(pid).map(v => v?.id).filter(Boolean);

    /* کشور P495 */
    if (!m.country){
      const cids = ids("P495");
      if (cids.length){
        const labels = await wikidataLabels(cids.slice(0,4));
        const names = cids.map(id => labels[id]).filter(Boolean);
        if (names.length){
          m.country = (typeof faCountryFromEn === "function" ? faCountryFromEn(names.join(", ")) : names.join("، ")) || names.join("، ");
        }
      }
    }

    /* بازیگر P161 */
    if (!m.actors){
      const aids = ids("P161").slice(0, 12);
      if (aids.length){
        const labels = await wikidataLabels(aids);
        const names = aids.map(id => labels[id]).filter(Boolean);
        if (names.length) m.actors = names.join(", ");
      }
    }

    /* کارگردان P57 */
    if (!m.director){
      const dids = ids("P57").slice(0, 4);
      if (dids.length){
        const labels = await wikidataLabels(dids);
        const names = dids.map(id => labels[id]).filter(Boolean);
        if (names.length) m.director = names.join(", ");
      }
    }

    /* مدت P2047 */
    if (!m.runtime && !isSeries(m)){
      const durs = vals("P2047");
      for (const d of durs){
        const amount = Number(d?.amount);
        const unit = String(d?.unit||"");
        if (!amount) continue;
        if (unit.endsWith("Q24564698") || unit.includes("minute")){ m.runtime = Math.round(amount); break; }
        if (unit.endsWith("Q11574") || unit.includes("second")){ m.runtime = Math.round(amount/60); break; }
      }
    }

    /* امتیاز جهانی فقط از سرویس‌های امتیازدهی معتبر در fillRateFromAll دریافت می‌شود. */
    if (false && !m.rate){
      for (const v of vals("P444")){
        const s = String(v||"");
        const m1 = s.match(/(\d+(?:\.\d+)?)\s*\/\s*10/);
        if (m1){ m.rate = m1[1]; break; }
        const m2 = s.match(/^(\d+(?:\.\d+)?)$/);
        if (m2 && Number(m2[1]) <= 10){ m.rate = m2[1]; break; }
      }
    }

    /* نام فارسی از برچسب */
    if ((!m.titleFa || !/[\u0600-\u06ff]/.test(String(m.titleFa))) && entity.labels?.fa?.value){
      m.titleFa = entity.labels.fa.value;
    }

    /* imdb از P345 */
    if (!m.imdbId){
      const im = vals("P345")[0];
      if (im && /^tt/.test(String(im))) m.imdbId = String(im);
    }

    m.metaSource = (m.metaSource ? m.metaSource + " + " : "") + "Wikidata";
    return true;
  }catch(e){ console.warn("wikidata fill", e); return false; }
}

async function enTitleForSearch(m){
  const t = String(m.title||"").trim();
  if (!t) return "";
  if (!/[\u0600-\u06ff]/.test(t)) return t;
  try{ const en = await resolveQ(t); if (en && !/[\u0600-\u06ff]/.test(en)) return en; }catch{}
  if (m.titleFa && !/[\u0600-\u06ff]/.test(String(m.titleFa))) return m.titleFa;
  return t;
}

async function fillSeriesStructure(m){
  try{
    let show = null;
    if (m.tvmazeId){
      show = await shotsGet("https://api.tvmaze.com/shows/"+m.tvmazeId+"?embed[]=cast", 10000);
    }
    if (!show && m.imdbId){
      show = await shotsGet("https://api.tvmaze.com/lookup/shows?imdb="+encodeURIComponent(m.imdbId), 10000);
    }
    if (!show){
      const q = await enTitleForSearch(m);
      try{
        const one = await shotsGet("https://api.tvmaze.com/singlesearch/shows?q="+encodeURIComponent(q), 10000);
        if (one && one.id) show = one;
      }catch{}
      if (!show){
        const hits = await shotsGet("https://api.tvmaze.com/search/shows?q="+encodeURIComponent(q), 10000);
        const list = hits || [];
        const n = v => normName(v||"");
        show = list.find(x => n(x.show?.name)===n(q))?.show
          || list.find(x => n(x.show?.name).startsWith(n(q)) || n(q).startsWith(n(x.show?.name)))?.show
          || list[0]?.show || null;
      }
    }
    if (!show) return false;
    const sid = show.id;
    const [eps, seasons, castData, full] = await Promise.all([
      shotsGet("https://api.tvmaze.com/shows/"+sid+"/episodes", 15000),
      shotsGet("https://api.tvmaze.com/shows/"+sid+"/seasons", 12000),
      shotsGet("https://api.tvmaze.com/shows/"+sid+"/cast", 12000),
      shotsGet("https://api.tvmaze.com/shows/"+sid+"?embed[]=cast", 10000)
    ]);
    if (full && full.id) show = full;
    const arr = Array.isArray(eps)?eps:[], seasonArr = Array.isArray(seasons)?seasons:[];
    const counts = {};
    arr.forEach(ep => {
      const sn = Number(ep.season||0), num = Number(ep.number||0);
      if (sn && num) counts[sn] = Math.max(counts[sn]||0, num);
    });
    /* اگر قسمت‌ها نیامد، از خود فصل‌ها بگیر */
    seasonArr.forEach(s => {
      const sn = Number(s.number||0);
      if (!sn) return;
      const ec = Number(s.episodeOrder||s.episodeCount||0);
      if (ec && (!counts[sn] || counts[sn] < ec)) counts[sn] = ec;
    });
    const allSeasonNums = [...new Set([
      ...Object.keys(counts).map(Number),
      ...seasonArr.map(x => Number(x.number))
    ])].filter(n => Number.isFinite(n) && n > 0).sort((a,b)=>a-b);
    m.tvmazeId = sid;
    m.seasonCounts = allSeasonNums.map(sn => ({ season:sn, episodes:Number(counts[sn]||0) }));
    const fromCounts = allSeasonNums.length;
    const fromShow = Number(show.seasons||0);
    m.totalSeasons = Math.max(fromShow, fromCounts, Number(m.totalSeasons||0));
    if (!m.totalSeasons && fromCounts) m.totalSeasons = fromCounts;
    const epSum = Object.values(counts).reduce((a,b)=>a+Number(b||0),0);
    m.totalEpisodes = arr.length || epSum || Number(m.totalEpisodes||0);
    if (!m.totalEpisodes && epSum) m.totalEpisodes = epSum;

    if (!m.rate && show.rating?.average != null) m.rate = String(show.rating.average);
    if (!m.poster) m.poster = show.image?.original || show.image?.medium || m.poster || "";
    if (!m.year && show.premiered) m.year = String(show.premiered).slice(0,4);
    if (show.premiered && !m.releaseDate) m.releaseDate = String(show.premiered).slice(0,10);
    if (!(m.genres||[]).length && show.genres){
      m.genres = (show.genres||[]).map(g => TV_GENRE[g]).filter(g => GENRES.includes(g));
    }
    if (!m.country){
      const code = show.network?.country?.code || show.webChannel?.country?.code || "";
      const name = show.network?.country?.name || show.webChannel?.country?.name || "";
      m.country = (CODES && CODES[code]) || (typeof faCountryFromEn==="function" ? faCountryFromEn(name) : name) || name || "";
    }
    const cast = castData || show._embedded?.cast || [];
    if (!m.actors && cast.length){
      m.actors = cast.slice(0,15).map(c => c.person?.name || c.name).filter(Boolean).join(", ");
    }
    if (!m.desc && show.summary) m.desc = String(show.summary).replace(/<[^>]*>/g,"").trim();
    if (!m.imdbId && show.externals?.imdb) m.imdbId = show.externals.imdb;
    return true;
  }catch(e){ console.warn("fillSeriesStructure", e); return false; }
}

async function fillRateFromAll(m){
  const validCurrent = Number(String(m.rate||"").replace(",","."));
  if (validCurrent > 0 && validCurrent <= 10 && m.rateSource) return true;
  const q = await enTitleForSearch(m), target = q || m.title;
  const accept = (sc, yr) => sc >= 78 && (!m.year || !yr || yearClose(String(yr).slice(0,4), m.year));
  const strictHit = (rows, getTitle, getYear, getType) => (rows||[]).map(x=>({x,sc:titleMatchScore(getTitle(x)||"",target)}))
    .filter(z=>accept(z.sc, getYear(z.x)) && (!getType || getType(z.x)))
    .sort((a,b)=>b.sc-a.sc)[0]?.x || null;
  /* مسیر شناسه: اگر id داریم، بدون سخت‌گیری عنوان امتیاز بگیر */
  try{
    if (m.tvmazeId && isSeries(m)){
      const show=await shotsGet("https://api.tvmaze.com/shows/"+m.tvmazeId,8000);
      if (show?.rating?.average!=null){m.rate=String(show.rating.average);m.rateSource="TVMaze";return true;}
    }
  }catch{}
  try{
    if (m.imdbId){
      const info=await imdbApiInfo(m);
      if (info?.rate && Number(info.rate)>0 && Number(info.rate)<=10){m.rate=String(info.rate);m.rateSource="IMDb";return true;}
      try{
        const o=await srcOmdbById(m.imdbId);
        if (o&&o.Response!=="False"&&Number(o.imdbRating)>0){m.rate=String(o.imdbRating);m.rateSource="IMDb via OMDb";return true;}
      }catch{}
      try{
        const meta=await cinemetaMeta(m.imdbId);
        if (meta?.imdbRating && Number(meta.imdbRating)>0){m.rate=String(meta.imdbRating);m.rateSource="IMDb via Cinemeta";return true;}
      }catch{}
    }
  }catch{}
  try{
    const k=tmKey();
    if (k && m.tmdbId){
      const type=isSeries(m)?"tv":"movie";
      const det=await shotsGet(`${TM}/${type}/${m.tmdbId}?api_key=${k}`,9000);
      if (det?.vote_average>0){m.rate=Number(det.vote_average).toFixed(1);m.rateSource="TMDB";return true;}
    }
  }catch{}
  /* TVMaze — only exact/high-confidence same show */
  try{
    if (isSeries(m)){
      if (m.tvmazeId){
        const show=await shotsGet("https://api.tvmaze.com/shows/"+m.tvmazeId,8000);
        if (show && titleMatchScore(show.name,target)>=90 && (!m.year||!show.premiered||yearClose(String(show.premiered).slice(0,4),m.year)) && show.rating?.average!=null){m.rate=String(show.rating.average);m.rateSource="TVMaze";return true;}
      }
      const hits=await shotsGet("https://api.tvmaze.com/search/shows?q="+encodeURIComponent(target),8000);
      const show=strictHit(hits,x=>x.show?.name,x=>x.show?.premiered,x=>true)?.show;
      if(show?.rating?.average!=null){m.rate=String(show.rating.average);m.rateSource="TVMaze";if(show.id)m.tvmazeId=show.id;return true;}
    }
  }catch{}
  /* Cinemeta — its score is IMDb sourced, strict title/year match only */
  try{
    const hits=await cinemetaSearch(target);
    const hit=strictHit(hits,x=>x.name,x=>x.releaseInfo,x=>true);
    if(hit?.imdbRating && Number(hit.imdbRating)>0 && Number(hit.imdbRating)<=10){m.rate=String(hit.imdbRating);m.rateSource="IMDb via Cinemeta";if(hit.id&&!m.imdbId)m.imdbId=hit.id;return true;}
    if(hit?.id){const meta=await cinemetaMeta(hit.id);if(meta?.imdbRating && Number(meta.imdbRating)>0 && titleMatchScore(meta.name||meta.title||target,target)>=90){m.rate=String(meta.imdbRating);m.rateSource="IMDb via Cinemeta";if(!m.imdbId)m.imdbId=meta.id||hit.id;return true;}}
  }catch{}
  /* IMDb — select only a matching title, year and type */
  try{
    if(!m.imdbId){
      const j=await shotsGet("https://v2.sg.media-imdb.com/suggestion/x/"+encodeURIComponent(target)+".json",8000);
      const rows=(j?.d||[]).filter(x=>/^tt\d+$/.test(x.id||"")&&!/(tvEpisode|tvSpecial|videoGame|podcastEpisode)/i.test(String(x.qid||"")));
      const hit=strictHit(rows,x=>x.l,x=>x.y,x=>isSeries(m)?/tvSeries|tvMiniSeries/i.test(String(x.qid||"")):/movie|short/i.test(String(x.qid||"")));
      if(hit?.id)m.imdbId=hit.id;
    }
    const info=await imdbApiInfo(m);
    if(info?.rate && Number(info.rate)>0 && Number(info.rate)<=10){m.rate=String(info.rate);m.rateSource="IMDb";return true;}
  }catch{}
  /* OMDb — reject any mismatched title, year or media type */
  try{
    let id=m.imdbId;
    if(!id){const hits=await srcOmdbSearch(target);const hit=strictHit(hits,x=>x.title,x=>x.year,x=>isSeries(m)?x.type==="series":x.type==="movie");if(hit?.imdbId)id=hit.imdbId;}
    if(id){const info=await srcOmdbById(id);if(info&&info.Response!=="False"&&titleMatchScore(info.Title||"",target)>=78&&(!info.Year||!m.year||yearClose(String(info.Year).slice(0,4),m.year))&&(!info.Type||(isSeries(m)?info.Type==="series":info.Type==="movie"))&&Number(info.imdbRating)>0&&Number(info.imdbRating)<=10){m.rate=String(info.imdbRating);m.rateSource="IMDb via OMDb";if(info.imdbID&&!m.imdbId)m.imdbId=info.imdbID;return true;}}
  }catch{}
  /* TMDB — strict title/year check; score is a global aggregate */
  try{
    const k=tmKey();if(k){const type=isSeries(m)?"tv":"movie";
      const sr=await shotsGet(`${TM}/search/${type}?api_key=${k}&query=${encodeURIComponent(target)}${m.year?`&${type==="tv"?"first_air_date_year":"year"}=${m.year}`:""}`,9000);
      const hit=strictHit(sr?.results,x=>x.title||x.name,x=>x.release_date||x.first_air_date,x=>true);
      if(hit?.vote_average>0&&hit.vote_average<=10){m.rate=Number(hit.vote_average).toFixed(1);m.rateSource="TMDB";m.tmdbId=hit.id;return true;}
    }
  }catch{}
  return false;
}
async function fillActorsFromAll(m){
  if (m.actors && String(m.actors).trim()) return true;
  const q = await enTitleForSearch(m);
  try{
    if (isSeries(m)){
      await fillSeriesStructure(m);
      if (m.actors) return true;
    }
  }catch{}
  try{
    const info = await imdbApiInfo(m);
    if (info?.actors){ m.actors = info.actors; return true; }
  }catch{}
  try{
    const hits = await cinemetaSearch(q||m.title);
    const hit = (hits||[])[0];
    if (hit?.id){
      const meta = await cinemetaMeta(hit.id);
      if (meta?.cast){
        m.actors = Array.isArray(meta.cast) ? meta.cast.slice(0,12).map(x => x.name||x).join(", ") : String(meta.cast);
        if (m.actors) return true;
      }
    }
  }catch{}
  try{ await fillFromOmdb(m); if (m.actors) return true; }catch{}
  try{
    const k = tmKey();
    if (k){
      const type = isSeries(m) ? "tv" : "movie";
      let id = m.tmdbId;
      if (!id){
        const sr = await shotsGet(`${TM}/search/${type}?api_key=${k}&query=${encodeURIComponent(q||m.title)}`, 8000);
        id = sr?.results?.[0]?.id;
      }
      if (id){
        const cr = await shotsGet(`${TM}/${type}/${id}/credits?api_key=${k}`, 9000);
        const names = (cr?.cast||[]).slice(0,12).map(c => c.name).filter(Boolean);
        if (names.length){ m.actors = names.join(", "); return true; }
      }
    }
  }catch{}
  return !!(m.actors && String(m.actors).trim());
}

async function fillPersianFromAll(m){
  const needTitle = !m.titleFa || !/[\u0600-\u06ff]/.test(String(m.titleFa));
  const needDesc = !m.desc || !/[\u0600-\u06ff]/.test(String(m.desc));
  if (!needTitle && !needDesc) return true;
  const q = await enTitleForSearch(m);
  try{
    const r = await faInfo(q || m.title, m.year, isSeries(m)?"series":"movie");
    /* فقط نتیجهٔ با امتیاز اطمینان بالا */
    if (r && (r.score == null || r.score >= 80)){
      if (needTitle && r.titleFa && r.enTitle){
        const a = normName(r.enTitle).toLowerCase().replace(/[^a-z0-9 ]/g,"");
        const b = normName(q||m.title).toLowerCase().replace(/[^a-z0-9 ]/g,"");
        if (a === b || a.startsWith(b) || b.startsWith(a)) m.titleFa = r.titleFa;
      }
      if (needDesc && r.descFa && r.enTitle){
        const a = normName(r.enTitle).toLowerCase().replace(/[^a-z0-9 ]/g,"");
        const b = normName(q||m.title).toLowerCase().replace(/[^a-z0-9 ]/g,"");
        if (a === b || a.startsWith(b) || b.startsWith(a) || (r.score >= 88)) m.desc = r.descFa;
      }
    }
  }catch{}
  return (/[\u0600-\u06ff]/.test(String(m.titleFa||""))) || (/[\u0600-\u06ff]/.test(String(m.desc||"")));
}

async function fillCountryFromAll(m){
  if (m.country && String(m.country).trim()) return true;
  const q = await enTitleForSearch(m);
  try{
    if (isSeries(m)){ await fillSeriesStructure(m); if (m.country) return true; }
  }catch{}
  try{
    const info = await imdbApiInfo(m);
    if (info?.country){
      m.country = (typeof faCountryFromEn==="function" ? faCountryFromEn(info.country) : info.country) || info.country;
      if (m.country) return true;
    }
  }catch{}
  try{
    await fillFromOmdb(m);
    if (m.country){
      m.country = (typeof faCountryFromEn==="function" ? faCountryFromEn(m.country) : m.country) || m.country;
      return true;
    }
  }catch{}
  try{
    const hits = await cinemetaSearch(q||m.title);
    const hit = (hits||[])[0];
    if (hit?.id){
      const meta = await cinemetaMeta(hit.id);
      const c = meta?.country || meta?.countries;
      if (c){
        const raw = Array.isArray(c) ? c.join(", ") : String(c);
        m.country = (typeof faCountryFromEn==="function" ? faCountryFromEn(raw) : raw) || raw;
        if (m.country) return true;
      }
    }
  }catch{}
  try{
    const k = tmKey();
    if (k){
      const type = isSeries(m) ? "tv" : "movie";
      let id = m.tmdbId;
      if (!id){
        const sr = await shotsGet(`${TM}/search/${type}?api_key=${k}&query=${encodeURIComponent(q||m.title)}`, 8000);
        id = sr?.results?.[0]?.id;
      }
      if (id){
        const det = await shotsGet(`${TM}/${type}/${id}?api_key=${k}`, 9000);
        const codes = (det?.production_countries||[]).map(c => c.iso_3166_1).filter(Boolean);
        const names = (det?.production_countries||[]).map(c => c.name).filter(Boolean);
        if (codes.length){
          m.country = codes.map(c => (CODES&&CODES[c])||c).join("، ");
          return true;
        }
        if (names.length){
          m.country = (typeof faCountryFromEn==="function" ? faCountryFromEn(names.join(", ")) : names.join("، "));
          return true;
        }
        if (det?.origin_country?.length){
          m.country = det.origin_country.map(c => (CODES&&CODES[c])||c).join("، ");
          return true;
        }
      }
    }
  }catch{}
  return !!(m.country && String(m.country).trim());
}


async function fillReleaseDateFromAll(m){
  const ok = v => !!(v && /^\d{4}([-\/]\d{1,2}([-\/]\d{1,2})?)?/.test(String(v).trim()));
  if (ok(m.releaseDate)) return true;
  const set = (v, src) => {
    if (!ok(v)) return false;
    let s = String(v).trim().replace(/\//g,"-");
    // نرمال‌سازی به YYYY-MM-DD در حد ممکن
    const m3 = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
    const m2 = s.match(/^(\d{4})-(\d{1,2})$/);
    const m1 = s.match(/^(\d{4})$/);
    if (m3) s = `${m3[1]}-${m3[2].padStart(2,"0")}-${m3[3].padStart(2,"0")}`;
    else if (m2) s = `${m2[1]}-${m2[2].padStart(2,"0")}-01`;
    else if (m1) s = `${m1[1]}-01-01`;
    else {
      // مثل "15 Mar 2019"
      const d = new Date(s);
      if (!isNaN(d.getTime())) s = d.toISOString().slice(0,10);
      else return false;
    }
    m.releaseDate = s;
    if (!m.year) m.year = s.slice(0,4);
    return true;
  };
  const q = (typeof enTitleForSearch === "function") ? await enTitleForSearch(m) : m.title;
  const target = q || m.title;

  /* TVMaze */
  try{
    if (isSeries(m)){
      let show = null;
      if (m.tvmazeId) show = await shotsGet("https://api.tvmaze.com/shows/"+m.tvmazeId, 8000);
      if (!show){
        const hits = await shotsGet("https://api.tvmaze.com/search/shows?q="+encodeURIComponent(target), 8000);
        const best = (hits||[]).map(x => ({show:x.show, sc:titleMatchScore(x.show?.name||"", target)}))
          .filter(z => z.sc >= 78 && (!m.year || !z.show?.premiered || yearClose(String(z.show.premiered).slice(0,4), m.year)))
          .sort((a,b)=>b.sc-a.sc)[0];
        show = best?.show || null;
        if (show?.id && !m.tvmazeId) m.tvmazeId = show.id;
      }
      if (show?.premiered && set(show.premiered, "TVMaze")) return true;
    }
  }catch{}

  /* IMDb API */
  try{
    const info = await imdbApiInfo(m);
    if (info?.releaseDate && set(info.releaseDate, "IMDb")) return true;
  }catch{}

  /* OMDb */
  try{
    let id = m.imdbId;
    if (!id){
      const hits = await srcOmdbSearch(target);
      const hit = (hits||[]).map(x => ({x, sc:titleMatchScore(x.title||"", target)}))
        .filter(z => z.sc >= 78 && (!m.year || !z.x.year || yearClose(String(z.x.year).slice(0,4), m.year)))
        .sort((a,b)=>b.sc-a.sc)[0]?.x;
      if (hit?.imdbId) id = hit.imdbId;
    }
    if (id){
      const info = await srcOmdbById(id);
      if (info && info.Response !== "False"){
        if (info.Released && info.Released !== "N/A" && set(info.Released, "OMDb")) return true;
        if (info.Year && /^\d{4}/.test(info.Year) && set(String(info.Year).slice(0,4)+"-01-01", "OMDb")) return true;
      }
    }
  }catch{}

  /* Cinemeta */
  try{
    if (m.imdbId){
      const meta = await cinemetaMeta(m.imdbId);
      if (meta?.released && set(meta.released, "Cinemeta")) return true;
      if (meta?.releaseInfo && set(String(meta.releaseInfo).match(/\d{4}-\d{2}-\d{2}/)?.[0] || String(meta.releaseInfo).match(/\d{4}/)?.[0], "Cinemeta")) return true;
    } else {
      const hits = await cinemetaSearch(target);
      const hit = (hits||[]).map(x => ({x, sc:titleMatchScore(x.name||"", target)}))
        .filter(z => z.sc >= 78).sort((a,b)=>b.sc-a.sc)[0]?.x;
      if (hit?.id){
        const meta = await cinemetaMeta(hit.id);
        if (meta?.released && set(meta.released, "Cinemeta")) return true;
      }
    }
  }catch{}

  /* TMDB */
  try{
    const k = tmKey();
    if (k){
      const type = isSeries(m) ? "tv" : "movie";
      let id = m.tmdbId;
      if (!id){
        const sr = await shotsGet(`${TM}/search/${type}?api_key=${k}&query=${encodeURIComponent(target)}${m.year?`&${type==="tv"?"first_air_date_year":"year"}=${m.year}`:""}`, 9000);
        const hit = (sr?.results||[]).map(x => ({x, sc:titleMatchScore(x.title||x.name||"", target)}))
          .filter(z => z.sc >= 78).sort((a,b)=>b.sc-a.sc)[0]?.x;
        if (hit?.id){ id = hit.id; m.tmdbId = id; }
      }
      if (id){
        const det = await shotsGet(`${TM}/${type}/${id}?api_key=${k}`, 9000);
        const rd = det?.release_date || det?.first_air_date;
        if (rd && set(rd, "TMDB")) return true;
      }
    }
  }catch{}

  return ok(m.releaseDate);
}

async function fillGapsTargeted(m, options={}){
  const issues = detectIssues(m);
  if (!issues.length) return true;
  const keys = new Set(issues.map(x => x.k));

  /* سریال: ساختار را اول بگیر، مگر اینکه همین دورِ بروزرسانی ساختار را تازه گرفته باشد */
  if (isSeries(m) && !options.skipSeriesStructure) await fillSeriesStructure(m);

  /* ویکی‌دیتا برای کشور/بازیگر/امتیاز/کارگردان */
  if (keys.has("country") || keys.has("actors") || keys.has("rate") || keys.has("director") || keys.has("titleFa") || !m.country || !m.actors || !m.rate){
    try{ await fillFromWikidata(m); }catch{}
  }

  if (keys.has("rate") || keys.has("rateSource") || !m.rate) await fillRateFromAll(m);
  // اگر امتیاز هست ولی منبع خالی مانده، منبع را از مسیرهای شناخته‌شده برچسب بزن تا از فهرست ناقص خارج شود
  if (Number(String(m.rate||"").replace(",",".")) > 0 && Number(String(m.rate||"").replace(",",".")) <= 10 && !String(m.rateSource||"").trim()){
    m.rateSource = m.tvmazeId ? "TVMaze" : (m.imdbId ? "IMDb" : (m.tmdbId ? "TMDB" : "verified"));
  }
  if (keys.has("releaseDate") || !m.releaseDate) await fillReleaseDateFromAll(m);
  if (keys.has("actors") || !m.actors) await fillActorsFromAll(m);
  if (keys.has("country") || !m.country) await fillCountryFromAll(m);
  if (keys.has("titleFa") || keys.has("desc") || keys.has("descFa")) await fillPersianFromAll(m);

  if (!options.skipMovieCompletion && (keys.has("poster") || keys.has("genres") || keys.has("director") || keys.has("year") || keys.has("desc") || keys.has("runtime") || keys.has("releaseDate"))){
    try{ await completeMovie(m); }catch{}
  }
  if (keys.has("shots")){
    try{ await addShotsFor(m, { force:true }); }catch{}
  }

  /* دور دوم */
  const left = new Set(detectIssues(m).map(x => x.k));
  if (left.has("seasons") || left.has("episodes")) await fillSeriesStructure(m);
  if (left.has("country") || left.has("actors") || left.has("rate") || left.has("director")){
    try{ await fillFromWikidata(m); }catch{}
  }
  if (left.has("rate")) await fillRateFromAll(m);
  if (left.has("releaseDate")) await fillReleaseDateFromAll(m);
  if (left.has("actors")) await fillActorsFromAll(m);
  if (left.has("country")) await fillCountryFromAll(m);
  if (left.has("titleFa") || left.has("desc") || left.has("descFa")) await fillPersianFromAll(m);

  if (Number(String(m.rate||"").replace(",",".")) > 0 && Number(String(m.rate||"").replace(",",".")) <= 10 && !String(m.rateSource||"").trim()){
    m.rateSource = m.tvmazeId ? "TVMaze" : (m.imdbId ? "IMDb" : (m.tmdbId ? "TMDB" : "verified"));
  }

  try{ ensureKindTags(m); }catch{}
  return !hasHardIssues(m);
}

async function repairIncomplete(ids){
  if (incompleteBusy) return toast("در حال تکمیل ناقص‌ها هستم…");
  const targets = (ids && ids.length) ? data.filter(m => ids.includes(m.id)) : incompleteList().map(x => x.m);
  if (!targets.length) return toast("مورد ناقصی نیست");
  incompleteBusy = true;
  const jid = jobStart("incomplete", "رفع کمبود اطلاعات", "۰ از " + targets.length);
  let done = 0, fixed = 0;
  try{
    for (const m of targets){
      const before = detectIssues(m).map(x => x.label).join("، ");
      jobUpdate(jid, (m.titleFa||m.title) + " · " + before, Math.round(done/targets.length*100));
      try{ await fillGapsTargeted(m); }catch(e){ console.warn("fillGaps", m.title, e); }
      done++;
      if (!hasHardIssues(m)) fixed++;
      persist();
      updateIssuesBadge();
      if (tab === "issues") render();
      jobUpdate(jid, "انجام شد " + done + " از " + targets.length, Math.round(done/targets.length*100));
    }
    jobDone(jid, fixed + " عنوان کامل شد · " + (targets.length - fixed) + " هنوز کمبود دارد");
    toast("رفع کمبود: " + fixed + " کامل از " + targets.length);
    render();
  } finally {
    incompleteBusy = false;
  }
}



/* ---------- آمار ---------- */
const latin = x => String(x).replace(/[۰-۹]/g, d => "۰۱۲۳۴۵۶۷۸۹".indexOf(d)).replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d));
function wJ(m){
  const mt = latin(m.date || "").match(/(\d{4})\/(\d{1,2})\/(\d{1,2})/); if (mt) return [+mt[1], +mt[2]];
  const ts = m.watchedAt || m.added; if (!ts) return null;
  const d = new Date(ts), j = J.toJ(d.getFullYear(), d.getMonth()+1, d.getDate()); return [j[0], j[1]];
}
function showStats(){
  const fa = n => Number(n||0).toLocaleString("fa-IR");
  const watched = data.filter(m => m.status === "watched");
  const watching = data.filter(m => m.status === "watching");
  const queue = data.filter(m => m.status === "watchlist");
  const favs = data.filter(m => m.fav);
  const wMovies = watched.filter(m => !isSeries(m));
  const wSeries = watched.filter(m => isSeries(m));
  const totalW = Math.max(1, watched.length);
  const moviePct = Math.round(wMovies.length / totalW * 100);
  const seriesPct = 100 - moviePct;

  const mins = watched.reduce((t,m) => {
    const re = 1 + (Array.isArray(m.rewatch) ? m.rewatch.length : 0);
    if (isSeries(m)) {
      const eps = Number(m.totalEpisodes) || ((Number(m.totalSeasons)||1) * 10);
      return t + (Number(m.runtime)||45) * eps * re;
    }
    return t + (Number(m.runtime)||0) * re;
  }, 0);
  const hours = Math.round(mins / 60);

  const myRates = data.map(m => Number(m.myRate)).filter(x => x > 0);
  const avgMine = myRates.length ? (myRates.reduce((a,b)=>a+b,0)/myRates.length) : 0;
  const globRates = watched.map(m => Number(m.rate)).filter(x => x > 0);
  const avgGlob = globRates.length ? (globRates.reduce((a,b)=>a+b,0)/globRates.length) : 0;

  const now = new Date(), [cy, cm] = J.toJ(now.getFullYear(), now.getMonth()+1, now.getDate());
  const cnt = {};
  watched.forEach(m => { const k = wJ(m); if (k) cnt[k.join("-")] = (cnt[k.join("-")] || 0) + 1; });
  const months = [];
  for (let i = 11; i >= 0; i--){
    let y = cy, mo = cm - i; while (mo < 1){ mo += 12; y--; }
    months.push({ label: JM[mo-1], short: JM[mo-1].slice(0,1), year: y, n: cnt[y+"-"+mo] || 0 });
  }
  const maxM = Math.max(1, ...months.map(x => x.n));
  const thisMonth = months[months.length-1]?.n || 0;
  const prevMonth = months[months.length-2]?.n || 0;
  const delta = thisMonth - prevMonth;
  const deltaTxt = delta === 0 ? "مثل ماه قبل" : (delta > 0 ? `${fa(delta)} بیشتر از ماه قبل` : `${fa(Math.abs(delta))} کمتر از ماه قبل`);

  const gCount = {};
  watched.forEach(m => genresOf(m).forEach(g => { gCount[g] = (gCount[g]||0)+1; }));
  const genres = Object.entries(gCount).sort((a,b)=>b[1]-a[1]).slice(0,5);
  const maxG = Math.max(1, ...genres.map(x => x[1]), 1);

  const chart = months.map(m => {
    const h = Math.max(m.n ? 12 : 4, Math.round(m.n / maxM * 110));
    return `<div class="st-col" title="${esc(m.label)} ${fa(m.year)}: ${fa(m.n)}">
      <span class="mv">${m.n ? fa(m.n) : ""}</span>
      <div class="bar ${m.n?"":"zero"}" style="height:${h}px"></div>
      <span class="ml">${esc(m.label)}</span>
    </div>`;
  }).join("");

  const genreRows = genres.length
    ? genres.map(([name,n]) => `<div class="st-bar-row">
        <div class="name" title="${esc(name)}">${esc(name)}</div>
        <div class="track"><div class="fill" style="width:${Math.round(n/maxG*100)}%"></div></div>
        <div class="val">${fa(n)}</div>
      </div>`).join("")
    : `<div class="st-foot">هنوز عنوان تماشا‌شدهٔ کافی برای ژانر نیست.</div>`;

  const rateBlock = myRates.length
    ? `<div class="st-rate">
        <div><div class="big">★ ${avgMine.toFixed(1)}</div><div class="meta">میانگین امتیاز شما</div></div>
        <div class="meta" style="text-align:left">${avgGlob ? `میانگین جهانی آرشیو: <b style="color:var(--text)">★ ${avgGlob.toFixed(1)}</b><br>` : ""}${fa(myRates.length)} عنوان امتیاز داده شده</div>
      </div>`
    : "";

  $("stats-body").innerHTML = `<div class="st-wrap">
    <div class="st-head">
      <div>
        <h2>آمار آرشیو</h2>
        <div class="st-sub">${fa(data.length)} عنوان در کل · ${deltaTxt}</div>
      </div>
    </div>

    <div class="st-kpis">
      <div class="st-kpi ok"><b>${fa(watched.length)}</b><span>تماشا شده</span></div>
      <div class="st-kpi watch"><b>${fa(watching.length)}</b><span>در حال تماشا</span></div>
      <div class="st-kpi"><b>${fa(queue.length)}</b><span>در صف</span></div>
      <div class="st-kpi accent"><b>${hours ? fa(hours) : "—"}</b><span>ساعت تماشا</span></div>
    </div>

    <div class="st-panel">
      <h3><i>◐</i> ترکیب تماشا‌شده‌ها</h3>
      <div class="st-split">
        <div class="st-split-card">
          <div class="n">${fa(wMovies.length)}</div>
          <div class="l">فیلم · ${fa(moviePct)}٪</div>
        </div>
        <div class="st-split-card">
          <div class="n">${fa(wSeries.length)}</div>
          <div class="l">سریال · ${fa(seriesPct)}٪</div>
        </div>
      </div>
      <div class="st-split-bar"><i class="a" style="width:${moviePct}%"></i><i class="b" style="width:${seriesPct}%"></i></div>
    </div>

    <div class="st-panel">
      <h3><i>▤</i> ۱۲ ماه اخیر</h3>
      <div class="st-chart">${chart}</div>
    </div>

    <div class="st-panel">
      <h3><i>◎</i> ژانرهای غالب</h3>
      <div class="st-bars">${genreRows}</div>
    </div>

    ${rateBlock ? `<div class="st-panel" style="padding:0;border:0;background:transparent">${rateBlock}</div>` : ""}

    <div class="st-foot">${hours ? "" : "برای دقت ساعت تماشا، مدت فیلم‌ها را در ویرایش وارد کنید. "}${favs.length ? fa(favs.length)+" عنوان در محبوب‌ها." : ""}</div>
  </div>`;
  $("statsModal").classList.add("open");
  window.__cinevaInlineToolPages?.sync?.();
}
$("statsBtn").onclick = () => { try { closeIsolatedArchivesPage?.(); } catch {} showStats(); };
document.addEventListener("click", e => {
  const open = e.target.closest("[data-iss-open]");
  const fix = e.target.closest("[data-iss-fix]");
  const card = e.target.closest(".iss-card");
  if (fix){ e.preventDefault(); e.stopPropagation(); repairIncomplete([Number(fix.dataset.issFix)]); return; }
  if (open){ e.preventDefault(); e.stopPropagation(); openDetail(Number(open.dataset.issOpen)); return; }
  if (card && !e.target.closest("button")) openDetail(Number(card.dataset.id));
});

/* ---------- اعلان یادآوری و هشدار بکاپ ---------- */
async function showNote(title, body){
  try{
    if (typeof Notification !== "undefined" && Notification.permission === "granted"){
      new Notification(title, { body, dir:"rtl", lang:"fa" });
      return;
    }
  }catch{}
  try{
    const reg = navigator.serviceWorker && await navigator.serviceWorker.getRegistration();
    if (reg && reg.showNotification && typeof Notification !== "undefined" && Notification.permission === "granted"){
      reg.showNotification(title, { body, dir:"rtl", lang:"fa" });
      return;
    }
  }catch{}
  try{ toast(`${title}: ${body}`); }catch{}
}
function notifyUpcoming(){
  if (!meta.notify) return;
  const t0 = new Date(); t0.setHours(0,0,0,0); meta.notified = meta.notified || {};
  let sent = 0;
  try{
    schedItems(t0).forEach(x => {
      const n = Math.round((x.d - t0)/864e5); if (n > 1) return;
      const key = x.title + "|" + x.d.toISOString().slice(0,10) + "|" + n;
      if (meta.notified[key]) return;
      meta.notified[key] = 1; sent++;
      showNote(n === 0 ? "📅 امروز" : "⏰ فردا", `${x.title}${x.film ? " (فیلم)" : " — قسمت جدید"}`);
    });
  }catch{}
  Object.keys(meta.notified).slice(0,-60).forEach(k => delete meta.notified[k]);
  if (sent) saveMeta();
}
function backupAlertDays(){
  const n = Number(meta.backupAlertDays || 7);
  return [3,7,14,30].includes(n) ? n : 7;
}
function backupIsStale(){
  if (meta.backupAlert === false) return false;
  const days = backupAlertDays();
  if (!meta.file) return true;
  return (Date.now() - Number(meta.file||0)) > days * 864e5;
}
function checkBackupAlert(force){
  if (meta.backupAlert === false) return;
  if (!backupIsStale()) return;
  const dayKey = new Date().toISOString().slice(0,10);
  if (!force && meta.backupAlertDay === dayKey) return;
  meta.backupAlertDay = dayKey; saveMeta();
  const days = backupAlertDays();
  const age = meta.file ? Math.floor((Date.now()-meta.file)/864e5) : null;
  const msg = meta.file
    ? `آخرین بکاپ حدود ${age.toLocaleString("fa-IR")} روز پیش بوده. بهتر است نسخهٔ پشتیبان بگیری.`
    : "هنوز بکاپ نگرفته‌ای. اگر دادهٔ مرورگر پاک شود، آرشیو از بین می‌رود.";
  try{ toast("⚠ هشدار بکاپ: " + msg); }catch{}
  try{ showNote("هشدار بکاپ سینماخانه", msg); }catch{}
}
function notifyPermStatusText(){
  if (typeof Notification === "undefined") return "این مرورگر اعلان سیستم ندارد؛ یادآوری داخل برنامه نشان داده می‌شود.";
  const p = Notification.permission;
  if (p === "granted") return "✓ اجازهٔ اعلان سیستم فعال است.";
  if (p === "denied") return "اجازهٔ اعلان رد شده؛ فقط یادآوری داخل برنامه فعال است.";
  return "اجازهٔ اعلان هنوز گرفته نشده. می‌توانید دکمهٔ بالا را بزنید.";
}
function backupAlertStatusText(){
  if (meta.backupAlert === false) return "هشدار بکاپ خاموش است.";
  const days = backupAlertDays();
  if (!meta.file) return `⚠ هنوز بکاپ ثبت نشده · آستانه: ${days} روز`;
  const age = Math.floor((Date.now()-meta.file)/864e5);
  if (backupIsStale()) return `⚠ آخرین بکاپ ${age} روز پیش · آستانه: ${days} روز`;
  return `✓ بکاپ در بازهٔ مجاز است · آخرین: ${age} روز پیش · آستانه: ${days} روز`;
}
function bindAlertSettings(){
  const n = $("alert-notify"), b = $("alert-backup"), d = $("alert-backup-days"), perm = $("alert-notify-perm");
  if (n && !n.dataset.bound){
    n.dataset.bound = "1";
    n.onchange = () => {
      meta.notify = !!n.checked; saveMeta();
      if (n.checked) notifyUpcoming();
      if ($("alert-notify-status")) $("alert-notify-status").textContent = notifyPermStatusText();
    };
  }
  if (b && !b.dataset.bound){
    b.dataset.bound = "1";
    b.onchange = () => {
      meta.backupAlert = !!b.checked; saveMeta();
      if ($("alert-backup-status")) $("alert-backup-status").textContent = backupAlertStatusText();
      if (b.checked) checkBackupAlert(true);
    };
  }
  if (d && !d.dataset.bound){
    d.dataset.bound = "1";
    d.onchange = () => {
      meta.backupAlertDays = Number(d.value)||7; saveMeta();
      if ($("alert-backup-status")) $("alert-backup-status").textContent = backupAlertStatusText();
    };
  }
  if (perm && !perm.dataset.bound){
    perm.dataset.bound = "1";
    perm.onclick = async () => {
      if (typeof Notification === "undefined"){
        toast("این محیط از اعلان سیستم پشتیبانی نمی‌کند");
        if ($("alert-notify-status")) $("alert-notify-status").textContent = notifyPermStatusText();
        return;
      }
      try{
        const p = await Notification.requestPermission();
        if (p === "granted"){
          meta.notify = true; saveMeta();
          if ($("alert-notify")) $("alert-notify").checked = true;
          toast("اعلان سیستم فعال شد");
          notifyUpcoming();
        } else toast("اجازهٔ اعلان داده نشد");
      }catch{ toast("درخواست اجازهٔ اعلان ممکن نشد"); }
      if ($("alert-notify-status")) $("alert-notify-status").textContent = notifyPermStatusText();
    };
  }
}
function paintAlertSettings(){
  if ($("alert-notify")) $("alert-notify").checked = !!meta.notify;
  if ($("alert-backup")) $("alert-backup").checked = meta.backupAlert !== false;
  if ($("alert-backup-days")) $("alert-backup-days").value = String(backupAlertDays());
  if ($("alert-notify-status")) $("alert-notify-status").textContent = notifyPermStatusText();
  if ($("alert-backup-status")) $("alert-backup-status").textContent = backupAlertStatusText();
  bindAlertSettings();
  try{ bindAppUpdateUI(); }catch{}
}
setTimeout(notifyUpcoming, 3000);
setInterval(notifyUpcoming, 30*60*1000);
setTimeout(() => checkBackupAlert(false), 4000);
setInterval(() => checkBackupAlert(false), 60*60*1000);

/* ---------- سیستم به‌روزرسانی دستی دو مرحله‌ای سینماخانه ---------- */
const APP_VERSION = 303;
let appUpdateReg = null, appUpdateInfo = null, appUpdateApproved = false;
let appUpdateBusy = false, appUpdateReloadTimer = null;
function updateStatusEl(){ return $("app-update-status"); }
function readServiceWorkerVersion(worker){
  if(!worker||typeof MessageChannel==="undefined")return Promise.resolve(0);
  return new Promise(resolve=>{
    let finished=false;
    const channel=new MessageChannel();
    const done=value=>{
      if(finished)return;finished=true;clearTimeout(timer);
      try{channel.port1.close();}catch{}
      resolve(Number(value)||0);
    };
    channel.port1.onmessage=event=>done(event.data?.version);
    const timer=setTimeout(()=>done(0),1600);
    try{worker.postMessage({type:"GET_VERSION"},[channel.port2]);}
    catch{done(0);}
  });
}
function targetUpdateVersion(){return Math.max(APP_VERSION,Number(appUpdateInfo?.version||APP_VERSION));}
function setHeaderUpdateState(state,label){
  const btn=$("header-update-btn"),txt=$("header-update-label");
  const dock=$("cineva-app-update-btn");
  if(dock){dock.classList.remove("is-current","is-new","is-downloading","is-ready","is-error","is-checking");dock.classList.add("is-"+(state==="hidden"?"current":state));dock.setAttribute("aria-label",state==="new"||state==="ready"?"نسخه جدید سینوا آماده دریافت است":"بررسی و نصب به‌روزرسانی سینوا");}
  if(!btn)return;
  btn.classList.remove("is-current","is-new","is-downloading","is-ready","is-error","is-checking");
  if(state==="hidden"){
    btn.hidden=true;
    if(txt)txt.textContent="به‌روزرسانی";
    return;
  }
  btn.hidden=false;
  btn.classList.add("is-"+state);
  const titles={
    new:"نسخه جدید پیدا شد؛ برای دریافت و نصب کلیک کنید",
    downloading:"در حال دریافت فایل‌های نسخه جدید",
    ready:"نسخه جدید آماده نصب است؛ برای اعمال کلیک کنید",
    error:"دریافت نسخه جدید با مشکل روبه‌رو شد"
  };
  const labels={new:"نسخه جدید",downloading:"در حال دانلود",ready:"آماده نصب",error:"خطای دریافت"};
  btn.title=titles[state]||"به‌روزرسانی";
  btn.setAttribute("aria-label",titles[state]||"به‌روزرسانی");
  if(txt)txt.textContent=label||labels[state]||"به‌روزرسانی";
}
function updateWorkerState(reg,worker){
  if(!worker)return;
  if(worker.state==="installing")setHeaderUpdateState("downloading");
  worker.addEventListener("statechange",async()=>{
    if(worker.state==="installed"&&reg.waiting===worker){
      const version=await readServiceWorkerVersion(worker);
      setHeaderUpdateState(version===targetUpdateVersion()?"ready":"new");
    }else if(worker.state==="redundant"){
      setHeaderUpdateState("new");
    }
  });
}
function attachUpdateRegistration(reg){
  if(!reg)return;
  if(!reg.__cinevaUpdateBound){
    reg.__cinevaUpdateBound=true;
    if(reg.installing)updateWorkerState(reg,reg.installing);
    reg.addEventListener("updatefound",()=>{
      const worker=reg.installing;
      if(worker){setHeaderUpdateState("downloading");updateWorkerState(reg,worker);}
    });
  }
  if(reg.waiting){
    readServiceWorkerVersion(reg.waiting).then(version=>{
      if(reg.waiting)setHeaderUpdateState(version===targetUpdateVersion()?"ready":"new");
    });
  }
}
async function registerAppSW(){
  if(!("serviceWorker"in navigator))return null;
  try{
    const reg=await navigator.serviceWorker.register("./sw.js",{updateViaCache:"none"});
    appUpdateReg=reg;
    attachUpdateRegistration(reg);
    if(!navigator.serviceWorker.__cinevaControllerBound){
      navigator.serviceWorker.__cinevaControllerBound=true;
      navigator.serviceWorker.addEventListener("controllerchange",()=>{
        if(appUpdateApproved){
          clearTimeout(appUpdateReloadTimer);
          appUpdateApproved=false;
          try{location.reload();}catch{location.href="./";}
        }
      });
    }
    return reg;
  }catch(e){console.warn("sw register",e);return null;}
}
async function checkAppUpdate(manual=false){
  const st=updateStatusEl();
  try{
    const res=await fetch("./update.json?ts="+Date.now(),{cache:"no-store"});
    if(!res.ok)throw new Error("HTTP "+res.status);
    const info=await res.json();
    appUpdateInfo=info;
    const remote=Number(info.version||0);
    const reg=appUpdateReg||("serviceWorker"in navigator?await navigator.serviceWorker.getRegistration():null);
    if(reg){
      appUpdateReg=reg;attachUpdateRegistration(reg);
      const activeVersion=await readServiceWorkerVersion(reg.active);
      const waitingVersion=await readServiceWorkerVersion(reg.waiting);
      const target=Math.max(APP_VERSION,remote);
      const workerNeedsUpdate=activeVersion<APP_VERSION||(!!reg.waiting&&waitingVersion!==target);
      if(remote>APP_VERSION||workerNeedsUpdate){
        if(st)st.textContent=(info.name||("نسخه "+remote))+" · نسخه برنامه: "+APP_VERSION+" · نسخه کش: "+(activeVersion||"قدیمی/نامشخص");
        if(reg.waiting&&waitingVersion===target)setHeaderUpdateState("ready");
        else if(reg.installing)setHeaderUpdateState("downloading");
        else setHeaderUpdateState("new");
        if(manual)toast(reg.waiting&&waitingVersion===target?"نسخه جدید آماده نصب است":"نسخه جدید پیدا شد؛ برای دریافت و نصب روی آیکن بالا بزنید");
        return info;
      }
    }else if(remote>APP_VERSION){
      if(st)st.textContent=(info.name||("نسخه "+remote))+" · نسخه فعلی: "+APP_VERSION;
      setHeaderUpdateState("new");
      if(manual)toast("نسخه جدید پیدا شد؛ برای دریافت روی آیکن بالا بزنید");
      return info;
    }
    setHeaderUpdateState("hidden");
    if(st)st.textContent="برنامه و فایل‌های کش به‌روز هستند · نسخه "+APP_VERSION;
    if(manual)toast("سینماخانه به‌روز است");
    return null;
  }catch(e){
    if(st)st.textContent="بررسی به‌روزرسانی ممکن نشد؛ اتصال اینترنت را بررسی کنید.";
    if(manual)toast("بررسی به‌روزرسانی ممکن نشد");
    console.warn("checkAppUpdate",e);
    return null;
  }
}
function waitForUpdateInstall(reg,worker){
  if(!worker)return Promise.resolve(false);
  if(worker.state==="installed"&&reg.waiting===worker)return Promise.resolve(true);
  return new Promise(resolve=>{
    let finished=false;
    const done=ok=>{if(finished)return;finished=true;clearInterval(poll);clearTimeout(timer);resolve(!!ok);};
    const check=()=>{
      if(worker.state==="installed"&&reg.waiting===worker){done(true);return;}
      if(worker.state==="redundant"){done(false);return;}
    };
    const poll=setInterval(check,200);
    const timer=setTimeout(()=>done(false),120000);
    worker.addEventListener("statechange",check);
    check();
  });
}
async function activateDownloadedUpdate(reg){
  if(!reg?.waiting)throw new Error("نسخه دانلودشده برای فعال‌سازی آماده نیست");
  const version=await readServiceWorkerVersion(reg.waiting);
  if(version!==targetUpdateVersion())throw new Error("نسخه فایل‌های کش با نسخه برنامه یکی نیست؛ از فعال‌سازی نسخه قدیمی جلوگیری شد");
  setHeaderUpdateState("ready");
  const st=updateStatusEl();
  if(st)st.textContent="دانلود نسخه "+version+" کامل شد؛ در حال فعال‌سازی…";
  try{localStorage.setItem("cineva:pending-release-version",String(version));}catch{}
  await new Promise(resolve=>setTimeout(resolve,450));
  appUpdateApproved=true;
  try{
    reg.waiting.postMessage({type:"SKIP_WAITING"});
    clearTimeout(appUpdateReloadTimer);
    appUpdateReloadTimer=setTimeout(()=>{
      if(appUpdateApproved){appUpdateApproved=false;try{location.reload();}catch{location.href="./";}}
    },8000);
    toast("نسخه "+version+" آماده اعمال است؛ صفحه پس از فعال‌سازی تازه می‌شود");
  }catch(e){appUpdateApproved=false;clearTimeout(appUpdateReloadTimer);throw e;}
}
async function startUpdateDownload(){
  if(appUpdateBusy)return;
  appUpdateBusy=true;
  setHeaderUpdateState("downloading");
  try{
    const reg=appUpdateReg||await registerAppSW();
    if(!reg)throw new Error("مرورگر از به‌روزرسانی امن پشتیبانی نمی‌کند");
    appUpdateReg=reg;attachUpdateRegistration(reg);
    const target=targetUpdateVersion();
    if(reg.waiting&&await readServiceWorkerVersion(reg.waiting)===target){
      await activateDownloadedUpdate(reg);return;
    }
    const beforeWaiting=reg.waiting;
    let foundResolve;
    const updateFound=new Promise(resolve=>{foundResolve=resolve;});
    if(reg.installing)foundResolve(reg.installing);
    else reg.addEventListener("updatefound",()=>foundResolve(reg.installing||null),{once:true});
    await reg.update();
    let worker=reg.installing||await Promise.race([updateFound,new Promise(resolve=>setTimeout(()=>resolve(null),18000))]);
    if(worker&&!await waitForUpdateInstall(reg,worker))throw new Error("نصب فایل‌های جدید کامل نشد");
    if(!reg.waiting||reg.waiting===beforeWaiting){
      const latest=reg.waiting?await readServiceWorkerVersion(reg.waiting):0;
      if(latest!==target)throw new Error("مرورگر هنوز فایل‌های نسخه "+target+" را دریافت نکرده است؛ نسخه قدیمی فعال نشد");
    }
    const waitingVersion=await readServiceWorkerVersion(reg.waiting);
    if(waitingVersion!==target)throw new Error("نسخه آماده نصب با نسخه برنامه مطابقت ندارد");
    await activateDownloadedUpdate(reg);
  }catch(e){
    console.warn("startUpdateDownload",e);
    appUpdateApproved=false;clearTimeout(appUpdateReloadTimer);
    setHeaderUpdateState("error");
    toast("دریافت یا نصب نسخه جدید ناموفق بود؛ نسخه قبلی دست‌نخورده ماند");
  }finally{appUpdateBusy=false;}
}
async function installAppUpdate(){
  try{
    const reg=appUpdateReg||("serviceWorker"in navigator?await navigator.serviceWorker.getRegistration():null);
    if(!reg?.waiting){setHeaderUpdateState("new");toast("نسخه جدید هنوز آماده نصب نیست");return;}
    appUpdateReg=reg;
    await activateDownloadedUpdate(reg);
  }catch(e){console.warn("installAppUpdate",e);setHeaderUpdateState("error");toast("نسخه آماده نصب با نسخه برنامه مطابقت ندارد");}
}
function bindAppUpdateUI(){
  const dock=$("cineva-app-update-btn");
  if(dock&&!dock.dataset.bound){dock.dataset.bound="1";dock.onclick=async()=>{
    if(appUpdateBusy)return;
    const info=await checkAppUpdate(true);
    const remote=Number(info?.version||0);
    const active=await readServiceWorkerVersion(appUpdateReg?.active);
    const waiting=await readServiceWorkerVersion(appUpdateReg?.waiting);
    if(remote>APP_VERSION||waiting>active)await startUpdateDownload();
  };}
  const btn=$("app-update-check");
  if(btn&&!btn.dataset.bound){btn.dataset.bound="1";btn.onclick=()=>checkAppUpdate(true);}
  const headerBtn=$("header-update-btn");
  if(headerBtn&&!headerBtn.dataset.bound){
    headerBtn.dataset.bound="1";
    headerBtn.onclick=()=>{
      if(headerBtn.classList.contains("is-new")||headerBtn.classList.contains("is-error")||headerBtn.classList.contains("is-ready"))startUpdateDownload();
    };
  }
  const ver=$("app-version-label");if(ver)ver.textContent="نسخه فعلی: "+APP_VERSION;
}
bindAppUpdateUI();

function showAppliedReleaseNotes(){
  let pending=0;try{pending=Number(localStorage.getItem("cineva:pending-release-version")||0);}catch{}
  if(!pending||pending>APP_VERSION)return;
  const root=$("cinevaReleaseNotes"),list=$("cinevaReleaseNotesList");
  if(!root||!list)return;
  fetch("./update.json?release="+Date.now(),{cache:"no-store"}).then(r=>r.ok?r.json():null).then(info=>{
    if(!info||Number(info.version)<pending)return;
    const changes=Array.isArray(info.changes)?info.changes:[];
    list.replaceChildren();
    changes.forEach(item=>{const li=document.createElement("li");li.textContent=String(item);list.appendChild(li);});
    if(!changes.length){const li=document.createElement("li");li.textContent=String(info.name||("نسخه "+pending))+" نصب شد.";list.appendChild(li);}
    $("cinevaReleaseNotesVersion").textContent=info.name||("نسخه "+pending);
    root.hidden=false;
    try{localStorage.removeItem("cineva:pending-release-version");}catch{}
  }).catch(()=>{});
}
function bindReleaseNotesClose(){
  const root=$("cinevaReleaseNotes");
  const close=()=>{if(root)root.hidden=true;};
  $("cinevaReleaseNotesClose")?.addEventListener("click",close);
  $("cinevaReleaseNotesDone")?.addEventListener("click",close);
  root?.addEventListener("click",e=>{if(e.target===root)close();});
}
bindReleaseNotesClose();
setTimeout(showAppliedReleaseNotes,1100);

const _fillSettingsOld=typeof fillSettings==="function"?fillSettings:null;
if(_fillSettingsOld){window.fillSettings=async function(){await _fillSettingsOld.apply(this,arguments);try{bindAppUpdateUI();}catch{}};}
setTimeout(async()=>{
  await registerAppSW();
  await checkAppUpdate(false);
},1200);
setInterval(()=>checkAppUpdate(false),2*60*1000);

/* ---------- جست‌وجوی خودکار سریال (TVmaze، رایگان) با بازیگران، عکس و تاریخ پخش ---------- */
const TV_GENRE = { Drama:"درام", Comedy:"کمدی", Crime:"جنایی", Action:"اکشن", Thriller:"هیجان‌انگیز", Horror:"ترسناک", Romance:"عاشقانه", "Science-Fiction":"علمی-تخیلی", SciFi:"علمی-تخیلی", Fantasy:"فانتزی", Adventure:"ماجراجویی", Mystery:"معمایی", Anime:"انیمیشن", Family:"خانوادگی", History:"تاریخی", War:"جنگی", Western:"وسترن", Documentary:"مستند", Biography:"بیوگرافی", Sport:"ورزشی", Musical:"موزیکال", Animation:"انیمیشن", Superhero:"ابرقهرمانی" };
/* جستجوی ترکیبی فیلم + سریال: IMDb و TVmaze و Wikipedia. نتیجه فیلم‌ها و سریال‌ها جداگانه محدود نمی‌شوند. */

/* ========== منابع چندگانه فیلم/سریال ========== */
async function srcFanartImages(imdbId, kind){
  const k = fanartKey(); if (!k || !imdbId) return [];
  try{
    const url = (kind === "series")
      ? ("https://webservice.fanart.tv/v3/tv/" + encodeURIComponent(imdbId) + "?api_key=" + encodeURIComponent(k))
      : ("https://webservice.fanart.tv/v3/movies/" + encodeURIComponent(imdbId) + "?api_key=" + encodeURIComponent(k));
    const j = await shotsGet(url, 10000);
    if (!j) return [];
    const urls = [];
    const take = (arr) => (arr||[]).forEach(x => { if (x && x.url) urls.push(x.url); });
    take(j.movieposter); take(j.moviebackground); take(j.moviethumb); take(j.hdmovielogo);
    take(j.tvposter); take(j.tvbanner); take(j.showbackground); take(j.hdtvlogo);
    take(j.characterart); take(j.hdclearart);
    return [...new Set(urls)];
  }catch{ return []; }
}
async function srcOmdbSearch(q){
  const k = omdbKey(); if (!k || !q) return [];
  try{
    const j = await shotsGet(`https://www.omdbapi.com/?apikey=${encodeURIComponent(k)}&s=${encodeURIComponent(q)}&type=movie`, 9000);
    const j2 = await shotsGet(`https://www.omdbapi.com/?apikey=${encodeURIComponent(k)}&s=${encodeURIComponent(q)}&type=series`, 9000);
    const out = [];
    for (const x of (j?.Search||[])) out.push({ title:x.Title, year:x.Year, kind:"movie", poster:x.Poster&&x.Poster!=="N/A"?x.Poster:"", subtitle:"OMDb", source:"omdb", id:x.imdbID, imdbId:x.imdbID });
    for (const x of (j2?.Search||[])) out.push({ title:x.Title, year:x.Year, kind:"series", poster:x.Poster&&x.Poster!=="N/A"?x.Poster:"", subtitle:"OMDb", source:"omdb", id:x.imdbID, imdbId:x.imdbID });
    return out;
  }catch{ return []; }
}
async function srcOmdbById(imdbId){
  const k = omdbKey(); if (!k || !imdbId) return null;
  try{ return await shotsGet(`https://www.omdbapi.com/?apikey=${encodeURIComponent(k)}&i=${encodeURIComponent(imdbId)}&plot=full`, 9000); }catch{ return null; }
}
async function srcTraktSearch(q){
  const k = traktKey(); if (!k || !q) return [];
  try{
    const r = await fetch("https://api.trakt.tv/search/movie,show?query="+encodeURIComponent(q)+"&limit=15", {
      headers: { "Content-Type":"application/json", "trakt-api-version":"2", "trakt-api-key": k }
    });
    if (!r.ok) return [];
    const j = await r.json();
    return (j||[]).map(x => {
      const m = x.movie || x.show; if (!m) return null;
      return { title:m.title, year:m.year||"", kind:x.type==="show"?"series":"movie", poster:"", subtitle:"Trakt", source:"trakt", id:m.ids?.imdb||m.ids?.trakt, imdbId:m.ids?.imdb||"", rate:"" };
    }).filter(Boolean);
  }catch{ return []; }
}
async function srcArchiveSearch(q){
  try{
    const j = await shotsGet("https://archive.org/advancedsearch.php?q="+encodeURIComponent('(title:("'+q+'") AND (mediatype:movies OR collection:feature_films OR collection:opensource_movies))')+"&fl[]=identifier&fl[]=title&fl[]=year&fl[]=description&rows=12&page=1&output=json", 10000);
    return (j?.response?.docs||[]).map(d => ({
      title: d.title, year: String(d.year||"").slice(0,4), kind:"movie",
      poster: d.identifier ? `https://archive.org/services/img/${d.identifier}` : "",
      subtitle:"Archive.org", source:"archive", id:d.identifier, desc:Array.isArray(d.description)?d.description[0]:(d.description||"")
    }));
  }catch{ return []; }
}
async function srcJikanSearch(q){
  try{
    const [a,b] = await Promise.all([
      shotsGet("https://api.jikan.moe/v4/anime?q="+encodeURIComponent(q)+"&limit=8", 9000),
      shotsGet("https://api.jikan.moe/v4/manga?q="+encodeURIComponent(q)+"&limit=0", 1000).catch(()=>null)
    ]);
    return (a?.data||[]).map(x => ({
      title: x.title_english || x.title, year: String(x.year||x.aired?.from||"").slice(0,4),
      kind: /movie/i.test(x.type||"") ? "movie" : "series",
      poster: x.images?.jpg?.image_url || "", subtitle:"Jikan/MAL", source:"jikan", id:String(x.mal_id), rate:x.score?String(x.score):""
    }));
  }catch{ return []; }
}
async function srcAniListSearch(q){
  try{
    const body = JSON.stringify({
      query: `query ($search: String) { Page(perPage: 10) { media(search: $search, type: ANIME) { id title { romaji english native } seasonYear averageScore coverImage { large } format description(asHtml: false) } } }`,
      variables: { search: q }
    });
    const r = await fetch("https://graphql.anilist.co", { method:"POST", headers:{ "Content-Type":"application/json", "Accept":"application/json" }, body });
    if (!r.ok) return [];
    const j = await r.json();
    return (j?.data?.Page?.media||[]).map(x => ({
      title: x.title?.english || x.title?.romaji || x.title?.native,
      year: x.seasonYear || "",
      kind: /MOVIE/i.test(x.format||"") ? "movie" : "series",
      poster: x.coverImage?.large || "",
      subtitle: "AniList", source:"anilist", id:String(x.id),
      rate: x.averageScore ? (x.averageScore/10).toFixed(1) : "",
      desc: (x.description||"").replace(/<[^>]+>/g,"")
    }));
  }catch{ return []; }
}
async function srcKitsuSearch(q){
  try{
    const j = await shotsGet("https://kitsu.io/api/edge/anime?filter[text]="+encodeURIComponent(q)+"&page[limit]=8", 9000);
    return (j?.data||[]).map(x => {
      const a = x.attributes||{};
      return {
        title: a.titles?.en || a.canonicalTitle || a.titles?.en_jp,
        year: String(a.startDate||"").slice(0,4),
        kind: /movie/i.test(a.subtype||"") ? "movie" : "series",
        poster: a.posterImage?.medium || a.posterImage?.small || "",
        subtitle: "Kitsu", source:"kitsu", id:x.id,
        rate: a.averageRating ? (Number(a.averageRating)/10).toFixed(1) : ""
      };
    });
  }catch{ return []; }
}
async function srcShikimoriSearch(q){
  try{
    const j = await shotsGet("https://shikimori.one/api/animes?search="+encodeURIComponent(q)+"&limit=8", 9000);
    return (Array.isArray(j)?j:[]).map(x => ({
      title: x.name || x.russian, year: String(x.aired_on||"").slice(0,4),
      kind: /movie/i.test(x.kind||"") ? "movie" : "series",
      poster: x.image?.original ? "https://shikimori.one"+x.image.original : "",
      subtitle: "Shikimori", source:"shikimori", id:String(x.id), rate:x.score?String(x.score):""
    }));
  }catch{ return []; }
}
async function srcFaWikiSearch(q){
  try{
    const j = await shotsGet("https://fa.wikipedia.org/w/api.php?origin=*&format=json&action=query&list=search&srlimit=8&srsearch="+encodeURIComponent(q+" فیلم"), 9000);
    const out=[];
    for (const pg of (j?.query?.search||[]).slice(0,6)){
      try{
        const s = await fetch("https://fa.wikipedia.org/api/rest_v1/page/summary/"+encodeURIComponent(pg.title)).then(r=>r.ok?r.json():null);
        if (!s) continue;
        const blob = (s.title||"")+" "+(s.description||"")+" "+(s.extract||"");
        if (!/فیلم|سریال|انیمه|انیمیشن/.test(blob)) continue;
        out.push({
          title: cleanT(s.title||pg.title), year:"", kind:/سریال/.test(blob)?"series":"movie",
          poster: s.thumbnail?.source || "", subtitle:"ویکی‌پدیای فارسی", source:"fawiki",
          id: String(s.pageid||pg.pageid), desc: s.extract||""
        });
      }catch{}
    }
    return out;
  }catch{ return []; }
}
async function fillFromOmdb(item){
  try{
    let id = item.imdbId;
    if (!id && item.title){
      const hits = await srcOmdbSearch(item.title);
      const hit = (hits||[]).map(x=>({x,sc:titleMatchScore(x.title,item.title)}))
        .filter(z=>z.sc>=90 && (!item.year || !z.x.year || yearClose(z.x.year,item.year)))
        .sort((a,b)=>b.sc-a.sc)[0]?.x;
      if (hit?.imdbId) id = hit.imdbId;
    }
    if (!id) return false;
    const info = await srcOmdbById(id);
    if (!info || info.Response === "False") return false;
    if (titleMatchScore(info.Title||"", item.title||"")<90 || (info.Type && (isSeries(item)?info.Type!=="series":info.Type!=="movie")) || (item.year && info.Year && !yearClose(String(info.Year).slice(0,4),item.year))) return false;
    if (!item.imdbId && info.imdbID) item.imdbId = info.imdbID;
    if (!item.year && info.Year) item.year = String(info.Year).slice(0,4);
    if (!item.runtime && info.Runtime) item.runtime = parseInt(info.Runtime,10)||item.runtime;
    if (!item.rate && info.imdbRating && info.imdbRating!=="N/A") item.rate = info.imdbRating;
    if (!item.poster && info.Poster && info.Poster!=="N/A") item.poster = info.Poster;
    if (!item.desc && info.Plot && info.Plot!=="N/A") item.desc = info.Plot;
    if (!(item.genres||[]).length && info.Genre && info.Genre!=="N/A") item.genres = info.Genre.split(",").map(s=>s.trim()).filter(Boolean);
    if (!item.director && info.Director && info.Director!=="N/A") item.director = info.Director;
    if (!item.actors && info.Actors && info.Actors!=="N/A") item.actors = info.Actors;
    if (!item.country && info.Country && info.Country!=="N/A") item.country = info.Country;
    item.metaSource = (item.metaSource?item.metaSource+" + ":"") + "OMDb";
    return true;
  }catch{ return false; }
}


const liveSuggest = (()=>{
 let timer=null, request=0;
 const box=$("a-suggest"), input=$("a-q"), results=$("a-results");
 const close=()=>{box.hidden=true;box.innerHTML="";};
 const dedupe=arr=>{const map=new Map();for(const x of arr){if(!x?.title)continue;const key=normName(x.title)+"|"+(x.year||"")+"|"+(x.kind||"");if(!map.has(key))map.set(key,x);}return [...map.values()];};
 const renderRows=(arr,target,full=false)=>{
  // Film entries first, then series, but both remain in the same results list.
  const all=dedupe(arr).sort((a,b)=>(a.kind==="movie"?0:1)-(b.kind==="movie"?0:1));
  const items=all.slice(0,target===box?12:100);
  target.dataset.items=JSON.stringify(items);
  const header=target===results?`<div class="search-results-head"><b>نتایج فیلم و سریال</b><small>${all.length} نتیجه پیدا شد · فیلم‌ها و سریال‌ها با هم نمایش داده می‌شوند</small></div>`:"";
  target.innerHTML=header+(items.length?items.map((x,i)=>`<div class="cinema-suggestion" tabindex="0" data-cinema-result="${i}"><img src="${esc(String(x.poster||""))}" alt="" onerror="this.style.display='none'"><div class="suggest-meta"><b>${esc(x.title)}</b><small>${esc(x.year||"سال نامشخص")} · ${x.kind==="series"?"سریال":"فیلم"}${x.subtitle?" · "+esc(x.subtitle):""}${x.rate?" · ★ "+esc(String(x.rate)):""}</small></div><span class="suggest-type">${x.kind==="series"?"📺 سریال":"🎬 فیلم"}</span></div>`).join(""):`<div class="cinema-suggestion"><div class="suggest-meta"><small>${full?"هیچ فیلم یا سریالی با این عنوان در منابع پاسخ‌گو پیدا نشد.":"نتیجه‌ای پیدا نشد"}</small></div></div>`);
  if(target===box)box.hidden=false;
 };
 const wikipediaSearch=async(term,forcedKind)=>{
  try{const u="https://en.wikipedia.org/w/api.php?origin=*&format=json&action=query&list=search&srnamespace=0&srlimit=20&srsearch="+encodeURIComponent(term);
   const j=await fetch(u).then(r=>r.ok?r.json():null);
   return await Promise.all((j?.query?.search||[]).slice(0,12).map(async pg=>{try{
    const d=await fetch("https://en.wikipedia.org/api/rest_v1/page/summary/"+encodeURIComponent(pg.title)).then(r=>r.ok?r.json():null);if(!d)return null;
    const combined=pg.title+" "+(d.description||"")+" "+String(d.extract||"").slice(0,400);
    const movieSignal=/\b(film|movie|cinema|feature film)\b/i.test(combined), seriesSignal=/\b(television series|tv series|web series|miniseries|animated series)\b/i.test(combined);
    const kind=forcedKind||(movieSignal&&!seriesSignal?"movie":seriesSignal?"series":/film|movie/i.test(term)?"movie":"series");
    const title=pg.title.replace(/\s*\((?:film|movie|\d{4} film)\)\s*$/i,"");
    return {title,year:(String(pg.title).match(/\b(?:19|20)\d{2}\b/)||[])[0]||"",kind,poster:d.thumbnail?.source||"",subtitle:"Wikipedia",source:"wiki",id:pg.pageid,desc:d.extract||""};
   }catch{return null;}}));
  }catch{return []}
 };
 const search=async(q,full=false,forcedKind=null)=>{
  q=q.trim();if(q.length<2)return;
  const id=++request;
  if(full){results.innerHTML=`<div class="search-results-head"><b>در حال جست‌وجو در چند منبع…</b><small>IMDb · TVMaze · Cinemeta · iTunes · ویکی‌دیتا · ویکی‌پدیا</small></div>`;results.style.display="block";}
  else{box.hidden=false;box.innerHTML=`<div class="cinema-suggestion"><div class="suggest-meta"><small>در حال پیشنهاد…</small></div></div>`;}
  const jobs=[];
  const qn = normName(q).toLowerCase();

  /* ۱) IMDb */
  jobs.push(fetch("https://v2.sg.media-imdb.com/suggestion/x/"+encodeURIComponent(q)+".json").then(r=>r.ok?r.json():null).then(j=>(j?.d||[]).filter(x=>/^tt/.test(x.id||"") && !/tvEpisode|videoGame|podcastSeries/i.test(String(x.qid||""))).map(x=>({title:x.l,year:x.y||x.year||"",kind:/tvSeries|tvMiniSeries|tvSpecial|tvShort/i.test(String(x.qid||""))?"series":"movie",poster:x.i?.imageUrl||"",subtitle:x.s||"IMDb",source:"imdb",id:x.id,imdbId:x.id}))).catch(()=>[]));

  /* ۲) TVMaze */
  jobs.push(fetch("https://api.tvmaze.com/search/shows?q="+encodeURIComponent(q).replace(/%20/g,"+")).then(r=>r.ok?r.json():[]).then(j=>(j||[]).slice(0,15).map(({show})=>({title:show.name,year:(show.premiered||"").slice(0,4),kind:"series",poster:show.image?.medium||"",subtitle:"TVMaze",source:"tvmaze",id:show.id,raw:show}))).catch(()=>[]));

  /* ۳) Cinemeta (Stremio) */
  jobs.push((async()=>{
    try{
      const [a,b] = await Promise.all([
        shotsGet("https://v3-cinemeta.strem.io/catalog/movie/top/search="+encodeURIComponent(q)+".json", 9000),
        shotsGet("https://v3-cinemeta.strem.io/catalog/series/top/search="+encodeURIComponent(q)+".json", 9000)
      ]);
      const out=[];
      for (const m of (a?.metas||[]).slice(0,12)){
        out.push({ title:m.name, year:String(m.releaseInfo||"").match(/\d{4}/)?.[0]||"", kind:"movie", poster:m.poster||"", subtitle:"Cinemeta", source:"cinemeta", id:m.id, imdbId:m.id, rate:m.imdbRating||"" });
      }
      for (const m of (b?.metas||[]).slice(0,12)){
        out.push({ title:m.name, year:String(m.releaseInfo||"").match(/\d{4}/)?.[0]||"", kind:"series", poster:m.poster||"", subtitle:"Cinemeta", source:"cinemeta", id:m.id, imdbId:m.id, rate:m.imdbRating||"" });
      }
      return out;
    }catch{ return []; }
  })());

  /* ۴) iTunes Search (رایگان، بدون کلید) */
  jobs.push((async()=>{
    try{
      const [mo,tv] = await Promise.all([
        fetch("https://itunes.apple.com/search?media=movie&entity=movie&limit=15&term="+encodeURIComponent(q)).then(r=>r.ok?r.json():null),
        fetch("https://itunes.apple.com/search?media=tvShow&entity=tvSeason&limit=12&term="+encodeURIComponent(q)).then(r=>r.ok?r.json():null)
      ]);
      const out=[];
      for (const x of (mo?.results||[])){
        out.push({ title:x.trackName||x.collectionName||"", year:String(x.releaseDate||"").slice(0,4), kind:"movie", poster:(x.artworkUrl100||"").replace("100x100bb","400x400bb"), subtitle:"iTunes", source:"itunes", id:String(x.trackId||x.collectionId||""), rate:"" });
      }
      for (const x of (tv?.results||[])){
        const name = (x.collectionName||x.trackName||"").replace(/\s*[,:\-].*$/,"").trim();
        out.push({ title:name||x.artistName, year:String(x.releaseDate||"").slice(0,4), kind:"series", poster:(x.artworkUrl100||"").replace("100x100bb","400x400bb"), subtitle:"iTunes", source:"itunes", id:String(x.collectionId||x.trackId||""), rate:"" });
      }
      return out.filter(x=>x.title);
    }catch{ return []; }
  })());

  /* ۵) ویکی‌دیتا — فیلم و سریال */
  jobs.push((async()=>{
    try{
      const j = await shotsGet("https://www.wikidata.org/w/api.php?origin=*&action=wbsearchentities&format=json&language=en&type=item&limit=12&search="+encodeURIComponent(q), 9000);
      const out=[];
      for (const h of (j?.search||[])){
        const d = String(h.description||"").toLowerCase();
        const isS = /television|tv series|miniseries|web series/.test(d);
        const isM = /film|movie|motion picture/.test(d);
        if (!isS && !isM) continue;
        const y = (h.description||"").match(/\b(19|20)\d{2}\b/)?.[0] || "";
        out.push({ title:h.label, year:y, kind:isS?"series":"movie", poster:"", subtitle:"Wikidata", source:"wikidata", id:h.id, rate:"" });
      }
      return out;
    }catch{ return []; }
  })());

  /* ۶) ویکی‌پدیا */
  const wikiTerms=full?(forcedKind==="movie"?[q+" film",q+" movie",q]:forcedKind==="series"?[q+" television series",q+" tv series",q]:[q+" film",q+" movie",q]):[q+" film",q];
  wikiTerms.forEach((term,i)=>jobs.push(wikipediaSearch(term,forcedKind||(full&&i<2?"movie":null))));

  /* ۷) TMDB اگر کلید باشد */
  const tk = (typeof tmKey==="function"?tmKey():"");
  if (tk){
    jobs.push(fetch(`https://api.themoviedb.org/3/search/multi?api_key=${tk}&language=en-US&query=${encodeURIComponent(q)}&page=1`).then(r=>r.ok?r.json():null).then(j=>(j?.results||[]).filter(x=>x.media_type==="movie"||x.media_type==="tv").slice(0,15).map(x=>({title:x.title||x.name,year:String(x.release_date||x.first_air_date||"").slice(0,4),kind:x.media_type==="tv"?"series":"movie",poster:x.poster_path?("https://image.tmdb.org/t/p/w185"+x.poster_path):"",subtitle:"TMDB",source:"tmdb",id:x.id,rate:x.vote_average?Number(x.vote_average).toFixed(1):""}))).catch(()=>[]));
  }

  /* OMDb / Trakt با کلید */
  jobs.push(srcOmdbSearch(q));
  jobs.push(srcTraktSearch(q));
  /* منابع رایگان بیشتر */
  jobs.push(srcArchiveSearch(q));
  jobs.push(srcJikanSearch(q));
  jobs.push(srcAniListSearch(q));
  jobs.push(srcKitsuSearch(q));
  jobs.push(srcShikimoriSearch(q));
  jobs.push(srcFaWikiSearch(q));

  const gathered=await Promise.all(jobs);
  let all=dedupe(gathered.flat().filter(Boolean)).filter(x=>!forcedKind||x.kind===forcedKind);

  /* رتبه‌بندی: پیشوند نام نوشته‌شده + منبع معتبر */
  const rank = x => {
    const t = normName(x.title||"").toLowerCase();
    let s = 0;
    if (t === qn) s += 200;
    else if (t.startsWith(qn)) s += 140;
    else if (t.includes(" "+qn) || t.includes(qn)) s += 60;
    const toks = qn.split(/\s+/).filter(Boolean);
    if (toks.length > 1 && toks.every(tok => t.includes(tok))) s += 40;
    if (x.source === "imdb") s += 25;
    if (x.source === "cinemeta") s += 18;
    if (x.source === "tmdb") s += 20;
    if (x.source === "omdb") s += 22;
    if (x.source === "trakt") s += 16;
    if (x.source === "tvmaze" && x.kind==="series") s += 15;
    if (x.source === "itunes") s += 10;
    if (x.source === "fawiki") s += 12;
    if (x.source === "jikan" || x.source === "anilist" || x.source === "kitsu") s += 8;
    if (x.poster) s += 8;
    if (x.rate) s += 5;
    return s;
  };
  all = all.sort((a,b) => rank(b) - rank(a) || (a.kind==="movie"?0:1)-(b.kind==="movie"?0:1));

  if(id!==request||input.value.trim()!==q)return;
  if(full){renderRows(all,results,true);results.scrollIntoView({block:"nearest",behavior:"smooth"});}
  else renderRows(all,box,false);
 };
 const choose=async item=>{
  close();
  if(item.source==="tvmaze"){
   toast("در حال دریافت اطلاعات کامل سریال…");
   try{const show=await fetch(`https://api.tvmaze.com/shows/${item.id}?embed[]=cast&embed[]=nextepisode`).then(r=>r.json());const eps=await fetch(`https://api.tvmaze.com/shows/${show.id}/episodes`).then(r=>r.json());const seasonsInfo=await fetch(`https://api.tvmaze.com/shows/${show.id}/seasons`).then(r=>r.ok?r.json():[]).catch(()=>[]);const seasonDates=(seasonsInfo||[]).map(x=>({season:Number(x.number),date:x.premiereDate||""}));const today=new Date();today.setHours(0,0,0,0);const next=(eps||[]).filter(ep=>ep.airdate&&new Date(ep.airdate+"T12:00:00")>=today).sort((a,b)=>a.airdate.localeCompare(b.airdate))[0]||show._embedded?.nextepisode;
    openTarget({kind:"series",title:show.name,year:(show.premiered||"").slice(0,4),genres:(show.genres||[]).map(g=>TV_GENRE[g]).filter(g=>GENRES.includes(g)),country:show.network?.country?.name||show.webChannel?.country?.name||"",rate:show.rating?.average||"",poster:show.image?.original||show.image?.medium||"",desc:(show.summary||"").replace(/<[^>]*>/g,""),actors:(show._embedded?.cast||[]).slice(0,10).map(c=>c.person.name).join("، "),director:(show.createdBy||[]).map(c=>c.name).join("، "),tvmazeId:show.id,totalSeasons:show.seasons||Math.max(0,...(eps||[]).map(x=>x.season||0)),totalEpisodes:(eps||[]).length,seasonCounts:Object.entries((eps||[]).reduce((acc,ep)=>{acc[ep.season]=Math.max(acc[ep.season]||0,Number(ep.number)||0);return acc;},{})).map(([season,episodes])=>({season:Number(season),episodes,airDate:(seasonDates.find(x=>x.season===Number(season))||{}).date||""})),seasonDates,nextAir:next?.airdate||"",nextAirStamp:next?.airstamp||"",nextAirName:next?.name||"",nextAirSeason:next?.season||0,nextAirEpisode:next?.number||0,airDay:next?.airdate?new Date(next.airdate+"T12:00:00").getDay():null});
   }catch{toast("دریافت اطلاعات سریال ناموفق بود");}return;
  }
  if(item.kind==="series"){
   try{
    const found=await fetch("https://api.tvmaze.com/search/shows?q="+encodeURIComponent(item.title)).then(r=>r.ok?r.json():[]);
    const show=found.find(x=>String(x.show?.name||"").toLowerCase()===String(item.title||"").toLowerCase())?.show;
    if(show){
     const [eps,seasonsInfo]=await Promise.all([fetch(`https://api.tvmaze.com/shows/${show.id}/episodes`).then(r=>r.ok?r.json():[]),fetch(`https://api.tvmaze.com/shows/${show.id}/seasons`).then(r=>r.ok?r.json():[])]);
     const counts={};(eps||[]).forEach(ep=>{if(ep.season&&ep.number)counts[ep.season]=Math.max(counts[ep.season]||0,Number(ep.number));});
     const seasonDates=(seasonsInfo||[]).map(x=>({season:Number(x.number),date:x.premiereDate||""}));
     const seasonCounts=Object.keys(counts).map(season=>({season:Number(season),episodes:counts[season],airDate:(seasonDates.find(x=>x.season===Number(season))||{}).date||""}));
     const today=new Date();today.setHours(0,0,0,0);const next=(eps||[]).filter(ep=>ep.airdate&&new Date(ep.airdate+"T12:00:00")>=today).sort((a,b)=>String(a.airdate).localeCompare(String(b.airdate)))[0];
     openTarget({kind:"series",title:show.name,year:(show.premiered||item.year||"").slice(0,4),poster:show.image?.original||show.image?.medium||item.poster||"",genres:(show.genres||[]).map(g=>TV_GENRE[g]).filter(g=>GENRES.includes(g)),desc:(show.summary||item.desc||"").replace(/<[^>]*>/g,""),tvmazeId:show.id,totalSeasons:show.seasons||seasonCounts.length,totalEpisodes:(eps||[]).length,seasonCounts,seasonDates,nextAir:next?.airdate||"",nextAirStamp:next?.airstamp||"",nextAirName:next?.name||"",nextAirSeason:next?.season||0,nextAirEpisode:next?.number||0});
     return;
    }
   }catch{}
  }
  const m={kind:item.kind||"movie",title:item.title,year:item.year||"",poster:item.poster||"",genres:[],country:"",rate:"",myRate:0,desc:item.desc||"",actors:"",director:"",tags:[],collection:"",autoTags:[],collectionMembers:[],imdbId:(item.source==="imdb"&&item.id)?String(item.id):"",metaLoading:true};openTarget(m);if(item.desc){m.desc=item.desc;pending=m;}enrichWiki(m);
 };
 input.addEventListener("input",()=>{const q=input.value.trim();clearTimeout(timer);if(q.length<2){close();return;}timer=setTimeout(()=>search(q,false),350);});
 input.addEventListener("keydown",e=>{if(e.key==="Escape")close();if(e.key==="Enter"){e.preventDefault();clearTimeout(timer);const q=input.value.trim();if(q.length>=2)search(q,true);}});
 document.addEventListener("click",e=>{const row=e.target.closest("[data-cinema-result]");if(!row)return;const parent=row.closest("#a-suggest,#a-results");const items=JSON.parse(parent?.dataset.items||"[]"),item=items[Number(row.dataset.cinemaResult)];if(item)choose(item);});
 document.addEventListener("click",e=>{if(!box.contains(e.target)&&e.target!==input)close();});
 return {search,close};
})();
$("a-go").onclick=()=>{const q=$("a-q").value.trim();if(q.length<2)return toast("حداقل دو حرف از عنوان را بنویس");openFullSearchType(q);};
function openFullSearchType(q){
 const results=$("a-results");results.style.display="block";
 results.innerHTML=`<div class="search-kind-panel"><b>جستجوی دقیق برای «${esc(q)}»</b><p class="hint">نوع محتوا را انتخاب کن تا جستجوی کامل فقط در همان دسته انجام شود.</p><div class="actions"><button class="btn btn-primary" data-full-kind="movie">🎬 جستجوی فیلم</button><button class="btn btn-primary" data-full-kind="series">📺 جستجوی سریال</button></div></div>`;
 results.querySelectorAll("[data-full-kind]").forEach(btn=>btn.onclick=()=>liveSuggest.search(q,true,btn.dataset.fullKind));
 results.scrollIntoView({block:"nearest",behavior:"smooth"});
}
async function enrichWiki(item){try{const q=encodeURIComponent(item.title+" "+(item.year||"")+(item.kind==="series"?" television series":" film"));const r=await fetch("https://en.wikipedia.org/w/api.php?origin=*&action=query&format=json&list=search&srsearch="+q+"&srlimit=3");const j=await r.json();const page=j.query?.search?.[0];if(!page)return;const sum=await fetch("https://en.wikipedia.org/api/rest_v1/page/summary/"+encodeURIComponent(page.title)).then(r=>r.json());if(pending!==item)return;item.desc=item.desc||sum.extract||"";item.poster=item.poster||sum.thumbnail?.source||"";item.titleFa=item.titleFa||"";pending=item;fill("t-poster",item.poster||"");if(item.desc)$("t-title").innerHTML=ttl(item); }catch{}}

/* ---------- ابزارهای فارسی‌سازی (ژانر، کشور، مجموعه، برچسب) ---------- */
const FA_CC={US:"آمریکا",GB:"انگلیس",KR:"کره جنوبی",AE:"امارات",SA:"عربستان",RU:"روسیه"};
function faCountry(code,fallback){
 if(FA_CC[code])return FA_CC[code];
 try{const n=new Intl.DisplayNames(["fa"],{type:"region"}).of(code);if(n&&n!==code)return n;}catch{}
 return fallback||code||"";
}
let _enCC=null;
function faCountryFromEn(text){
 if(!_enCC){_enCC={};try{const dn=new Intl.DisplayNames(["en"],{type:"region"});for(let a=65;a<=90;a++)for(let b=65;b<=90;b++){const c=String.fromCharCode(a,b),n=dn.of(c);if(n&&n!==c&&!_enCC[n.toLowerCase()])_enCC[n.toLowerCase()]=c;}}catch{}_enCC["usa"]="US";_enCC["u.s."]="US";_enCC["uk"]="GB";_enCC["england"]="GB";}
 return String(text||"").split(/\n|,|•|\//).map(x=>x.replace(/\[[^\]]*\]/g,"").trim()).filter(Boolean).map(n=>{const c=_enCC[n.toLowerCase()];return c?faCountry(c,n):n;}).filter((v,i,a)=>a.indexOf(v)===i).join("، ");
}
const EN_GENRE_FA=[[/science fiction|sci-?fi/i,"علمی-تخیلی"],[/superhero/i,"ابرقهرمانی"],[/action/i,"اکشن"],[/adventure/i,"ماجراجویی"],[/animat/i,"انیمیشن"],[/comedy/i,"کمدی"],[/crime/i,"جنایی"],[/documentary/i,"مستند"],[/drama/i,"درام"],[/family/i,"خانوادگی"],[/fantasy/i,"فانتزی"],[/histor/i,"تاریخی"],[/horror/i,"ترسناک"],[/music/i,"موزیکال"],[/mystery/i,"معمایی"],[/romanc/i,"عاشقانه"],[/thriller/i,"هیجان‌انگیز"],[/\bwar\b/i,"جنگی"],[/western/i,"وسترن"],[/biograph/i,"بیوگرافی"],[/sport/i,"ورزشی"],[/noir/i,"نوآر"],[/survival/i,"بقا"],[/short/i,"کوتاه"]];
function faGenres(text){const out=[];String(text||"").split(/\n|,|•|\//).forEach(g=>{EN_GENRE_FA.forEach(([re,fa])=>{if(re.test(g)&&!out.includes(fa))out.push(fa);});});return out;}
function faCollName(n){n=String(n||"").trim();if(!n||/[\u0600-\u06ff]/.test(n))return n;return "مجموعه "+n.replace(/\s*(collection|series|franchise|trilogy|saga)$/i,"").trim();}
function setAutoTags(item,auto){
 const old=new Set(item.autoTags||[]);
 item.autoTags=[...new Set((auto||[]).filter(Boolean))].slice(0,30);
 item.tags=[...new Set([...(item.tags||[]).filter(x=>!old.has(x)),...item.autoTags])];
}

/* ---------- برچسب‌های موضوعی فارسی (از کلیدواژه‌های فیلم) و ژانرهای دقیق‌تر ---------- */
const KW_FA=[
 [/serial killer/,"قاتل زنجیره‌ای"],[/murder|homicide|killing/,"قتل"],[/psycholog/,"روانشناسی"],
 [/mental (illness|disorder|health)|schizophren|bipolar|insanity|paranoi|psychiatr/,"اختلال روانی"],
 [/trauma|ptsd/,"تروما"],[/depress/,"افسردگی"],[/suicide/,"خودکشی"],[/obsess/,"وسواس"],[/manipulat|gaslight/,"دستکاری روانی"],
 [/identity|amnesia|memory loss/,"هویت و حافظه"],[/dream|subconscious|lucid/,"رؤیا و ناخودآگاه"],[/simulat|virtual reality|matrix/,"شبیه‌سازی و واقعیت مجازی"],
 [/time travel|time loop/,"سفر در زمان"],[/parallel (universe|world)|multiverse|alternate (reality|universe)/,"جهان‌های موازی"],
 [/artificial intelligence|android|cyborg|machine/,"هوش مصنوعی"],[/robot/,"ربات"],[/alien|extraterrestrial|ufo/,"موجودات فضایی"],
 [/space (travel|mission|station|exploration)|astronaut|outer space|spacecraft|black hole/,"سفر فضایی"],
 [/dystopi/,"دنیای ویران‌شهری"],[/post-?apocalyp|apocalyp/,"پساآخرالزمان"],[/zombie/,"زامبی"],[/vampire/,"خون‌آشام"],[/werewolf/,"گرگینه"],
 [/ghost|haunt/,"روح و خانه‌ی تسخیرشده"],[/demon|possess|exorcis|satan/,"تسخیر شیطانی"],[/witch|magic|sorcer|wizard/,"جادو"],[/supernatural/,"ماوراءطبیعی"],[/monster|creature/,"هیولا"],[/slasher/,"اسلشر"],
 [/detective|investigat|whodunit/,"کارآگاهی"],[/police|cop\b|policeman/,"پلیس"],[/heist|robbery|bank robber|burglar/,"سرقت"],[/kidnap|abduct|hostage/,"آدم‌ربایی"],
 [/revenge|vengeance|vigilante/,"انتقام"],[/betray|double cross/,"خیانت"],[/corrupt/,"فساد"],[/mafia|organized crime|gangster|crime boss|mob\b/,"مافیا و باندهای تبهکار"],
 [/drug|cartel|addict|narcotic/,"مواد مخدر و اعتیاد"],[/prison|jail|inmate|incarcerat/,"زندان"],[/courtroom|trial|lawyer|attorney|legal/,"دادگاه و قانون"],
 [/spy|espionage|secret agent|cia\b|kgb/,"جاسوسی"],[/terroris|bomb/,"تروریسم"],[/conspirac|cover-?up/,"توطئه"],[/politic|election|president|government|senator/,"سیاست"],
 [/journalis|reporter|newspaper/,"روزنامه‌نگاری"],[/world war ii|ww2|second world war/,"جنگ جهانی دوم"],[/world war i\b|first world war|wwi\b/,"جنگ جهانی اول"],
 [/vietnam war/,"جنگ ویتنام"],[/nazi|holocaust|concentration camp/,"نازی‌ها و هولوکاست"],[/cold war/,"جنگ سرد"],[/soldier|military|army|battle|war\b/,"جنگ"],
 [/love triangle/,"مثلث عشقی"],[/couple|lovers|love story|romantic relationship|soulmate|first love|falling in love|romance/,"عاشقانه دونفره"],
 [/^love$|in love|unrequited/,"عشق"],[/extramarital|affair|adulter|infidelity/,"خیانت زناشویی"],[/marriage|wedding|husband|wife|divorce/,"ازدواج و زندگی مشترک"],[/breakup|heartbreak/,"جدایی و دلشکستگی"],
 [/father[- ]son/,"رابطه‌ی پدر و پسر"],[/father[- ]daughter/,"رابطه‌ی پدر و دختر"],[/mother[- ]son|mother[- ]daughter|motherhood/,"رابطه‌ی مادر و فرزند"],[/sibling|brother|sister/,"خواهر و برادر"],
 [/family (relationship|drama|secret)|dysfunctional family|family/,"روابط خانوادگی"],[/orphan/,"یتیمی"],[/friendship|best friend|buddy/,"دوستی"],[/lonel|isolation/,"تنهایی"],
 [/grief|bereave|death of|loss of|funeral|mourning/,"سوگ و فقدان"],[/death|dying|terminal ill|cancer/,"مرگ و بیماری"],[/redemption|forgiveness|guilt/,"رستگاری و عذاب وجدان"],
 [/poverty|homeless|working class/,"فقر"],[/social (class|inequality)|class (struggle|system|conflict)|rich and poor|wealth|inequality/,"تضاد طبقاتی"],[/racism|racial|discriminat/,"تبعیض و نژادپرستی"],
 [/immigra|refugee/,"مهاجرت"],[/slavery|slave/,"برده‌داری"],[/feminis|women'?s rights|misogyn/,"حقوق زنان"],[/lgbt|gay|lesbian|homosexual|transgender/,"همجنس‌گرایی و LGBT"],
 [/survival|stranded|castaway/,"بقا"],[/island|wilderness|jungle|desert/,"طبیعت وحشی"],[/mountain|climb|expedition/,"کوهنوردی و اکتشاف"],[/road trip|journey|travel/,"سفر"],
 [/treasure|quest/,"گنج و جست‌وجو"],[/pirate/,"دزدان دریایی"],[/submarine|ocean|ship|shipwreck|sea\b|sailing/,"دریا"],[/plane|airplane|aircraft|pilot|flight/,"هوانوردی"],
 [/disaster|earthquake|tsunami|volcano|flood|hurricane|asteroid|meteor/,"فاجعه‌ی طبیعی"],[/pandemic|epidemic|virus|outbreak|infection|plague/,"اپیدمی و ویروس"],
 [/high school|school|student|teenager|teen\b/,"مدرسه و نوجوانی"],[/college|universit|campus/,"دانشگاه"],[/teacher|professor|mentor/,"معلم و شاگرد"],[/coming of age|adolescen|growing up/,"بلوغ و رشد"],[/child|childhood|kid/,"کودکی"],
 [/music|musician|band|singer|concert|rock/,"موسیقی"],[/danc|ballet/,"رقص"],[/boxing|boxer/,"بوکس"],[/football|soccer/,"فوتبال"],[/chess/,"شطرنج"],[/gambl|casino|poker/,"قمار"],
 [/cook|chef|restaurant|food/,"آشپزی"],[/painter|painting|artist|art\b/,"هنر و هنرمند"],[/writer|author|novelist|writing/,"نویسندگی"],[/hollywood|film industry|filmmak|actor|actress|movie star/,"دنیای سینما"],
 [/doctor|hospital|surgeon|medical|nurse|medicine/,"پزشکی"],[/scientist|experiment|laborator|invention|genetic/,"علم و آزمایش"],[/business|corporate|wall street|stock market|entrepreneur|startup/,"دنیای تجارت"],
 [/based on (novel|book)|based on (a )?(novel|book)|novelist|adapted from/,"اقتباس از رمان"],[/based on (a )?true (story|events)|true story|real events|inspired by true/,"برگرفته از داستان واقعی"],
 [/biograph|biopic/,"زندگی‌نامه"],[/remake/,"بازسازی"],[/sequel/,"دنباله"],[/prequel/,"پیش‌درآمد"],[/twist ending|plot twist|surprise ending/,"پایان غافلگیرکننده"],[/nonlinear|non-linear|flashback/,"روایت غیرخطی"],
 [/neo-?noir|film noir/,"نوآر"],[/black comedy|dark comedy/,"کمدی سیاه"],[/satire|social commentary/,"طنز اجتماعی"],[/parody|spoof/,"پارودی"],[/cult film|cult classic/,"فیلم کالت"],[/independent film/,"فیلم مستقل"],
 [/superhero|super power|supervillain/,"ابرقهرمانی"],[/martial arts|kung fu|karate/,"هنرهای رزمی"],[/samurai|ninja/,"سامورایی"],[/cowboy|wild west/,"کابوی"],[/anime/,"انیمه"],[/loyalty|honor/,"وفاداری و شرف"],
 [/religio|faith|church|priest|god\b/,"دین و ایمان"],[/cult\b|sect\b/,"فرقه"],[/ambition|power struggle|rise to power/,"قدرت و جاه‌طلبی"],[/freedom|escape|rebel|resistance|revolution/,"آزادی و شورش"]
];
const KW_GENRE=[[/superhero|super power|supervillain/,"ابرقهرمانی"],[/film noir|neo-?noir/,"نوآر"],[/survival|stranded|castaway/,"بقا"],[/biograph|biopic/,"بیوگرافی"],[/sport|boxing|football|basketball|baseball|soccer|tennis|wrestling|olympic|racing/,"ورزشی"],[/short film/,"کوتاه"]];
const INFER_GENRE=[[/murder|detective|serial killer|heist|gangster|crime|police/,"جنایی"],[/love|romance|couple|marriage/,"عاشقانه"],[/\bwar\b|soldier|army/,"جنگی"],[/space|alien|robot|time travel|future|dystopi/,"علمی-تخیلی"],[/ghost|haunt|demon|zombie|vampire|slasher|monster/,"ترسناک"],[/comedy|humou?r|funny/,"کمدی"],[/mystery|secret|puzzle/,"معمایی"],[/adventure|journey|quest/,"ماجراجویی"],[/fantasy|magic|wizard/,"فانتزی"]];
function faTags(list){const out=[];(list||[]).forEach(k=>{const t=String(k).toLowerCase();for(const [re,fa] of KW_FA){if(re.test(t)){if(!out.includes(fa))out.push(fa);break;}}});return out.slice(0,14);}
async function wikiMovieHonors(item){
 try{
  item.awards='';item.honorSource='';
  const q=encodeURIComponent(`${item.title} ${(item.year||'')} film`);
  const sr=await safeJsonFetch(`https://en.wikipedia.org/w/api.php?origin=*&action=query&format=json&list=search&srsearch=${q}&srlimit=5`,6500);
  const candidates=sr?.query?.search||[];
  const page=candidates.find(x=>/film|movie/i.test(x.title)&&(!item.year||x.snippet?.includes(item.year)))||candidates.find(x=>/film|movie/i.test(x.title))||candidates[0];
  if(!page)return;
  item.wikiTitle=page.title;
  const ll=await safeJsonFetch(`https://en.wikipedia.org/w/api.php?origin=*&format=json&action=query&prop=langlinks&lllang=fa&redirects=1&titles=${encodeURIComponent(page.title)}`,6500);
  const faTitle=Object.values(ll?.query?.pages||{})[0]?.langlinks?.[0]?.['*'];
  if(!faTitle)return;
  const ex=await safeJsonFetch(`https://fa.wikipedia.org/w/api.php?origin=*&format=json&action=query&prop=extracts&explaintext=1&exsectionformat=wiki&redirects=1&titles=${encodeURIComponent(faTitle)}`,9000);
  const text=Object.values(ex?.query?.pages||{})[0]?.extract||'';
  if(!text)return;
  const secs={};let cur='';
  text.split('\n').forEach(l=>{const h=l.match(/^(={2,})\s*(.+?)\s*\1\s*$/);if(h){cur=h[2];secs[cur]=[];}else if(cur)secs[cur].push(l);});
  const key=Object.keys(secs).find(k=>/جوایز|جایزه|افتخارات|نامزدی/.test(k));
  let aw=key?secs[key].join(' ').replace(/\s+/g,' ').trim():'';
  if(aw.length<40){
   const body=text.split('\n').filter(l=>!/^={2,}/.test(l)).join(' ');
   const sents=body.split(/(?<=[.!؟?])\s+/).filter(x=>/جایزه|اسکار|گلدن گلوب|بفتا|بافتا|نخل طلا|شیر طلایی|خرس طلایی|نامزد|برنده/.test(x));
   aw=sents.slice(0,4).join(' ');
  }
  aw=aw.replace(/\[[^\]]*\]/g,'').trim();
  if(aw.length>700){const cut=aw.slice(0,700),i=Math.max(cut.lastIndexOf('.'),cut.lastIndexOf('؛'));aw=i>250?cut.slice(0,i+1):cut+'…';}
  if(aw){item.awards=aw;item.honorSource='ویکی‌پدیای فارسی';}
 }catch(e){console.warn('wiki honors',e)}
}

async function enrichFromWikidata(item){
 try{
  let entityId="";
  if(item.imdbId){
   const q=await safeJsonFetch(`https://www.wikidata.org/w/api.php?origin=*&action=query&format=json&list=search&srsearch=${encodeURIComponent("haswbstatement:P345="+item.imdbId)}&srlimit=3`,8000);
   entityId=q?.query?.search?.[0]?.title||"";
  }
  if(!entityId){
   const q=await safeJsonFetch(`https://www.wikidata.org/w/api.php?origin=*&action=wbsearchentities&format=json&language=en&type=item&limit=8&search=${encodeURIComponent(item.title)}`,8000);
   const hits=q?.search||[];
   const year=String(item.year||"");
   const pick=hits.find(h=>/film|movie/i.test((h.description||"")) && (!year || (h.description||"").includes(year)))
     || hits.find(h=>/film|movie/i.test(h.description||""))
     || hits[0];
   entityId=pick?.id||"";
  }
  if(!entityId) return false;
  const ent=await safeJsonFetch(`https://www.wikidata.org/w/api.php?origin=*&action=wbgetentities&format=json&props=claims|labels&languages=en|fa&ids=${entityId}`,10000);
  const entity=ent?.entities?.[entityId];
  if(!entity?.claims) return false;
  const claims=entity.claims;
  const vals=(pid)=> (claims[pid]||[]).map(c=>c?.mainsnak?.datavalue?.value).filter(Boolean);
  const entityIds=(pid)=> vals(pid).map(v=>v?.id).filter(Boolean);
  // labels for linked entities
  const linked=[...new Set([
    ...entityIds("P136"), // genre
    ...entityIds("P57"),  // director
    ...entityIds("P161"), // cast
    ...entityIds("P495"), // country
  ])].slice(0,40);
  let labels={};
  if(linked.length){
   const lab=await safeJsonFetch(`https://www.wikidata.org/w/api.php?origin=*&action=wbgetentities&format=json&props=labels&languages=en|fa&ids=${linked.join("|")}`,10000);
   Object.entries(lab?.entities||{}).forEach(([id,e])=>{
    labels[id]=e?.labels?.fa?.value || e?.labels?.en?.value || "";
   });
  }
  // genres
  const genreNames=entityIds("P136").map(id=>labels[id]).filter(Boolean);
  const mapped=faGenres(genreNames.join(", "));
  // also map common English labels directly
  genreNames.forEach(n=>{
   const fg=faGenres(n);
   fg.forEach(g=>{ if(!mapped.includes(g)) mapped.push(g); });
  });
  if(mapped.length) item.genres=[...new Set([...(item.genres||[]).filter(g=>GENRES.includes(g)), ...mapped.filter(g=>GENRES.includes(g))])];
  // director
  const dirs=entityIds("P57").map(id=>labels[id]).filter(Boolean);
  if(dirs.length && !item.director) item.director=dirs.slice(0,4).join("، ");
  // cast
  const cast=entityIds("P161").map(id=>labels[id]).filter(Boolean);
  if(cast.length && !item.actors) item.actors=cast.slice(0,15).join("، ");
  // country
  const countries=entityIds("P495").map(id=>labels[id]).filter(Boolean);
  if(countries.length && !item.country) item.country=faCountryFromEn(countries.join(", ")) || countries.map(c=>faCountryFromEn(c)||c).join("، ");
  // runtime P2047
  const dur=vals("P2047")[0];
  if(dur && !item.runtime){
   const amount=Number(dur.amount||dur);
   const unit=String(dur.unit||"");
   if(amount){
    if(/Q24564698|minute/i.test(unit) || !unit) item.runtime=Math.round(amount);
    else if(/Q11574|second/i.test(unit)) item.runtime=Math.round(amount/60);
   }
  }
  // year from P577
  const pub=vals("P577")[0];
  if(pub && !item.year){
   const y=String(pub.time||pub).match(/(?:19|20)\d{2}/);
   if(y) item.year=y[0];
  }
  // imdb id
  const imdb=vals("P345")[0];
  if(imdb && !item.imdbId) item.imdbId=String(imdb);
  // title fa
  if(!item.titleFa && entity.labels?.fa?.value) item.titleFa=entity.labels.fa.value;
  item.wikidataId=entityId;
  return !!(item.genres?.length || item.director || item.actors || item.runtime || item.country || item.rate);
 }catch(e){ console.warn("wikidata enrich", e); return false; }
}
async function enrichMovieWikiFallback(item){
 try{
  const searchTerm=`${item.title} ${item.year||''} film`;
  const sr=await safeJsonFetch(`https://en.wikipedia.org/w/api.php?origin=*&format=json&action=query&list=search&srsearch=${encodeURIComponent(searchTerm)}&srlimit=6`,8000);
  const pages=sr?.query?.search||[]; if(!pages.length)return false;
  const norm=t=>String(t||'').toLowerCase().replace(/[^a-z0-9\u0600-\u06ff]+/g,' ').trim();
  const best=pages.find(x=>norm(x.title)===norm(item.title))||pages.find(x=>item.year&&String(x.title).includes(String(item.year)))||pages.find(x=>/film|movie/i.test(x.title))||pages[0];
  if(!best)return false;
  const parsed=await safeJsonFetch(`https://en.wikipedia.org/w/api.php?origin=*&format=json&action=parse&page=${encodeURIComponent(best.title)}&prop=text|wikitext|sections`,12000);
  if(!parsed?.parse?.text?.['*'])return false;
  const doc=new DOMParser().parseFromString(parsed.parse.text['*'],'text/html');
  const pageText=(doc.body?.textContent||"").replace(/\s+/g," ");
  const rows=[...doc.querySelectorAll('table.infobox tr')].map(tr=>({label:(tr.querySelector('th')?.textContent||'').trim().toLowerCase(),value:(tr.querySelector('td')?.textContent||'').trim()})).filter(x=>x.label&&x.value);
  const find=(patterns)=>(rows.find(r=>patterns.some(p=>p.test(r.label)))?.value||'').replace(/\[[^\]]*\]/g,'').trim();
  const yearText=find([/release date|released|premiere|publication date/]);
  const year=(yearText.match(/(?:19|20)\d{2}/)||[])[0];
  const country=find([/country|countries/]);
  const runtime=find([/running time|runtime|duration/]);
  const director=find([/directed by|director/]).split(/\n|,/).map(x=>x.trim()).filter(Boolean).join('، ');
  const cast=find([/starring|cast/]);
  const genre=find([/genre/]);
  const collection=find([/series|franchise/]);
  const ratings=find([/rating|scores?/]);
  if(year&&!item.year)item.year=year;
  if(country&&!item.country)item.country=faCountryFromEn(country)||country;
  const mins=(runtime.match(/\d{2,3}/)||[])[0];if(mins&&!item.runtime)item.runtime=Number(mins);
  if(director&&!item.director)item.director=director;
  if(cast&&!item.actors)item.actors=cast.split(/\n|,|\u2022/).map(x=>x.trim()).filter(Boolean).slice(0,20).join('، ');
  if(genre){const fg=faGenres(genre);if(fg.length)item.genres=[...new Set([...(item.genres||[]).filter(g=>GENRES.includes(g)),...fg])];}
  if(collection&&!item.collection)item.collection=faCollName(collection.replace(/\[[^\]]*\]/g,'').trim());
  // Stronger rating extraction
  if(!item.rate){
   const candidates=[];
   if(ratings){
    const m1=ratings.match(/\b(\d(?:\.\d)?)\s*\/\s*10\b/);
    if(m1) candidates.push(m1[1]);
   }
   const imdbScore=pageText.match(/(\d\.\d)\s*\/\s*10\s*(?:on\s*)?IMDb/i) || pageText.match(/IMDb\s*(?:rating|score)?[^\d]{0,12}(\d\.\d)\s*\/\s*10/i) || pageText.match(/IMDb[^\d]{0,20}(\d\.\d)/i);
   if(imdbScore) candidates.push(imdbScore[1]);
   const plain=pageText.match(/\brated\s+(\d\.\d)\s*\/\s*10\b/i);
   if(plain) candidates.push(plain[1]);
   const bestRate=candidates.map(Number).filter(n=>n>0 && n<=10).sort((a,b)=>b-a)[0];
   if(bestRate) item.rate=bestRate.toFixed(1);
  }
  const heading=doc.querySelector('h1')?.textContent?.trim()||best.title;
  item.wikiTitle=best.title;item.wikiUrl=`https://en.wikipedia.org/wiki/${encodeURIComponent(best.title.replace(/ /g,'_'))}`;
  const summary=await safeJsonFetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(best.title)}`,8000);
  if(!item.desc)item.desc=summary?.extract||'';if(!item.poster)item.poster=summary?.thumbnail?.source||'';
  const categoryData=await safeJsonFetch(`https://en.wikipedia.org/w/api.php?origin=*&format=json&action=query&prop=categories&cllimit=40&titles=${encodeURIComponent(best.title)}`,8000);
  const categoryTags=Object.values(categoryData?.query?.pages||{}).flatMap(pg=>pg.categories||[]).map(c=>c.title.replace(/^Category:/,'').replace(/_/g,' ')).filter(t=>!/pages|articles|cs1|short description|wikidata|webarchive|use .* dates|all wikipedia|commons category/i.test(t));
  // genres from categories too
  const catGenres=faGenres(categoryTags.join(", "));
  if(catGenres.length) item.genres=[...new Set([...(item.genres||[]), ...catGenres])].filter(g=>GENRES.includes(g));
  setAutoTags(item,faTags(categoryTags));
  try{await Promise.race([localizeNames(item),new Promise(r=>setTimeout(r,12000))]);}catch{}
  await Promise.race([wikiMovieHonors(item),new Promise(r=>setTimeout(r,9000))]);
  // Wikidata pass for structured fields
  await enrichFromWikidata(item);
  item.metaUpdatedAt=Date.now();item.metaSource=item.metaSource||'Wikipedia + Wikidata';item.metaError='';item.metaLoading=false;
  if(pending===item){fill('t-poster',item.poster||'');renderMoviePreview(item);syncTargetMetaFields(item);}
  return !!(item.year||item.runtime||item.country||item.director||item.actors||item.genres?.length||item.desc||item.rate);
 }catch(err){console.warn('wiki movie fallback',err);return false;}
}
async function enrichMovieMetaCore(item, opts={}){
 const k=tmKey();
 if(!k){
  item.metaLoading=true;
  // Free path: Wikidata first (structured), then Wikipedia for description/rating/poster
  let ok=false;
  try{ ok = await enrichFromWikidata(item) || ok; }catch{}
  try{ ok = await enrichMovieWikiFallback(item) || ok; }catch{}
  if(!ok){ item.metaError='اطلاعات کامل از منابع آزاد پیدا نشد. برای نتیجهٔ بهتر کلید رایگان TMDB را در تنظیمات وارد کن.'; }
  else { item.metaError=''; item.metaSource=item.metaSource||'منابع آزاد (Wikidata/Wikipedia)'; item.metaUpdatedAt=Date.now(); }
  item.metaLoading=false;
  if(pending===item){renderMoviePreview(item);syncTargetMetaFields(item);}
  return ok;
 }
 const api=(path,params={})=>{const u=new URL(TM+path);u.searchParams.set('api_key',k);Object.entries(params).forEach(([a,b])=>{if(b!==undefined&&b!==null&&b!=='')u.searchParams.set(a,b)});return safeJsonFetch(u.toString(),opts.timeout||10000);};
 try{
  let hit=null;
  if(item.tmdbId)hit={id:item.tmdbId};
  else{
   let sr=await api('/search/movie',{query:item.title,year:item.year||'',language:'en-US'});
   let results=sr?.results||[];
   if(!results.length)results=(await api('/search/movie',{query:item.title,language:'en-US'}))?.results||[];
   const norm=t=>String(t||'').toLowerCase().replace(/[^a-z0-9\u0600-\u06ff]+/g,' ').trim();
   const target=norm(item.title),targetYear=Number(item.year)||0;
   hit=results.sort((a,b)=>{
    const score=x=>(norm(x.title)===target?0:norm(x.title).includes(target)||target.includes(norm(x.title))?1:2)+Math.abs((Number((x.release_date||'').slice(0,4))||targetYear)-targetYear)*0.03;
    return score(a)-score(b);
   })[0];
  }
  if(!hit){const fallback=await enrichMovieWikiFallback(item);if(!fallback)item.metaError='فیلم در TMDB و ویکی‌پدیا پیدا نشد';return fallback;}
  const [det,fa]=await Promise.all([
   api(`/movie/${hit.id}`,{append_to_response:'credits,keywords',language:'en-US'}),
   api(`/movie/${hit.id}`,{language:'fa-IR'})
  ]);
  if(!det){const fallback=await enrichMovieWikiFallback(item);if(!fallback)item.metaError='TMDB پاسخ نداد و اطلاعات آزاد ناقص بود';return fallback;}
  item.tmdbId=det.id;item.imdbId=det.imdb_id||item.imdbId||'';
  item.year=(det.release_date||item.year||'').slice(0,4);item.tmdbReleaseDate=det.release_date||item.tmdbReleaseDate||'';item.runtime=Number(det.runtime)||item.runtime||0;
  item.rate=det.vote_average?Number(det.vote_average).toFixed(1):item.rate||'';item.tmdbVotes=Number(det.vote_count)||0;
  const kwNames=(det.keywords?.keywords||[]).map(x=>String(x.name||'').toLowerCase());
  const kwBlob=kwNames.join(' | ');
  /* ژانر: حتماً از فهرست ژانرهای خود برنامه */
  let genres=(det.genres||[]).map(g=>TM_G[g.id]).filter(Boolean);
  KW_GENRE.forEach(([re,g])=>{if(re.test(kwBlob)&&!genres.includes(g))genres.push(g);});
  if(!genres.length){const blob=kwBlob+' '+String(det.overview||'').toLowerCase();INFER_GENRE.forEach(([re,g])=>{if(re.test(blob)&&!genres.includes(g))genres.push(g);});}
  item.genres=[...new Set(genres)].filter(g=>GENRES.includes(g));
  /* کشور: تولید ← کشور مبدأ ← کشور شرکت‌های سازنده */
  let ccs=(det.production_countries||[]).map(c=>faCountry(c.iso_3166_1,c.name));
  if(!ccs.length)ccs=(det.origin_country||[]).map(c=>faCountry(c));
  if(!ccs.length)ccs=[...new Set((det.production_companies||[]).map(c=>c.origin_country).filter(Boolean))].map(c=>faCountry(c));
  item.country=[...new Set(ccs.filter(Boolean))].slice(0,3).join('، ')||item.country||'';
  item.desc=fa?.overview||det.overview||item.desc||'';
  item.director=(det.credits?.crew||[]).filter(c=>c.job==='Director').map(c=>c.name).filter(Boolean).join('، ')||item.director||'';
  item.actors=(det.credits?.cast||[]).slice(0,20).map(c=>c.name).filter(Boolean).join('، ')||item.actors||'';
  item.poster=det.poster_path?TMI+'w500'+det.poster_path:item.poster||'';
  /* پرونده‌ی سینمایی به فارسی */
  const crew=det.credits?.crew||[],names=(jobs,n)=>[...new Set(crew.filter(c=>jobs.includes(c.job)).map(c=>c.name))].slice(0,n).join('، ');
  const money=v=>v>=1e6?(v/1e6).toLocaleString('fa-IR',{maximumFractionDigits:1})+' میلیون دلار':Number(v).toLocaleString('fa-IR')+' دلار';
  const facts=[];
  if(det.release_date){try{facts.push('📅 تاریخ اکران: '+new Date(det.release_date+'T12:00:00').toLocaleDateString('fa-IR',{year:'numeric',month:'long',day:'numeric'}));}catch{}}
  if(fa?.tagline&&/[\u0600-\u06ff]/.test(fa.tagline))facts.push('💬 شعار فیلم: '+fa.tagline);
  const lg=LANG[det.original_language];if(lg)facts.push('🗣 زبان اصلی: '+lg);
  if(det.budget>0)facts.push('💰 بودجه: '+money(det.budget));
  if(det.revenue>0)facts.push('🎟 فروش جهانی: '+money(det.revenue));
  const comp=(det.production_companies||[]).slice(0,4).map(c=>c.name).filter(Boolean).join('، ');if(comp)facts.push('🏢 تولید: '+comp);
  const wr=names(['Screenplay','Writer','Story','Novel'],3);if(wr)facts.push('✍️ نویسنده: '+wr);
  const mu=names(['Original Music Composer','Music'],2);if(mu)facts.push('🎼 آهنگساز: '+mu);
  const dp=names(['Director of Photography'],2);if(dp)facts.push('🎥 فیلم‌بردار: '+dp);
  item.facts=facts;
  try{await Promise.race([localizeNames(item),new Promise(r=>setTimeout(r,12000))]);}catch{}
  /* مجموعه / فرنچایز */
  if(det.belongs_to_collection&&!opts.skipCollection){
   const cid=det.belongs_to_collection.id;item.collectionId=cid;
   const [cfa,cen]=await Promise.all([api(`/collection/${cid}`,{language:'fa-IR'}),api(`/collection/${cid}`,{language:'en-US'})]);
   item.collection=faCollName(cfa?.name||cen?.name||det.belongs_to_collection.name)||item.collection||'';
   const faT={};(cfa?.parts||[]).forEach(x=>{if(x.title)faT[x.id]=x.title;});
   const parts=[...((cen?.parts?.length?cen.parts:cfa?.parts)||[])].sort((a,b)=>String(a.release_date||'\uffff').localeCompare(String(b.release_date||'\uffff')));
   if(parts.length)item.collectionMembers=parts.map(x=>`${faT[x.id]||x.title} (${(x.release_date||'').slice(0,4)||'—'})${x.id===det.id?' ← همین فیلم':''}`);
   if(!opts.silent)item._parts=parts.map(x=>({id:x.id,title:x.title,titleFa:faT[x.id]||'',year:(x.release_date||'').slice(0,4),date:x.release_date||'',poster:x.poster_path?TMI+'w500'+x.poster_path:'',genres:(x.genre_ids||[]).map(g=>TM_G[g]).filter(Boolean),rate:x.vote_average?Number(x.vote_average).toFixed(1):''}));
  }else if(!det.belongs_to_collection){/* مجموعهٔ دستی/خودکار را پاک نکن */ if(!item.collection){item.collectionMembers=item.collectionMembers||[];}}
  /* برچسب‌ها: فقط موضوع‌های مربوط به خود فیلم، به فارسی */
  setAutoTags(item,faTags(kwNames));
  /* جوایز از ویکی‌پدیای فارسی */
  await Promise.race([wikiMovieHonors(item),new Promise(resolve=>setTimeout(resolve,9000))]);
  /* اگر کشور یا ژانر هنوز خالی بود، از ویکی‌پدیا کامل کن */
  if(!item.country||!item.genres.length){
   const probe={title:item.title,year:item.year,genres:[],tags:[],autoTags:[],country:''};
   try{await enrichMovieWikiFallback(probe);}catch{}
   if(!item.country&&probe.country)item.country=probe.country;
   if(!item.genres.length)item.genres=(probe.genres||[]).filter(g=>GENRES.includes(g));
  }
  item.metaUpdatedAt=Date.now();item.metaSource='TMDB';item.metaError='';item.metaLoading=false;
  if(pending===item){pending=item;fill('t-poster',item.poster||'');if(item.desc)$('t-title').innerHTML=ttl(item);renderMoviePreview(item);syncTargetMetaFields(item);}
  if(!opts.silent)toast('اطلاعات فیلم تکمیل شد ✓');return true;
 }catch(e){console.warn('movie enrichment',e);item.metaError='دریافت اطلاعات کامل ناموفق بود';item.metaLoading=false;if(pending===item){renderMoviePreview(item);syncTargetMetaFields(item);}return false;}
}

/* v283: آثار کشف‌شده فقط پیشنهاد می‌شوند و هرگز خودکار وارد کتابخانه/صف نمی‌شوند. */
async function addCollectionParts(saved,source){
  const parts=(source?._parts||[]).filter(p=>String(p.id||"")!==String(saved?.tmdbId||""));
  if(source)delete source._parts;
  if(saved)delete saved._parts;
  if(!saved||!parts.length)return;
  const name=cleanArchiveName(saved.collection||saved.tmdbCollectionName||parts[0]?.collectionName||"");
  if(!name)return;
  const collectionId=String(saved.collectionId||parts[0]?.collectionId||"");
  if(collectionId){saved.collectionId=collectionId;putInArchive(saved,name,true);registerVerifiedTmdbCollectionMatches(saved,parts);buildLocalArchives();}
  ensureArchiveName(name);
  archiveExtrasStore(name,parts.map(p=>({
    title:p.title,titleFa:p.titleFa||"",year:String(p.year||""),
    poster:p.poster||"",rate:p.rate||"",kind:"movie",
    tmdbId:p.id||p.tmdbId||"",id:p.id||p.tmdbId||"",
    collectionId:String(saved.collectionId||p.collectionId||""),collectionName:saved.collection||"",
    source:"tmdb-collection",relationType:"direct-story",
    confidence:"verified",evidence:"عضویت در همان شناسه مجموعه TMDB"
  })));
  try{saveMeta();persist();}catch{}
  toast(parts.length+" اثر مرتبط به پیشنهادهای آرشیو اضافه شد؛ چیزی به صف تماشا افزوده نشد.");
}

/* Keep the Incomplete screen synchronized during global refreshes. This only re-renders
   the current computed list; it does not launch a second search/repair pass. */
function updateIssuesBadge(){
  try{
    const hard = data.filter(m => hasHardIssues(m));
    const n = hard.length;
    if ($("c-issues")) $("c-issues").textContent = String(n);
    // به‌روزرسانی لحظه‌ای شمارنده‌های همه / فیلم / سریال روی تب ناقص‌ها
    if (tab === "issues" && $("kinds")){
      const cnt = k => hard.filter(m => k === "all" || m.kind === k).length;
      const setChip = (kind, label, emoji) => {
        const el = $("kinds").querySelector(`[data-kind="${kind}"]`);
        if (!el) return;
        const val = cnt(kind);
        el.textContent = kind === "all" ? `همه (${val})` : `${emoji} ${label} (${val})`;
      };
      setChip("all", "همه", "");
      setChip("movie", "فیلم", "🎬");
      setChip("series", "سریال", "📺");
      // زیرش زیر نوار عنوان ناقص‌ها
      const sub = document.querySelector(".iss-toolbar .sub");
      if (sub){
        const shown = hard.filter(m => kindFilter === "all" || m.kind === kindFilter).length;
        sub.textContent = shown.toLocaleString("fa-IR") + " مورد · از لیست اصلی حذف نمی‌شوند";
      }
    }
    return n;
  }catch{ return 0; }
}
function syncIncompleteAfterRefresh(){
  // Always keep the drawer badge + kind chips in sync during long bulk jobs.
  updateIssuesBadge();
  if (tab === "issues") render();
}

async function refreshAllMovies(){
  if (movieUpdateBusy) return toast("تکمیل فیلم‌ها در حال اجراست");
  const btn = $('update-all-movies'), status = $('movie-update-status'), list = data.filter(m => !isSeries(m));
  if (!list.length){ toast('فیلمی در آرشیو نیست'); return; }
  movieUpdateBusy = true;
  if (btn) btn.disabled = true;
  /* پنجره تنظیمات هنگام اجرای تکمیل اطلاعات باز می‌ماند. */
  let filled = 0, shots = 0, stillLeft = 0, fail = 0, namesLeft = 0, skippedShots = 0;
  jobStart("movies", "🎬 تکمیل اطلاعات فیلم‌ها", `شروع · ${list.length.toLocaleString("fa-IR")} فیلم`);
  if (status) status.textContent = `در حال تکمیل ${list.length.toLocaleString("fa-IR")} فیلم…`;
  (async () => {
    try{
      for (let i = 0; i < list.length; i++){
        const m = list[i];
        const title = m.titleFa || m.title || "…";
        const hadShots = Array.isArray(m.shots) && m.shots.length > 0;
        if (hadShots) skippedShots++;
        jobUpdate("movies",
          `${(i+1).toLocaleString("fa-IR")} از ${list.length.toLocaleString("fa-IR")}: ${title}` + (hadShots ? " · شات دارد (رد شد)" : " · شات در صورت نبودن"),
          (i / list.length) * 100);
        if (status) status.textContent = `${(i+1).toLocaleString("fa-IR")} / ${list.length.toLocaleString("fa-IR")} · ${title}`;
        try{
          const r = await completeMovie(m);
          // A valid score without its source is still listed as incomplete.
          // Resolve provenance in this same refresh (once), instead of requiring a second "fix all" run.
          if (Number(String(m.rate||"").replace(",",".")) > 0 && Number(String(m.rate||"").replace(",",".")) <= 10 && !m.rateSource){
            try{ await fillRateFromAll(m); }catch{}
          }
          if (Number(String(m.rate||"").replace(",",".")) > 0 && Number(String(m.rate||"").replace(",",".")) <= 10 && !String(m.rateSource||"").trim()){
            m.rateSource = m.tvmazeId ? "TVMaze" : (m.imdbId ? "IMDb" : (m.tmdbId ? "TMDB" : "verified"));
          }
          if (!m.releaseDate){ try{ await fillReleaseDateFromAll(m); }catch{} }
          // One residual targeted pass in this same button operation; never repeat the full movie search.
          if (hasHardIssues(m)){try{await fillGapsTargeted(m,{skipMovieCompletion:true,skipSeriesStructure:true});}catch{}}
          ensureKindTags(m);
          const leftNow = detectIssues(m).filter(x=>!x.soft);
          filled += r.filled; shots += r.shots; if (leftNow.length) stillLeft++;
          namesLeft += m.namesMissing || 0;
          if (r.skipped){
            jobUpdate("movies", `${(i+1).toLocaleString("fa-IR")} از ${list.length.toLocaleString("fa-IR")}: ${title} · کامل (رد سریع)`, ((i+1)/list.length)*100);
          } else {
            await new Promise(r => setTimeout(r, 60));
          }
        }catch(e){ fail++; console.warn("complete", e); }
        if (i % 3 === 2) persist();
        else persist();
        syncIncompleteAfterRefresh();
      }
      persist(); render();
      const sum = `تمام شد · ${list.length.toLocaleString("fa-IR")} فیلم · ${filled.toLocaleString("fa-IR")} اطلاعات · ${shots.toLocaleString("fa-IR")} شات جدید` +
        (skippedShots ? ` · ${skippedShots.toLocaleString("fa-IR")} مورد شات قبلی داشت` : "") +
        (stillLeft ? ` · ${stillLeft.toLocaleString("fa-IR")} هنوز ناقص` : "") +
        (fail ? ` · ${fail.toLocaleString("fa-IR")} خطا` : "");
      if (status) status.textContent = sum;
      jobDone("movies", sum, 2800);
      toast("تکمیل اطلاعات فیلم‌ها تمام شد");
    } finally {
      movieUpdateBusy = false;
      if (btn) btn.disabled = false;
    }
  })();
}
$('update-all-movies').onclick=refreshAllMovies;

let seriesRefreshBusy=false;
async function refreshAllSeries(button=$('series-refresh-top')){
 const list=data.filter(x=>isSeries(x));if(!list.length){toast('سریالی در آرشیو نیست');return;}
 if(seriesRefreshBusy)return toast("بروزرسانی سریال‌ها در حال اجراست");
 seriesRefreshBusy=true;if(button){button.disabled=true;button.classList.add('refreshing');}
 /* پنجره تنظیمات هنگام اجرای بروزرسانی سریال‌ها باز می‌ماند. */
 let ok=0,fail=0,addedEpisodes=0,datesFixed=0,shotsAdded=0,namesLeft=0;
 jobStart("series", "📺 بروزرسانی سریال‌ها", `شروع · ${list.length.toLocaleString("fa-IR")} سریال`);
 toast(`در حال بروزرسانی کامل ${list.length} سریال…`);
 const getJson=async url=>{const r=await fetchWithTimeout(url,{},12000);if(!r.ok)throw Error('HTTP '+r.status);return r.json();};
 for(let i=0;i<list.length;i++){
  const m=list[i];try{
   let show=m.tvmazeId?await getJson(`https://api.tvmaze.com/shows/${m.tvmazeId}`).catch(()=>null):null;
   if(!show){const hits=await getJson(`https://api.tvmaze.com/search/shows?q=${encodeURIComponent(m.title)}`);show=(hits||[]).find(x=>normName(x.show?.name||'').toLowerCase()===normName(m.title).toLowerCase())?.show;if(show)m.tvmazeId=show.id;}
   if(!show)throw Error('show not found');
   const [eps,seasons,castData,crewData]=await Promise.all([
    getJson(`https://api.tvmaze.com/shows/${show.id}/episodes`),
    getJson(`https://api.tvmaze.com/shows/${show.id}/seasons`).catch(()=>[]),
    getJson(`https://api.tvmaze.com/shows/${show.id}/cast`).catch(()=>[]),
    getJson(`https://api.tvmaze.com/shows/${show.id}/crew`).catch(()=>[])
   ]);
   const arr=Array.isArray(eps)?eps:[],seasonArr=Array.isArray(seasons)?seasons:[];
   const counts={},firstAirBySeason={},lastAirBySeason={};
   arr.forEach(ep=>{const sn=Number(ep.season||0),num=Number(ep.number||0),dt=String(ep.airdate||'');if(sn&&num)counts[sn]=Math.max(counts[sn]||0,num);if(sn&&dt){if(!firstAirBySeason[sn]||dt<firstAirBySeason[sn])firstAirBySeason[sn]=dt;if(!lastAirBySeason[sn]||dt>lastAirBySeason[sn])lastAirBySeason[sn]=dt;}});
   const dateMap=new Map((Array.isArray(m.seasonDates)?m.seasonDates:[]).map(x=>[Number(x.season),String(x.date||'')]));
   seasonArr.forEach(x=>{const sn=Number(x.number);if(sn&&x.premiereDate)dateMap.set(sn,String(x.premiereDate));});
   Object.keys(firstAirBySeason).forEach(sn=>{const n=Number(sn);if(!dateMap.get(n))dateMap.set(n,firstAirBySeason[sn]);});
   const allSeasonNums=new Set([...Object.keys(counts).map(Number),...seasonArr.map(x=>Number(x.number)),...dateMap.keys()]);
   const seasonDates=[...allSeasonNums].filter(Number.isFinite).sort((a,b)=>a-b).map(sn=>({season:sn,date:dateMap.get(sn)||firstAirBySeason[sn]||''}));
   const seasonCounts=[...allSeasonNums].filter(Number.isFinite).sort((a,b)=>a-b).map(sn=>({season:sn,episodes:Number(counts[sn]||0),airDate:(dateMap.get(sn)||firstAirBySeason[sn]||'')}));
   const prevEpisodes=Number(m.totalEpisodes||0);const oldDateCount=(m.seasonDates||[]).filter(x=>x.date).length;
   m.tvmazeId=show.id;m.seasonDates=seasonDates;m.seasonCounts=seasonCounts;
   m.totalSeasons=Math.max(Number(show.seasons||0),seasonCounts.length,Number(m.totalSeasons||0));m.totalEpisodes=arr.length||Number(m.totalEpisodes||0);
   // Fill every empty field — never overwrite filled ones
   const blank=v=>v==null||String(v).trim()===''||(Array.isArray(v)&&!v.length);
   const mappedGenres=(show.genres||[]).map(g=>TV_GENRE[g]).filter(g=>GENRES.includes(g));
   if(blank(m.genres) && mappedGenres.length) m.genres=mappedGenres;
   const countryCode=show.network?.country?.code||show.webChannel?.country?.code||'';
   const countryName=show.network?.country?.name||show.webChannel?.country?.name||'';
   if(blank(m.country)) m.country=(CODES[countryCode]||countryName||'');
   if(blank(m.rate) && show.rating?.average!=null){m.rate=String(show.rating.average);m.rateSource="TVMaze";}
   if(blank(m.poster)) m.poster=show.image?.original||show.image?.medium||m.poster||'';
   if(blank(m.actors)) m.actors=(castData||[]).slice(0,15).map(c=>c.person?.name).filter(Boolean).join('، ');
   // Director/creator from createdBy or crew
   if(blank(m.director)){
     let dirs=(show.createdBy||[]).map(x=>x.name).filter(Boolean);
     if(!dirs.length) dirs=(crewData||[]).filter(c=>/creator|director|executive producer/i.test(c.type||c.job||'')).map(c=>c.person?.name).filter(Boolean);
     if(dirs.length) m.director=[...new Set(dirs)].slice(0,6).join('، ');
   }
   if(blank(m.year) && show.premiered) m.year=String(show.premiered).slice(0,4);
   if(!runtimeIsValid(m.runtime) && runtimeIsValid(show.runtime)) m.runtime=Number(show.runtime);
   if(blank(m.language) && show.language) m.language=show.language;
   // Keep Persian description; only set English if empty
   const enSummary=(show.summary||'').replace(/<[^>]*>/g,'').trim();
   if(blank(m.desc)) m.desc=enSummary;
   const today=new Date();today.setHours(0,0,0,0);
   const airedSeasonSet=new Set(arr.filter(ep=>ep.airdate&&String(ep.airdate)<isoL(today)).map(ep=>Number(ep.season||0)).filter(Boolean));
   m.latestAiredSeason=[...airedSeasonSet].reduce((max,n)=>Math.max(max,n),0)||Math.max(0,Number(m.season)||0);
   const next=arr.filter(ep=>ep.airdate&&new Date(ep.airdate+'T12:00:00')>=today).sort((a,b)=>String(a.airdate).localeCompare(String(b.airdate)))[0];
   m.nextAir=next?.airdate||'';m.nextAirStamp=next?.airstamp||'';m.nextAirName=next?.name||'';m.nextAirSeason=next?.season||0;m.nextAirEpisode=next?.number||0;
   m.airDay=next?.airdate?new Date(next.airdate+'T12:00:00').getDay():null;
   // Next season premiere
   const nextSeason=seasonDates.map(x=>({number:x.season,premiereDate:x.date})).filter(s=>Number(s.number)>m.latestAiredSeason&&s.premiereDate&&new Date(s.premiereDate+'T12:00:00')>=today).sort((a,b)=>String(a.premiereDate).localeCompare(String(b.premiereDate)))[0];
   if(nextSeason){ m.nextSeasonAir=nextSeason.premiereDate; m.nextSeasonNum=Number(nextSeason.number)||0; }
   else { m.nextSeasonAir=''; m.nextSeasonNum=0; }
   // Auto Persian title + synopsis for every series
   try{
     const fa=await faInfo(m.title, m.year, 'series');
     if(fa){
       if(fa.titleFa) m.titleFa=fa.titleFa;
       if(fa.descFa) m.desc=fa.descFa;
     }
   }catch{}
   try{ if(!m.shotsEdited){ shotsAdded+=await addShotsFor(m,{eps:arr}); } }catch{}
   try{ await localizeNames(m); namesLeft+=m.namesMissing||0; }catch{}
   // If a rating exists but its source is not tracked, attempt source verification in this same pass.
   if(Number(String(m.rate||"").replace(",","."))>0 && Number(String(m.rate||"").replace(",","."))<=10 && !m.rateSource){try{await fillRateFromAll(m);}catch{}}
   if(Number(String(m.rate||"").replace(",","."))>0 && Number(String(m.rate||"").replace(",","."))<=10 && !String(m.rateSource||"").trim()){m.rateSource=m.tvmazeId?"TVMaze":(m.imdbId?"IMDb":(m.tmdbId?"TMDB":"verified"));}
   if(!m.releaseDate){try{await fillReleaseDateFromAll(m);}catch{}}
   // Final focused fill for fields still missing, using the data already refreshed above.
   if(hasHardIssues(m)){try{await fillGapsTargeted(m,{skipMovieCompletion:true,skipSeriesStructure:true});}catch{}}
   ensureKindTags(m);
   m.metaUpdatedAt=Date.now();m.metaSource='TVmaze + FA';m.updatedAt=Date.now();
   try{ ensureEpisodeMap(m); }catch{}
   addedEpisodes+=Math.max(0,arr.length-prevEpisodes);datesFixed+=Math.max(0,seasonDates.filter(x=>x.date).length-oldDateCount);ok++;
  }catch(err){fail++;console.warn('series update failed',m.title,err);}
  persist();if(button)button.title=`بروزرسانی ${i+1}/${list.length}`;
  syncIncompleteAfterRefresh();
   jobUpdate("series", `${(i+1).toLocaleString("fa-IR")} از ${list.length.toLocaleString("fa-IR")}: ${m.titleFa||m.title||""}` + ((m.shots||[]).length?" · شات دارد":" · شات در صورت نبودن"), ((i+1)/list.length)*100);
   await new Promise(r=>setTimeout(r,280));
 }
 try{ await refreshUpcomingMovies(true); }catch{}
 if(button){button.disabled=false;button.classList.remove('refreshing');button.title='بروزرسانی همه سریال‌ها';}
 seriesRefreshBusy=false;render();
 const sum=`بروزرسانی تمام شد · ${ok} موفق${fail?` · ${fail} ناموفق`:''}${addedEpisodes?` · ${addedEpisodes} قسمت جدید`:''}${datesFixed?` · ${datesFixed} تاریخ فصل تکمیل شد`:''}${shotsAdded?` · ${shotsAdded} شات جدید`:''}${namesLeft?` · ${namesLeft} نام معادل ${nameLang()==='fa'?'فارسی':'انگلیسی'} نداشت`:''}`;
 toast(sum);
 jobDone("series", sum, 2800);
}
/* v97: refresh menu click handling moved to the independent menu controller. */
// سرچ قدیمی TVmaze روی کلیک حذف شد؛ سرچ جدید پایین‌تر نتایج را یکپارچه می‌کند.

document.addEventListener("click", async e => {
  const r = e.target.closest("[data-tv]"); if (!r) return;
  toast("در حال گرفتن بازیگران...");
  try{
    const s = await (await fetch(`https://api.tvmaze.com/shows/${r.dataset.tv}?embed[]=cast&embed[]=nextepisode`)).json();
    const cast = (s._embedded && s._embedded.cast || []).slice(0,10);
    cast.forEach(c => { const k = normName(c.person.name); if (!photos[k] && c.person.image) photos[k] = https(c.person.image.medium); });
    try{ localStorage.setItem(KEY+":photos", JSON.stringify(photos)); }catch{}
    const [episodeList] = await Promise.all([fetch(`https://api.tvmaze.com/shows/${s.id}/episodes`).then(r=>r.json()).catch(()=>[])]);
    const today=new Date();today.setHours(0,0,0,0); const nextByDate=(episodeList||[]).filter(ep=>ep.airdate&&new Date(ep.airdate+"T12:00:00")>=today).sort((a,b)=>String(a.airdate).localeCompare(String(b.airdate)))[0];
    const ne = (s._embedded && s._embedded.nextepisode) || nextByDate, dn = s.schedule && s.schedule.days && s.schedule.days[0];
    const nw = s.network || s.webChannel || {};
    openTarget({
      kind:"series", title:s.name, year:yearFrom(s.premiered),
      genres:(s.genres||[]).map(g => TV_GENRE[g]).filter(g => GENRES.includes(g)),
      country: countryFrom([nw.country && nw.country.code, nw.country && nw.country.name]),
      rate: s.rating && s.rating.average ? String(s.rating.average) : "", myRate:0,
      poster: s.image ? https(s.image.original || s.image.medium) : "", desc:(s.summary || "").replace(/<[^>]+>/g,""),
      director:"", actors: cast.map(c => c.person.name).join("، "), tags:[], collection:"", quote:"", note:"", withWhom:"", date:"",
      tvmazeId:s.id, airDay: dn in EN_DAY ? EN_DAY[dn] : null, nextAir: ne ? ne.airdate : "", nextAirStamp: ne?.airstamp||"", nextAirName:ne?.name||"", nextAirSeason:ne?.season||0, nextAirEpisode:ne?.number||0, totalSeasons:Math.max(Number(s.seasons||0),...(episodeList||[]).map(ep=>Number(ep.season||0)),0), totalEpisodes:(episodeList||[]).length, seasonCounts:Object.entries((episodeList||[]).reduce((acc,ep)=>{acc[ep.season]=Math.max(acc[ep.season]||0,Number(ep.number)||0);return acc;},{})).map(([season,episodes])=>({season:Number(season),episodes}))
    });
  }catch{ toast("اتصال برقرار نشد"); }
});

/* ---------- برگشت به داشبورد با کلیک روی نشان CINÉVA ---------- */
function goHome(){
  try { closeIsolatedArchivesPage?.(); } catch {}
  tab = "all"; kindFilter = "all"; genreFilter = countryFilter = tagFilter = ""; query = ""; $("q").value = "";
  document.querySelectorAll(".nav-item[data-tab]").forEach(x => x.classList.toggle("active", x.dataset.tab === "all"));
  closeAll(); closeDrawer();
  if (location.hash) history.replaceState(null, "", location.pathname);
  render(); window.scrollTo({ top:0, behavior:"smooth" });
}
const homeBrand = document.querySelector("#drawer .cineva-brand") || document.querySelector(".topbar .brand");
if (homeBrand){
  homeBrand.style.cursor = "pointer"; homeBrand.setAttribute("role","button"); homeBrand.tabIndex = 0;
  homeBrand.onclick = goHome;
  homeBrand.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); goHome(); } };
}
window.goHome = goHome;

$("bk-folder-btn").onclick = () => folderBackupPick();
document.addEventListener("click", async e => {
  if (!e.target.closest("#bk-perm-btn")) return;
  const ok = await ensureBkPermission(bkDirHandle, true);
  if (ok){ await folderBackupWrite("تأیید دستی"); toast("دسترسی پوشه تأیید شد"); try{ fillSettings(); }catch{} }
  else toast("دسترسی داده نشد");
});
$("bk-folder-now").onclick = async () => {
  if (!bkDirHandle){ downloadBackupFile("فایل بکاپ دانلود شد ✓ — آن را در پوشه دلخواه نگه دار"); return; }
  const ok = await folderBackupWrite("دستی");
  toast(ok ? "در پوشه ذخیره شد ✓" : "نوشتن در پوشه ممکن نشد — دوباره پوشه را انتخاب کن");
  try{ fillSettings(); }catch{}
};
function openPhoneBackupRestorePicker(){
  // Must run synchronously inside the user's tap so Android opens the native document picker.
  const input=document.createElement("input");
  input.type="file";
  input.accept="*/*";
  input.setAttribute("aria-label","انتخاب فایل پشتیبان از گوشی یا تلگرام");
  input.style.cssText="position:fixed;left:0;top:0;width:2px;height:2px;opacity:0.01;z-index:2147483647";
  let finished=false;
  const cleanup=()=>{if(finished)return;finished=true;try{input.remove();}catch{}};
  input.addEventListener("change",()=>{
    const file=input.files&&input.files[0];
    cleanup();
    if(!file)return;
    const reader=new FileReader();
    reader.onload=()=>{const value=String(reader.result||"");if(!value.trim()){toast("فایل انتخاب‌شده خالی است");return;}restoreText(value);};
    reader.onerror=()=>toast("خواندن فایل ناموفق بود؛ فایل را از تلگرام در حافظه گوشی ذخیره و دوباره انتخاب کن");
    try{reader.readAsText(file,"UTF-8");}catch(error){toast("بازکردن فایل انتخابی ممکن نشد");}
  },{once:true});
  input.addEventListener("cancel",cleanup,{once:true});
  document.body.appendChild(input);
  try{input.click();}catch(error){cleanup();toast("بازکردن انتخاب‌گر فایل گوشی ممکن نشد");}
}
$("bk-folder-files").onclick = () => openPhoneBackupRestorePicker();
$("backupBtn").onclick = () => {
  const blob = new Blob([JSON.stringify(pack(true), null, 2)], { type:"application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `cinema-backup-${new Date().toISOString().slice(0,10)}.json`;
  a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  markFile(); toast("فایل بکاپ دانلود شد ✓ — آن را جای امنی نگه دار"); openSettings();
};
$("shareFileBtn").onclick = async () => {
  const f = new File([JSON.stringify(pack(true), null, 2)], `cinema-backup-${new Date().toISOString().slice(0,10)}.json`, { type:"application/json" });
  if (navigator.canShare && navigator.canShare({ files:[f] })){
    try{ await navigator.share({ files:[f], title:"بکاپ CINÉVA" }); markFile(); openSettings(); }catch{}
  } else toast("این مرورگر ارسال فایل ندارد — «دانلود فایل بکاپ» را بزن");
};
$("restoreBtn").onclick = () => $("fileIn").click();
function restoreText(txt){
  try{
    const cleanText=String(txt||"").replace(/^\uFEFF/,"").trim();
    let j = JSON.parse(cleanText); if (Array.isArray(j)) j = { data:j };
    if (!j || !Array.isArray(j.data)) return toast("این فایل بکاپ CINÉVA نیست یا ساختار آن معتبر نیست");
    if (j.data.some(item=>!item || typeof item!=="object" || Array.isArray(item))) return toast("ساختار اطلاعات داخل فایل بکاپ معتبر نیست");
    const merge = confirm(`${j.data.length} مورد در بکاپ هست.\n\nتأیید = اضافه شدن به لیست فعلی (چیزی پاک نمی‌شود)\nانصراف = جایگزینی کامل با بکاپ`);
    applyPack(j, merge).then(() => { toast("بازیابی شد ✓"); openSettings(); }).catch(error=>{console.error("backup restore apply",error);toast("فایل خوانده شد اما اعمال بکاپ ناموفق بود: "+String(error?.message||"خطای ذخیره‌سازی"));});
  }catch(error){ console.warn("backup restore parse",error); toast("فایل انتخاب‌شده JSON معتبر نیست؛ مطمئن شو فایل پشتیبان CINÉVA را از تلگرام انتخاب کرده‌ای"); }
}
$("fileIn").onchange = e => { const f = e.target.files && e.target.files[0]; e.target.value = ""; if (!f) return; const rd = new FileReader(); rd.onload = () => restoreText(rd.result); rd.onerror = () => toast("خواندن فایل بکاپ ناموفق بود"); rd.readAsText(f); };
$("restoreTxtBtn").onclick = () => { const t = $("restore-txt").value.trim(); if (t) restoreText(t); };

if ($("shareBtn")) $("shareBtn").onclick = () => {
  const txt = data.map(m => `• ${m.title} (${m.year}) — ${STATUS[m.status].label} ★${m.rate}`).join("\n");
  navigator.clipboard?.writeText("آرشیو سینمایی من:\n" + txt)
    .then(() => toast("لیست کپی شد ✓")).catch(() => toast("کپی نشد — دستی بردار"));
};

$("resetBtn").onclick = () => {
  if (confirm("همه‌ی تغییرات پاک و به داده‌ی اولیه برگردیم؟")){
    snapSave("قبل از بازگشت به اولیه"); data = JSON.parse(JSON.stringify(SEED)); persist(); render(); toast("به حالت اولیه برگشت ✓");
  }
};

/* ================= تم و جست‌وجو ================= */

document.addEventListener("click", e => {
  const t = e.target.closest("[data-theme-set]");
  if (!t) return;
  const mode = t.dataset.themeSet;
  settings.theme = mode === "light" ? "light" : "dark";
  saveSettings();
  try{ applyTheme(); }catch{}
  try{ paintSetAppearance(); }catch{}
});
if ($("op-reduce-motion")){
  $("op-reduce-motion").onchange = e => {
    prefs.reduceMotion = !!e.target.checked; savePrefs();
    document.documentElement.classList.toggle("reduce-motion", !!prefs.reduceMotion);
  };
}

function applyTheme(){
  document.body.classList.toggle("light", settings.theme === "light");
  $("theme").textContent = settings.theme === "light" ? "☀️ حالت روشن — بزن تا تاریک شود" : "🌙 حالت تاریک — بزن تا روشن شود";
}
$("theme").onclick = () => { settings.theme = settings.theme === "light" ? "dark" : "light"; saveSettings(); applyTheme(); };
$("q").oninput = e => { query = e.target.value; render(); };

/* ================= سینمایی ================= */
let cineTimer = null, cineSec = 0, cineRun = false;
function openCine(m){
  if (!m) return;
  const cover = m.poster ? `url('${imgSrc(m.poster)}')` : GRAD[0];
  $("cine-bg").style.backgroundImage = cover; $("cine-cover").style.backgroundImage = cover;
  $("cine-title").innerHTML = ttl(m);
  cineSec = 0; cineRun = false; updateClock();
  $("cine").classList.add("open");
}
function updateClock(){
  $("cine-clock").textContent = String(Math.floor(cineSec/60)).padStart(2,"0") + ":" + String(cineSec%60).padStart(2,"0");
  if (cineSec >= 5400){ toast("۹۰ دقیقه گذشت — استراحت کن"); cineStop(); }
}
function cineStop(){ clearInterval(cineTimer); cineTimer = null; cineRun = false; }
$("cine-toggle").onclick = () => {
  if (cineRun) cineStop();
  else { cineRun = true; cineTimer = setInterval(() => { cineSec++; updateClock(); }, 1000); }
};
$("cine-reset").onclick = () => { cineSec = 0; updateClock(); };
$("cine-close").onclick = () => { $("cine").classList.remove("open"); cineStop(); };

/* ================= آدرس #movie/3 ================= */
function fromHash(){
  const h = location.hash.match(/^#movie\/(\d+)/);
  if (!h) return;
  const id = Number(h[1]);
  if (Number(detailId) === id && $("modal")?.classList.contains("open")) return;
  openDetail(id);
}

/* ================= شروع ================= */
applyTheme(); try{ document.documentElement.classList.toggle("reduce-motion", !!prefs.reduceMotion); }catch{} paintBackupDot(); folderBackupInit(); try{ loadTgCfgFromIdb().then(()=>{ try{ if($("tg-status")) $("tg-status").textContent = tgStatusText(); }catch{} }); }catch{}
loadImgs().then(() => { render(); cacheImages(); });
if (!meta.air || Date.now()-meta.air > 864e5) setTimeout(() => refreshAir(false), 1500);
setTimeout(() => refreshUpcomingMovies(false).then(()=>{ try{render()}catch{} }).catch(()=>{}), 2000);
if (location.hash) history.replaceState(null, "", location.pathname + location.search);
window.__collMode = "";
$("modal")?.classList.remove("cineva-archive-hub-mode");
document.querySelectorAll('.nav-item[data-tab]').forEach(node => node.classList.toggle('active', node.dataset.tab === 'all'));
goHome();
window.addEventListener("hashchange", fromHash);
