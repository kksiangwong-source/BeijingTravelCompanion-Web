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
["08:00","11:00","Direct bus from Dongzhimen Coach Station 1F","Booked (Trip.com). Metro exit B/E. Needs 15 passengers. Hotline 010-83531111 · Mr. Zhang 13581730986."],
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
