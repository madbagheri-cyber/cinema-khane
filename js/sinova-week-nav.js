/* CINÉVA weekly selector adapted from SINOVA Menu Components v5.0.
   Seven-day schedule selector. The rail is deliberately stationary during drag. */
const clampWeek=(n,a,b)=>Math.max(a,Math.min(b,n));
class SinovaWeekNav extends HTMLElement{
 static get observedAttributes(){return ['active','days','variant','dir'];}
 constructor(){super();this.attachShadow({mode:'open'});this._active=0;this._preview=0;this._days=[];this._drag=null;this._width=300;this._inset=8;this._x=0;this._y=0;this._scaleX=1;this._scaleY=1;this._railCompression=0;this._raf=0;this._animationToken=0;this._audio=null;this._lastTick=-1;}
 connectedCallback(){this._readDays();this._active=clampWeek(Number(this.getAttribute('active')||0),0,6);this._preview=this._active;this._render();this._ro=new ResizeObserver(()=>this._measure());this._ro.observe(this);}
 disconnectedCallback(){this._ro?.disconnect();cancelAnimationFrame(this._raf);this._animationToken++;}
 attributeChangedCallback(n,o,v){if(o===v||!this.isConnected)return;if(n==='active'){this.active=Number(v);}else{this._readDays();this._render();}}
 _readDays(){try{const a=JSON.parse(this.getAttribute('days')||'[]');if(Array.isArray(a)&&a.length===7)this._days=a;}catch{this._days=[];}}
 get active(){return this._active;} set active(v){const next=clampWeek(Number(v)||0,0,6),prev=this._active;if(next===prev)return;const from=this._x;this._active=next;this._preview=next;this.setAttribute('active',String(next));this._syncPreview();this._paint();this._animate(next,from);}
 _center(i){const step=this._width/7;const raw=this._inset+(this.getAttribute('dir')==='ltr'?(i+.5)*step:this._width-(i+.5)*step);return clampWeek(raw,this._inset+36,this._inset+this._width-36);}
 _render(){const days=this._days;this.shadowRoot.innerHTML=`<style>
 :host{display:block;width:100%;font-family:inherit;color:#f8edf1;--bar:#171014;--muted:#a58e97;--accent:#a72b4d;contain:content}
 *{box-sizing:border-box}.shell{height:132px;position:relative;direction:${this.getAttribute('dir')||'rtl'};user-select:none;-webkit-user-select:none;touch-action:pan-y;contain:layout paint style}
 .bar-svg{position:absolute;inset:20px 8px 0;width:calc(100% - 16px);height:96px;overflow:visible;z-index:1;pointer-events:none}.bar-shape{fill:url(#week-bar-fill);fill-rule:nonzero;stroke:none}
 .rail{position:absolute;inset:20px 8px 0;display:grid;grid-template-columns:repeat(7,minmax(0,1fr));z-index:2}
 button{border:0;background:transparent;color:var(--muted);font:inherit;min-width:0;padding:48px 0 8px;display:flex;align-items:center;justify-content:flex-end;flex-direction:column;gap:4px;cursor:pointer;-webkit-tap-highlight-color:transparent}
 .number{font-size:clamp(15px,3.8vw,17px);font-weight:750;line-height:1.1;color:#f1d8e0;transition:opacity .12s ease}.day{font-size:clamp(10px,2.8vw,11px);white-space:nowrap;letter-spacing:-.4px;max-width:100%;overflow:hidden;text-overflow:clip}.count{font-size:9px;min-height:14px;line-height:1.15;color:#e5a7b9}
 button[aria-current=page]{color:#f7dce5;font-weight:800}button.is-under-bubble .number{opacity:0}button:focus-visible{outline:2px solid #d88ba1;outline-offset:-4px;border-radius:12px}
 .bubble{position:absolute;z-index:4;top:7px;left:0;width:54px;height:54px;border-radius:50%;display:grid;place-items:center;background:#a72b4d;border:0;outline:0;box-shadow:none;filter:none;transform:translate3d(0,0,0) translateX(-50%);touch-action:none;cursor:grab;will-change:transform;backface-visibility:hidden}
 .bubble:active{cursor:grabbing}.date{display:block;font-size:22px;font-weight:900;line-height:1;color:#fff8fa;text-shadow:none;transform-origin:center;will-change:transform;backface-visibility:hidden}
 .shell[data-drag=true] .bubble{box-shadow:none}
 @media(prefers-reduced-motion:reduce){*{transition:none!important}}
 </style><div class="shell" data-drag="false"><svg class="bar-svg" aria-hidden="true" preserveAspectRatio="none"><defs><linearGradient id="week-bar-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#21151b"/><stop offset="100%" stop-color="#130e12"/></linearGradient></defs><path class="bar-shape" id="week-bar-shape"></path></svg><nav class="rail" aria-label="انتخاب روز هفته">${days.map((d,i)=>`<button type="button" data-i="${i}" aria-current="${i===this._active?'page':'false'}"><span class="number">${d.number||''}</span><span class="day">${d.day||''}</span><span class="count">${d.count?Number(d.count).toLocaleString('fa-IR')+' برنامه':''}</span></button>`).join('')}</nav><div class="bubble" role="slider" tabindex="0" aria-label="تاریخ انتخاب‌شده؛ برای تغییر بکشید" aria-valuemin="1" aria-valuemax="7" aria-valuenow="${this._active+1}"><span class="date"></span></div></div>`;
 this.shadowRoot.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>this._choose(Number(b.dataset.i))));const b=this.shadowRoot.querySelector('.bubble');b.addEventListener('pointerdown',e=>this._down(e));b.addEventListener('pointermove',e=>this._move(e));b.addEventListener('pointerup',e=>this._up(e));b.addEventListener('pointercancel',e=>this._up(e));b.addEventListener('keydown',e=>this._key(e));this._sync();this._measure();}
 _measure(){const shellWidth=this.shadowRoot.querySelector('.shell')?.getBoundingClientRect().width||360;this._inset=8;this._width=Math.max(140,shellWidth-this._inset*2);const svg=this.shadowRoot.querySelector('.bar-svg');if(svg)svg.setAttribute('viewBox',`0 0 ${this._width} 96`);this._place();}
 _bowlPath(cx,compression=0){
  const w=this._width,h=96,notch=Math.max(0,Math.min(8,compression));
  const half=Math.min(42,Math.max(28,Math.min(cx,w-cx)-4));
  const shoulder=half+8,edgeY=10,notchY=41+notch;
  const left=Math.max(0,cx-shoulder),right=Math.min(w,cx+shoulder);
  return `M 0 ${edgeY} H ${left} C ${cx-half*.78} ${edgeY} ${cx-half*.82} ${notchY} ${cx} ${notchY} C ${cx+half*.82} ${notchY} ${cx+half*.78} ${edgeY} ${right} ${edgeY} H ${w} V ${h-16} Q ${w} ${h} ${w-16} ${h} H 16 Q 0 ${h} 0 ${h-16} Z`;
 }
 _place(){this._x=this._center(this._active);this._y=0;this._scaleX=1;this._scaleY=1;this._railCompression=0;this._paint();}
 _paint(){const b=this.shadowRoot.querySelector('.bubble');if(!b)return;b.style.transform=`translate3d(${this._x}px,${this._y}px,0) translateX(-50%) scale(${this._scaleX},${this._scaleY})`;const date=this.shadowRoot.querySelector('.date');if(date){date.style.transform=`scale(${1/this._scaleX},${1/this._scaleY})`;date.textContent=this._days[this._preview]?.number||'—';}const shape=this.shadowRoot.querySelector('#week-bar-shape');if(shape)shape.setAttribute('d',this._bowlPath(this._x-this._inset,this._railCompression));b.setAttribute('aria-valuenow',String(this._preview+1));}
 _sync(){this._preview=this._active;this._syncPreview();this._paint();}
 _syncPreview(){this.shadowRoot.querySelectorAll('button').forEach((b,i)=>{b.setAttribute('aria-current',i===this._preview?'page':'false');b.classList.toggle('is-under-bubble',i===this._preview);});}
 _ensureAudio(){try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return null;if(!this._audio)this._audio=new AC();if(this._audio.state==='suspended')this._audio.resume();return this._audio;}catch{return null;}}
 _playTick(){const ctx=this._ensureAudio();if(!ctx)return;try{const now=ctx.currentTime,osc=ctx.createOscillator(),gain=ctx.createGain();osc.type='triangle';osc.frequency.setValueAtTime(1650,now);osc.frequency.exponentialRampToValueAtTime(720,now+.022);gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(.045,now+.002);gain.gain.exponentialRampToValueAtTime(.0001,now+.032);osc.connect(gain);gain.connect(ctx.destination);osc.start(now);osc.stop(now+.035);}catch{}}
 _previewAt(i,withSound=true){const next=clampWeek(i,0,6);if(next===this._preview)return;this._preview=next;this._syncPreview();this._paint();if(withSound)this._playTick();}
 _choose(i,withSound=true){const prev=this._active,next=clampWeek(i,0,6),from=this._x;if(next!==prev){this._active=next;this._preview=next;this.setAttribute('active',String(next));this._syncPreview();this._paint();this._animate(next,from);}else if(Math.abs(this._x-this._center(next))>1){this._animate(next,from);}if(withSound)this._playTick();if(prev!==next)this.dispatchEvent(new CustomEvent('sinova-week-change',{bubbles:true,composed:true,detail:{active:next,previous:prev,day:this._days[next]}}));}
 _down(e){if(e.button!==undefined&&e.button!==0)return;this._ensureAudio();cancelAnimationFrame(this._raf);this._raf=0;this._animationToken++;this._y=0;this._scaleX=1;this._scaleY=1;this._railCompression=0;this._paint();e.currentTarget.setPointerCapture(e.pointerId);this._drag={id:e.pointerId,x:e.clientX,start:this._x};this._lastTick=this._preview;this.shadowRoot.querySelector('.shell').dataset.drag='true';e.preventDefault();}
 _move(e){if(!this._drag||e.pointerId!==this._drag.id)return;const rect=this.shadowRoot.querySelector('.shell').getBoundingClientRect(),radius=36,shellWidth=rect.width;this._x=clampWeek(e.clientX-rect.left,this._inset+radius,shellWidth-this._inset-radius);const innerX=this._x-this._inset,step=this._width/7;const i=this.getAttribute('dir')==='ltr'?Math.round(innerX/step-.5):Math.round(this._width/step-innerX/step-.5);this._paint();this._previewAt(i,true);e.preventDefault();}
 _up(e){if(!this._drag||e.pointerId!==this._drag.id)return;this._drag=null;this.shadowRoot.querySelector('.shell').dataset.drag='false';const chosen=this._preview;this._choose(chosen,false);}
 _animate(i,fromX=this._x){
  cancelAnimationFrame(this._raf);this._raf=0;
  const token=++this._animationToken;
  const from=Number.isFinite(fromX)?fromX:this._x,to=this._center(i),distance=Math.abs(to-from);
  const startY=this._y||0,startSX=this._scaleX||1,startSY=this._scaleY||1,startCompression=this._railCompression||0;
  const reduce=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if(reduce){this._x=to;this._y=0;this._scaleX=1;this._scaleY=1;this._railCompression=0;this._paint();return;}
  if(distance<1){this._x=to;this._y=0;this._scaleX=1;this._scaleY=1;this._railCompression=0;this._paint();return;}
  const duration=Math.max(520,Math.min(700,500+distance*.34)),start=performance.now();
  const easeOut=t=>1-Math.pow(1-t,3),easeInOut=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
  const smooth=(a,b,t)=>a+(b-a)*t;
  const phase=(t,a,b)=>clampWeek((t-a)/(b-a),0,1);
  const tick=now=>{
   if(token!==this._animationToken)return;
   const t=clampWeek((now-start)/duration,0,1),travelEnd=.60,impactEnd=.69,b1End=.82,b2End=.92;
   if(t<travelEnd){
    const p=easeInOut(t/travelEnd);this._x=smooth(from,to,p);
    this._y=startY*(1-p)-Math.sin(Math.PI*p)*(Math.min(39,27+distance*.055));
    this._scaleX=startSX+(1-startSX)*p+.025*Math.sin(Math.PI*p);this._scaleY=startSY+(1-startSY)*p-.035*Math.sin(Math.PI*p);this._railCompression=startCompression*(1-p);
   }else if(t<impactEnd){
    const p=phase(t,travelEnd,impactEnd),q=easeOut(p);
    this._x=to;this._y=5*q;this._scaleX=1+.10*q;this._scaleY=1-.19*q;this._railCompression=8*q;
   }else if(t<b1End){
    const p=phase(t,impactEnd,b1End),q=Math.sin(Math.PI*p);
    this._x=to;this._y=5-17*q*(1-p*.18);this._scaleX=1.10-.09*q;this._scaleY=.81+.19*q;this._railCompression=8*(1-p);
   }else if(t<b2End){
    const p=phase(t,b1End,b2End),q=Math.sin(Math.PI*p);
    this._x=to;this._y=-6.5*q;this._scaleX=1+.035*q;this._scaleY=1-.055*q;this._railCompression=0;
   }else{
    const p=phase(t,b2End,1),q=Math.sin(Math.PI*p);
    this._x=to;this._y=-2.2*q;this._scaleX=1+.012*q;this._scaleY=1-.02*q;this._railCompression=0;
   }
   this._paint();
   if(t<1)this._raf=requestAnimationFrame(tick);
   else{this._x=to;this._y=0;this._scaleX=1;this._scaleY=1;this._railCompression=0;this._paint();this._raf=0;}
  };
  this._raf=requestAnimationFrame(tick);
 }
 _key(e){let d=0;if(e.key==='ArrowLeft')d=this.getAttribute('dir')==='ltr'?1:-1;if(e.key==='ArrowRight')d=this.getAttribute('dir')==='ltr'?-1:1;if(e.key==='Home')this._choose(0);else if(e.key==='End')this._choose(6);else if(d){e.preventDefault();this._choose(clampWeek(this._active+d,0,6));}}
}
if(!customElements.get('sinova-week-nav'))customElements.define('sinova-week-nav',SinovaWeekNav);
