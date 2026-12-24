/* Beijing Journey V7.2 — replace legacy photo-delete spans with native, isolated buttons. */
(function(){
"use strict";
const labels=()=>{let l="th";try{l=JSON.parse(localStorage.getItem("beijingJourneyPrefs")||"{}").lang||"th"}catch{}return l==="en"?"Delete photo":l==="zh"?"删除照片":"ลบรูปภาพ"};
function upgrade(){
 document.querySelectorAll("#journalList [data-v7-delete-photo]").forEach(old=>{
  if(old.tagName==="BUTTON"&&old.classList.contains("v72-photo-delete"))return;
  const b=document.createElement("button");
  b.type="button";
  b.className="v72-photo-delete";
  b.dataset.v7DeletePhoto=old.dataset.v7DeletePhoto;
  b.setAttribute("aria-label",labels());
  b.title=labels();
  b.textContent="×";
  old.replaceWith(b);
 });
}
const root=document.getElementById("journalList");
if(root){
 const mo=new MutationObserver(()=>upgrade());
 mo.observe(root,{childList:true,subtree:true});
 upgrade();
}
document.addEventListener("click",e=>{
 const b=e.target.closest("#journalList button.v72-photo-delete");
 if(!b)return;
 // Let the original V7 delegated handler receive the same data attribute.
},true);
})();
