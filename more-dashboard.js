/* Beijing Journey — More dashboard inspired by the supplied white/red design. */
(() => {
  "use strict";
  const $ = (s,root=document)=>root.querySelector(s);
  const esc = s => String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const icon = (name) => {
    const paths = {
      calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18M8 14h3M8 17h3"/>',
      cloud:'<path d="M7 18a4 4 0 1 1 .7-7.94A6 6 0 0 1 19 12a3 3 0 0 1-.5 6H7Z"/><path d="m12 17 0-8m-3 3 3-3 3 3"/>',
      language:'<path d="M4 5h12M10 3v2m5 0c-.6 5-3.8 8.7-8 11m-2-7c1.5 2.7 3.8 4.8 6.8 6.2M14 20l4-10 4 10m-6.5-3h5"/>',
      ticket:'<path d="M3 8a2 2 0 0 0 0 4v4a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-4a2 2 0 0 0 0-4V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2Z"/><path d="m9 14 6-6m-5 0h.01M14 14h.01"/>',
      bag:'<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m-8 0v14m8-14v14"/>',
      bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 21h4"/>',
      info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9h.01"/>',
      chevron:'<path d="m9 5 7 7-7 7"/>'
    };
    return `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${paths[name]||paths.info}</svg>`;
  };
  let dashboardMode=true;
  function languageButtons(){
    const current=$("#bjLang")?.value || document.documentElement.lang || "th";
    return `<div class="bj-more-langs" role="group" aria-label="App language">
      ${[["th","ไทย"],["en","English"],["zh","中文"]].map(([v,l])=>`<button type="button" data-bj-lang="${v}" class="${current.startsWith(v)?"active":""}">${l}</button>`).join("")}
    </div>`;
  }
  function row(iconName,title,subtitle,action){
    return `<button class="bj-more-row" type="button" data-bj-more-action="${action}">
      <span class="bj-more-icon">${icon(iconName)}</span>
      <span class="bj-more-copy"><b>${title}</b><small>${subtitle}</small></span>
      <span class="bj-more-chevron">${icon("chevron")}</span>
    </button>`;
  }
  function dashboard(){
    const tripName = (typeof state!=="undefined" && state.title) ? state.title : "Beijing Journey";
    return `<div class="bj-more-page">
      <section class="bj-more-brand-hero">
        <div class="bj-more-brand-lockup">
          <span class="bj-more-brand-mark">宫</span>
          <span><b>BEIJING JOURNEY</b><small>TRAVEL COMPANION</small></span>
        </div>
        <div class="bj-more-temple" aria-hidden="true"></div>
      </section>
      <button class="bj-more-profile" type="button" data-bj-more-action="profile">
        <span class="bj-more-avatar">BJ</span>
        <span class="bj-more-profile-copy"><b>Beijing Journey Member</b><small>${esc(tripName)}</small></span>
        <span class="bj-more-chevron">${icon("chevron")}</span>
      </button>
      <section class="bj-more-card">
        ${row("calendar","Trip settings","Manage trip dates, itinerary, and key information","settings")}
        ${row("cloud","Backup & restore","Save and restore your trip data and memories","backup")}
        <div class="bj-more-language-row">
          <span class="bj-more-icon">${icon("language")}</span>
          <span class="bj-more-copy"><b>App language</b><small>Choose your preferred language</small></span>
          ${languageButtons()}
        </div>
      </section>
      <section class="bj-more-card">
        ${row("ticket","Tickets & bookings","Manage attraction tickets, tours, and reservations","tickets")}
        ${row("bag","Packing list","Travel checklist and packing essentials","packing")}
        ${row("bell","Emergency information","Important contacts, hospitals, and useful numbers","emergency")}
      </section>
      <section class="bj-more-card bj-more-about">
        ${row("info","About","App information, version, and acknowledgments","about")}
      </section>
      <div class="bj-more-footer-art" aria-hidden="true"></div>
    </div>`;
  }
  function setLanguage(lang){
    const select=$("#bjLang");
    if(select){select.value=lang;select.dispatchEvent(new Event("change",{bubbles:true}));}
    else {
      document.documentElement.lang=lang==="zh"?"zh-CN":lang;
      try{const k="beijingJourneyPrefs",p=JSON.parse(localStorage.getItem(k)||"{}");p.lang=lang;localStorage.setItem(k,JSON.stringify(p));}catch{}
      if(typeof render==="function")render();
    }
  }
  function showLegacy(page){
    dashboardMode=false;
    if(page==="profile"){switchTab("journal");return;}
    if(page==="about"){
      const root=$("#modalRoot");
      root.innerHTML=`<div class="modal-backdrop" id="bjAboutBackdrop"><div class="modal bj-about-modal"><div class="modal-head"><h2>About Beijing Journey</h2><button class="close" data-bj-about-close>×</button></div><p><b>Beijing Journey · Travel Companion</b></p><p class="small muted">A personal travel companion for itinerary planning, maps, tickets, packing, language learning and travel memories.</p><p class="small muted">Designed with a clean white and vermilion-red visual identity.</p><span class="tag">Version 1.0</span></div></div>`;
      root.querySelector("[data-bj-about-close]").onclick=()=>root.innerHTML="";
      root.querySelector("#bjAboutBackdrop").onclick=e=>{if(e.target.id==="bjAboutBackdrop")root.innerHTML="";};
      return;
    }
    if(page==="backup"||page==="settings") moreTab="settings";
    else if(page==="tickets") moreTab="tickets";
    else if(page==="packing") moreTab="packing";
    else if(page==="emergency") moreTab="emergency";
    const base=window.__bjMoreBaseRender;
    if(base)base();
    addBackButton();
  }
  function addBackButton(){
    const view=$("#view");
    if(!view||view.querySelector("[data-bj-back-more]"))return;
    const b=document.createElement("button");
    b.className="bj-more-back";
    b.type="button";b.dataset.bjBackMore="1";b.textContent="‹  More";
    view.prepend(b);
  }
  function bindDashboard(){
    const view=$("#view");
    view.querySelectorAll("[data-bj-more-action]").forEach(b=>b.addEventListener("click",()=>showLegacy(b.dataset.bjMoreAction)));
    view.querySelectorAll("[data-bj-lang]").forEach(b=>b.addEventListener("click",()=>setLanguage(b.dataset.bjLang)));
  }
  document.addEventListener("click",e=>{
    if(e.target.closest("[data-bj-back-more]")){dashboardMode=true;render();return;}
  });
  const original=window.render;
  window.__bjMoreBaseRender=original.bind(window);
  window.render=function(){
    if(typeof activeTab!=="undefined" && activeTab==="more" && dashboardMode){
      const view=$("#view"); if(view)view.innerHTML=dashboard();
      if(typeof bindView==="function")bindView();
      bindDashboard();
      return;
    }
    original();
    if(typeof activeTab!=="undefined" && activeTab==="more" && !dashboardMode)addBackButton();
  };
  // Keep dashboard as the landing page whenever More is selected from bottom navigation.
  document.querySelectorAll('.bottom-nav [data-tab="more"]').forEach(b=>b.addEventListener("click",()=>{dashboardMode=true;}));
  document.addEventListener("click",e=>{
    const b=e.target.closest('.bottom-nav [data-tab="more"]');
    if(b)dashboardMode=true;
  },true);
  if(typeof activeTab!=="undefined" && activeTab==="more")render();
})();