/* HSK Vocabulary launcher — robust nav injection for Beijing Journey */
(()=>{"use strict";
const PANEL="bjHskPanel", BUTTON="bjHskNav";
const getLang=()=>{try{const p=JSON.parse(localStorage.getItem("beijingJourneyPrefs")||"{}");return ["th","en","zh"].includes(p.lang)?p.lang:"th"}catch{return"th"}};
const labels={th:{nav:"HSK",title:"คลังคำศัพท์ HSK 3.0",sub:"จีน · พินอิน · ไทย · อังกฤษ",search:"ค้นหาจีน / พินอิน / ไทย / English",all:"ทั้งหมด",fav:"คำโปรด",empty:"ไม่พบคำศัพท์",note:"ชุดนี้เป็นข้อมูลตัวอย่าง 40 คำ ยังไม่ใช่คลังครบ 1,000 คำ"},en:{nav:"HSK",title:"HSK 3.0 Vocabulary",sub:"Chinese · Pinyin · Thai · English",search:"Search Chinese / Pinyin / Thai / English",all:"All",fav:"Favorites",empty:"No vocabulary found",note:"Starter set: 40 sample words, not the complete 1,000-word list."},zh:{nav:"HSK",title:"HSK 3.0 词汇库",sub:"中文 · 拼音 · 泰语 · 英语",search:"搜索汉字 / 拼音 / 泰语 / 英语",all:"全部",fav:"收藏",empty:"没有找到词汇",note:"当前为40个示例词，并非完整的1,000词词库。"}};
let level="all",onlyFav=false,query="";
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const getFav=()=>{try{return JSON.parse(localStorage.getItem("bjHskFavorites")||"[]")}catch{return[]}};
function addButton(){
 const nav=document.querySelector(".bottom-nav");
 if(!nav)return false;
 let b=document.getElementById(BUTTON);
 if(!b){
  b=document.createElement("button");b.type="button";b.id=BUTTON;
  b.innerHTML='<span aria-hidden="true">文</span><small>HSK</small>';
  b.setAttribute("aria-label","HSK Vocabulary");
  b.addEventListener("click",open);
  nav.appendChild(b);
 }
 b.hidden=false;b.style.setProperty("display","flex","important");
 b.style.setProperty("visibility","visible","important");
 b.style.setProperty("opacity","1","important");
 return true;
}
function open(){
 let panel=document.getElementById(PANEL);
 if(!panel){panel=document.createElement("section");panel.id=PANEL;panel.className="bj-hsk-panel";document.body.appendChild(panel);}
 panel.hidden=false;renderPanel();
}
function renderPanel(){
 const panel=document.getElementById(PANEL),L=labels[getLang()]||labels.th;
 panel.innerHTML=`<div class="bj-hsk-head"><div><div class="bj-hsk-kicker">LANGUAGE LEARNING</div><h2>${L.title}</h2><p>${L.sub}</p></div><button class="bj-hsk-close" type="button" aria-label="Close">×</button></div>
 <input id="bjHskSearch" type="search" placeholder="${L.search}" value="${esc(query)}" autocomplete="off">
 <div class="bj-hsk-filters"><button type="button" data-level="all" class="${level==="all"?"active":""}">${L.all}</button><button type="button" data-level="1" class="${level==="1"?"active":""}">HSK 1</button><button type="button" data-level="2" class="${level==="2"?"active":""}">HSK 2</button><button type="button" data-level="3" class="${level==="3"?"active":""}">HSK 3</button><button type="button" id="bjHskFav" class="${onlyFav?"active":""}">♡ ${L.fav}</button></div>
 <div class="bj-hsk-meta" id="bjHskMeta"></div><div id="bjHskResults" class="bj-hsk-results"></div><p class="bj-hsk-note">${L.note}</p>`;
 panel.querySelector(".bj-hsk-close").onclick=()=>panel.hidden=true;
 panel.querySelector("#bjHskSearch").addEventListener("input",e=>{query=e.target.value;renderResults()});
 panel.querySelectorAll("[data-level]").forEach(b=>b.onclick=()=>{level=b.dataset.level;panel.querySelectorAll("[data-level]").forEach(x=>x.classList.toggle("active",x===b));renderResults()});
 panel.querySelector("#bjHskFav").onclick=()=>{onlyFav=!onlyFav;panel.querySelector("#bjHskFav").classList.toggle("active",onlyFav);renderResults()};
 renderResults();
}
function renderResults(){
 const L=labels[getLang()]||labels.th,data=window.BJ_HSK_VOCAB||[],fav=getFav(),q=query.trim().toLocaleLowerCase();
 const rows=data.filter(x=>(level==="all"||String(x.level)===level)&&(!onlyFav||fav.includes(x.zh))&&(!q||[x.zh,x.py,x.th,x.en].some(v=>String(v).toLocaleLowerCase().includes(q))));
 const meta=document.getElementById("bjHskMeta"),results=document.getElementById("bjHskResults");if(!meta||!results)return;
 meta.textContent=`${rows.length} / ${data.length}`;
 results.innerHTML=rows.length?rows.map(x=>`<article class="bj-hsk-card"><div class="bj-hsk-word">${esc(x.zh)}</div><div class="bj-hsk-pinyin">${esc(x.py)}</div><div class="bj-hsk-meaning"><b>ไทย</b> ${esc(x.th)} <span>·</span> <b>EN</b> ${esc(x.en)}</div><div class="bj-hsk-actions"><span class="bj-hsk-level">HSK ${x.level}</span><button type="button" data-speak="${esc(x.zh)}" aria-label="Listen">🔊</button><button type="button" data-fav="${esc(x.zh)}">${fav.includes(x.zh)?"♥":"♡"}</button></div></article>`).join(""):`<div class="bj-hsk-empty">${L.empty}</div>`;
 results.querySelectorAll("[data-speak]").forEach(b=>b.onclick=()=>{if(!("speechSynthesis"in window))return;const u=new SpeechSynthesisUtterance(b.dataset.speak);u.lang="zh-CN";speechSynthesis.cancel();speechSynthesis.speak(u)});
 results.querySelectorAll("[data-fav]").forEach(b=>b.onclick=()=>{let a=getFav();a=a.includes(b.dataset.fav)?a.filter(v=>v!==b.dataset.fav):[...a,b.dataset.fav];localStorage.setItem("bjHskFavorites",JSON.stringify(a));renderResults()});
}
function init(){
 addButton();
 // The application may rebuild navigation after this module starts; keep the HSK entry attached.
 const mo=new MutationObserver(()=>{if(!document.getElementById(BUTTON))addButton()});
 mo.observe(document.body,{childList:true,subtree:true});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
window.addEventListener("load",addButton,{once:true});
})();
