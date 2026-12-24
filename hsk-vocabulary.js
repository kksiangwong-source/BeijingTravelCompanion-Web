/* Beijing Journey — HSK Vocabulary module */
(()=>{"use strict";
const $=s=>document.querySelector(s), rootId="bjHskPanel";
const lang=()=>{try{return JSON.parse(localStorage.getItem("beijingJourneyPrefs")||"{}").lang||"th"}catch{return"th"}};
const ui={
 th:{title:"คลังคำศัพท์ HSK 3.0",sub:"จีน · พินอิน · ไทย · อังกฤษ",search:"ค้นหาจีน / พินอิน / ไทย / English",all:"ทั้งหมด",fav:"คำโปรด",level:"ระดับ",empty:"ไม่พบคำศัพท์",save:"บันทึกคำโปรด",remove:"นำออกจากคำโปรด",speak:"ฟังเสียง",count:"คำศัพท์ในชุดทดลอง",note:"ชุดนี้เป็นข้อมูลตัวอย่างสำหรับทดสอบระบบค้นหา ยังไม่ใช่คลังครบ 1,000 คำ"},
 en:{title:"HSK 3.0 Vocabulary",sub:"Chinese · Pinyin · Thai · English",search:"Search Chinese / Pinyin / Thai / English",all:"All",fav:"Favorites",level:"Level",empty:"No vocabulary found",save:"Add to favorites",remove:"Remove favorite",speak:"Listen",count:"Words in starter set",note:"This is a starter dataset for testing search, not the complete 1,000-word list."},
 zh:{title:"HSK 3.0 词汇库",sub:"中文 · 拼音 · 泰语 · 英语",search:"搜索汉字 / 拼音 / 泰语 / 英语",all:"全部",fav:"收藏",level:"级别",empty:"没有找到词汇",save:"收藏词汇",remove:"取消收藏",speak:"播放发音",count:"当前示例词汇",note:"这是用于测试搜索功能的初始词库，并非完整的1,000词列表。"}
};
const getFav=()=>{try{return JSON.parse(localStorage.getItem("bjHskFavorites")||"[]")}catch{return[]}};
const setFav=a=>localStorage.setItem("bjHskFavorites",JSON.stringify(a));
let level="all", onlyFav=false, query="";
function addButton(){
 if(document.getElementById(rootId))return;
 const nav=document.querySelector(".bottom-nav");if(!nav)return;
 const b=document.createElement("button");b.type="button";b.id="bjHskNav";b.innerHTML="<span>文</span>HSK";
 b.addEventListener("click",open);nav.appendChild(b);
}
function open(){
 const L=ui[lang()]||ui.th;
 let panel=document.getElementById(rootId);
 if(!panel){panel=document.createElement("section");panel.id=rootId;panel.className="bj-hsk-panel";document.body.appendChild(panel);}
 panel.hidden=false;panel.innerHTML=`<div class="bj-hsk-head"><div><div class="bj-hsk-kicker">LANGUAGE LEARNING</div><h2>${L.title}</h2><p>${L.sub}</p></div><button class="bj-hsk-close" aria-label="Close">×</button></div>
 <input id="bjHskSearch" type="search" placeholder="${L.search}" value="${esc(query)}" autocomplete="off">
 <div class="bj-hsk-filters"><button data-level="all" class="${level==="all"?"active":""}">${L.all}</button><button data-level="1" class="${level==="1"?"active":""}">HSK 1</button><button data-level="2" class="${level==="2"?"active":""}">HSK 2</button><button data-level="3" class="${level==="3"?"active":""}">HSK 3</button><button id="bjHskFav" class="${onlyFav?"active":""}">♡ ${L.fav}</button></div>
 <div class="bj-hsk-meta" id="bjHskMeta"></div><div id="bjHskResults" class="bj-hsk-results"></div>
 <p class="bj-hsk-note">${L.note}</p>`;
 panel.querySelector(".bj-hsk-close").onclick=()=>panel.hidden=true;
 panel.querySelector("#bjHskSearch").addEventListener("input",e=>{query=e.target.value;renderResults()});
 panel.querySelectorAll("[data-level]").forEach(b=>b.onclick=()=>{level=b.dataset.level;panel.querySelectorAll("[data-level]").forEach(x=>x.classList.toggle("active",x===b));renderResults()});
 panel.querySelector("#bjHskFav").onclick=()=>{onlyFav=!onlyFav;panel.querySelector("#bjHskFav").classList.toggle("active",onlyFav);renderResults()};
 renderResults();
}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function renderResults(){
 const L=ui[lang()]||ui.th, fav=getFav(), data=window.BJ_HSK_VOCAB||[];
 const q=query.trim().toLocaleLowerCase();
 const rows=data.filter(x=>(level==="all"||String(x.level)===level)&&(!onlyFav||fav.includes(x.zh))&&(!q||[x.zh,x.py,x.th,x.en].some(v=>String(v).toLocaleLowerCase().includes(q))));
 $("#bjHskMeta").textContent=`${rows.length} / ${data.length} · ${L.count}`;
 $("#bjHskResults").innerHTML=rows.length?rows.map(x=>`<article class="bj-hsk-card"><div class="bj-hsk-word">${esc(x.zh)}</div><div class="bj-hsk-pinyin">${esc(x.py)}</div><div class="bj-hsk-meaning"><b>ไทย</b> ${esc(x.th)} <span>·</span> <b>EN</b> ${esc(x.en)}</div><div class="bj-hsk-actions"><span class="bj-hsk-level">HSK ${x.level}</span><button data-speak="${esc(x.zh)}" aria-label="${L.speak}">🔊</button><button data-fav="${esc(x.zh)}" aria-label="${fav.includes(x.zh)?L.remove:L.save}">${fav.includes(x.zh)?"♥":"♡"}</button></div></article>`).join(""):`<div class="bj-hsk-empty">${L.empty}</div>`;
 $("#bjHskResults").querySelectorAll("[data-speak]").forEach(b=>b.onclick=()=>{if(!("speechSynthesis"in window))return;const u=new SpeechSynthesisUtterance(b.dataset.speak);u.lang="zh-CN";speechSynthesis.cancel();speechSynthesis.speak(u)});
 $("#bjHskResults").querySelectorAll("[data-fav]").forEach(b=>b.onclick=()=>{let a=getFav();a=a.includes(b.dataset.fav)?a.filter(v=>v!==b.dataset.fav):[...a,b.dataset.fav];setFav(a);renderResults()});
}
document.addEventListener("DOMContentLoaded",addButton);
setTimeout(addButton,800);
})();
