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
