/* HSK Vocabulary — full 11,147-entry dataset support */
(()=>{"use strict";
const PANEL="bjHskPanel", BUTTON="bjHskNav";
const getLang=()=>{try{const p=JSON.parse(localStorage.getItem("beijingJourneyPrefs")||"{}");return ["th","en","zh"].includes(p.lang)?p.lang:"th"}catch{return"th"}};
const labels={
 th:{nav:"HSK",title:"คลังคำศัพท์ HSK 3.0",sub:"จีน · พินอิน · อังกฤษ",search:"ค้นหาจีน / พินอิน / English",all:"ทั้งหมด",fav:"คำโปรด",empty:"ไม่พบคำศัพท์",note:"ข้อมูลจาก HearMandarin HSK 3.0 Word List Dataset · 11,147 รายการ"},
 en:{nav:"HSK",title:"HSK 3.0 Vocabulary",sub:"Chinese · Pinyin · English",search:"Search Chinese / Pinyin / English",all:"All",fav:"Favorites",empty:"No vocabulary found",note:"HearMandarin HSK 3.0 Word List Dataset · 11,147 entries"},
 zh:{nav:"HSK",title:"HSK 3.0 词汇库",sub:"中文 · 拼音 · 英语",search:"搜索汉字 / 拼音 / 英语",all:"全部",fav:"收藏",empty:"没有找到词汇",note:"HearMandarin HSK 3.0 词汇数据 · 共 11,147 条"}
};
let level="all",onlyFav=false,query="";
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const getFav=()=>{try{return JSON.parse(localStorage.getItem("bjHskFavorites")||"[]")}catch{return[]}};
const data=()=>Array.isArray(window.BJ_HSK_VOCAB)?window.BJ_HSK_VOCAB:[];
function addButton(){
 const nav=document.querySelector(".bottom-nav");if(!nav)return false;
 let b=document.getElementById(BUTTON);
 if(!b){b=document.createElement("button");b.type="button";b.id=BUTTON;b.innerHTML='<span aria-hidden="true">文</span><small>HSK</small>';b.setAttribute("aria-label","HSK Vocabulary");b.addEventListener("click",open);nav.appendChild(b)}
 b.hidden=false;b.style.setProperty("display","flex","important");b.style.setProperty("visibility","visible","important");b.style.setProperty("opacity","1","important");return true;
}
function open(){let p=document.getElementById(PANEL);if(!p){p=document.createElement("section");p.id=PANEL;p.className="bj-hsk-panel";document.body.appendChild(p)}p.hidden=false;renderPanel()}
function renderPanel(){
 const p=document.getElementById(PANEL),L=labels[getLang()]||labels.th;
 const levels=[1,2,3,4,5,6,7];
 p.innerHTML=`<div class="bj-hsk-head"><div><div class="bj-hsk-kicker">LANGUAGE LEARNING</div><h2>${L.title}</h2><p>${L.sub}</p></div><button class="bj-hsk-close" type="button" aria-label="Close">×</button></div>
 <input id="bjHskSearch" type="search" placeholder="${L.search}" value="${esc(query)}" autocomplete="off">
 <div class="bj-hsk-filters"><button type="button" data-level="all" class="${level==="all"?"active":""}">${L.all}</button>${levels.map(n=>`<button type="button" data-level="${n}" class="${level===String(n)?"active":""}">Band ${n===7?"7–9":n}</button>`).join("")}<button type="button" data-level="other" class="${level==="other"?"active":""}">Other</button><button type="button" id="bjHskFav" class="${onlyFav?"active":""}">♡ ${L.fav}</button></div>
 <div class="bj-hsk-meta" id="bjHskMeta"></div><div id="bjHskResults" class="bj-hsk-results"></div>
 <p class="bj-hsk-note">${L.note}<br>Source: HearMandarin · CC BY 4.0 · <a href="https://hearmandarin.com/datasets/" target="_blank" rel="noopener">Dataset</a></p>`;
 p.querySelector(".bj-hsk-close").onclick=()=>p.hidden=true;
 p.querySelector("#bjHskSearch").addEventListener("input",e=>{query=e.target.value;renderResults()});
 p.querySelectorAll("[data-level]").forEach(b=>b.onclick=()=>{level=b.dataset.level;p.querySelectorAll("[data-level]").forEach(x=>x.classList.toggle("active",x===b));renderResults()});
 p.querySelector("#bjHskFav").onclick=()=>{onlyFav=!onlyFav;p.querySelector("#bjHskFav").classList.toggle("active",onlyFav);renderResults()};
 renderResults();
}
function renderResults(){
 const L=labels[getLang()]||labels.th,all=data(),fav=getFav(),q=query.trim().toLocaleLowerCase();
 const rows=all.filter(x=>(level==="all"||(level==="other"?x.level==null:String(x.level)===level))&&(!onlyFav||fav.includes(x.id))&&(!q||[x.zh,x.traditional,x.py,x.en,x.pos].some(v=>String(v??"").toLocaleLowerCase().includes(q))));
 const meta=document.getElementById("bjHskMeta"),results=document.getElementById("bjHskResults");if(!meta||!results)return;
 meta.textContent=`${rows.length.toLocaleString()} / ${all.length.toLocaleString()}`;
 results.innerHTML=rows.length?rows.slice(0,300).map(x=>`<article class="bj-hsk-card"><div class="bj-hsk-word">${esc(x.zh)}</div>${x.traditional&&x.traditional!==x.zh?`<div class="bj-hsk-traditional">繁體：${esc(x.traditional)}</div>`:""}<div class="bj-hsk-pinyin">${esc(x.py)}</div><div class="bj-hsk-meaning"><b>EN</b> ${esc(x.en)}</div><div class="bj-hsk-actions"><span class="bj-hsk-level">${x.level==null?"Other":`HSK Band ${x.level===7?"7–9":x.level}`}${x.hsk2?` · HSK 2.0 ${x.hsk2}`:""}</span><button type="button" data-speak="${esc(x.zh)}" aria-label="Listen">🔊</button><button type="button" data-fav="${esc(x.id)}">${fav.includes(x.id)?"♥":"♡"}</button></div></article>`).join(""):`<div class="bj-hsk-empty">${L.empty}</div>`;
 if(rows.length>300)results.insertAdjacentHTML("beforeend",`<p class="bj-hsk-note">Showing first 300 matches. Refine your search to see more.</p>`);
 results.querySelectorAll("[data-speak]").forEach(b=>b.onclick=()=>{if(!("speechSynthesis"in window))return;const u=new SpeechSynthesisUtterance(b.dataset.speak);u.lang="zh-CN";speechSynthesis.cancel();speechSynthesis.speak(u)});
 results.querySelectorAll("[data-fav]").forEach(b=>b.onclick=()=>{let a=getFav();a=a.includes(b.dataset.fav)?a.filter(v=>v!==b.dataset.fav):[...a,b.dataset.fav];localStorage.setItem("bjHskFavorites",JSON.stringify(a));renderResults()});
}
function init(){addButton();const mo=new MutationObserver(()=>{if(!document.getElementById(BUTTON))addButton()});mo.observe(document.body,{childList:true,subtree:true})}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
window.addEventListener("load",addButton,{once:true});
})();