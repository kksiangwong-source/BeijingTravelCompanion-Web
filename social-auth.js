/* Beijing Journey — Supabase member accounts + Instagram-style Memories.
   This file is loaded after app.js and the existing V2–V7 enhancements.
   Public client key only. Never place a Supabase secret/service-role key here. */
(() => {
  "use strict";

  const SUPABASE_URL = "https://wzlsnohrhljqxdnypjoj.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_EePcP6vOmA5EskFBl41ghQ_SzgauYUo";
  const REDIRECT_URL = "https://kksiangwong-source.github.io/BeijingTravelCompanion-Web/";
  const client = window.supabase?.createClient
    ? window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY)
    : null;

  const $ = (s, root = document) => root.querySelector(s);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  }[c]));
  const state = { session:null, profile:null, mode:"login", posts:[], busy:false, legacyJournal:null };
  const labels = {
    th: { memories:"ความทรงจำ", signIn:"เข้าสู่ระบบ", signUp:"สมัครสมาชิก", email:"อีเมล",
      password:"รหัสผ่าน", name:"ชื่อที่แสดง", username:"ชื่อผู้ใช้ (a-z, 0-9, _)",
      country:"ประเทศ (ไม่บังคับ)", login:"เข้าสู่ระบบ", register:"สร้างบัญชี",
      forgot:"ลืมรหัสผ่าน?", logout:"ออกจากระบบ", privateProfile:"โปรไฟล์ส่วนตัว",
      newPost:"สร้างโพสต์", caption:"เขียนแคปชัน...", place:"สถานที่", date:"วันที่",
      public:"Public — สมาชิกที่เข้าสู่ระบบดูได้", private:"Private — เห็นเฉพาะฉัน",
      publish:"โพสต์", noPosts:"ยังไม่มี Memories เริ่มบันทึกการเดินทางของคุณได้เลย",
      confirm:"สมัครสำเร็จ! กรุณาตรวจสอบอีเมลเพื่อยืนยันบัญชี ก่อนเข้าสู่ระบบ",
      local:"ความทรงจำในอุปกรณ์นี้", feed:"โพสต์จากสมาชิก", editProfile:"แก้ไขโปรไฟล์",
      save:"บันทึก", cancel:"ยกเลิก", error:"เกิดข้อผิดพลาด กรุณาลองอีกครั้ง",
      liked:"ถูกใจแล้ว", comments:"ความคิดเห็น", comment:"เขียนความคิดเห็น...",
      upload:"เลือกรูปภาพ (สูงสุด 10 MB/รูป)", profileSaved:"บันทึกโปรไฟล์แล้ว",
      resetSent:"ส่งลิงก์รีเซ็ตรหัสผ่านไปยังอีเมลแล้ว"
    },
    en: { memories:"Memories", signIn:"Sign in", signUp:"Create account", email:"Email",
      password:"Password", name:"Display name", username:"Username (a-z, 0-9, _)",
      country:"Country (optional)", login:"Sign in", register:"Create account",
      forgot:"Forgot password?", logout:"Log out", privateProfile:"Private profile",
      newPost:"New post", caption:"Write a caption...", place:"Location", date:"Date",
      public:"Public — visible to signed-in members", private:"Private — only me",
      publish:"Post", noPosts:"No memories yet. Share your first travel moment.",
      confirm:"Account created! Check your email to confirm before signing in.",
      local:"Memories on this device", feed:"Member feed", editProfile:"Edit profile",
      save:"Save", cancel:"Cancel", error:"Something went wrong. Please try again.",
      liked:"Liked", comments:"Comments", comment:"Write a comment...",
      upload:"Choose photos (up to 10 MB each)", profileSaved:"Profile saved",
      resetSent:"Password reset email sent"
    },
    zh: { memories:"旅行回忆", signIn:"登录", signUp:"注册", email:"电子邮件",
      password:"密码", name:"显示名称", username:"用户名 (a-z, 0-9, _)",
      country:"国家（选填）", login:"登录", register:"创建账户",
      forgot:"忘记密码？", logout:"退出登录", privateProfile:"私人资料",
      newPost:"发布动态", caption:"写下说明...", place:"地点", date:"日期",
      public:"公开 — 已登录会员可见", private:"私人 — 仅自己可见",
      publish:"发布", noPosts:"还没有回忆，分享第一段旅程吧。",
      confirm:"账户已创建！请先检查邮箱并确认账户。",
      local:"保存在此设备的回忆", feed:"会员动态", editProfile:"编辑资料",
      save:"保存", cancel:"取消", error:"发生错误，请重试。",
      liked:"已点赞", comments:"评论", comment:"写评论...",
      upload:"选择照片（每张最多 10 MB）", profileSaved:"资料已保存",
      resetSent:"密码重置邮件已发送"
    }
  };
  function lang() {
    try { const p=JSON.parse(localStorage.getItem("beijingJourneyPrefs")||"{}"); return p.lang||"th"; }
    catch { return "th"; }
  }
  const t = key => (labels[lang()] || labels.th)[key] || labels.th[key] || key;
  function toast(msg) { if (typeof window.toast==="function") window.toast(msg); else alert(msg); }
  function setBusy(v) { state.busy=v; document.querySelectorAll("[data-social-submit]").forEach(b=>b.disabled=v); }
  function authPanel() {
    const signup = state.mode==="signup";
    return `<section class="bj-social-auth card">
      <div class="bj-social-brand"><span class="bj-social-mark">BJ</span><div><b>Beijing Journey</b><small>${t("memories")} · Travel community</small></div></div>
      <div class="bj-social-tabs"><button type="button" data-social-mode="login" class="${!signup?"active":""}">${t("signIn")}</button><button type="button" data-social-mode="signup" class="${signup?"active":""}">${t("signUp")}</button></div>
      <form id="bjAuthForm">
        ${signup?`<label class="bj-field">${t("name")}<input name="display_name" required maxlength="60" autocomplete="name"></label>
        <label class="bj-field">${t("username")}<input name="username" required minlength="3" maxlength="30" pattern="[A-Za-z0-9_]{3,30}" autocomplete="username"></label>
        <label class="bj-field">${t("country")}<input name="country" maxlength="60" autocomplete="country-name"></label>`:""}
        <label class="bj-field">${t("email")}<input name="email" type="email" required autocomplete="email"></label>
        <label class="bj-field">${t("password")}<input name="password" type="password" required minlength="8" autocomplete="${signup?"new-password":"current-password"}"></label>
        <button class="bj-primary" type="submit" data-social-submit>${signup?t("register"):t("login")}</button>
      </form>
      ${!signup?`<button class="bj-text-btn" type="button" data-social-forgot>${t("forgot")}</button>`:""}
      <p class="bj-privacy-note">🔒 Email is private. Profiles are private by default. New posts are Private by default.</p>
      <div class="bj-local-link"><button type="button" data-social-local>${t("local")}</button></div>
    </section>`;
  }
  function profileHeader() {
    const p=state.profile||{};
    return `<section class="bj-profile card">
      <div class="bj-avatar">${p.avatar_path?`<img src="${esc(state.avatarUrl||"")}" alt="">`:"<span>BJ</span>"}</div>
      <div class="bj-profile-info"><b>${esc(p.display_name||"Traveler")}</b><small>@${esc(p.username||"member")}</small><small>${esc(p.country||"")}</small></div>
      <button type="button" class="bj-outline" data-social-edit-profile>${t("editProfile")}</button>
      <button type="button" class="bj-text-btn" data-social-logout>${t("logout")}</button>
      <button type="button" class="bj-danger-link" data-social-delete-account>ลบบัญชี</button>
    </section>`;
  }
  function feedMarkup() {
    const posts=state.posts;
    return `${profileHeader()}
      <div class="bj-feed-heading"><div><small>BEIJING JOURNEY COMMUNITY</small><h3>${t("feed")}</h3></div><button class="bj-primary bj-new-post" data-social-new>＋ ${t("newPost")}</button></div>
      <div class="bj-post-list">${posts.length?posts.map(postMarkup).join(""):`<div class="bj-empty">${t("noPosts")}</div>`}</div>
      <div class="bj-local-link"><button type="button" data-social-local>${t("local")}</button></div>`;
  }
  function postMarkup(p) {
    const media=p._media||[];
    return `<article class="bj-post" data-post-id="${esc(p.id)}">
      <div class="bj-post-head"><div class="bj-post-avatar">BJ</div><div><b>${esc(nameOf(p.user_id))}</b><small>${esc(p.location||"")}${p.post_date?" · "+esc(p.post_date):""}</small></div><span class="bj-visibility">${p.visibility==="public"?"PUBLIC":"PRIVATE"}</span></div>
      ${media.length?`<div class="bj-post-images ${media.length>1?"multi":""}">${media.map(m=>m.media_type==="video"?`<video class="bj-memory-video" src="${esc(m._url||"")}" controls playsinline preload="metadata"></video>`:`<img src="${esc(m._url||"")}" alt="Travel memory" loading="lazy">`).join("")}</div>`:""}
      <div class="bj-post-actions"><button type="button" data-social-like="${esc(p.id)}">${p._liked?"♥":"♡"} ${p._likes||0}</button><button type="button" data-social-comments="${esc(p.id)}">♡ ${t("comments")} (${p._commentCount||0})</button><button type="button" data-social-save="${esc(p.id)}">${p._saved?"▣":"▢"}</button>${p.user_id===state.session?.user?.id?`<button type="button" class="bj-danger-link" data-social-delete-post="${esc(p.id)}">ลบโพสต์</button>`:""}</div>
      ${p.caption?`<p class="bj-caption">${esc(p.caption)}</p>`:""}
      <div class="bj-comments" id="bj-comments-${esc(p.id)}"></div>
    </article>`;
  }
  function journalView() {
    if(!client) return `<div class="bj-empty">Supabase client could not load. Check your internet connection and refresh.</div>`;
    if(!state.session) return authPanel();
    return feedMarkup();
  }
  async function loadProfile() {
    const {data,error}=await client.from("profiles").select("*").eq("id",state.session.user.id).single();
    if(error) throw error;
    state.profile=data;
    state.avatarUrl=null;
    if(data.avatar_path) {
      const {data:signed}=await client.storage.from("avatars").createSignedUrl(data.avatar_path,3600);
      state.avatarUrl=signed?.signedUrl||null;
    }
  }
  const names={};
  async function loadNames(ids) {
    const want=[...new Set(ids)].filter(id=>id&&!names[id]);
    if(!want.length) return;
    const {data,error}=await client.from("profiles").select("id,display_name,username").in("id",want);
    if(error) { console.warn("names:",error.message); return; }
    (data||[]).forEach(p=>{const n=p.display_name||p.username; if(n) names[p.id]=n;});
  }
  function nameOf(id) {
    if(id===state.session?.user?.id && state.profile) return state.profile.display_name||state.profile.username||"Member";
    return names[id]||"Member";
  }
  async function loadFeed() {
    const {data,error}=await client.from("posts").select("id,user_id,caption,location,post_date,visibility,created_at,post_media(id,storage_path,media_type,sort_order)").order("created_at",{ascending:false}).limit(50);
    if(error) throw error;
    const ids=(data||[]).map(p=>p.id);
    const [likes,comments,saved]=await Promise.all([
      ids.length?client.from("post_likes").select("post_id,user_id").in("post_id",ids):Promise.resolve({data:[]}),
      ids.length?client.from("post_comments").select("post_id").in("post_id",ids):Promise.resolve({data:[]}),
      ids.length?client.from("saved_posts").select("post_id").eq("user_id",state.session.user.id).in("post_id",ids):Promise.resolve({data:[]})
    ]);
    if(likes.error||comments.error||saved.error) throw likes.error||comments.error||saved.error;
    await loadNames((data||[]).map(p=>p.user_id));
    state.posts=await Promise.all((data||[]).map(async p=>{
      const media=await Promise.all((p.post_media||[]).sort((a,b)=>a.sort_order-b.sort_order).map(async m=>{
        const {data:s}=await client.storage.from("memories").createSignedUrl(m.storage_path,3600);
        return {...m,_url:s?.signedUrl||""};
      }));
      return {...p,_media:media,_likes:(likes.data||[]).filter(x=>x.post_id===p.id).length,
        _liked:(likes.data||[]).some(x=>x.post_id===p.id&&x.user_id===state.session.user.id),
        _commentCount:(comments.data||[]).filter(x=>x.post_id===p.id).length,
        _saved:(saved.data||[]).some(x=>x.post_id===p.id)};
    }));
  }
  async function refresh() {
    if(!state.session) return;
    try { await loadProfile(); await loadFeed(); renderSocial(); }
    catch(e) { console.error("Beijing Journey social:",e); toast(t("error")); }
  }
  function isJournalActive() {
    return !!document.querySelector('.bottom-nav [data-tab="journal"].active');
  }
  function renderSocial() {
    const root=$("#view");
    if(root && isJournalActive()) root.innerHTML=journalView();
  }
  async function authSubmit(form) {
    const fd=new FormData(form), email=String(fd.get("email")||"").trim(), password=String(fd.get("password")||"");
    setBusy(true);
    try {
      if(state.mode==="signup") {
        const username=String(fd.get("username")||"").trim();
        const display_name=String(fd.get("display_name")||"").trim();
        const country=String(fd.get("country")||"").trim();
        const {data,error}=await client.auth.signUp({
          email,password,
          options:{emailRedirectTo:REDIRECT_URL,data:{username,display_name,country}}
        });
        if(error) throw error;
        if(data.session) { state.session=data.session; await refresh(); }
        else toast(t("confirm"));
      } else {
        const {data,error}=await client.auth.signInWithPassword({email,password});
        if(error) throw error;
        state.session=data.session; await refresh();
      }
    } catch(e) { console.error(e); toast(e.message||t("error")); }
    finally { setBusy(false); }
  }
  function openSocialModal(title,html,onSubmit) {
    const root=$("#modalRoot");
    root.innerHTML=`<div class="modal-backdrop" id="bjSocialBackdrop"><div class="modal bj-social-modal"><div class="modal-head"><h2>${esc(title)}</h2><button class="close" type="button" data-social-close>×</button></div>${html}</div></div>`;
    $("#bjSocialBackdrop").addEventListener("click",e=>{if(e.target.id==="bjSocialBackdrop")root.innerHTML="";});
    const form=$("#bjSocialForm");
    if(form) form.addEventListener("submit",async e=>{e.preventDefault();await onSubmit(form);});
  }
  function newPostModal() {
    openSocialModal(t("newPost"),`<form id="bjSocialForm">
      <label class="bj-field">${t("caption")}<textarea name="caption" maxlength="2200" rows="4"></textarea></label>
      <label class="bj-field">${t("place")}<input name="location" maxlength="160"></label>
      <label class="bj-field">${t("date")}<input name="post_date" type="date" value="${new Date().toISOString().slice(0,10)}"></label>
      <label class="bj-field">Visibility<select name="visibility"><option value="private">${t("private")}</option><option value="public">${t("public")}</option></select></label>
      <label class="bj-field">รูปภาพหรือวิดีโอ (ภาพไม่เกิน 10 MB/ไฟล์, วิดีโอไม่เกิน 10 วินาทีและ 25 MB)
        <input name="photos" type="file" accept="image/jpeg,image/png,image/webp,image/heic,video/mp4,video/quicktime,video/webm" multiple>
      </label>
      <p class="bj-upload-hint">เลือกวิดีโอได้ 1 ไฟล์ต่อโพสต์ รองรับ MP4, MOV, WebM</p>
      <button class="bj-primary" type="submit" data-social-submit>${t("publish")}</button>
    </form>`,createPost);
  }
  function getVideoDuration(file) {
    return new Promise((resolve,reject)=>{
      const url=URL.createObjectURL(file), video=document.createElement("video");
      video.preload="metadata";video.muted=true;video.playsInline=true;
      setTimeout(()=>resolve(1),6000);
      video.onloadedmetadata=()=>{const duration=video.duration;URL.revokeObjectURL(url);resolve(duration);};
      video.onerror=()=>{URL.revokeObjectURL(url);reject(new Error("อ่านข้อมูลวิดีโอไม่ได้ กรุณาใช้ MP4, MOV หรือ WebM"));};
      video.src=url;video.load();
    });
  }
  async function createPost(form) {
    const fd=new FormData(form), files=Array.from(form.photos.files||[]);
    const images=files.filter(f=>f.type.startsWith("image/"));
    const videos=files.filter(f=>f.type.startsWith("video/"));
    const allowedImages=["image/jpeg","image/png","image/webp","image/heic"];
    const allowedVideos=["video/mp4","video/quicktime","video/webm"];
    if(files.some(f=>!allowedImages.includes(f.type)&&!allowedVideos.includes(f.type))) { toast("รองรับเฉพาะ JPEG, PNG, WebP, HEIC, MP4, MOV และ WebM"); return; }
    if(images.some(f=>f.size>10*1024*1024)) { toast("รูปภาพต้องมีขนาดไม่เกิน 10 MB ต่อไฟล์"); return; }
    if(videos.length>1) { toast("เลือกวิดีโอได้ 1 ไฟล์ต่อโพสต์"); return; }
    if(videos.some(f=>f.size>50*1024*1024)) { toast("วิดีโอต้องมีขนาดไม่เกิน 50 MB"); return; }
    setBusy(true);
    let postId=null, uploadedPaths=[];
    try {
      for(const video of videos) {
        const duration=await getVideoDuration(video);
        if(!Number.isFinite(duration)||duration<=0||duration>60.5) throw new Error("วิดีโอต้องมีความยาวไม่เกิน 60 วินาที");
      }
      const {data:post,error}=await client.from("posts").insert({
        user_id:state.session.user.id,caption:String(fd.get("caption")||"").trim(),
        location:String(fd.get("location")||"").trim(),post_date:fd.get("post_date")||null,
        visibility:fd.get("visibility")==="public"?"public":"private"
      }).select().single();
      if(error) throw error;
      postId=post.id;
      const ordered=[...images,...videos];
      for(let i=0;i<ordered.length;i++) {
        const file=ordered[i], safe=file.name.replace(/[^a-zA-Z0-9._-]/g,"_").slice(-80)||"media";
        const path=`${state.session.user.id}/${postId}/${crypto.randomUUID()}-${safe}`;
        const {error:upErr}=await client.storage.from("memories").upload(path,file,{contentType:file.type,upsert:false});
        if(upErr) throw upErr;
        uploadedPaths.push(path);
        const {error:rowErr}=await client.from("post_media").insert({post_id:postId,storage_path:path,media_type:file.type.startsWith("video/")?"video":"image",sort_order:i});
        if(rowErr) throw rowErr;
      }
      $("#modalRoot").innerHTML="";
      await refresh(); toast(t("publish")+" ✓");
    } catch(e) {
      console.error(e);
      alert("โพสต์ไม่สำเร็จ: "+(e.message||e));
      if(uploadedPaths.length) await client.storage.from("memories").remove(uploadedPaths);
      if(postId) await client.from("posts").delete().eq("id",postId).eq("user_id",state.session.user.id);
      toast(e.message||t("error"));
    } finally { setBusy(false); }
  }
  async function deleteOwnPost(postId) {
    const post=state.posts.find(p=>p.id===postId);
    if(!post||post.user_id!==state.session.user.id) return;
    if(!confirm("ต้องการลบโพสต์นี้และไฟล์รูปภาพ/วิดีโอทั้งหมดใช่หรือไม่? การลบไม่สามารถย้อนกลับได้")) return;
    setBusy(true);
    try {
      const paths=(post._media||[]).map(m=>m.storage_path).filter(Boolean);
      if(paths.length) {
        const {error:storageError}=await client.storage.from("memories").remove(paths);
        if(storageError) throw storageError;
      }
      const {error}=await client.from("posts").delete().eq("id",postId).eq("user_id",state.session.user.id);
      if(error) throw error;
      await refresh(); toast("ลบโพสต์เรียบร้อยแล้ว");
    } catch(e) { console.error(e); toast("ลบโพสต์ไม่สำเร็จ: "+(e.message||"กรุณาลองอีกครั้ง")); }
    finally { setBusy(false); }
  }
  async function deleteAccount() {
    const first=confirm("คำเตือน: การลบบัญชีจะลบโปรไฟล์ โพสต์ ความคิดเห็น และไฟล์ Memories/Avatar ของบัญชีนี้อย่างถาวร ต้องการดำเนินการหรือไม่?");
    if(!first) return;
    const phrase=prompt('พิมพ์ DELETE เพื่อยืนยันการลบบัญชี');
    if(phrase!=="DELETE") { toast("ยกเลิกการลบบัญชี"); return; }
    setBusy(true);
    try {
      const {data,error}=await client.functions.invoke("delete-account",{body:{confirmation:"DELETE"}});
      if(error) throw error;
      if(!data?.success) throw new Error(data?.error||"ลบบัญชีไม่สำเร็จ");
      await client.auth.signOut({scope:"local"});
      state.session=null;state.profile=null;state.posts=[];state.avatarUrl=null;
      renderSocial();toast("ลบบัญชีเรียบร้อยแล้ว");
    } catch(e) { console.error(e); toast("ลบบัญชีไม่สำเร็จ: "+(e.message||"กรุณาตรวจสอบการติดตั้ง Edge Function")); }
    finally { setBusy(false); }
  }
  function editProfileModal() {
    const p=state.profile||{};
    openSocialModal(t("editProfile"),`<form id="bjSocialForm">
      <label class="bj-field">${t("name")}<input name="display_name" maxlength="60" required value="${esc(p.display_name)}"></label>
      <label class="bj-field">${t("username")}<input name="username" minlength="3" maxlength="30" pattern="[A-Za-z0-9_]{3,30}" required value="${esc(p.username)}"></label>
      <label class="bj-field">${t("country")}<input name="country" maxlength="60" value="${esc(p.country||"")}"></label>
      <label class="bj-field">Bio<textarea name="bio" maxlength="300">${esc(p.bio||"")}</textarea></label>
      <label class="bj-field">Avatar<input name="avatar" type="file" accept="image/jpeg,image/png,image/webp"></label>
      <label class="bj-check"><input type="checkbox" name="is_private" ${p.is_private?"checked":""}> ${t("privateProfile")}</label>
      <button class="bj-primary" type="submit" data-social-submit>${t("save")}</button>
    </form>`,saveProfile);
  }
  async function saveProfile(form) {
    setBusy(true);
    try {
      const fd=new FormData(form), file=form.avatar.files?.[0];
      const updates={display_name:String(fd.get("display_name")||"").trim(),username:String(fd.get("username")||"").trim(),
        country:String(fd.get("country")||"").trim(),bio:String(fd.get("bio")||"").trim(),is_private:form.is_private.checked};
      if(file) {
        if(file.size>5*1024*1024) throw new Error("Avatar must be 5 MB or smaller.");
        const path=`${state.session.user.id}/${crypto.randomUUID()}-${file.name.replace(/[^a-zA-Z0-9._-]/g,"_")}`;
        const {error}=await client.storage.from("avatars").upload(path,file,{contentType:file.type,upsert:false});
        if(error) throw error;
        updates.avatar_path=path;
      }
      const {error}=await client.from("profiles").update(updates).eq("id",state.session.user.id);
      if(error) throw error;
      $("#modalRoot").innerHTML=""; await refresh(); toast(t("profileSaved"));
    } catch(e) { console.error(e); toast(e.message||t("error")); }
    finally { setBusy(false); }
  }
  async function showComments(postId) {
    const slot=$(`#bj-comments-${CSS.escape(postId)}`);
    if(!slot) return;
    if(slot.dataset.loaded==="1") { slot.innerHTML=""; slot.dataset.loaded="0"; return; }
    const {data,error}=await client.from("post_comments").select("id,user_id,comment,created_at").eq("post_id",postId).order("created_at");
    if(error) { toast(error.message); return; }
    await loadNames((data||[]).map(c=>c.user_id));
    slot.dataset.loaded="1";
    slot.innerHTML=`<div class="bj-comment-list">${(data||[]).map(c=>`<p><b>${esc(nameOf(c.user_id))}</b> ${esc(c.comment)}</p>`).join("")}</div>
      <form class="bj-comment-form" data-social-comment-form="${esc(postId)}"><input name="comment" maxlength="2000" placeholder="${t("comment")}" required><button type="submit">➤</button></form>`;
  }
  document.addEventListener("submit",async e=>{
    if(e.target.id==="bjAuthForm") { e.preventDefault(); await authSubmit(e.target); }
    if(e.target.matches("[data-social-comment-form]")) {
      e.preventDefault(); const postId=e.target.dataset.socialCommentForm, value=e.target.comment.value.trim();
      if(!value) return;
      const {error}=await client.from("post_comments").insert({post_id:postId,user_id:state.session.user.id,comment:value});
      if(error) toast(error.message); else { const slot=$(`#bj-comments-${CSS.escape(postId)}`); if(slot)slot.dataset.loaded="0"; await showComments(postId); }
    }
  });
  document.addEventListener("click",async e=>{
    const b=e.target.closest("[data-social-mode],[data-social-forgot],[data-social-local],[data-social-logout],[data-social-new],[data-social-edit-profile],[data-social-like],[data-social-save],[data-social-comments],[data-social-close],[data-social-delete-post],[data-social-delete-account]");
    if(!b) return;
    if(b.dataset.socialMode) { state.mode=b.dataset.socialMode; renderSocial(); }
    else if(b.hasAttribute("data-social-forgot")) {
      const email=prompt("Enter your account email");
      if(email) { const {error}=await client.auth.resetPasswordForEmail(email,{redirectTo:REDIRECT_URL}); if(error)toast(error.message);else toast(t("resetSent")); }
    } else if(b.hasAttribute("data-social-local")) {
      if(state.legacyJournal) { $("#view").innerHTML=state.legacyJournal(); if(typeof window.loadJournal==="function")window.loadJournal(); }
    } else if(b.hasAttribute("data-social-logout")) {
      const {error}=await client.auth.signOut(); if(error)toast(error.message); else {state.session=null;state.profile=null;state.posts=[];renderSocial();}
    } else if(b.hasAttribute("data-social-new")) newPostModal();
    else if(b.hasAttribute("data-social-edit-profile")) editProfileModal();
    else if(b.dataset.socialLike) {
      const post=state.posts.find(p=>p.id===b.dataset.socialLike); if(!post)return;
      const result=post._liked
        ? await client.from("post_likes").delete().eq("post_id",post.id).eq("user_id",state.session.user.id)
        : await client.from("post_likes").insert({post_id:post.id,user_id:state.session.user.id});
      if(result.error)toast(result.error.message);else await refresh();
    } else if(b.dataset.socialSave) {
      const post=state.posts.find(p=>p.id===b.dataset.socialSave); if(!post)return;
      const result=post._saved
        ? await client.from("saved_posts").delete().eq("post_id",post.id).eq("user_id",state.session.user.id)
        : await client.from("saved_posts").insert({post_id:post.id,user_id:state.session.user.id});
      if(result.error)toast(result.error.message);else await refresh();
    } else if(b.dataset.socialComments) await showComments(b.dataset.socialComments);
    else if(b.dataset.socialDeletePost) await deleteOwnPost(b.dataset.socialDeletePost);
    else if(b.hasAttribute("data-social-delete-account")) await deleteAccount();
    else if(b.hasAttribute("data-social-close")) $("#modalRoot").innerHTML="";
  });
  // Keep the existing on-device journal available; it is not deleted or migrated.
  state.legacyJournal = typeof window.journal==="function" ? window.journal : null;
  window.journal = journalView;

  async function init() {
    if(!client) return;
    const {data}=await client.auth.getSession();
    state.session=data.session;
    client.auth.onAuthStateChange((_event,session)=> {
      state.session=session;
      if(isJournalActive()) {
        if(session) setTimeout(refresh,0);
        else renderSocial();
      }
    });
    if(state.session) await refresh();
  }
  init().catch(e=>console.error("Supabase init:",e));
})();
/* Tap a post photo to view it full screen */
document.addEventListener("click",e=>{
  const img=e.target.closest(".bj-post-images img");
  if(!img) return;
  const o=document.createElement("div");
  o.id="bjViewer";
  o.style.cssText="position:fixed;inset:0;z-index:100000;background:#000;display:flex;align-items:center;justify-content:center;touch-action:pinch-zoom";
  const big=document.createElement("img");
  big.src=img.src; big.alt=img.alt;
  big.style.cssText="max-width:100%;max-height:100%;object-fit:contain";
  const x=document.createElement("button");
  x.textContent="✕"; x.setAttribute("aria-label","Close");
  x.style.cssText="position:absolute;right:14px;top:calc(env(safe-area-inset-top,0px) + 14px);width:44px;height:44px;border-radius:50%;border:0;background:#fff;font-size:20px";
  o.append(big,x);
  o.onclick=ev=>{ if(ev.target!==big) o.remove(); };
  document.body.appendChild(o);
});
