/* Beijing Journey — Four-language Daily & Travel Phrasebook.
   Enhances existing More > Phrasebook view; no extra bottom-nav item. */
(()=>{"use strict";
const CATS=["ทั้งหมด","ทักทาย","ชีวิตประจำวัน","การเดินทาง","โรงแรม","ร้านอาหาร","ช้อปปิ้ง","ฉุกเฉิน"];
const labels={
 th:{title:"ประโยคใช้ประจำวันและการท่องเที่ยว",sub:"จีนตัวย่อ · พินอิน · ไทย · English",search:"ค้นหาจีน / พินอิน / ไทย / อังกฤษ",all:"ทั้งหมด",fav:"รายการโปรด",empty:"ไม่พบประโยค",copy:"คัดลอกภาษาจีน",speak:"ฟังเสียง",note:"กดปุ่มลำโพงเพื่อฟังเสียงภาษาจีนกลาง"},
 en:{title:"Daily & Travel Phrases",sub:"Simplified Chinese · Pinyin · Thai · English",search:"Search Chinese / Pinyin / Thai / English",all:"All",fav:"Favorites",empty:"No phrases found",copy:"Copy Chinese",speak:"Listen",note:"Tap the speaker to hear Mandarin pronunciation."},
 zh:{title:"日常与旅游常用句",sub:"简体中文 · 拼音 · 泰语 · 英语",search:"搜索汉字 / 拼音 / 泰语 / 英语",all:"全部",fav:"收藏",empty:"没有找到句子",copy:"复制中文",speak:"播放发音",note:"点击扬声器收听普通话发音。"}
};
const lang=()=>{try{const p=JSON.parse(localStorage.getItem("beijingJourneyPrefs")||"{}");return ["th","en","zh"].includes(p.lang)?p.lang:"th"}catch{return"th"}};
const favKey="bjTravelPhraseFavorites";
const getFav=()=>{try{return JSON.parse(localStorage.getItem(favKey)||"[]")}catch{return[]}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let cat="ทั้งหมด",q="",favoritesOnly=false;
function phraseMarkup(){
 const L=labels[lang()]||labels.th;
 return `<section class="bj-phrasebook">
 <div class="bj-phrase-title"><div class="bj-phrase-kicker">LANGUAGE · TRAVEL TOOLKIT</div><h3>${L.title}</h3><p>${L.sub}</p></div>
 <input id="bjPhraseSearch" type="search" value="${esc(q)}" placeholder="${L.search}" autocomplete="off">
 <div class="bj-phrase-cats">${CATS.map(c=>`<button type="button" data-pcat="${esc(c)}" class="${cat===c?"active":""}">${c==="ทั้งหมด"?L.all:c}</button>`).join("")}<button type="button" id="bjPhraseFav" class="${favoritesOnly?"active":""}">♡ ${L.fav}</button></div>
 <div id="bjPhraseCount" class="bj-phrase-count"></div><div id="bjPhraseRows" class="bj-phrase-rows"></div><p class="bj-phrase-note">${L.note}</p></section>`;
}
function renderRows(){
 const root=document.getElementById("bjPhraseRows"),count=document.getElementById("bjPhraseCount");if(!root||!count)return;
 const L=labels[lang()]||labels.th, data=window.BJ_TRAVEL_PHRASES||[],favs=getFav(),needle=q.trim().toLocaleLowerCase();
 const rows=data.filter(x=>(cat==="ทั้งหมด"||x.cat===cat)&&(!favoritesOnly||favs.includes(x.zh))&&(!needle||[x.zh,x.py,x.th,x.en,x.cat].some(v=>String(v).toLocaleLowerCase().includes(needle))));
 count.textContent=`${rows.length} / ${data.length} ${lang()==="en"?"phrases":lang()==="zh"?"个句子":"ประโยค"}`;
 root.innerHTML=rows.length?rows.map(x=>`<article class="bj-phrase-card"><div class="bj-phrase-cardtop"><span class="bj-phrase-tag">${esc(x.cat)}</span><button type="button" class="bj-phrase-heart" data-pfav="${esc(x.zh)}" aria-label="${L.fav}">${favs.includes(x.zh)?"♥":"♡"}</button></div><div class="bj-phrase-zh">${esc(x.zh)}</div><div class="bj-phrase-py">${esc(x.py)}</div><div class="bj-phrase-trans"><div><b>ไทย</b><span>${esc(x.th)}</span></div><div><b>EN</b><span>${esc(x.en)}</span></div></div><div class="bj-phrase-actions"><button type="button" data-pspeak="${esc(x.zh)}">🔊 ${L.speak}</button><button type="button" data-pcopy="${esc(x.zh)}">▢ ${L.copy}</button></div></article>`).join(""):`<div class="empty">${L.empty}</div>`;
 root.querySelectorAll("[data-pspeak]").forEach(b=>b.onclick=()=>{if(!("speechSynthesis"in window)){alert("Speech playback is not supported in this browser.");return;}const u=new SpeechSynthesisUtterance(b.dataset.pspeak);u.lang="zh-CN";speechSynthesis.cancel();speechSynthesis.speak(u)});
 root.querySelectorAll("[data-pcopy]").forEach(b=>b.onclick=async()=>{try{await navigator.clipboard.writeText(b.dataset.pcopy);if(typeof toast==="function")toast(lang()==="en"?"Copied":lang()==="zh"?"已复制":"คัดลอกแล้ว");else alert("Copied");}catch{prompt("Copy Chinese phrase",b.dataset.pcopy)}});
 root.querySelectorAll("[data-pfav]").forEach(b=>b.onclick=()=>{let a=getFav();a=a.includes(b.dataset.pfav)?a.filter(v=>v!==b.dataset.pfav):[...a,b.dataset.pfav];localStorage.setItem(favKey,JSON.stringify(a));renderRows()});
}
function wire(){
 const s=document.getElementById("bjPhraseSearch");if(s)s.addEventListener("input",e=>{q=e.target.value;renderRows()});
 document.querySelectorAll("[data-pcat]").forEach(b=>b.addEventListener("click",()=>{cat=b.dataset.pcat;document.querySelectorAll("[data-pcat]").forEach(x=>x.classList.toggle("active",x===b));renderRows()}));
 const f=document.getElementById("bjPhraseFav");if(f)f.addEventListener("click",()=>{favoritesOnly=!favoritesOnly;f.classList.toggle("active",favoritesOnly);renderRows()});
 renderRows();
}
function install(){
 if(typeof window.languageView!=="function"||window.languageView.__fourLang)return;
 const enhanced=function(){return phraseMarkup()};enhanced.__fourLang=true;window.languageView=enhanced;
 // If user is already on More > Phrasebook, refresh its content immediately.
 try{if(document.querySelector("#view")&&document.querySelector("#view").textContent.includes("Phrasebook")){if(typeof window.render==="function")window.render();}}catch{}
}
const mo=new MutationObserver(()=>{const panel=document.querySelector("#view .bj-phrasebook");if(panel&&!panel.dataset.wired){panel.dataset.wired="1";wire();}});
mo.observe(document.documentElement,{childList:true,subtree:true});
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",install,{once:true});else install();
window.addEventListener("load",install,{once:true});
})();
