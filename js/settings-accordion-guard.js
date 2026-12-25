
(()=>{
 "use strict";
 const panel=document.getElementById("setPanel");
 if(!panel||panel.dataset.test03Accordion)return;
 panel.dataset.test03Accordion="1";
 const sections=[...panel.querySelectorAll(".set-box > details.set-sec")];
 const sync=section=>{
   const summary=section.querySelector(":scope > summary");
   const body=section.querySelector(":scope > .set-body");
   if(summary)summary.setAttribute("aria-expanded",section.open?"true":"false");
   if(body){
     body.style.setProperty("display",section.open?"block":"none","important");
     if(section.open){
       ["visibility","opacity","height","max-height","overflow","clip-path","transform","animation"].forEach((p,i)=>{
         const v=["visible","1","auto","none","visible","none","none","none"][i];
         body.style.setProperty(p,v,"important");
       });
     }
   }
 };
 /* به رفتار native کلیک summary دست نمی‌زنیم؛ فقط بعد از toggle وضعیت نمایشی را همگام می‌کنیم. */
 sections.forEach(section=>{
   section.addEventListener("toggle",()=>{
     if(section.open)sections.forEach(other=>{if(other!==section&&other.open){other.open=false;sync(other);}});
     sync(section);
   });
   sync(section);
 });
})();
