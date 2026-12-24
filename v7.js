/* Beijing Journey V7: translate popup modals and add safe per-entry/per-photo deletion. */
(function(){
"use strict";
const PREF_KEY="beijingJourneyPrefs";
const getLang=()=>{try{const p=JSON.parse(localStorage.getItem(PREF_KEY)||"{}");return ["th","en","zh"].includes(p.lang)?p.lang:"th"}catch{return "th"}};
const dict=[
["บันทึกความทรงจำ","Save a memory","记录回忆"],
["วันที่","Date","日期"],["สถานที่","Place","地点"],["คำบรรยาย","Caption","说明"],
["บันทึก","Notes","笔记"],["รูปภาพ (เลือกได้หลายรูป)","Photos (select multiple)","照片（可多选）"],
["บันทึกไดอารี่","Save memory","保存回忆"],["บันทึกความทรงจำแล้ว","Memory saved","回忆已保存"],
["ลบความทรงจำนี้ใช่หรือไม่?","Delete this memory?","确定删除这条回忆吗？"],
["ลบรูปภาพนี้ใช่หรือไม่?","Delete this photo?","确定删除这张照片吗？"],
["ลบ","Delete","删除"],["ยกเลิก","Cancel","取消"],["ยืนยัน","Confirm","确认"],
["เพิ่ม","Add","添加"],["แก้ไข","Edit","编辑"],["ปิด","Close","关闭"],
["คำเตือน","Warning","警告"],["ไม่สามารถลบรายการนี้ได้","Unable to delete this item","无法删除此项目"],
["ลบความทรงจำแล้ว","Memory deleted","回忆已删除"],["ลบรูปภาพแล้ว","Photo deleted","照片已删除"],
["เลือกภาพ","Choose photos","选择照片"],["ไม่มีไฟล์ที่เลือก","No file selected","未选择文件"],
["เพิ่มสถานที่","Add place","添加地点"],["ไม่ระบุ","Not specified","未指定"],
["บันทึกความทรงจำ","Save a memory","记录回忆"],
["ลบรายการ","Delete entry","删除记录"],["ลบรูป","Delete photo","删除照片"],
["ยืนยันการลบ","Confirm deletion","确认删除"]
];
const maps={th:new Map(),en:new Map(),zh:new Map()};
for(const [th,en,zh] of dict){
 maps.th.set(th,th);maps.th.set(en,th);maps.th.set(zh,th);
 maps.en.set(th,en);maps.en.set(en,en);maps.en.set(zh,en);
 maps.zh.set(th,zh);maps.zh.set(en,zh);maps.zh.set(zh,zh);
}
const ordered={};
for(const l of ["th","en","zh"])ordered[l]=Array.from(maps[l].keys()).sort((a,b)=>b.length-a.length);
const escRe=s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
function translateTextNode(n){
 let v=n.nodeValue;const l=getLang();
 for(const k of ordered[l]){
  const target=maps[l].get(k);if(k===target)continue;
  v=v.replace(new RegExp(escRe(k),"g"),target);
 }
 if(v!==n.nodeValue)n.nodeValue=v;
}
function translateRoot(root){
 if(!root)return;
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;
 while((n=w.nextNode())){
  const p=n.parentElement;
  if(!p||p.closest("script,style,textarea,[contenteditable='true'],[data-user-content]"))continue;
  translateTextNode(n);
 }
 root.querySelectorAll("input[placeholder],button[aria-label],button[title],img[alt]").forEach(el=>{
  for(const attr of ["placeholder","aria-label","title","alt"]){
   if(!el.hasAttribute(attr))continue;
   let v=el.getAttribute(attr);
   for(const k of ordered[getLang()]){const t=maps[getLang()].get(k);if(k!==t)v=v.replace(new RegExp(escRe(k),"g"),t);}
   el.setAttribute(attr,v);
  }
 });
}
function currentLocale(){return getLang()==="zh"?"zh-CN":getLang()==="en"?"en-US":"th-TH";}
const oldRender=window.render;
if(typeof oldRender==="function"){
 window.render=function(){const r=oldRender.apply(this,arguments);translateRoot(document.getElementById("modalRoot"));return r;};
}

/* Observe the modal root itself: V6 only watches #view, but app.js inserts dialogs in #modalRoot. */
const modalRoot=document.getElementById("modalRoot");
if(modalRoot){
 const mo=new MutationObserver(()=>translateRoot(modalRoot));
 mo.observe(modalRoot,{childList:true,subtree:true,characterData:true});
 translateRoot(modalRoot);
}

/* Add explicit delete controls after V6 builds the Memories gallery. */
const originalLoadJournal=window.loadJournal;
async function loadJournalWithDelete(){
 if(typeof originalLoadJournal==="function")await originalLoadJournal();
 const list=document.getElementById("journalList");if(!list)return;
 const lang=getLang();
 const labels=lang==="en"?{del:"Delete",entry:"Delete this memory?",photo:"Delete this photo?",entryDone:"Memory deleted",photoDone:"Photo deleted",err:"Unable to delete this item"}:
 lang==="zh"?{del:"删除",entry:"确定删除这条回忆吗？",photo:"确定删除这张照片吗？",entryDone:"回忆已删除",photoDone:"照片已删除",err:"无法删除此项目"}:
 {del:"ลบ",entry:"ลบความทรงจำนี้ใช่หรือไม่?",photo:"ลบรูปภาพนี้ใช่หรือไม่?",entryDone:"ลบความทรงจำแล้ว",photoDone:"ลบรูปภาพแล้ว",err:"ไม่สามารถลบรายการนี้ได้"};
 const entries=(state.journal||[]).slice().reverse();
 list.querySelectorAll(".v3-memory-entry").forEach((el,i)=>{
  const item=entries[i];if(!item||el.querySelector("[data-v7-delete-entry]"))return;
  const b=document.createElement("button");b.type="button";b.className="btn ghost smallbtn v7-delete-entry";b.dataset.v7DeleteEntry=String(item.id);b.textContent="⌫ "+labels.del;
  const actions=document.createElement("div");actions.className="v7-memory-actions";actions.appendChild(b);el.appendChild(actions);
 });
 list.querySelectorAll(".bj-thumb").forEach((thumb,i)=>{
  const m=(window.__bjV7Media||[])[i];
  if(!m||thumb.querySelector("[data-v7-delete-photo]"))return;
  const b=document.createElement("span");b.className="v7-photo-delete";b.setAttribute("role","button");b.setAttribute("tabindex","0");b.dataset.v7DeletePhoto=String(m.id);b.textContent="×";b.setAttribute("aria-label",labels.del);b.title=labels.del;thumb.appendChild(b);
 });
 translateRoot(list);
}
if(typeof originalLoadJournal==="function"){
 window.loadJournal=async function(){
  // Read records in the same order as the gallery renderer, retaining IndexedDB primary keys.
  try{window.__bjV7Media=(await dbAll("media")).filter(m=>m&&m.blob instanceof Blob);}catch{window.__bjV7Media=[];}
  await loadJournalWithDelete();
 };
}
function showToast(msg){if(typeof toast==="function")toast(msg);else alert(msg);}
document.addEventListener("click",async e=>{
 const entryBtn=e.target.closest("[data-v7-delete-entry]");
 if(entryBtn){
  e.preventDefault();e.stopPropagation();
  const id=Number(entryBtn.dataset.v7DeleteEntry);
  const lang=getLang();
  const ask=lang==="en"?"Delete this memory entry?":lang==="zh"?"确定删除这条回忆记录吗？":"ต้องการลบบันทึกความทรงจำนี้หรือไม่?";
  if(!Number.isFinite(id)||!confirm(ask))return;
  try{
   state.journal=(state.journal||[]).filter(x=>Number(x.id)!==id);
   save();await window.loadJournal();showToast(lang==="en"?"Memory deleted":lang==="zh"?"回忆已删除":"ลบความทรงจำแล้ว");
  }catch(err){console.error(err);showToast(lang==="en"?"Unable to delete memory":lang==="zh"?"无法删除回忆":"ลบความทรงจำไม่สำเร็จ");}
  return;
 }
 const photoBtn=e.target.closest("[data-v7-delete-photo]");
 if(photoBtn){
  e.preventDefault();e.stopPropagation();
  const id=Number(photoBtn.dataset.v7DeletePhoto),lang=getLang();
  const ask=lang==="en"?"Delete this photo permanently from this device?":lang==="zh"?"确定从此设备永久删除这张照片吗？":"ต้องการลบรูปภาพนี้ออกจากอุปกรณ์อย่างถาวรหรือไม่?";
  if(!Number.isFinite(id)||!confirm(ask))return;
  try{
   await dbDelete("media",id);await window.loadJournal();showToast(lang==="en"?"Photo deleted":lang==="zh"?"照片已删除":"ลบรูปภาพแล้ว");
  }catch(err){console.error(err);showToast(lang==="en"?"Unable to delete photo":lang==="zh"?"无法删除照片":"ลบรูปภาพไม่สำเร็จ");}
 }
},true);

/* Keyboard activation for the photo delete affordance. */
document.addEventListener("keydown",e=>{
 const b=e.target.closest?.("[data-v7-delete-photo]");
 if(b&&(e.key==="Enter"||e.key===" ")){e.preventDefault();b.click();}
});
})();
