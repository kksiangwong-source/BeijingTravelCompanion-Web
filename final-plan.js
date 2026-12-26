/* Final plan 26 Dec 2026 (applied once) */
(function(){"use strict";
const REV="bj-final-20261226";
const D=[
["2026-12-28","Arrival · Qianmen · Houhai",[
["06:05","09:00","Arrive Beijing Daxing Airport (PKX)","CA804. Airport Express to Caoqiao, then Line 10 to Songjiazhuang."],
["09:00","14:00","Lavande Hotel 麗枫酒店 · drop bags, rest","Check-in after 14:00."],
["15:00","17:00","Qianmen 前门",""],
["17:30","19:30","Houhai 后海 · dinner",""]]],
["2026-12-29","Tiananmen · Forbidden City · Jingshan",[
["06:30","07:35","Leave hotel","Bring passports."],
["07:35","08:30","Tiananmen Square 天安门","Booked. East side, Road North Security Check 03."],
["08:45","12:30","Forbidden City 故宫","Booked: entry + Clock Gallery + Treasure Gallery."],
["13:00","14:00","Jingshan 景山","Lunch, then viewpoint."],
["14:30","16:00","Return / rest",""]]],
["2026-12-30","Universal Studios",[
["08:00","21:00","Universal Beijing Resort 北京环球影城","Booked (Klook). Check SMS/email about tomorrow's bus before 18:30."]]],
["2026-12-31","Jinshanling · Countdown",[
["06:45","07:30","Hotel to Dongzhimen 东直门","Line 5 to Yonghegong, then Line 2."],
["08:00","11:00","Direct bus from Dongzhimen Coach Station 1F","Booked (Trip.com). Metro exit B/E. Needs 15 passengers. Contacts are in the Trip.com booking."],
["11:00","14:30","Jinshanling Great Wall 金山岭长城","Ask the driver the return time on arrival."],
["14:30","18:00","Return to Beijing, rest","Return time to be confirmed."],
["21:00","00:15","Countdown · Jinbaohui","Confirm the event before going."]]],
["2027-01-01","New Year temple day",[
["08:30","10:30","Yonghe Lama Temple 雍和宫","Check whether advance booking is needed."],
["11:00","12:00","Zengfu Caishen Temple 增福财神庙","Confirm location and opening."],
["12:00","13:30","Wudaoying Hutong 五道营 · lunch",""],
["14:00","16:30","Hotel nap",""],
["17:30","21:30","Sanlitun · Liangma River · dinner",""],
["22:30","02:00","Destination Club","7 Gongti West Road. Bring passport."]]],
["2027-01-02","Temple of Heaven · Hot spring",[
["11:00","13:30","Temple of Heaven 天坛",""],
["14:30","19:30","Shui Guo Tangquan 水裹汤泉","Not booked. Choose the branch first."],
["21:00","22:00","Back at hotel · pack","Book the airport car."]]],
["2027-01-03","Fly home",[
["05:30","06:45","Car to Capital Airport PEK T3","Not Daxing."],
["09:20","13:40","CA885 PEK → BKK",""]]]];
function apply(){
 if(typeof state==="undefined"||typeof save!=="function")return false;
 if(!localStorage.getItem("beijingItineraryRevision")||!localStorage.getItem("beijingJinshanlingRevision"))return false;
 if(localStorage.getItem("bjFinalRevision")===REV)return true;
 state.days=D.map(d=>({date:d[0],title:d[1],items:d[2].map(x=>({time:x[0],end:x[1],name:x[2],desc:x[3],transport:"Metro / taxi — confirm route",status:"planned",cost:0,notes:""}))}));
 state.destinations=(state.destinations||[]).filter(p=>!/Summer Palace|Yuanmingyuan|798|Bird|Water Cube|Olympic/i.test(p.name||""));
 state.destinations.forEach(p=>{if(/Temple of Heaven/i.test(p.name||""))p.day="2027-01-02";});
 state.special="Final plan 26 Dec 2026";
 save();localStorage.setItem("bjFinalRevision",REV);
 if(typeof render==="function")render();
 return true;
}
let n=0;const t=setInterval(()=>{if(apply()||++n>200)clearInterval(t)},200);
})();

/* Add shopping stops and remove phone numbers, without resetting check-ins */
(function(){"use strict";
let n=0;const t=setInterval(()=>{
 if(++n>300)clearInterval(t);
 if(typeof state==="undefined"||localStorage.getItem("bjFinalRevision")===null)return;
 clearInterval(t);
 const day=d=>(state.days||[]).find(x=>x.date===d);
 (state.days||[]).forEach(d=>d.items.forEach(i=>{if(i.desc)i.desc=i.desc.replace(/ ?Hotline 010-\d+.*?13\d{9}\./," Contacts are in the Trip.com booking.");}));
 if(localStorage.getItem("bjShopping")!=="1"){
  const add=(date,time,end,name,desc,before)=>{const d=day(date);if(!d||d.items.some(i=>i.name===name))return;
   const it={time,end,name,desc,transport:"Metro / taxi — confirm route",status:"planned",cost:0,notes:""};
   const k=d.items.findIndex(i=>before.test(i.name));d.items.splice(k<0?d.items.length:k,0,it);};
  const s=day("2027-01-01")?.items.find(i=>/Sanlitun/.test(i.name));if(s&&s.time==="17:30")s.time="18:30";
  add("2027-01-01","17:00","18:15","THE BOX 朝外","Shopping and colourful photo spots.",/Sanlitun/);
  const h=day("2027-01-02")?.items.find(i=>/Tangquan/.test(i.name));if(h&&h.end==="19:30")h.end="18:00";
  add("2027-01-02","18:30","20:30","Hopson One 合生汇 · dinner","Local shopping mall, Shuangjing area.",/Back at hotel/);
  localStorage.setItem("bjShopping","1");
 }
 save();if(typeof render==="function")render();
},300);

const PLACES=[
["โรงแรม","麗枫酒店（北京南站宋家庄地铁站店）"],
["รถไป Jinshanling · 31 ธ.ค. 08:00","东直门长途汽车站"],
["สนามบินขากลับ · 3 ม.ค.","北京首都国际机场T3航站楼"],
["Destination","北京市朝阳区工体西路7号"],
["พระราชวังฤดูร้อน · 2 ม.ค.","颐和园"],
["หอเทียนฟ้า · 1 ม.ค.","天坛公园"],
["เป็ดปักกิ่ง · 29 ธ.ค.","四季民福烤鸭店（故宫店）南池子大街11号"],
["บะหมี่จ๋าเจี้ยง · 28 ธ.ค.","方砖厂69号炸酱面"],
["เกี๊ยว · 1 ม.ค.","宝源饺子屋（麦子店街）"],
["ช้อปปิ้ง","西单商业街"],
["ช้อปปิ้ง","王府井 北京apm"],
["ถั่วคั่ว · ใกล้โรงแรม","王老头炒货（玉蜓桥店）"],
["ตลาดของเก่า","潘家园旧货市场"],
["ตรอกเก่า","大栅栏 杨梅竹斜街"],
["ตรอกเก่า","烟袋斜街"],
["หม้อไฟ · ใกล้โรงแรม","紫京楼火锅（宋家庄店）"],
["ผลไม้แห้งค้าส่ง","新发地农产品批发市场干果区"],
["THE BOX","THE BOX朝外年轻力中心"],
["Hopson One","合生汇购物中心（双井）"]];
const TICKETS=[
["29 ธ.ค. 07:35–12:00","Tiananmen · East side, Road North Security Check 03 · พกพาสปอร์ต"],
["29 ธ.ค. เช้า","Forbidden City + หอนาฬิกา + หอสมบัติ"],
["30 ธ.ค.","Universal (Klook)"],
["31 ธ.ค. 08:00","Jinshanling · Dongzhimen ชั้น 1 (Trip.com)"],
["3 ม.ค. 09:20","CA885 · PEK T3 · ออกจากโรงแรม 05:30"]];
function open(){
 const o=document.createElement("div");
 o.style.cssText="position:fixed;inset:0;z-index:99999;background:#fff;color:#222;overflow:auto;padding:calc(env(safe-area-inset-top,0px) + 16px) 16px 40px";
 o.innerHTML='<button style="font-size:18px;padding:10px 18px">✕ ปิด</button><h2>ให้คนขับดู</h2>'+
  PLACES.map(p=>`<div style="border:1px solid #ddd;border-radius:14px;padding:14px;margin:10px 0"><small>${p[0]}</small><div style="font-size:15px;margin-top:6px">请带我去：</div><div style="font-size:28px;font-weight:700;margin:4px 0 10px">${p[1]}</div><a style="color:#a52632;font-weight:700" target="_blank" rel="noopener" href="https://uri.amap.com/search?keyword=${encodeURIComponent(p[1])}">นำทางด้วย Amap ›</a></div>`).join("")+
  '<h2>ตั๋วของฉัน</h2>'+TICKETS.map(t=>`<p><b>${t[0]}</b><br>${t[1]}</p>`).join("");
 o.querySelector("button").onclick=()=>o.remove();document.body.appendChild(o);
}
const b=document.createElement("button");b.id="bjCard";b.textContent="🚕 การ์ด/ตั๋ว";
b.style.cssText="position:fixed;right:12px;bottom:calc(env(safe-area-inset-bottom,0px) + 88px);z-index:50;background:#a52632;color:#fff;border:0;border-radius:24px;padding:12px 16px;font-weight:700;box-shadow:0 4px 14px #0004";
b.onclick=open;document.body.appendChild(b);
})();

/* Budget: THB / CNY / GBP and 50/50 split */
(function(){"use strict";
const $q=s=>document.querySelector(s);
const h=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const CUR={THB:"บาท (THB)",CNY:"หยวน (CNY)",GBP:"ปอนด์ (GBP)"};
const rates=()=>Object.assign({THB:1,CNY:5.1,GBP:43.5},state.rates||{});
const who=()=>state.payers||["Ice","คนที่ 2"];
const thb=e=>e.thb!=null?Number(e.thb):Number(e.homeAmount||0);
const fmt=n=>"฿"+(Number(n)||0).toLocaleString("th-TH",{maximumFractionDigits:2});
window.budgetView=function(){
 const list=state.expenses||[],total=list.reduce((s,e)=>s+thb(e),0),budget=Number(state.budget)||0,p=who(),r=rates();
 let owe=0; /* positive: person 2 owes person 1 */
 list.forEach(e=>{if(e.split)owe+=(e.payer===1?-1:1)*thb(e)/2;});
 const sum=Math.abs(owe)<0.01?"ไม่มียอดค้าง":`${h(p[owe>0?1:0])} ต้องจ่ายคืน ${h(p[owe>0?0:1])} <b>${fmt(Math.abs(owe))}</b>`;
 return `<div class="card"><h2>ค่าใช้จ่าย</h2><p>รวม <b>${fmt(total)}</b>${budget?` · คงเหลือ <b>${fmt(budget-total)}</b>`:""}</p><p>${sum}</p><button class="btn" data-action="addExpense">＋ เพิ่มรายการ</button></div>`+
 `<div class="card">${list.map((e,i)=>`<div style="border-bottom:1px solid #eee;padding:10px 0"><b>${h(e.title||e.category)}</b> · ${h(e.amount)} ${h(e.currency)} (${fmt(thb(e))})<br><small>${h(e.date)} · จ่ายโดย ${h(p[e.payer===1?1:0])} · ${e.split?"หารกัน คนละ "+fmt(thb(e)/2):"จ่ายเอง"}</small> <button class="btn smallbtn" data-action="deleteExpense" data-value="${i}">ลบ</button></div>`).join("")||"ยังไม่มีรายการ"}</div>`+
 `<div class="card"><form id="bjSet"><div class="field"><label>งบรวม (บาท)</label><input name="budget" type="number" step="any" value="${budget||""}"></div><div class="field"><label>1 หยวน = กี่บาท</label><input name="CNY" type="number" step="any" value="${r.CNY}"></div><div class="field"><label>1 ปอนด์ = กี่บาท</label><input name="GBP" type="number" step="any" value="${r.GBP}"></div><div class="field"><label>ชื่อคนที่ 1</label><input name="a" value="${h(p[0])}"></div><div class="field"><label>ชื่อคนที่ 2</label><input name="b" value="${h(p[1])}"></div><button class="btn">บันทึกการตั้งค่า</button></form></div>`;
};
window.expenseModal=function(){
 const p=who(),opt=(v,t)=>`<option value="${v}">${h(t)}</option>`;
 modal("เพิ่มค่าใช้จ่าย",`<form id="bjExp"><div class="field"><label>รายการ</label><input name="title" required></div><div class="field"><label>จำนวนเงิน</label><input name="amount" type="number" step="any" min="0" inputmode="decimal" required></div><div class="field"><label>สกุลเงิน</label><select name="currency">${Object.keys(CUR).map(k=>`<option value="${k}" ${k==="CNY"?"selected":""}>${CUR[k]}</option>`).join("")}</select></div><div class="field"><label>วันที่</label><input name="date" type="date" value="${new Date().toLocaleDateString("en-CA")}"></div><div class="field"><label>ใครจ่าย</label><select name="payer">${opt(0,p[0])}${opt(1,p[1])}</select></div><div class="field"><label>แบบ</label><select name="split">${opt(1,"หารกันคนละครึ่ง")}${opt("","จ่ายเอง ไม่หาร")}</select></div><button class="btn">บันทึกค่าใช้จ่าย</button></form>`);
};
document.addEventListener("submit",e=>{
 const f=e.target;if(f.id!=="bjExp"&&f.id!=="bjSet")return;
 e.preventDefault();const x=Object.fromEntries(new FormData(f));
 if(f.id==="bjExp"){
  x.amount=Number(x.amount)||0;x.payer=Number(x.payer);x.split=!!x.split;x.category="Other";
  x.thb=Math.round(x.amount*rates()[x.currency]*100)/100;x.homeAmount=x.thb;
  (state.expenses=state.expenses||[]).push(x);closeModal();
 }else{
  state.budget=Number(x.budget)||0;state.rates={CNY:Number(x.CNY)||5.1,GBP:Number(x.GBP)||43.5};state.payers=[x.a||"Ice",x.b||"คนที่ 2"];
 }
 save();render();toast("บันทึกแล้ว");
});
})();

/* The More dashboard has no Budget entry: add a direct way in */
(function(){"use strict";
let on=false;const prev=window.render;
window.render=function(){
 if(on&&activeTab==="more"&&window.__bjMoreBaseRender){window.__bjMoreBaseRender();}else prev();
};
const openBudget=()=>{on=true;moreTab="budget";switchTab("more");window.scrollTo(0,0);};
document.addEventListener("click",e=>{
 if(e.target.closest('[data-action="goto"][data-value="budget"]')){e.preventDefault();e.stopImmediatePropagation();openBudget();return;}
 if(e.target.closest('.bottom-nav button'))on=false;
 if(e.target.closest('[data-action="moreTab"]'))on=true;
},true);
const b=document.createElement("button");b.id="bjMoney";b.textContent="💰 ค่าใช้จ่าย";
b.style.cssText="position:fixed;right:12px;bottom:calc(env(safe-area-inset-bottom,0px) + 144px);z-index:50;background:#fff;color:#a52632;border:2px solid #a52632;border-radius:24px;padding:10px 14px;font-weight:700;box-shadow:0 4px 14px #0003";
b.onclick=openBudget;document.body.appendChild(b);
})();

/* Restore Summer Palace on 2 Jan in place of Temple of Heaven */
(function(){"use strict";
let n=0;const t=setInterval(()=>{
 if(++n>300)clearInterval(t);
 if(typeof state==="undefined"||localStorage.getItem("bjShopping")!=="1")return;
 clearInterval(t);
 if(localStorage.getItem("bjSummer")==="1")return;
 const d=(state.days||[]).find(x=>x.date==="2027-01-02");if(!d)return;
 const it=d.items.find(i=>/Temple of Heaven/.test(i.name));
 if(it){Object.assign(it,{time:"10:30",end:"13:30",name:"Summer Palace 颐和园",desc:"Leave hotel about 09:00.",status:"planned"});}
 const h=d.items.find(i=>/Tangquan/.test(i.name));if(h&&h.time==="14:30")h.time="15:00";
 d.title="Summer Palace · Hot spring";
 (state.destinations||[]).forEach(p=>{if(/Temple of Heaven/i.test(p.name||""))Object.assign(p,{name:"Summer Palace 颐和园",lat:39.9999,lng:116.2755});});
 localStorage.setItem("bjSummer","1");save();if(typeof render==="function")render();
},300);
})();

/* Temple of Heaven on 1 Jan, replacing the hotel nap */
(function(){"use strict";
let n=0;const t=setInterval(()=>{
 if(++n>300)clearInterval(t);
 if(typeof state==="undefined"||localStorage.getItem("bjSummer")!=="1")return;
 clearInterval(t);
 if(localStorage.getItem("bjHeaven")==="1")return;
 const d=(state.days||[]).find(x=>x.date==="2027-01-01");if(!d)return;
 const nap=d.items.find(i=>/nap/i.test(i.name));
 if(nap)Object.assign(nap,{time:"14:00",end:"16:00",name:"Temple of Heaven 天坛",desc:"Check last entry to the halls.",status:"planned"});
 (state.destinations=state.destinations||[]).push({name:"Temple of Heaven 天坛",lat:39.8822,lng:116.4066,day:"2027-01-01"});
 localStorage.setItem("bjHeaven","1");save();if(typeof render==="function")render();
},300);
})();

/* Food, shopping and subway routes */
(function(){"use strict";
let n=0;const t=setInterval(()=>{
 if(++n>300)clearInterval(t);
 if(typeof state==="undefined"||localStorage.getItem("bjHeaven")!=="1")return;
 clearInterval(t);
 if(localStorage.getItem("bjFood")==="1")return;
 const day=d=>(state.days||[]).find(x=>x.date===d)||{items:[]};
 const add=(date,time,end,name,desc)=>{const d=day(date);if(d.items.some(i=>i.name===name))return;
  d.items.push({time,end,name,desc,transport:"",status:"planned",cost:0,notes:""});d.items.sort((a,b)=>a.time.localeCompare(b.time));};
 const set=(date,re,o)=>{const i=day(date).items.find(x=>re.test(x.name));if(i)Object.assign(i,o);};
 add("2026-12-28","17:00","18:00","Xidan 西单 · shopping","Local shopping area.");
 add("2026-12-28","18:15","19:15","Zhajiangmian 方砖厂69号","Beijing noodles.");
 set("2026-12-28",/Houhai/,{time:"19:30",end:"21:00",name:"Houhai 后海 · evening walk"});
 add("2026-12-29","12:30","13:45","Peking duck · Siji Minfu 四季民福 (南池子)","Queue can be long.");
 set("2026-12-29",/Jingshan/,{time:"14:00",end:"15:00",desc:"Viewpoint."});
 set("2026-12-29",/Return \/ rest/,{time:"15:15",end:"18:00",name:"Wangfujing 王府井 · Beijing apm",desc:"Shopping."});
 set("2027-01-01",/Sanlitun/,{desc:"Dinner idea: Baoyuan Dumplings 宝源饺子屋."});
 const R=[["2026-12-28",/PKX/,"Airport Express to Caoqiao, Line 10 to Songjiazhuang"],["2026-12-28",/Qianmen/,"Line 5 to Chongwenmen, Line 2 to Qianmen"],["2026-12-28",/Xidan/,"Line 2 to Xuanwumen, Line 4 to Xidan"],["2026-12-28",/Zhajiang/,"Line 4 to Ping'anli, Line 6 to Beihai North + walk"],
 ["2026-12-29",/Tiananmen/,"Line 5 to Dongdan, Line 1 to Tiananmen East"],["2026-12-29",/Wangfujing/,"Return: Line 1 to Dongdan, Line 5"],
 ["2026-12-30",/Universal/,"Line 10 to Shuangjing, Line 7 to Universal Resort"],["2026-12-31",/Dongzhimen|Hotel to/,"Line 5 to Yonghegong, Line 2 to Dongzhimen"],
 ["2027-01-01",/Lama/,"Line 5 to Yonghegong"],["2027-01-01",/Temple of Heaven/,"Line 5 to Tiantandongmen"],["2027-01-01",/THE BOX/,"Line 5 to Dongsi, Line 6 to Dongdaqiao"],["2027-01-01",/Destination/,"Taxi back late at night"],
 ["2027-01-02",/Summer/,"Line 10 to Jiaomen West, Line 4 to Beigongmen"],["2027-01-02",/Hopson/,"Line 7/14 Jiulongshan"],["2027-01-03",/PEK/,"Taxi (not subway)"]];
 R.forEach(r=>set(r[0],r[1],{transport:r[2]}));
 localStorage.setItem("bjFood","1");save();if(typeof render==="function")render();
},300);
})();

/* Old streets, market, nuts shop, hot pot */
(function(){"use strict";
let n=0;const t=setInterval(()=>{
 if(++n>300)clearInterval(t);
 if(typeof state==="undefined"||localStorage.getItem("bjFood")!=="1")return;
 clearInterval(t);
 if(localStorage.getItem("bjMore")==="1")return;
 const add=(date,time,end,name,desc,transport)=>{const d=(state.days||[]).find(x=>x.date===date);if(!d||d.items.some(i=>i.name===name))return;
  d.items.push({time,end,name,desc,transport,status:"planned",cost:0,notes:""});d.items.sort((a,b)=>a.time.localeCompare(b.time));};
 add("2026-12-28","11:00","12:30","王老头炒货 (玉蜓桥) · nuts","Optional. Check the branch in Amap.","Line 5 to Puhuangyu");
 add("2026-12-28","15:30","16:30","Dashilan 大栅栏 · 杨梅竹斜街","Old streets beside Qianmen.","Walk from Qianmen");
 add("2026-12-28","19:35","20:15","Yandai Xiejie 烟袋斜街","Old lane by Houhai.","Walk");
 add("2026-12-31","18:30","20:00","Zijinglou Hot Pot 紫京楼 (宋家庄)","Optional dinner near hotel.","Walk or taxi");
 add("2027-01-02","08:00","09:15","Panjiayuan 潘家园 antique market","Leave hotel 07:15. Skip if tired.","Line 10 to Panjiayuan");
 const s=(state.days||[]).find(x=>x.date==="2027-01-02")?.items.find(i=>/Summer/.test(i.name));
 if(s){s.desc="From Panjiayuan.";s.transport="Line 10 to Jiaomen West area, Line 4 to Beigongmen";s.transport="Line 10, then Line 4 to Beigongmen";}
 state.destinations=state.destinations||[];
 [["Dashilan 大栅栏",39.8952,116.3955,"2026-12-28"],["Yandai Xiejie 烟袋斜街",39.939,116.393,"2026-12-28"],["Panjiayuan 潘家园",39.8746,116.461,"2027-01-02"],["Zijinglou Hot Pot",39.84061,116.43118,"2026-12-31"]].forEach(p=>state.destinations.push({name:p[0],lat:p[1],lng:p[2],day:p[3]}));
 localStorage.setItem("bjMore","1");save();if(typeof render==="function")render();
},300);
})();

/* iPhone zooms into inputs smaller than 16px and pushes the form off screen */
document.head.insertAdjacentHTML("beforeend","<style>input,select,textarea{font-size:16px!important}</style>");

/* Refresh: fetch new files, keep the offline copy and saved data */
(function(){"use strict";
const b=document.createElement("button");b.id="bjRefresh";b.textContent="🔄";b.setAttribute("aria-label","Refresh");
b.style.cssText="position:fixed;right:12px;bottom:calc(env(safe-area-inset-bottom,0px) + 198px);z-index:50;width:46px;height:46px;border-radius:50%;background:#fff;border:2px solid #a52632;font-size:20px;box-shadow:0 4px 14px #0003";
b.onclick=async()=>{
 b.disabled=true;b.textContent="⏳";
 try{
  if("caches" in window){
   for(const name of await caches.keys()){
    const c=await caches.open(name);
    for(const req of await c.keys()){
     if(new URL(req.url).origin!==location.origin)continue;
     try{const res=await fetch(req.url,{cache:"reload"});if(res.ok)await c.put(req,res);}catch(e){}
    }
   }
  }
  const reg=await navigator.serviceWorker?.getRegistration();if(reg)await reg.update();
 }catch(e){console.warn(e);}
 location.reload();
};
document.body.appendChild(b);
})();
