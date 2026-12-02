
(()=>{
 "use strict";
 const panel=document.getElementById("setPanel");
 if(!panel||panel.dataset.v157Accordion)return;
 panel.dataset.v157Accordion="1";
 const sections=[...panel.querySelectorAll(":scope > .set-box > details.set-sec")];
 sections.forEach(section=>{
   section.addEventListener("toggle",()=>{
     if(!section.open)return;
     sections.forEach(other=>{if(other!==section&&other.open)other.open=false;});
     const body=section.querySelector(":scope > .set-body");
     if(body){
       body.style.setProperty("display","block","important");
       body.style.setProperty("visibility","visible","important");
       body.style.setProperty("opacity","1","important");
       body.style.setProperty("clip-path","none","important");
       body.style.setProperty("animation","none","important");
     }
   });
 });
 panel.addEventListener("click",event=>{
   const summary=event.target instanceof Element?event.target.closest("details.set-sec > summary"):null;
   if(summary&&panel.contains(summary)) {
     /* رفتار بومی details عمداً حفظ می‌شود؛ هیچ کلیکی متوقف یا دوباره toggle نمی‌شود. */
   }
 },false);
})();
