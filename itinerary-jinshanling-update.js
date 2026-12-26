
/* Beijing Journey - Jinshanling Great Wall itinerary update */
(function () {
  "use strict";

  const REV = "beijing-jinshanling-20261226-r1";

  const items = [
    ["06:00","08:45","Private transfer to Jinshanling Main Gate (金山岭长城正门)","Allow around 2.5–3 hours from central Beijing. Confirm driver and round-trip fare."],
    ["09:00","13:00","Jinshanling Great Wall (金山岭长城)","Photography-focused walk. Explore the open visitor section and return by the same permitted route. Do not cross into closed sections."],
    ["13:00","14:00","Lunch near Jinshanling","Lunch near the scenic area. Winter restaurant availability may be limited."],
    ["14:00","17:00","Return to central Beijing","Allow approximately 2.5–3 hours for the return drive and New Year's Eve traffic."],
    ["17:00","18:30","Hotel · rest · change clothes","Return to Lavande Hotel and prepare for the evening."],
    ["18:30","20:00","Dinner","Dinner before the New Year's Eve event."],
    ["20:00","23:59","Jinbaohui · Jinbao Place New Year's Eve event","Confirm ticket, entry time and programme with the organiser."],
    ["23:59","00:15","Countdown to 2027","Welcome the New Year at Jinbaohui."]
  ];

  const pin = {
    name: "Jinshanling Great Wall · 金山岭长城",
    day: "2026-12-31",
    address: "Jinshanling Main Gate, Hualougou Village, Bakeshiying Town, Luanping County, Chengde, Hebei, China",
    lat: 40.6748,
    lng: 117.2432,
    guide: "A scenic Ming-dynasty Great Wall section known for its watchtowers and mountain views. Verify winter opening, weather and access before departure. Do not assume the cable car is operating.",
    duration: "4 hours · photography & walking"
  };

  function update() {
    if (typeof state === "undefined" || typeof save !== "function") return false;
    if (localStorage.getItem("beijingJinshanlingRevision") === REV) return true;

    const day = (state.days || []).find(d => d.date === "2026-12-31");
    if (!day) return false;

    day.title = "Jinshanling Great Wall · New Year Countdown";
    day.items = items.map(x => ({
      time: x[0],
      end: x[1],
      name: x[2],
      desc: x[3],
      transport: "Private car / local transport — confirm in advance",
      status: "planned",
      cost: 0,
      notes: ""
    }));

    const pins = state.destinations || [];
    const old = pins.findIndex(p =>
      /Mutianyu/i.test(String(p.name || "")) ||
      (p.day === "2026-12-31" && /Great Wall/i.test(String(p.name || "")))
    );

    if (old >= 0) pins.splice(old, 1, {...pin});
    else if (!pins.some(p => /Jinshanling|金山岭/i.test(String(p.name || "")))) {
      pins.push({...pin});
    }

    state.destinations = pins;
    state.special = (state.special || "").replace(/Mutianyu/gi, "Jinshanling");
    save();

    localStorage.setItem("beijingJinshanlingRevision", REV);

    if (typeof render === "function") render();
    if (typeof toast === "function") {
      toast("Jinshanling itinerary updated!");
    }
    return true;
  }

  let attempts = 0;
  const timer = setInterval(() => {
    attempts++;
    if (update() || attempts >= 120) clearInterval(timer);
  }, 250);
})();
