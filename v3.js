
/* Beijing Journey V3 — Midnight Dynasty + safe media viewer and storage fixes.
   Keeps the existing tripConfig schema and IndexedDB stores unchanged. */
(function(){
  "use strict";
  const oldJournal=journal;
  let viewerRows=[], viewerUrls=[], viewerIndex=0, viewerScale=1, touchStartX=0, touchStartY=0;

  function revokeViewerUrls(){viewerUrls.forEach(u=>URL.revokeObjectURL(u));viewerUrls=[];}
  function viewerRoot(){let el=document.getElementById("v3PhotoViewer");if(!el){el=document.createElement("div");el.id="v3PhotoViewer";el.className="v3-viewer";el.hidden=true;el.innerHTML=`
    <div class="v3-viewer-top">
      <button class="v3-viewer-btn" type="button" data-v3-close aria-label="ปิด">×</button>
      <div class="v3-viewer-title"><b id="v3ViewerName">Photo</b><small id="v3ViewerMeta"></small></div>
      <button class="v3-viewer-btn" type="button" data-v3-zoom aria-label="ซูม">＋</button>
    </div>
    <div class="v3-viewer-stage" id="v3ViewerStage">
      <button class="v3-viewer-nav v3-viewer-prev" type="button" data-v3-prev aria-label="รูปก่อนหน้า">‹</button>
      <img class="v3-viewer-image" id="v3ViewerImage" alt="">
      <button class="v3-viewer-nav v3-viewer-next" type="button" data-v3-next aria-label="รูปถัดไป">›</button>
    </div>
    <div class="v3-viewer-hint">ปัดซ้ายหรือขวาเพื่อเปลี่ยนรูป · แตะ ＋ เพื่อซูม</div>
    <div class="v3-viewer-bottom"><button class="v3-viewer-btn" type="button" data-v3-prev aria-label="รูปก่อนหน้า">‹</button><span class="v3-viewer-counter" id="v3ViewerCounter"></span><button class="v3-viewer-btn" type="button" data-v3-next aria-label="รูปถัดไป">›</button></div>`;document.body.appendChild(el);
      el.addEventListener("click",e=>{if(e.target.closest("[data-v3-close]"))closeViewer();else if(e.target.closest("[data-v3-prev]"))stepViewer(-1);else if(e.target.closest("[data-v3-next]"))stepViewer(1);else if(e.target.closest("[data-v3-zoom]"))toggleZoom();});
      const stage=el.querySelector("#v3ViewerStage");
      stage.addEventListener("touchstart",e=>{if(e.touches.length===1){touchStartX=e.touches[0].clientX;touchStartY=e.touches[0].clientY;}},{passive:true});
      stage.addEventListener("touchend",e=>{if(e.changedTouches.length!==1)return;const dx=e.changedTouches[0].clientX-touchStartX,dy=e.changedTouches[0].clientY-touchStartY;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.25){stepViewer(dx<0?1:-1);}},{passive:true});
      stage.addEventListener("dblclick",toggleZoom);
    }return el;
  }
  function updateViewer(){if(!viewerRows.length)return;const row=viewerRows[viewerIndex],img=document.getElementById("v3ViewerImage");img.src=viewerUrls[viewerIndex];img.alt=row.name||row.place||"Travel photo";img.style.transform=`scale(${viewerScale})`;document.getElementById("v3ViewerName").textContent=row.place||row.name||"Travel memory";document.getElementById("v3ViewerMeta").textContent=[row.date?new Date(row.date).toLocaleDateString("th-TH"):"",row.type==="checkin"?"Check-in":"Journal"].filter(Boolean).join(" · ");document.getElementById("v3ViewerCounter").textContent=`${viewerIndex+1} / ${viewerRows.length}`;}
  function openViewer(index){if(!viewerRows.length)return;viewerIndex=Math.max(0,Math.min(index,viewerRows.length-1));viewerScale=1;updateViewer();const el=viewerRoot();el.hidden=false;document.body.classList.add("v3-viewer-open");}
  function closeViewer(){const el=document.getElementById("v3PhotoViewer");if(el)el.hidden=true;document.body.classList.remove("v3-viewer-open");const img=document.getElementById("v3ViewerImage");if(img)img.removeAttribute("src");revokeViewerUrls();}
  function stepViewer(delta){if(!viewerRows.length)return;viewerIndex=(viewerIndex+delta+viewerRows.length)%viewerRows.length;viewerScale=1;updateViewer();}
  function toggleZoom(){if(!viewerRows.length)return;viewerScale=viewerScale===1?2.2:1;const img=document.getElementById("v3ViewerImage");if(img)img.style.transform=`scale(${viewerScale})`;}
  document.addEventListener("keydown",e=>{const el=document.getElementById("v3PhotoViewer");if(!el||el.hidden)return;if(e.key==="Escape"){closeViewer();e.preventDefault();}else if(e.key==="ArrowRight")stepViewer(1);else if(e.key==="ArrowLeft")stepViewer(-1);});

  journal=function(){return `<div class="section-head"><div><div class="eyebrow">PRIVATE MEMORIES · V3</div><h2>Travel Journal</h2></div><button class="btn smallbtn" data-action="addJournal">＋ บันทึก</button></div><div class="card"><p class="small muted">รูปภาพและบันทึกเก็บไว้ในอุปกรณ์นี้ · แตะภาพเพื่อเปิดเต็มหน้าจอ</p></div><div id="journalList" class="list"><div class="empty">กำลังโหลดบันทึก…</div></div>`;};

  loadJournal=async function(){
    revokeViewerUrls();
    const entries=(state.journal||[]).slice().reverse();
    const media=(await dbAll("media")).slice().reverse();
    const j=$("#journalList");if(!j)return;
    viewerRows=media;
    viewerUrls=media.map(m=>URL.createObjectURL(m.blob));
    const notes=entries.map(e=>`<article class="item v3-memory-entry"><div class="item-top"><b>${esc(e.place||"Trip memory")}</b><span class="small muted">${esc(e.date||"")}</span></div>${e.caption?`<p>${esc(e.caption)}</p>`:""}${e.note?`<p class="small">${esc(e.note)}</p>`:""}</article>`).join("");
    const gallery=media.length?`<section class="item"><div class="item-top"><b>Photo Gallery</b><span class="small muted">${media.length} ภาพ</span></div><div class="v3-gallery">${media.map((m,i)=>`<button class="v3-photo" type="button" data-v3-photo="${i}" aria-label="เปิดรูป ${i+1}"><img loading="lazy" src="${viewerUrls[i]}" alt="${esc(m.name||m.place||"Travel photo")}"><span class="v3-photo-label">${esc(m.place||m.name||"Travel memory")}</span></button>`).join("")}</div></section>`:`<div class="empty">ยังไม่มีรูปภาพ · เพิ่มรูปผ่านปุ่มบันทึกความทรงจำหรือ Check-in</div>`;
    j.innerHTML=notes+gallery;
    j.querySelectorAll("[data-v3-photo]").forEach(b=>b.addEventListener("click",()=>openViewer(Number(b.dataset.v3Photo))));
    if(!entries.length&&!media.length)j.innerHTML='<div class="empty">ยังไม่มีบันทึก เริ่มเก็บความทรงจำแรกของคุณได้เลย</div>';
  };

  // Reset now clears both trip settings and local media/ticket stores after one confirmation.
  const oldAct=act;
  act=async function(action,value){
    if(action==="reset"){
      if(!confirm("ล้างข้อมูลทริป รูปภาพ และไฟล์ตั๋วทั้งหมดจากอุปกรณ์นี้หรือไม่? แนะนำให้ Export Backup ก่อนดำเนินการ"))return;
      closeViewer();
      try{
        await new Promise((resolve,reject)=>{const tx=db.transaction(["media","files"],"readwrite");tx.objectStore("media").clear();tx.objectStore("files").clear();tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error||new Error("Reset aborted"));});
        localStorage.removeItem("tripConfig");state=fresh();save();render();toast("ล้างข้อมูลทริปและไฟล์แนบแล้ว");
      }catch(err){console.error(err);toast("ล้างข้อมูลไม่สำเร็จ กรุณาลองอีกครั้ง");}
      return;
    }
    if(action==="navigate"){window.open("https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(value),"_blank","noopener");return;}
    if(action==="amap"){const p=state.destinations[Number(value)];if(p)window.open("https://uri.amap.com/search?keyword="+encodeURIComponent(p.name)+"&city=北京","_blank","noopener");return;}
    return oldAct(action,value);
  };

  // Validate the V2 backup and restore both stores in a single IndexedDB transaction.
  importBackup=async function(event){
    const file=event.target.files&&event.target.files[0];if(!file)return;
    try{
      const data=JSON.parse(await file.text());
      if(!data||!data.trip||typeof data.trip!=="object")throw new Error("Invalid backup");
      for(const store of ["media","files"])if(data[store]!==undefined&&!Array.isArray(data[store]))throw new Error("Invalid file list");
      const decode=dataURL=>{const parts=dataURL.split(",");const mime=(parts[0].match(/:(.*?);/)||[])[1]||"application/octet-stream";const raw=atob(parts[1]||"");const bytes=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);return new Blob([bytes],{type:mime});};
      const rows={media:[],files:[]};
      for(const store of ["media","files"]){for(const row of data[store]||[]){if(!row||typeof row!=="object")throw new Error("Invalid row");const copy={...row};if(copy.dataURL){copy.blob=decode(copy.dataURL);delete copy.dataURL;}if(!(copy.blob instanceof Blob))throw new Error("Backup contains an invalid attachment");delete copy.id;rows[store].push(copy);}}
      if(!confirm("กู้คืนข้อมูลจาก Backup นี้หรือไม่? ข้อมูลทริปและไฟล์ปัจจุบันจะถูกแทนที่ทั้งหมด"))return;
      const previous=state;
      await new Promise((resolve,reject)=>{
        const tx=db.transaction(["media","files"],"readwrite");
        for(const store of ["media","files"]){const os=tx.objectStore(store);os.clear();rows[store].forEach(row=>os.add(row));}
        tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error||new Error("Restore aborted"));
      });
      state={...fresh(),...data.trip};save();closeViewer();render();toast("กู้คืนข้อมูลและไฟล์แนบเรียบร้อย");
    }catch(err){console.error(err);toast("ไฟล์ Backup ไม่ถูกต้องหรือกู้คืนไม่สำเร็จ");}
    finally{event.target.value="";}
  };

  document.documentElement.classList.add("beijing-journey-v3");
})();
