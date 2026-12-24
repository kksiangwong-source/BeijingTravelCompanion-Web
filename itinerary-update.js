/* Beijing Journey itinerary update — 24 Dec 2026
   Add this script AFTER app.js and the existing version scripts in index.html.
   One-time migration updates itinerary/destinations while preserving journal, photos,
   tickets, expenses, packing, app preferences and other local data.
*/
(function () {
  "use strict";
  const REV = "beijing-itinerary-20261224-r2";

  const D = [
    ["2026-12-28","Arrival · Qianmen · Olympic Park",[
      ["06:05","09:00","Arrive at Beijing Capital International Airport (PEK)","Air China CA804 arrival; immigration, baggage and transfer."],
      ["09:00","12:00","Hotel luggage drop · breakfast · rest","Lavande Hotel · Songjiazhuang Station. Early check-in subject to availability."],
      ["12:00","14:00","Hotel check-in / rest","Settle in before afternoon sightseeing."],
      ["15:00","17:00","Qianmen & Dashilan","Historic shopping streets, architecture and local snacks."],
      ["17:00","18:00","Dinner · Beijing local food","Try Beijing noodles, dumplings or roast duck."],
      ["18:30","19:30","Bird’s Nest · National Stadium","Olympic landmark exterior night view."],
      ["19:30","20:15","Water Cube · National Aquatics Center","Night photography stop beside Bird’s Nest."],
      ["20:15","21:00","Return to hotel","Rest after arrival day."]
    ]],
    ["2026-12-29","Forbidden City · Jingshan · Beihai · Old Beijing",[
      ["07:00","08:30","Travel to the Forbidden City","Arrive early for security and reserved entry slot."],
      ["08:30","12:00","Forbidden City · The Palace Museum","Explore the imperial palace. Advance reservation required."],
      ["12:00","12:45","Lunch near the Palace Museum","Local Beijing lunch."],
      ["12:45","13:45","Jingshan Park","Panoramic view over the Forbidden City."],
      ["14:00","15:30","Beihai Park","Historic imperial garden, lake and White Dagoba viewpoints."],
      ["16:00","17:00","Longfu Temple cultural district","Modern cultural-commercial quarter on the historic temple site."],
      ["17:15","19:00","Wangfujing Street","Shopping street, department stores and Beijing snacks."],
      ["19:00","20:00","Beijing APM","Shopping and refreshments."]
    ]],
    ["2026-12-30","Universal Beijing Resort",[
      ["07:00","08:45","Breakfast · travel to Universal Beijing","Leave early and allow time for security. Ticket booked."],
      ["09:00","12:00","Universal Beijing Resort · morning","Rides and themed lands; check official showtimes."],
      ["12:00","13:00","Lunch at Universal Beijing","Lunch inside the resort."],
      ["13:00","17:00","Universal Beijing Resort · afternoon","Continue attractions, shows and photo stops."],
      ["17:00","19:00","Evening shows · dinner · return","Check show schedule, then return to hotel."]
    ]],
    ["2026-12-31","Mutianyu Great Wall · New Year Countdown",[
      ["06:00","08:30","Transfer to Mutianyu Great Wall","Early departure; journey depends on traffic and weather."],
      ["09:00","12:30","Mutianyu Great Wall","Explore the Great Wall; check cable car and shuttle operation."],
      ["12:30","13:30","Lunch near Mutianyu","Local lunch before returning."],
      ["13:30","16:00","Return to central Beijing","Allow generous traffic buffer on New Year’s Eve."],
      ["16:00","17:30","Hotel · rest · change clothes","Recover and prepare for evening."],
      ["18:00","19:30","Dinner","Dinner before countdown venue."],
      ["20:00","23:59","Jinbaohui / Jinbao Place New Year’s Eve event","Confirm ticket, entry time and programme with organiser; do not assume 20:00 door opening."],
      ["23:59","00:15","Countdown to 2027","Welcome the New Year at Jinbaohui."]
    ]],
    ["2027-01-01","New Year · Temples · Art · Liangma River · Destination Club",[
      ["07:00","08:30","Temple of Heaven Park","First morning of 2027. Park opens before some inner buildings."],
      ["08:30","09:30","Hall of Prayer for Good Harvests","Visit the iconic ceremonial hall; check winter opening time."],
      ["09:30","10:00","Transfer to Yonghe Temple","Travel north to Lama Temple area."],
      ["10:00","11:30","Yonghe Temple · Lama Temple","Visit an important Tibetan Buddhist temple."],
      ["11:45","12:15","Huang Wa Zeng Fu Caishen Temple","Short visit; address reference 117 Gulou East Street."],
      ["12:15","13:30","Wudaoying Hutong · lunch","Explore hutong lanes and have lunch."],
      ["14:00","16:00","798 Art District","Contemporary galleries, design shops, murals and industrial architecture."],
      ["16:45","18:15","Taikoo Li Sanlitun","Shopping, cafés and lively district."],
      ["18:30","20:00","Liangma River International Waterfront","Evening riverside walk and illuminated bridges. Special fireworks/light show not confirmed."],
      ["20:00","21:00","Dinner · return to hotel","Dinner and short rest."],
      ["21:00","22:15","Hotel · refresh · change","Rest and prepare for nightlife."],
      ["22:30","05:00","Destination Club (目的地) · Gay Nightlife","Chosen LGBTQ+ nightclub. Drag / Go-go lineup for 1 Jan 2027 is not yet confirmed. Address: 北京市朝阳区工体西路7号."]
    ]],
    ["2027-01-02","Summer Palace · Old Summer Palace · Shui Guo Tangquan",[
      ["07:00","08:00","Breakfast · transfer to Summer Palace","Travel to Haidian district."],
      ["08:00","10:45","Summer Palace","Selected highlights of imperial garden and Kunming Lake; not a full park circuit."],
      ["10:45","11:15","Transfer to Old Summer Palace","Short transfer between garden areas."],
      ["11:15","14:15","Old Summer Palace · Yuanmingyuan","Historic garden and Western Mansions ruins if time and ticket access permit."],
      ["14:15","15:30","Transfer to Shui Guo Tangquan","Exact branch and address need final confirmation."],
      ["15:30","19:30","Shui Guo Tangquan","Relax at hot spring / bathhouse; confirm branch, admission, hours and rules."],
      ["19:30","20:30","Return to hotel","Dinner as convenient and rest."]
    ]],
    ["2027-01-03","Departure · Beijing to Bangkok",[
      ["","","Breakfast · check-out","Check hotel bill, collect luggage and confirm Air China CA885 departure time."],
      ["","","Transfer to Beijing Capital International Airport (PEK)","Aim to reach airport around 3 hours before international departure."]
    ]]
  ];

  const P = [
    ["Lavande Hotel · Songjiazhuang","2026-12-28","Hotel base",39.8454,116.4281],
    ["Beijing Capital International Airport (PEK)","2026-12-28","Airport",40.0799,116.6031],
    ["Qianmen","2026-12-28","Historic street",39.8990,116.3975],
    ["Dashilan","2026-12-28","Historic shopping",39.8952,116.3970],
    ["Bird’s Nest · National Stadium","2026-12-28","Olympic landmark",40.0030,116.3970],
    ["Water Cube · National Aquatics Center","2026-12-28","Olympic landmark",39.9929,116.3964],
    ["Forbidden City · The Palace Museum","2026-12-29","Palace museum",39.9163,116.3972],
    ["Jingshan Park","2026-12-29","Park / viewpoint",39.9250,116.3963],
    ["Beihai Park","2026-12-29","Imperial garden",39.9256,116.3890],
    ["Longfu Temple cultural district","2026-12-29","Culture / shopping",39.9290,116.4160],
    ["Wangfujing Street","2026-12-29","Shopping street",39.9140,116.4110],
    ["Beijing APM","2026-12-29","Shopping mall",39.9141,116.4118],
    ["Universal Beijing Resort","2026-12-30","Theme park",39.8490,116.6790],
    ["Mutianyu Great Wall","2026-12-31","Great Wall",40.4319,116.5704],
    ["Jinbaohui · Jinbao Place","2026-12-31","New Year event",39.9147,116.4262],
    ["Temple of Heaven","2027-01-01","Temple / park",39.8822,116.4066],
    ["Yonghe Temple · Lama Temple","2027-01-01","Buddhist temple",39.9470,116.4100],
    ["Huang Wa Zeng Fu Caishen Temple","2027-01-01","Temple",39.9322,116.4063],
    ["Wudaoying Hutong","2027-01-01","Hutong / dining",39.9472,116.4164],
    ["798 Art District","2027-01-01","Art district",39.9840,116.4950],
    ["Taikoo Li Sanlitun","2027-01-01","Shopping district",39.9365,116.4550],
    ["Liangma River International Waterfront","2027-01-01","Riverside / night view",39.9480,116.4700],
    ["Destination Club (目的地)","2027-01-01","LGBTQ+ nightclub",39.9322,116.4472],
    ["Summer Palace","2027-01-02","Imperial garden",39.9999,116.2755],
    ["Old Summer Palace · Yuanmingyuan","2027-01-02","Historic garden",40.0080,116.3050],
    ["Shui Guo Tangquan","2027-01-02","Hot spring / bathhouse",39.8650,116.4200],
    ["Beijing Zoo (optional)","2027-01-02","Optional attraction",39.9386,116.3330]
  ];
  const DEST = P.map(p => ({
    name:p[0], day:p[1], duration:p[2], lat:p[3], lng:p[4],
    address:p[0]==="Destination Club (目的地)" ? "7 Gongti West Road, Chaoyang, Beijing, China" :
      p[0]==="Huang Wa Zeng Fu Caishen Temple" ? "117 Gulou East Street, Dongcheng, Beijing, China" :
      p[0]==="Shui Guo Tangquan" ? "Beijing, China — exact branch to confirm" : p[0]+", Beijing, China",
    guide:p[0]==="Longfu Temple cultural district" ? "Modern cultural-commercial district on the historic temple site." :
      p[0]==="Destination Club (目的地)" ? "LGBTQ+ nightclub; 1 Jan 2027 lineup and showtime not yet confirmed." :
      p[0]==="Beijing Zoo (optional)" ? "Optional only; not part of the main schedule." : p[2]+". Verify holiday opening and access before visiting."
  }));

  function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
  function injectStyle(){
    if(document.getElementById("bjMapUpdateCss")) return;
    const s=document.createElement("style");s.id="bjMapUpdateCss";
    s.textContent="#bjTripMap{height:440px;width:100%;border-radius:16px;border:1px solid var(--line,#344961);z-index:1;background:#dbe4e8}.bj-map-tools{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:12px 0}.bj-map-tools select{flex:1;min-width:180px;padding:10px;border-radius:10px;border:1px solid var(--line,#344961);background:var(--card,#17283d);color:inherit}.bj-map-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:9px;margin-top:12px}.bj-map-pin{display:flex;gap:10px;align-items:flex-start;text-align:left;background:var(--card,#17283d);color:inherit;border:1px solid var(--line,#344961);border-radius:12px;padding:11px}.bj-map-pin b{display:block;font-size:12px}.bj-map-pin small{display:block;color:var(--muted,#a7b4c4);font-size:10px;margin-top:3px}.bj-pin-dot{flex:0 0 27px;width:27px;height:27px;border-radius:50%;display:grid;place-items:center;background:#a33d48;color:#fff;font-weight:700;font-size:11px}.bj-leaflet-pin{background:#a33d48;color:#fff;border:2px solid #f4e5c2;border-radius:50% 50% 50% 0;transform:rotate(-45deg);width:28px;height:28px;display:grid;place-items:center;box-shadow:0 2px 7px #0005;font:bold 11px sans-serif}.bj-leaflet-pin span{transform:rotate(45deg)}.leaflet-popup-content-wrapper,.leaflet-popup-tip{background:#17283d;color:#f2eee7}.bj-map-note{margin:10px 0;padding:12px;border:1px solid var(--line,#344961);border-radius:12px;background:var(--card,#17283d);font-size:11px;color:var(--muted,#a7b4c4)}@media(max-width:520px){#bjTripMap{height:390px}.bj-map-list{grid-template-columns:1fr}}";
    document.head.appendChild(s);
  }
  let tripMap=null, mapMarkers=[];
  function renderMap(){
    const el=document.getElementById("bjTripMap");if(!el||!window.L)return;
    if(tripMap){tripMap.remove();tripMap=null;}
    tripMap=L.map(el,{scrollWheelZoom:false}).setView([39.91,116.41],11);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:"&copy; OpenStreetMap contributors"}).addTo(tripMap);
    mapMarkers=[];
    (state.destinations||[]).forEach((p,i)=>{
      if(!Number.isFinite(Number(p.lat))||!Number.isFinite(Number(p.lng)))return;
      const icon=L.divIcon({className:"",html:'<div class="bj-leaflet-pin"><span>'+(i+1)+'</span></div>',iconSize:[28,28],iconAnchor:[14,28]});
      const marker=L.marker([Number(p.lat),Number(p.lng)],{icon}).addTo(tripMap);
      marker.bindPopup("<b>"+esc(p.name)+"</b><br><small>"+esc(p.day||"")+" · "+esc(p.duration||"")+"</small><br>"+esc(p.address||""));
      mapMarkers.push({marker,pin:p,index:i});
    });
    const pts=mapMarkers.map(x=>x.marker.getLatLng());if(pts.length)tripMap.fitBounds(L.latLngBounds(pts).pad(.12));
    const filter=document.getElementById("bjMapDayFilter");
    function apply(){
      const day=filter?filter.value:"all";
      mapMarkers.forEach(x=>{const show=day==="all"||x.pin.day===day;if(show){if(!tripMap.hasLayer(x.marker))x.marker.addTo(tripMap);}else if(tripMap.hasLayer(x.marker))tripMap.removeLayer(x.marker);});
      document.querySelectorAll("[data-bj-map-index]").forEach(b=>{b.hidden=day!=="all"&&(state.destinations[Number(b.dataset.bjMapIndex)]||{}).day!==day;});
    }
    if(filter)filter.onchange=apply;
    document.querySelectorAll("[data-bj-map-index]").forEach(b=>b.onclick=()=>{
      const x=mapMarkers.find(r=>r.index===Number(b.dataset.bjMapIndex));if(!x)return;
      if(filter){filter.value="all";apply();}
      tripMap.setView(x.marker.getLatLng(),16);x.marker.openPopup();
    });
    setTimeout(()=>tripMap&&tripMap.invalidateSize(),180);
  }
  function mapView(){
    injectStyle();
    const pins=state.destinations||[];
    const dates=Array.from(new Set(pins.map(p=>p.day).filter(Boolean))).sort();
    const opts=['<option value="all">ทุกวัน · All locations</option>'].concat(dates.map(d=>'<option value="'+d+'">'+new Date(d+"T12:00:00").toLocaleDateString("th-TH",{day:"numeric",month:"short",year:"numeric"})+'</option>')).join("");
    const cards=pins.map((p,i)=>'<button type="button" class="bj-map-pin" data-bj-map-index="'+i+'"><span class="bj-pin-dot">'+(i+1)+'</span><span><b>'+esc(p.name)+'</b><small>'+esc(p.day||"Optional / unscheduled")+' · '+esc(p.duration||"")+'</small><small>'+esc(p.address||"")+'</small></span></button>').join("");
    setTimeout(renderMap,150);
    return '<div class="section-head"><div><div class="eyebrow">EXPLORE & NAVIGATE</div><h2>Interactive Travel Map</h2></div><button class="btn smallbtn" data-action="addDestination">＋ เพิ่ม pin</button></div><p class="small muted">แผนที่มีหมุดทุกสถานที่ในแผนการเดินทาง · เลือกดูตามวันและแตะชื่อสถานที่เพื่อซูม</p><div class="bj-map-tools"><select id="bjMapDayFilter">'+opts+'</select><span class="small muted">'+pins.length+' pins</span></div><div id="bjTripMap" role="application" aria-label="Beijing itinerary map"></div><div class="bj-map-note">หมายเหตุ: พิกัด Shui Guo Tangquan เป็นตำแหน่งโดยประมาณจนกว่าจะยืนยันสาขา; Beijing Zoo เป็นสถานที่ทางเลือกเท่านั้น.</div><div class="section-head"><h2>สถานที่ทั้งหมด ('+pins.length+')</h2></div><div id="bjMapPinList" class="bj-map-list">'+cards+'</div>';
  }
  function migrate(){
    if(typeof state==="undefined"||localStorage.getItem("beijingItineraryRevision")===REV)return;
    state.days=D.map(d=>({date:d[0],title:d[1],items:d[2].map(x=>({time:x[0],end:x[1],name:x[2],desc:x[3],transport:"Metro / taxi — confirm route",status:"planned",cost:0,notes:""}))}));
    state.destinations=DEST.map(p=>Object.assign({},p));
    state.startDate="2026-12-28";state.endDate="2027-01-03";
    state.special=(state.special||"")+" Updated itinerary 24 Dec 2026: Jinbaohui countdown 31 Dec; Destination Club on 1 Jan 2027.";
    save();
    localStorage.setItem("beijingItineraryRevision",REV);
  }
  function init(){
    if(typeof state==="undefined"||typeof $!=="function"||typeof save!=="function")return false;
    migrate();
    window.mapView=mapView;
    if(typeof render==="function"&&document.getElementById("view"))render();
    return true;
  }
  let n=0;const t=setInterval(()=>{n++;if(init()||n>120)clearInterval(t);},100);
  document.addEventListener("visibilitychange",()=>{if(!document.hidden&&document.getElementById("bjTripMap"))setTimeout(renderMap,100);});
})();
