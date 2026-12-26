/* Beijing Journey V6 QA patch.
   Fixes: V4 photo object-URL lifetime, cross-language switching, complete core UI labels,
   day-filter horizontal position, and safe responsive image viewing. */
(function(){
"use strict";
const PREF_KEY="beijingJourneyPrefs";
const readPrefs=()=>{try{return JSON.parse(localStorage.getItem(PREF_KEY)||"{}")}catch{return {}}};
const lang=()=>{const p=readPrefs();return ["th","en","zh"].includes(p.lang)?p.lang:"th"};
const locale=()=>lang()==="zh"?"zh-CN":lang()==="en"?"en-US":"th-TH";

/* Canonical UI labels: Thai, English, Chinese. Text entered by the traveller is not translated. */
const rows=[
["หน้าแรก","Home","首页"],["แผนการเดินทาง","Plan","行程"],["สำรวจ","Explore","探索"],["ความทรงจำ","Memories","回忆"],["เพิ่มเติม","More","更多"],
["ภาพรวมทริป","Trip overview","行程概览"],["แก้ไขข้อมูล","Edit details","编辑信息"],["ระยะเวลา","Duration","行程时长"],["ผู้เดินทาง","Travelers","出行人数"],["เวลา ณ ปักกิ่ง","Beijing local time","北京当地时间"],["กิจกรรมที่เสร็จแล้ว","Completed activities","已完成活动"],["ความคืบหน้าทริป","Trip progress","行程进度"],["ทางลัด","Quick access","快捷入口"],["สภาพอากาศ","Weather","天气"],["อัปเดต","Refresh","刷新"],["ข้อมูลสำคัญ","Important information","重要信息"],["เที่ยวบิน","Flights","航班信息"],["ที่พัก","Hotel","酒店"],
["กำหนดการถัดไป","Next activity","下一项活动"],["YOUR NEXT ADVENTURE","YOUR NEXT ADVENTURE","开启下一段旅程"],["นับถอยหลังถึงเวลาออกเดินทาง","Countdown to departure","距离出发倒计时"],["วัน","days","天"],["ชั่วโมง","hours","小时"],["นาที","mins","分钟"],["วินาที","secs","秒"],
["แผนรายวัน","Daily Itinerary","每日行程"],["DAY BY DAY","DAY BY DAY","每日安排"],["เพิ่มสถานที่","Add place","添加地点"],["＋ เพิ่มสถานที่","＋ Add place","＋ 添加地点"],["แก้ไขวัน","Edit day","编辑日期"],["กิจกรรม","activities","项活动"],["วางแผนแล้ว","Planned","计划中"],["Checked in","Checked in","已签到"],["เช็กอิน","Check-in","签到"],["นำทาง","Navigate","导航"],["แก้ไข","Edit","编辑"],["ลบ","Delete","删除"],["เพิ่มวันเดินทาง","Add travel day","添加行程日"],["สำรองข้อมูล","Export backup","导出备份"],["ยังไม่มีกิจกรรมในวันนี้","No activities for this day","当天暂无活动"],["เพิ่มกิจกรรมแรก","Add your first activity","添加第一个活动"],["ไม่ระบุเวลา","Time not set","未设置时间"],["ยังไม่ระบุการเดินทาง","Transport not set","未设置交通方式"],
["สำรวจและนำทาง","Explore & Navigate","探索与导航"],["แผนที่ท่องเที่ยว","Travel Map","旅行地图"],["Interactive Travel Map","Interactive Travel Map","互动旅行地图"],["เพิ่ม pin","Add pin","添加地图标记"],["สถานที่ทั้งหมด","All places","所有地点"],["ยังไม่มีสถานที่","No places yet","暂无地点"],["แผนที่ OpenStreetMap · แตะหมุดเพื่อดูสถานที่และเปิดเส้นทาง","OpenStreetMap · Tap a pin for place details and directions","OpenStreetMap · 点击标记查看地点和路线"],
["บันทึกการเดินทาง","Travel Journal","旅行日记"],["คลังภาพ","Photo Gallery","照片库"],["＋ บันทึก","＋ Add memory","＋ 添加回忆"],["รูปภาพและบันทึกเก็บไว้ในเบราว์เซอร์บนอุปกรณ์นี้เป็นหลัก ไม่ได้อัปโหลดขึ้นคลาวด์","Photos and notes are stored on this device, not uploaded to the cloud.","照片和笔记主要保存在此设备上，不会上传到云端。"],["ยังไม่มีรูปภาพ · เพิ่มรูปผ่านปุ่มบันทึกความทรงจำหรือ Check-in","No photos yet · Add a photo using Add memory or Check-in","暂无照片 · 请通过添加回忆或签到上传照片"],["ยังไม่มีบันทึก เริ่มเก็บความทรงจำแรกของคุณได้เลย","No memories yet. Start saving your first memory.","还没有回忆，开始记录第一段旅程吧。"],["ปัดซ้ายหรือขวาเพื่อเปลี่ยนรูป · แตะ ＋ เพื่อซูม","Swipe left or right to change photos · Tap ＋ to zoom","左右滑动切换照片 · 点击 ＋ 放大"],["Photo Gallery","Photo Gallery","照片库"],["Travel memory","Travel memory","旅行回忆"],["รูปก่อนหน้า","Previous photo","上一张"],["รูปถัดไป","Next photo","下一张"],["ปิด","Close","关闭"],["ซูม","Zoom","放大"],
["งบประมาณ","Budget","预算"],["คู่มือท่องเที่ยว","Travel Guide","旅行指南"],["คลังประโยค","Phrasebook","常用短语"],["ตั๋วและการจอง","Tickets & Bookings","门票与预订"],["รายการสัมภาระ","Packing list","行李清单"],["ฉุกเฉิน","Emergency","紧急情况"],["ตั้งค่า","Settings","设置"],["บันทึกรายจ่าย","Expenses","支出记录"],["เพิ่มค่าใช้จ่าย","Add expense","添加支出"],["งบรวม","Total budget","总预算"],["งบคงเหลือ","Remaining budget","剩余预算"],["สรุปตามหมวดหมู่","Category summary","类别汇总"],["รายการล่าสุด","Recent transactions","最近记录"],["ยังไม่มีค่าใช้จ่าย","No expenses yet","暂无支出"],["ที่พัก","Accommodation","住宿"],["การเดินทาง","Transportation","交通"],["อาหาร","Food","餐饮"],["ช้อปปิ้ง","Shopping","购物"],["สถานที่ท่องเที่ยว","Attractions","景点"],["ความบันเทิง","Entertainment","娱乐"],["อื่น ๆ","Other","其他"],["รายการ","Item","项目"],["วันที่","Date","日期"],["จำนวนเงิน","Amount","金额"],["หมวดหมู่","Category","类别"],["อัตราแลกเปลี่ยน","Exchange rate","汇率"],["บันทึกงบแล้ว","Budget saved","预算已保存"],
["ตั้งค่าทริป","Trip configuration","行程设置"],["สำรองและกู้คืนข้อมูล","Backup & restore","备份与恢复"],["ส่งออก JSON","Export JSON","导出 JSON"],["นำเข้า JSON","Import JSON","导入 JSON"],["ล้างข้อมูลและเริ่มทริปใหม่","Reset trip data","重置行程数据"],["ธีมสีและภาษา","Appearance & Language","外观与语言"],["เลือกธีมสีและภาษาที่ต้องการใช้ในแอป","Choose your app colour palette and display language","选择应用主题颜色和显示语言"],["ภาษาแอป","App language","应用语言"],["ธีมสี","Colour theme","主题颜色"],["Imperial Night","Imperial Night","帝国之夜"],["Jade Dynasty","Jade Dynasty","翡翠王朝"],["Vermilion Palace","Vermilion Palace","朱红宫殿"],["Midnight Dynasty","Midnight Dynasty","午夜王朝"],["ดำหมึก · แดงชาด · ทองโบราณ","Ink · Vermilion · Antique gold","墨黑 · 朱红 · 古金"],["เขียวหยก · ดำ · ทองแชมเปญ","Jade · Black · Champagne gold","翡翠绿 · 黑色 · 香槟金"],["แดงชาด · งาช้าง · ทอง","Vermilion · Ivory · Gold","朱红 · 象牙白 · 金色"],["กรมท่า · ดำ · ทอง","Navy · Black · Gold","藏青 · 黑色 · 金色"],
["บันทึก","Save","保存"],["ยกเลิก","Cancel","取消"],["ค้นหา","Search","搜索"],["ค้นหาไทย อังกฤษ หรือจีน…","Search Thai, English or Chinese…","搜索泰语、英语或中文…"],["ทั้งหมด","All","全部"],["ทักทาย","Greetings","问候"],["ทั่วไป","General","常用"],["ร้านอาหาร","Restaurant","餐厅"],["ช้อปปิ้ง","Shopping","购物"],["การเดินทาง","Transport","交通"],["เพิ่มรายการ","Add item","添加项目"],["อัปโหลดไฟล์","Upload file","上传文件"],["เปิดไฟล์","Open file","打开文件"],["ยังไม่มีตั๋ว","No tickets yet","暂无门票"],["ยังไม่มีรายการ","No items yet","暂无项目"],["Useful phrase","Useful phrase","实用短语"],["ข้อมูลเป็นคำอธิบายเบื้องต้น","This is introductory information","此处为基础介绍信息"],
["ผู้เดินทาง","Travelers","出行人数"],["วันเดินทาง","Travel date","出行日期"],["ระยะเวลา","Duration","时长"],["คน","people","人"],["วัน","days","天"],["ภาพ","photos","张照片"],["รายการ","items","项"],["สถานที่","places","个地点"],
["ยืนยัน","Confirm","确认"],["เพิ่ม","Add","添加"],["เปิด","Open","打开"],["คัดลอก","Copy","复制"],["ล้างข้อมูล","Clear data","清除数据"],["กำลังโหลด…","Loading…","加载中…"],["ไม่สำเร็จ","Failed","失败"],["เรียบร้อย","Done","完成"],["โปรดตรวจสอบ","Please check","请检查"]
];
const aliases={th:new Map(),en:new Map(),zh:new Map()};
for(const r of rows){aliases.th.set(r[0],r[0]);aliases.th.set(r[1],r[0]);aliases.th.set(r[2],r[0]);aliases.en.set(r[0],r[1]);aliases.en.set(r[1],r[1]);aliases.en.set(r[2],r[1]);aliases.zh.set(r[0],r[2]);aliases.zh.set(r[1],r[2]);aliases.zh.set(r[2],r[2]);}
const ordered={};
for(const l of ["th","en","zh"])ordered[l]=Array.from(aliases[l].keys()).sort((a,b)=>b.length-a.length);
const escRe=s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
function skipNode(node){
 const p=node.parentElement;if(!p)return true;
 if(p.closest("script,style,textarea,input,select,option,[contenteditable='true'],[data-user-content],.user-content,.bj-photo-caption"))return true;
 // Traveller-provided itinerary names, descriptions, notes, hotel/flight data and journal prose stay untouched.
 if(p.closest(".hero h1,.hero p,.timeline h3,.timeline p,.v3-memory-entry p,.memory-note,.journal-note"))return true;
 return false;
}
function translateText(node){
 if(skipNode(node))return;
 let value=node.nodeValue;
 const l=lang();
 for(const source of ordered[l]){
   const target=aliases[l].get(source);
   if(source===target||!value.includes(source))continue;
   const re=/^[A-Za-z0-9][A-Za-z0-9 '&/+-]*$/.test(source)
     ? new RegExp("(?<![A-Za-z])"+escRe(source)+"(?![A-Za-z])","g")
     : new RegExp(escRe(source),"g");
   value=value.replace(re,target);
 }
 if(value!==node.nodeValue)node.nodeValue=value;
}
function translate(root=document.body){
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;
 while((n=w.nextNode()))if(n.nodeValue.trim())translateText(n);
 document.documentElement.lang=lang()==="zh"?"zh-CN":lang();
}
function updateLocale(){
 const l=lang(),loc=locale();
 if(typeof window.fmtDate==="function"){
   window.fmtDate=function(d){if(!d)return l==="en"?"Travel date":l==="zh"?"出行日期":"วันเดินทาง";return new Date(d+"T12:00:00").toLocaleDateString(loc,{day:"numeric",month:"short",year:"numeric"});};
 }
 if(typeof window.money==="function"){
   const prev=window.money;
   window.money=function(n,c){try{return new Intl.NumberFormat(loc,{style:"currency",currency:c||"THB",maximumFractionDigits:0}).format(Number(n)||0)}catch{return prev(n,c)}};
 }
}
function preserveDay(){
 const box=document.querySelector(".day-tabs");if(!box)return;
 const active=box.querySelector("button.active");if(!active)return;
 const left=active.offsetLeft-(box.clientWidth-active.offsetWidth)/2;
 box.scrollLeft=Math.max(0,Math.min(left,box.scrollWidth-box.clientWidth));
}
const baseRender=window.render;
if(typeof baseRender==="function"){
 window.render=function(){
   const result=baseRender.apply(this,arguments);
   updateLocale();translate(document.getElementById("view")||document.body);
   requestAnimationFrame(preserveDay);
   return result;
 };
}

/* Repaired photo viewer. Object URLs live until the gallery is rebuilt, not until the
   viewer closes; this allows opening the same photo repeatedly without broken images. */
let mediaRows=[],objectUrls=[],photoIndex=0,zoomLevel=1,touchX=0,touchY=0,pinchStart=0;
function revokeGalleryUrls(){objectUrls.forEach(u=>URL.revokeObjectURL(u));objectUrls=[];}
function viewer(){
 let el=document.getElementById("bjPhotoViewerV6");if(el)return el;
 el=document.createElement("div");el.id="bjPhotoViewerV6";el.className="bj6-viewer";el.hidden=true;
 el.innerHTML=`<header class="bj6-head"><button type="button" data-bj6-close aria-label="Close">×</button><div><b id="bj6-title">Memory</b><small id="bj6-meta"></small></div><button type="button" data-bj6-zoom aria-label="Zoom">＋</button></header><main class="bj6-stage" id="bj6-stage"><button type="button" data-bj6-prev aria-label="Previous">‹</button><img id="bj6-image" alt="Travel memory"><button type="button" data-bj6-next aria-label="Next">›</button><div class="bj6-error" id="bj6-error" hidden>Unable to load this photo.</div></main><footer class="bj6-foot"><button type="button" data-bj6-prev>‹</button><span id="bj6-count"></span><button type="button" data-bj6-next>›</button></footer><p class="bj6-hint">Swipe to change · Double tap or ＋ to zoom</p>`;
 document.body.appendChild(el);
 el.addEventListener("click",e=>{if(e.target.closest("[data-bj6-close]"))closePhoto();else if(e.target.closest("[data-bj6-prev]"))stepPhoto(-1);else if(e.target.closest("[data-bj6-next]"))stepPhoto(1);else if(e.target.closest("[data-bj6-zoom]"))toggleZoom();});
 const stage=el.querySelector("#bj6-stage");
 stage.addEventListener("touchstart",e=>{
   if(e.touches.length===1){touchX=e.touches[0].clientX;touchY=e.touches[0].clientY;}
   if(e.touches.length===2){pinchStart=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);}
 },{passive:true});
 stage.addEventListener("touchend",e=>{
   if(e.changedTouches.length===1&&e.touches.length===0){const dx=e.changedTouches[0].clientX-touchX,dy=e.changedTouches[0].clientY-touchY;if(zoomLevel===1&&Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.25)stepPhoto(dx<0?1:-1);}
 },{passive:true});
 stage.addEventListener("touchmove",e=>{
   if(e.touches.length===2&&pinchStart){const dist=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);zoomLevel=Math.max(1,Math.min(3,dist/pinchStart));const im=document.getElementById("bj6-image");if(im)im.style.transform=`scale(${zoomLevel})`;}
 },{passive:true});
 stage.addEventListener("touchend",()=>{pinchStart=0;},{passive:true});
 stage.addEventListener("dblclick",toggleZoom);
 document.addEventListener("keydown",e=>{if(el.hidden)return;if(e.key==="Escape")closePhoto();if(e.key==="ArrowRight")stepPhoto(1);if(e.key==="ArrowLeft")stepPhoto(-1);});
 return el;
}
function paintPhoto(){
 const row=mediaRows[photoIndex],im=document.getElementById("bj6-image");if(!row||!im)return;
 document.getElementById("bj6-error").hidden=true;
 im.style.transform=`scale(${zoomLevel})`;im.src=objectUrls[photoIndex]||"";im.alt=row.name||row.place||"Travel memory";
 document.getElementById("bj6-title").textContent=row.place||row.name||"Travel memory";
 document.getElementById("bj6-meta").textContent=[row.date?new Date(row.date).toLocaleDateString(locale()):"",row.type||"Memory"].filter(Boolean).join(" · ");
 document.getElementById("bj6-count").textContent=`${photoIndex+1} / ${mediaRows.length}`;
 im.onerror=()=>{document.getElementById("bj6-error").hidden=false;};
}
function openPhoto(i){if(!mediaRows.length)return;viewer();photoIndex=Math.max(0,Math.min(i,mediaRows.length-1));zoomLevel=1;paintPhoto();const el=document.getElementById("bjPhotoViewerV6");el.hidden=false;document.body.classList.add("bj6-viewer-open");}
function closePhoto(){const el=document.getElementById("bjPhotoViewerV6");if(el)el.hidden=true;document.body.classList.remove("bj6-viewer-open");const im=document.getElementById("bj6-image");if(im)im.removeAttribute("src");zoomLevel=1;/* intentionally do not revoke URLs here */}
function stepPhoto(delta){if(!mediaRows.length)return;photoIndex=(photoIndex+delta+mediaRows.length)%mediaRows.length;zoomLevel=1;paintPhoto();}
function toggleZoom(){if(!mediaRows.length)return;zoomLevel=zoomLevel===1?2:1;const im=document.getElementById("bj6-image");if(im)im.style.transform=`scale(${zoomLevel})`;}
window.loadJournal=async function(){
 closePhoto();revokeGalleryUrls();
 const list=document.getElementById("journalList");if(!list)return;
 const notes=(state.journal||[]).slice().reverse();let all=[];
 try{all=await dbAll("media");}catch(e){console.error("Memories database read failed",e);}
 mediaRows=all.filter(m=>m&&m.blob instanceof Blob);
 objectUrls=mediaRows.map(m=>URL.createObjectURL(m.blob));
 const noteHtml=notes.map(e=>`<article class="item v3-memory-entry"><div class="item-top"><b>${esc(e.place||"Trip memory")}</b><span class="small muted">${esc(e.date||"")}</span></div>${e.caption?`<p class="memory-note">${esc(e.caption)}</p>`:""}${e.note?`<p class="small memory-note">${esc(e.note)}</p>`:""}</article>`).join("");
 const gallery=mediaRows.length?`<section class="item"><div class="item-top"><b>Photo Gallery</b><span class="small muted">${mediaRows.length} photos</span></div><div class="bj-gallery">${mediaRows.map((m,i)=>`<button type="button" class="bj-thumb" data-bj6-open="${i}" aria-label="Open photo ${i+1}"><img loading="lazy" src="${objectUrls[i]}" alt="${esc(m.name||m.place||"Travel photo")}"><span>${esc(m.place||m.name||"Travel memory")}</span></button>`).join("")}</div></section>`:`<div class="empty">No photos yet. Add a photo using Add memory or Check-in.</div>`;
 list.innerHTML=noteHtml+gallery;
 if(!notes.length&&!mediaRows.length)list.innerHTML='<div class="empty">No memories yet.</div>';
 list.querySelectorAll("[data-bj6-open]").forEach(b=>b.addEventListener("click",()=>openPhoto(Number(b.dataset.bj6Open))));
 translate(list);
};
const observer=new MutationObserver(records=>{
 for(const rec of records)for(const node of rec.addedNodes)if(node.nodeType===Node.ELEMENT_NODE)translate(node);
});
function init(){
 updateLocale();translate();
 observer.observe(document.getElementById("view")||document.body,{childList:true,subtree:true});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();
