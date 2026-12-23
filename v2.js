
/* Beijing Journey V2 enhancement layer.
   Deliberately extends the existing app instead of replacing its data model. */
(function(){
  "use strict";
  const v2OriginalHome = home;
  const v2OriginalMap = mapView;
  let v2MapDay = "all";

  function v2DateLabel(value){
    if(!value) return "วันเดินทาง";
    return new Date(value+"T12:00:00").toLocaleDateString("th-TH",{weekday:"short",day:"numeric",month:"short"});
  }
  function v2NextActivity(){
    const today = new Date().toISOString().slice(0,10);
    const candidates = [];
    (state.days||[]).forEach(day => (day.items||[]).forEach(item => {
      if(day.date >= today && item.status !== "done"){
        candidates.push({date:day.date,time:item.time||"23:59",item,day});
      }
    }));
    candidates.sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time));
    return candidates[0] || null;
  }
  home = function(){
    const base = v2OriginalHome();
    const next = v2NextActivity();
    const nextCard = next ? `
      <div class="section-head"><h2>กำหนดการถัดไป</h2><span class="v2-section-label">UP NEXT</span></div>
      <div class="card v2-next">
        <div class="v2-next-time">${esc(next.time==="23:59"?"TBD":next.time)}</div>
        <div class="v2-next-copy"><b>${esc(next.item.name||"กิจกรรมใหม่")}</b><small>${v2DateLabel(next.date)} · ${esc(next.day.title||"Daily plan")}</small></div>
        <button class="btn secondary smallbtn" data-action="goto" data-value="itinerary">เปิด</button>
      </div>` : `
      <div class="section-head"><h2>กำหนดการถัดไป</h2></div>
      <div class="card"><p class="small muted">ยังไม่มีกิจกรรมที่กำลังจะมาถึง เพิ่มแผนการเดินทางของคุณได้ใน Daily Plan</p></div>`;
    const flight = `
      <div class="section-head"><h2>การเดินทาง</h2><span class="v2-section-label">FLIGHT & STAY</span></div>
      <div class="card">
        <div class="v2-flight">
          <div><strong>BKK</strong><small>Bangkok · Thailand</small></div>
          <div class="v2-flight-mid">✈</div>
          <div style="text-align:right"><strong>PEK</strong><small>Beijing · China</small></div>
        </div>
        <div class="v2-note" style="margin-top:12px;white-space:pre-line">${esc(state.flights||"เพิ่มรายละเอียดเที่ยวบินใน Trip Settings")}</div>
        <div style="height:1px;background:var(--line);margin:12px 0"></div>
        <b style="font-size:12px">${esc(state.hotel||"Hotel not set")}</b>
        <div class="v2-note">${esc(state.hotelAddress||"เพิ่มที่อยู่โรงแรมใน Trip Settings เพื่อใช้แสดงให้คนขับแท็กซี่")}</div>
      </div>`;
    const additions = `${nextCard}${flight}
      <div class="section-head"><h2>เครื่องมือเดินทาง</h2><span class="v2-section-label">TRIP TOOLKIT</span></div>
      <div class="grid">
        <button class="v2-shortcut" data-action="goto" data-value="tickets"><span class="v2-shortcut-icon">▣</span><span><b>Ticket Wallet</b><small>ตั๋วและเอกสารจอง</small></span></button>
        <button class="v2-shortcut" data-action="goto" data-value="emergency"><span class="v2-shortcut-icon">✚</span><span><b>Emergency</b><small>ข้อมูลฉุกเฉิน</small></span></button>
        <button class="v2-shortcut" data-action="goto" data-value="budget"><span class="v2-shortcut-icon">￥</span><span><b>Travel Budget</b><small>ค่าใช้จ่ายและอัตราแลกเปลี่ยน</small></span></button>
        <button class="v2-shortcut" data-action="goto" data-value="packing"><span class="v2-shortcut-icon">✓</span><span><b>Packing List</b><small>รายการของที่ต้องเตรียม</small></span></button>
      </div>`;
    return base.replace(/<div class="section-head"><h2>ข้อมูลสำคัญ<\/h2><\/div>/, additions + '<div class="section-head"><h2>ข้อมูลสำคัญ</h2></div>');
  };

  mapView = function(){
    const pins = state.destinations || [];
    const days = [...new Set(pins.map(p=>p.day).filter(Boolean))].sort();
    const visible = v2MapDay==="all" ? pins : pins.filter(p=>p.day===v2MapDay);
    const center = visible.find(p=>Number.isFinite(Number(p.lat))&&Number.isFinite(Number(p.lng)));
    const mapSrc = center
      ? `https://www.openstreetmap.org/export/embed.html?bbox=${Number(center.lng)-.18}%2C${Number(center.lat)-.12}%2C${Number(center.lng)+.18}%2C${Number(center.lat)+.12}&layer=mapnik&marker=${Number(center.lat)}%2C${Number(center.lng)}`
      : "https://www.openstreetmap.org/export/embed.html?bbox=116.15%2C39.65%2C116.85%2C40.55&layer=mapnik";
    return `<div class="section-head"><div><div class="eyebrow">EXPLORE & NAVIGATE</div><h2>Interactive Travel Map</h2></div><button class="btn smallbtn" data-action="addDestination">＋ เพิ่ม pin</button></div>
      <div class="v2-map-filter"><button class="${v2MapDay==="all"?"active":""}" data-v2-mapday="all">ทุกวัน</button>${days.map(d=>`<button class="${v2MapDay===d?"active":""}" data-v2-mapday="${esc(d)}">${v2DateLabel(d)}</button>`).join("")}</div>
      <p class="small muted">เลือกวันเพื่อดูสถานที่ตามแผน · แตะปุ่มนำทางเพื่อเปิดแอปแผนที่</p>
      <iframe class="mapframe" title="Beijing map" loading="lazy" src="${mapSrc}"></iframe>
      <div class="section-head"><h2>สถานที่ (${visible.length})</h2></div>
      <div class="list">${visible.map(p=>{
        const i=pins.indexOf(p);
        return `<div class="item"><div class="item-top"><div><h3>${esc(p.name)}</h3><div class="small muted">${esc(p.day||"ยังไม่กำหนดวัน")} · ${esc(p.duration||"")}</div></div><span class="tag">PIN ${i+1}</span></div>
          <p class="small muted">${esc(p.address||"")}</p><p class="small">${esc(p.guide||"")}</p>
          <div class="actions"><button class="btn secondary smallbtn" data-action="navigate" data-value="${esc(p.name)}">Google Maps</button><button class="btn ghost smallbtn" data-action="amap" data-value="${i}">Amap</button><button class="btn ghost smallbtn" data-action="editDestination" data-value="${i}">แก้ไข</button><button class="btn ghost smallbtn" data-action="checkinDest" data-value="${i}">Check-in</button></div></div>`;
      }).join("")||'<div class="empty">ยังไม่มีสถานที่ในวันที่เลือก</div>'}</div>`;
  };

  // Backup V2: include the actual IndexedDB photo and ticket binaries.
  function blobToDataURL(blob){
    return new Promise((resolve,reject)=>{
      const reader=new FileReader();
      reader.onload=()=>resolve(reader.result);
      reader.onerror=()=>reject(reader.error);
      reader.readAsDataURL(blob);
    });
  }
  function dataURLToBlob(dataURL){
    const parts=dataURL.split(",");
    const mime=(parts[0].match(/:(.*?);/)||[])[1]||"application/octet-stream";
    const raw=atob(parts[1]||"");
    const bytes=new Uint8Array(raw.length);
    for(let i=0;i<raw.length;i++) bytes[i]=raw.charCodeAt(i);
    return new Blob([bytes],{type:mime});
  }
  exportBackup = async function(){
    try{
      const media=await dbAll("media"), files=await dbAll("files");
      const pack=async rows=>Promise.all(rows.map(async row=>{
        const copy={...row};
        if(copy.blob) copy.dataURL=await blobToDataURL(copy.blob);
        delete copy.blob;
        return copy;
      }));
      const payload={
        format:"beijing-journey-backup",
        version:2,
        exportedAt:new Date().toISOString(),
        trip:state,
        media:await pack(media),
        files:await pack(files)
      };
      download(JSON.stringify(payload),`beijing-journey-backup-${new Date().toISOString().slice(0,10)}.json`,"application/json");
      toast("สำรองข้อมูลทริปและไฟล์แนบแล้ว");
    }catch(err){console.error(err);toast("สำรองข้อมูลไม่สำเร็จ กรุณาลองใหม่")}
  };
  importBackup = async function(event){
    const file=event.target.files && event.target.files[0];
    if(!file)return;
    try{
      const data=JSON.parse(await file.text());
      if(!data.trip)throw new Error("Invalid backup");
      if(!confirm("นำเข้าข้อมูลทริปและไฟล์แนบจาก Backup นี้หรือไม่? ข้อมูลปัจจุบันจะถูกแทนที่"))return;
      state={...fresh(),...data.trip};
      save();
      for(const store of ["media","files"]){
        const tx=db.transaction(store,"readwrite");
        tx.objectStore(store).clear();
        await new Promise((resolve,reject)=>{tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error)});
        const rows=data[store]||[];
        for(const row of rows){
          const copy={...row};
          if(copy.dataURL){copy.blob=dataURLToBlob(copy.dataURL);delete copy.dataURL;}
          delete copy.id;
          await dbPut(store,copy);
        }
      }
      toast("กู้คืนข้อมูลและไฟล์แนบเรียบร้อย");
      render();
    }catch(err){console.error(err);toast("ไฟล์ Backup ไม่ถูกต้องหรือกู้คืนไม่สำเร็จ")}
    finally{event.target.value=""}
  };

  document.addEventListener("click",event=>{
    const dayButton=event.target.closest("[data-v2-mapday]");
    if(dayButton){v2MapDay=dayButton.dataset.v2Mapday;render();}
  });
  // Improve document title and keyboard-safe focus after each view switch.
  const originalSwitchTab=switchTab;
  switchTab=function(tab){originalSwitchTab(tab);document.title=`${tab==="home"?"Home":tab==="itinerary"?"Daily Plan":tab==="map"?"Explore":tab==="journal"?"Memories":"Trip Toolkit"} · Beijing Journey`;};
  document.documentElement.classList.add("beijing-journey-v2");
})();
