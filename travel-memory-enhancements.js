/* Beijing Journey — friendly Travel Memories composer + GPS check-in
   Add after social-auth.js. Uses browser geolocation with explicit permission.
   Reverse geocoding uses BigDataCloud's client endpoint; a manual edit is always allowed. */
(() => {
  "use strict";
  const $ = (s, root=document) => root.querySelector(s);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  }[c]));
  let activeForm = null;
  let previewUrls = [];

  function enhanceComposer() {
    const form = $("#bjSocialForm");
    if (!form || form === activeForm || !form.querySelector('input[name="photos"]')) return;
    activeForm = form;
    previewUrls.forEach(URL.revokeObjectURL);
    previewUrls = [];

    const labels = [...form.querySelectorAll(".bj-field")];
    const locationField = labels.find(el => el.querySelector('[name="location"]'));
    const mediaField = labels.find(el => el.querySelector('[name="photos"]'));
    const captionField = labels.find(el => el.querySelector('[name="caption"]'));
    const dateField = labels.find(el => el.querySelector('[name="post_date"]'));
    const visibilityField = labels.find(el => el.querySelector('[name="visibility"]'));
    if (!locationField || !mediaField) return;

    form.classList.add("bj-memory-composer");
    if (captionField) captionField.classList.add("bj-composer-caption");
    if (dateField) dateField.classList.add("bj-composer-date");
    if (visibilityField) visibilityField.classList.add("bj-composer-visibility");

    const fileInput = mediaField.querySelector('input[type="file"]');
    mediaField.classList.add("bj-composer-media");
    mediaField.querySelector("label");
    if (fileInput) {
      fileInput.setAttribute("accept", "image/jpeg,image/png,image/webp,image/heic,video/mp4,video/quicktime,video/webm");
      fileInput.setAttribute("aria-label", "Choose travel photos or a short video");
      const picker = document.createElement("div");
      picker.className = "bj-media-picker";
      picker.innerHTML = `
        <div class="bj-media-picker-icon" aria-hidden="true">＋</div>
        <b>Add photos or video</b>
        <small>Choose from your device · up to 10 seconds for video</small>
        <span class="bj-media-picker-types">JPG · PNG · HEIC · MP4 · MOV · WebM</span>`;
      fileInput.parentNode.insertBefore(picker, fileInput);
      picker.appendChild(fileInput);
      const preview = document.createElement("div");
      preview.className = "bj-media-preview";
      preview.setAttribute("aria-live", "polite");
      picker.after(preview);
      fileInput.addEventListener("change", () => {
        previewUrls.forEach(URL.revokeObjectURL);
        previewUrls = [];
        const files = [...(fileInput.files || [])];
        preview.innerHTML = files.map(file => {
          const url = URL.createObjectURL(file);
          previewUrls.push(url);
          const isVideo = file.type.startsWith("video/");
          return `<div class="bj-preview-item">${isVideo
            ? `<video src="${url}" muted playsinline controls></video>`
            : `<img src="${url}" alt="Selected travel photo">`}
            <small>${esc(file.name)} · ${(file.size/1024/1024).toFixed(1)} MB</small></div>`;
        }).join("");
      });
    }

    const locInput = locationField.querySelector('[name="location"]');
    locationField.classList.add("bj-composer-location");
    if (locInput) {
      locInput.placeholder = "Search or add a place name";
      locInput.autocomplete = "street-address";
      const gps = document.createElement("button");
      gps.type = "button";
      gps.className = "bj-gps-button";
      gps.innerHTML = `<span aria-hidden="true">⌖</span><span><b>Use my current location</b><small>Find nearby place and address with GPS</small></span>`;
      const status = document.createElement("div");
      status.className = "bj-gps-status";
      status.setAttribute("aria-live", "polite");
      locInput.after(gps, status);
      gps.addEventListener("click", async () => {
        if (!navigator.geolocation) {
          status.textContent = "This browser does not support GPS. You can type the place manually.";
          return;
        }
        gps.disabled = true;
        gps.classList.add("is-loading");
        status.textContent = "Finding your location… Please allow location access.";
        navigator.geolocation.getCurrentPosition(async pos => {
          try {
            const {latitude, longitude} = pos.coords;
            const url = new URL("https://api.bigdatacloud.net/data/reverse-geocode-client");
            url.searchParams.set("latitude", latitude);
            url.searchParams.set("longitude", longitude);
            url.searchParams.set("localityLanguage", document.documentElement.lang || "en");
            const response = await fetch(url.toString(), {headers: {"Accept":"application/json"}});
            if (!response.ok) throw new Error("Location name lookup failed");
            const place = await response.json();
            const parts = [
              place.locality || place.city || place.principalSubdivision,
              place.localityInfo?.administrative?.[1]?.name,
              place.principalSubdivision,
              place.countryName
            ].filter((v,i,a) => v && a.indexOf(v) === i);
            const address = parts.join(", ") || `${latitude.toFixed(5)}, ${longitude.toFixed(5)}`;
            locInput.value = address;
            locInput.dispatchEvent(new Event("input", {bubbles:true}));
            status.textContent = `Location found: ${address}. You can edit this before sharing.`;
            status.classList.add("is-success");
          } catch (err) {
            status.textContent = "GPS found your coordinates, but the place name could not be loaded. Please type the place manually.";
          } finally {
            gps.disabled = false;
            gps.classList.remove("is-loading");
          }
        }, err => {
          const messages = {
            1:"Location permission was denied. Enable location access in your browser settings or type a place manually.",
            2:"Your location is unavailable. Try again outdoors or type a place manually.",
            3:"GPS timed out. Please try again."
          };
          status.textContent = messages[err.code] || "Could not get your location. Please type a place manually.";
          gps.disabled = false;
          gps.classList.remove("is-loading");
        }, {enableHighAccuracy:true, timeout:15000, maximumAge:60000});
      });
    }

    // Reorder into a natural travel-sharing flow while preserving original form fields and handlers.
    const submit = form.querySelector('[data-social-submit]');
    if (submit) {
      submit.textContent = "Share memory";
      submit.classList.add("bj-share-memory");
    }
    const helper = form.querySelector(".bj-upload-hint");
    if (helper) helper.textContent = "One video per post · maximum 10 seconds and 25 MB. Photos up to 10 MB each.";
  }

  const observer = new MutationObserver(() => {
    const form = $("#bjSocialForm");
    if (form && form !== activeForm) enhanceComposer();
    if (!form) activeForm = null;
  });
  observer.observe(document.documentElement, {childList:true, subtree:true});
  document.addEventListener("click", e => {
    if (e.target.closest("[data-social-new]")) setTimeout(enhanceComposer, 60);
  });
  document.addEventListener("change", e => {
    if (e.target.matches('#bjSocialForm input[name="photos"]')) enhanceComposer();
  });
})();
