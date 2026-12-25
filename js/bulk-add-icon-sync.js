
(()=>{
 const bulk=document.getElementById("bulkModal"),add=document.getElementById("addModal"),choice=document.getElementById("bulkStatusChoice"),btn=document.getElementById("addBtn");
 if(!bulk||!btn||window.__v158BulkIconSync)return;window.__v158BulkIconSync=true;
 const sync=()=>{const on=!!(bulk.classList.contains("open")||add?.classList.contains("open")||choice?.classList.contains("open"));btn.classList.toggle("v123-add-active",on);btn.classList.toggle("v123-add-spin",on);};
 new MutationObserver(sync).observe(bulk,{attributes:true,attributeFilter:["class"]});
 if(add)new MutationObserver(sync).observe(add,{attributes:true,attributeFilter:["class"]});if(choice)new MutationObserver(sync).observe(choice,{attributes:true,attributeFilter:["class"]});
 sync();
})();
