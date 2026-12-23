/* Beijing Journey V5 patch: complete palette coverage, stable day-tab scrolling,
   and broader trilingual UI translation. User-entered content is intentionally preserved. */
(function(){
"use strict";
const PREF_KEY="beijingJourneyPrefs";
let pref={theme:"midnight-dynasty",lang:"th"};
try{pref={...pref,...JSON.parse(localStorage.getItem(PREF_KEY)||"{}")}}catch{}
const themes={
 "imperial-night":{bg:"#111318",card:"#1b1d24",line:"#38313a",gold:"#c6a15b",accent:"#a52a36",text:"#f1eee8",muted:"#aaa5a0",hero1:"#171820",hero2:"#29212a"},
 "jade-dynasty":{bg:"#0c1d17",card:"#142b22",line:"#2b4b3d",gold:"#d7c49a",accent:"#287b61",text:"#edf3ed",muted:"#a8b9ae",hero1:"#102b21",hero2:"#1d4938"},
 "vermilion-palace":{bg:"#2a1512",card:"#3a211c",line:"#624039",gold:"#d9b56e",accent:"#bd3c32",text:"#fff2df",muted:"#d0b9a7",hero1:"#3b1b17",hero2:"#6b2b23"},
 "midnight-dynasty":{bg:"#0b1421",card:"#17283d",line:"#344961",gold:"#d5b477",accent:"#a33d48",text:"#e9edf2",muted:"#a7b4c4",hero1:"#101b2b",hero2:"#263c56"}
};
const phrases=[
["Home","หน้าแรก","首页"],["Plan","แผนการเดินทาง","行程"],["Explore","สำรวจ","探索"],["Memories","ความทรงจำ","回忆"],["More","เพิ่มเติม","更多"],
["Daily Itinerary","แผนรายวัน","每日行程"],["DAY BY DAY","แผนรายวัน","每日行程"],["Add place","เพิ่มสถานที่","添加地点"],["＋ เพิ่มสถานที่","＋ เพิ่มสถานที่","＋ 添加地点"],
["Trip overview","ภาพรวมทริป","行程概览"],["Edit details","แก้ไขข้อมูล","编辑信息"],["Duration","ระยะเวลา","行程时长"],["Travelers","ผู้เดินทาง","出行人数"],["Beijing local time","เวลา ณ ปักกิ่ง","北京当地时间"],
["Trip progress","ความคืบหน้าทริป","行程进度"],["Quick access","ทางลัด","快捷入口"],["Next activity","กำหนดการถัดไป","下一项活动"],["Weather","สภาพอากาศ","天气"],
["Travel Journal","บันทึกการเดินทาง","旅行日记"],["Photo Gallery","คลังภาพ","照片库"],["Add memory","เพิ่มบันทึก","添加回忆"],["No photos found. Add a photo using Add memory or Check-in.","ยังไม่มีรูปภาพ · เพิ่มรูปผ่านปุ่มบันทึกความทรงจำหรือ Check-in","暂无照片。请通过添加回忆或签到上传照片。"],
["No memories yet.","ยังไม่มีบันทึก เริ่มเก็บความทรงจำแรกของคุณได้เลย","还没有回忆，开始记录第一段旅程吧。"],["Swipe to change · Double tap to zoom","ปัดซ้ายหรือขวาเพื่อเปลี่ยนรูป · แตะสองครั้งเพื่อซูม","左右滑动切换照片，双击放大"],
["Check-in","เช็กอิน","签到"],["Planned","วางแผนแล้ว","计划中"],["Done","เสร็จแล้ว","已完成"],["Edit","แก้ไข","编辑"],["Delete","ลบ","删除"],["Navigate","นำทาง","导航"],
["Edit day","แก้ไขวัน","编辑日期"],["Add travel day","เพิ่มวันเดินทาง","添加行程日"],["Export backup","สำรองข้อมูล","导出备份"],["Save","บันทึก","保存"],["Cancel","ยกเลิก","取消"],
["Explore & Navigate","สำรวจและนำทาง","探索与导航"],["Interactive Travel Map","แผนที่ท่องเที่ยว","互动旅行地图"],["Add pin","เพิ่มหมุด","添加地图标记"],["All places","สถานที่ทั้งหมด","所有地点"],
["Budget","งบประมาณ","预算"],["Travel Guide","คู่มือท่องเที่ยว","旅行指南"],["Phrasebook","คลังประโยค","常用短语"],["Tickets","ตั๋วและการจอง","门票与预订"],["Packing","รายการสัมภาระ","行李清单"],["Emergency","ฉุกเฉิน","紧急情况"],["Settings","ตั้งค่า","设置"],
["Trip configuration","ตั้งค่าทริป","行程设置"],["Backup & restore","สำรองและกู้คืนข้อมูล","备份与恢复"],["Export JSON","ส่งออก JSON","导出 JSON"],["Import JSON","นำเข้า JSON","导入 JSON"],["Appearance & Language","ธีมสีและภาษา","外观与语言"],["Choose an app colour palette and display language.","เลือกธีมสีและภาษาที่ต้องการใช้ในแอป","选择应用主题颜色和显示语言"],
["App language","ภาษาแอป","应用语言"],["Theme","ธีมสี","主题"],["Imperial Night","อิมพีเรียลไนต์","帝国之夜"],["Jade Dynasty","เจดไดนาสตี","翡翠王朝"],["Vermilion Palace","พระราชวังชาด","朱红宫殿"],["Midnight Dynasty","มิดไนต์ไดนาสตี","午夜王朝"],
["Ink · Vermilion · Antique gold","ดำหมึก · แดงชาด · ทองโบราณ","墨黑 · 朱红 · 古金"],["Jade · Black · Champagne","เขียวหยก · ดำ · ทองแชมเปญ","翡翠绿 · 黑色 · 香槟金"],["Vermilion · Ivory · Gold","แดงชาด · งาช้าง · ทอง","朱红 · 象牙白 · 金色"],["Navy · Black · Gold","กรมท่า · ดำ · ทอง","藏青 · 黑色 · 金色"],
["Accommodation","ที่พัก","住宿"],["Transportation","การเดินทาง","交通"],["Food","อาหาร","餐饮"],["Shopping","ช้อปปิ้ง","购物"],["Attractions","สถานที่ท่องเที่ยว","景点"],["Entertainment","ความบันเทิง","娱乐"],["Other","อื่น ๆ","其他"],
["Total budget","งบรวม","总预算"],["Remaining budget","งบคงเหลือ","剩余预算"],["Add expense","เพิ่มค่าใช้จ่าย","添加支出"],["Category","หมวดหมู่","类别"],["Amount","จำนวนเงิน","金额"],["Exchange rate","อัตราแลกเปลี่ยน","汇率"],
["Search","ค้นหา","搜索"],["Search Thai, English or Chinese…","ค้นหาไทย อังกฤษ หรือจีน…","搜索泰语、英语或中文…"],["All","ทั้งหมด","全部"],["Greeting","ทักทาย","问候"],["General","ทั่วไป","常用"],["Transport","การเดินทาง","交通"],["Restaurant","ร้านอาหาร","餐厅"],["Shopping","ช้อปปิ้ง","购物"],
["Add item","เพิ่มรายการ","添加项目"],["Upload file","อัปโหลดไฟล์","上传文件"],["Open file","เปิดไฟล์","打开文件"],["Remove","นำออก","移除"],["Save changes","บันทึกการเปลี่ยนแปลง","保存更改"],["Reset trip data","ล้างข้อมูลและเริ่มทริปใหม่","重置行程数据"],
["No activities for this day","ยังไม่มีกิจกรรมในวันนี้","当天暂无活动"],["Add your first activity","เพิ่มกิจกรรมแรก","添加第一个活动"],["No places yet","ยังไม่มีสถานที่","暂无地点"],["No expenses yet","ยังไม่มีค่าใช้จ่าย","暂无支出"],["No tickets yet","ยังไม่มีตั๋ว","暂无门票"],
["Trip duration","ระยะเวลา","行程时长"],["People","คน","人"],["activities","กิจกรรม","项活动"],["photos","ภาพ","张照片"],["days","วัน","天"],
["Flight details","รายละเอียดเที่ยวบิน","航班信息"],["Hotel","โรงแรม","酒店"],["Important information","ข้อมูลสำคัญ","重要信息"],["Refresh","อัปเดต","刷新"],["Open","เปิด","打开"],["Close","ปิด","关闭"]
];
const maps={en:{},zh:{},th:{}};
phrases.forEach(([en,th,zh])=>{maps.en[th]=en;maps.en[en]=en;maps.zh[th]=zh;maps.zh[en]=zh;maps.th[en]=th;maps.th[th]=th;});
const escaped=s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
const keys={};
for(const lang of ["th","en","zh"]){keys[lang]=Object.keys(maps[lang]).sort((a,b)=>b.length-a.length);}
const originals=new WeakMap();
function translateNode(node){
 const raw=originals.get(node)??node.nodeValue;
 if(!originals.has(node))originals.set(node,raw);
 let val=raw;
 for(const k of keys[pref.lang]||[]){
   if(k===maps[pref.lang][k])continue;
   val=val.replace(new RegExp(escaped(k),"g"),maps[pref.lang][k]);
 }
 if(node.nodeValue!==val)node.nodeValue=val;
}
function translate(root=document.body){
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;
 while((n=walker.nextNode()))if(n.nodeValue.trim())translateNode(n);
 // Keep the native language selector values intact; translate accessible labels only.
 document.documentElement.lang=pref.lang==="zh"?"zh-CN":pref.lang;
}
function applyTheme(){
 const t=themes[pref.theme]||themes["midnight-dynasty"];
 document.documentElement.dataset.bjTheme=pref.theme;
 const root=document.documentElement;
 Object.entries({"--bj-bg":t.bg,"--bj-card":t.card,"--bj-line":t.line,"--bj-gold":t.gold,"--bj-accent":t.accent,"--bj-text":t.text,"--bj-muted":t.muted,"--bj-hero1":t.hero1,"--bj-hero2":t.hero2}).forEach(([k,v])=>root.style.setProperty(k,v));
 document.querySelector('meta[name="theme-color"]')?.setAttribute("content",t.bg);
}
function setupLanguage(){
 const sel=document.getElementById("bjLang");
 if(sel){sel.value=pref.lang;sel.addEventListener("change",()=>{pref.lang=sel.value;localStorage.setItem(PREF_KEY,JSON.stringify(pref));if(typeof render==="function")render();translate();});}
}
function setupSettings(){
 const s=document.getElementById("bjLangSettings");
 if(s){s.value=pref.lang;s.addEventListener("change",()=>{pref.lang=s.value;localStorage.setItem(PREF_KEY,JSON.stringify(pref));if(typeof render==="function")render();translate();});}
 document.querySelectorAll("[data-bj-theme]").forEach(b=>{
   b.classList.toggle("selected",b.dataset.bjTheme===pref.theme);
   b.addEventListener("click",()=>{pref.theme=b.dataset.bjTheme;localStorage.setItem(PREF_KEY,JSON.stringify(pref));applyTheme();document.querySelectorAll("[data-bj-theme]").forEach(x=>x.classList.toggle("selected",x.dataset.bjTheme===pref.theme));});
 });
}
function preserveDayTab(){
 const tabs=document.querySelector(".day-tabs");
 if(!tabs)return;
 const active=tabs.querySelector("button.active");
 if(active)active.scrollIntoView({block:"nearest",inline:"center",behavior:"auto"});
}
const originalRender=window.render;
if(typeof originalRender==="function"){
 window.render=function(){
   const oldTabs=document.querySelector(".day-tabs");
   const oldScroll=oldTabs?oldTabs.scrollLeft:0;
   originalRender.apply(this,arguments);
   const newTabs=document.querySelector(".day-tabs");
   if(newTabs){
     newTabs.scrollLeft=oldScroll;
     requestAnimationFrame(()=>preserveDayTab());
   }
   setupLanguage();setupSettings();translate();
 };
}

// Locale-aware date and currency formatting, so these generated labels follow the selected language too.
const localeFor=()=>pref.lang==="zh"?"zh-CN":pref.lang==="en"?"en-US":"th-TH";
if(typeof window.fmtDate==="function"){
 const originalFmtDate=window.fmtDate;
 window.fmtDate=function(d){
   if(!d)return pref.lang==="en"?"Travel date":pref.lang==="zh"?"出行日期":"วันเดินทาง";
   return new Date(d+"T12:00:00").toLocaleDateString(localeFor(),{day:"numeric",month:"short",year:"numeric"});
 };
}
if(typeof window.money==="function"){
 const originalMoney=window.money;
 window.money=function(n,c){
   try{return new Intl.NumberFormat(localeFor(),{style:"currency",currency:c||"THB",maximumFractionDigits:0}).format(Number(n)||0);}
   catch{return originalMoney(n,c);}
 };
}
const observer=new MutationObserver(records=>{
 for(const rec of records)for(const node of rec.addedNodes)if(node.nodeType===Node.ELEMENT_NODE)translate(node);
});
function init(){
 applyTheme();setupLanguage();setupSettings();translate();
 observer.observe(document.getElementById("view")||document.body,{childList:true,subtree:true});
 preserveDayTab();
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();
