"use strict";
// The Admin window of index.html: loaded by openAdmin() in core.js, whose names it uses.
  async function saveRentalCutoffFromAdmin(){
    const en = state.lang === "en";
    const input = byId("rentalCutoffInput");
    const status = byId("rentalCutoffStatus");
    const value = String(input?.value || "").trim();
    if(!validCutoffTime(value)){ if(status) status.textContent = en ? "Enter a time such as 18:00." : "กรอกเวลา เช่น 18:00"; return; }
    if(status) status.textContent = en ? "Saving…" : "กำลังบันทึก…";
    try{
      const response = await fetch(`${CONFIG.apiBase}/api/admin/site-content/booking-settings`, {
        method:"PUT",
        headers:{"Content-Type":"application/json",Authorization:`Bearer ${state.adminToken}`},
        body:JSON.stringify({content:{rentalCutoffTime:value}})
      });
      if(response.status === 401) throw new Error("unauthorized");
      if(!response.ok) throw new Error(`HTTP ${response.status}`);
      applyRentalCutoffTime(value);
      render();
      renderAdmin();
      toast(en ? `Same-day cutoff saved: ${value}` : `บันทึกเวลาตัดรอบแล้ว: ${value} น.`);
    }catch(error){
      if(error.message === "unauthorized"){ forgetAdminSession(); closeAdmin(); openAdminLogin(); }
      else if(status) status.textContent = error.message;
    }
  }
  function adminRentalCutoffHtml(){
    const en = state.lang === "en";
    return `<div class="card" style="margin-bottom:14px"><h3>${en ? "Same-day cutoff" : "เวลาตัดรอบเช่าวันเดียวกัน"}</h3>
      <p class="hint">${en ? "After this time (Bangkok), today can no longer be chosen in the calendar; rentals start tomorrow at the earliest. Applies to every visitor once saved." : "หลังเวลานี้ (เวลาไทย) จะเลือกวันนี้ในปฏิทินไม่ได้ เริ่มเช่าได้วันถัดไปเป็นต้นไป บันทึกแล้วมีผลกับลูกค้าทุกคน"}</p>
      <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-top:10px">
        <input class="input" type="time" id="rentalCutoffInput" value="${esc(rentalCutoffTime)}" step="300" style="max-width:160px">
        <button class="btn primary" type="button" id="saveRentalCutoff">${en ? "Save cutoff time" : "บันทึกเวลาตัดรอบ"}</button>
        <span class="hint" id="rentalCutoffStatus">${esc(en ? `In use now: ${rentalCutoffTime}` : `ใช้อยู่ตอนนี้: ${rentalCutoffTime} น.`)}</span>
      </div>
    </div>`;
  }
  function keepAdminSession(result, remember){
    state.adminToken = String(result?.token || "");
    globalThis.AJAppearance?.configure(CONFIG.apiBase, state.adminToken);
    try{
      if(remember && result?.remembered && /^remember\./.test(state.adminToken)){
        localStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify({token:state.adminToken, expiresAt:Number(result.expiresAt) || 0}));
      }else{
        localStorage.removeItem(ADMIN_SESSION_KEY);
      }
    }catch{}
  }
  function forgetAdminSession(){
    state.adminToken = "";
    globalThis.AJAppearance?.configure(CONFIG.apiBase);
    try{ localStorage.removeItem(ADMIN_SESSION_KEY); }catch{}
  }
  function emptyQueueRule(){ return {closed:false,startAt:"",endAt:""}; }
  function pricingDraftKey(input){
    if(input.id === "pricingBundle") return "bundle";
    if(input.dataset.price) return `price:${input.dataset.price}`;
    if(input.dataset.tierNormal !== undefined) return `normal:${input.dataset.tierNormal}`;
    if(input.dataset.tierNoid !== undefined) return `noid:${input.dataset.tierNoid}`;
    return "";
  }
  function readPricingDraft(){
    const draft = {};
    $$(PRICING_DRAFT_FIELDS).forEach(input => { const key = pricingDraftKey(input); if(key) draft[key] = input.value; });
    return draft;
  }
  function restorePricingDraft(draft){
    if(!draft) return;
    $$(PRICING_DRAFT_FIELDS).forEach(input => { const key = pricingDraftKey(input); if(key && Object.prototype.hasOwnProperty.call(draft, key)) input.value = draft[key]; });
  }
  /** Add the Inventory models a refused save named; returns how many were new. */
  function addMissingPricingModels(result){
    const prices = Array.isArray(result?.delivery?.data?.modelPrices) ? result.delivery.data.modelPrices : [];
    const listed = pricingForAdmin().devices;
    let added = 0;
    prices.forEach(model => {
      const name = String(model?.name || "").trim();
      if(!name || listed.some(device => pricingKey(device.name) === pricingKey(name))) return;
      const deposit = Number(model.securityDeposit) > 0 ? Number(model.securityDeposit) : 2000;
      const id = `inv_${pricingKey(name)}`.slice(0, 80) || `inv_${Date.now()}`;
      pricingInventoryModels.push({id, name, dailyRate:Number(model.dailyRate) || 0, weeklyRate:Number(model.weeklyRate) || 0, securityDeposit:deposit, noIdentityDeposit:deposit >= 4000 ? 15000 : 10000});
      listed.push({name});
      added += 1;
    });
    return added;
  }
  function adminWisePaymentHtml(){
    const en = state.lang === "en";
    // Never show (and let the owner save) a guess: wait for the Bot's value.
    if(!wisePolicyLoaded) void loadWisePaymentPolicy().then(() => { if(wisePolicyLoaded && byId("saveWisePayment")) renderAdmin(); });
    const waiting = !wisePolicyLoaded;
    return `<div class="card"><h3>Wise payments (English site)</h3>
      <p class="hint">${en ? "Wise is offered to foreign renters on the English booking page. Untick a box to close Wise on those days again; the booking page, the payment-method page and the LINE card follow this setting." : "Wise แสดงให้ลูกค้าต่างชาติในหน้าจองภาษาอังกฤษ เอาติ๊กออกเพื่อปิด Wise ในวันนั้นอีกครั้ง หน้าจอง หน้าเปลี่ยนวิธีชำระ และการ์ด LINE จะเปลี่ยนตาม"}</p>
      <label class="option-row"><input type="checkbox" id="wiseOpenWeekends" ${wisePaymentPolicy.weekends ? "checked" : ""}><div><b>Allow Wise on weekends (Sat–Sun)</b><div class="hint">${en ? "" : "เปิดให้ชำระผ่าน Wise วันเสาร์-อาทิตย์"}</div></div></label>
      <label class="option-row"><input type="checkbox" id="wiseOpenHolidays" ${wisePaymentPolicy.holidays ? "checked" : ""}><div><b>Allow Wise on Thai bank holidays</b><div class="hint">${en ? "" : "เปิดให้ชำระผ่าน Wise วันหยุดธนาคารไทย"}</div></div></label>
      <button class="btn primary" type="button" id="saveWisePayment" ${waiting ? "disabled" : ""}>${en ? "Save Wise setting" : "บันทึกการตั้งค่า Wise"}</button>
      <p class="hint" id="wisePaymentAdminStatus">${waiting ? (en ? "Loading the current setting…" : "กำลังโหลดค่าปัจจุบัน…") : ""}</p>
    </div>`;
  }
  async function saveWisePaymentFromAdmin(){
    const en = state.lang === "en";
    const content = {weekends: !!byId("wiseOpenWeekends")?.checked, holidays: !!byId("wiseOpenHolidays")?.checked};
    const status = byId("wisePaymentAdminStatus");
    if(!wisePolicyLoaded){ if(status) status.textContent = en ? "Loading the current setting…" : "กำลังโหลดค่าปัจจุบัน…"; return; }
    if(status) status.textContent = en ? "Saving…" : "กำลังบันทึก…";
    try{
      const response = await fetch(`${CONFIG.apiBase}/api/admin/site-content/wise-payment`, {
        method:"PUT",
        headers:{"Content-Type":"application/json",Authorization:`Bearer ${state.adminToken}`},
        body:JSON.stringify({content})
      });
      if(response.status === 401) throw new Error("unauthorized");
      if(!response.ok) throw new Error(`HTTP ${response.status}`);
      wisePaymentPolicy = normalizeWisePolicy(content);
      renderAdmin();
      toast(en ? "Wise setting saved" : "บันทึกการตั้งค่า Wise แล้ว");
    }catch(error){
      if(error.message === "unauthorized"){ forgetAdminSession(); closeAdmin(); openAdminLogin(); }
      else if(status) status.textContent = error.message;
    }
  }
  function adminAboutHtml(){
    const en = state.lang === "en";
    const field = (lang, key, label, value, rows = 3) => `<div class="field"><label class="label">${esc(label)} (${lang.toUpperCase()})</label><textarea class="input" rows="${rows}" data-about-field="${lang}:${key}">${esc(value)}</textarea></div>`;
    const copyFor = lang => aboutOverrides[lang] || {
      lead: INFO_COPY[lang].aboutLead,
      purpose: INFO_COPY[lang].aboutPurpose,
      howTitle: INFO_COPY[lang].aboutHowTitle,
      how: INFO_COPY[lang].aboutHow,
      truth: INFO_COPY[lang].aboutTruth,
      since: INFO_COPY[lang].aboutSince,
      contactTitle: INFO_COPY[lang].aboutContactTitle
    };
    const block = lang => {
      const copy = copyFor(lang);
      return `<div class="card" style="margin:0 0 12px"><h3>${lang === "th" ? "ภาษาไทย" : "English"}</h3>
        ${field(lang, "lead", en ? "Intro" : "ย่อหน้าแรก", copy.lead)}
        ${field(lang, "since", en ? "Serving since" : "วันที่เปิดให้บริการ", copy.since || INFO_COPY[lang].aboutSince, 1)}
        ${field(lang, "purpose", en ? "Why AJ exists" : "เหตุผลของบริการ", copy.purpose)}
        ${field(lang, "howTitle", en ? "Steps heading" : "หัวข้อขั้นตอน", copy.howTitle, 1)}
        ${field(lang, "how", en ? "Steps, one per line" : "ขั้นตอน บรรทัดละข้อ", (copy.how || []).join("\n"), 6)}
        ${field(lang, "truth", en ? "Service model" : "รูปแบบการให้บริการ", copy.truth, 4)}
        ${field(lang, "contactTitle", en ? "Contact heading" : "หัวข้อติดต่อ", copy.contactTitle, 1)}
      </div>`;
    };
    return `<div class="card"><h3>${en ? "About page" : "หน้าเกี่ยวกับเรา"}</h3>
      <p class="hint">${en ? "Saved on AJ's server, so every device and browser shows the same text. Phone, LINE and email in the contact block are fixed links and are not edited here." : "บันทึกบนเซิร์ฟเวอร์ของร้าน ทุกเครื่องและทุกเบราว์เซอร์จะเห็นข้อความเดียวกัน ส่วนเบอร์โทร LINE และอีเมลในกล่องติดต่อเป็นลิงก์ตายตัว ไม่ได้แก้ที่นี่"}</p>
      ${block("th")}
      ${block("en")}
      <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn primary" type="button" id="saveAboutContent">${en ? "Save" : "บันทึก"}</button><button class="btn" type="button" id="resetAboutContent">${en ? "Restore the default text" : "คืนค่าข้อความเดิม"}</button></div>
      <p class="hint" id="aboutAdminStatus"></p>
    </div>`;
  }
  function readAboutContentFromAdmin(){
    const content = {th:{}, en:{}};
    $$("[data-about-field]").forEach(input => {
      const [lang, key] = input.dataset.aboutField.split(":");
      content[lang][key] = key === "how"
        ? input.value.split(/\n+/).map(item => item.trim()).filter(Boolean)
        : input.value.trim();
    });
    return content;
  }
  async function saveAboutContentFromAdmin(content){
    const status = byId("aboutAdminStatus");
    const en = state.lang === "en";
    if(status) status.textContent = en ? "Saving…" : "กำลังบันทึก…";
    try{
      const response = await fetch(`${CONFIG.apiBase}/api/admin/site-content/about`, {
        method:"PUT",
        headers:{"Content-Type":"application/json",Authorization:`Bearer ${state.adminToken}`},
        body:JSON.stringify({content})
      });
      if(response.status === 401) throw new Error("unauthorized");
      if(!response.ok) throw new Error(`HTTP ${response.status}`);
      const result = await response.json();
      aboutOverrides.th = result?.content?.th || null;
      aboutOverrides.en = result?.content?.en || null;
      renderAdmin();
      if(activeInfoPage === "about") renderInfoModal();
      toast(en ? "About page saved" : "บันทึกหน้าเกี่ยวกับเราแล้ว");
    }catch(error){
      if(error.message === "unauthorized"){ forgetAdminSession(); closeAdmin(); openAdminLogin(); }
      else if(status) status.textContent = error.message;
    }
  }
  function richTextFormatHint(en){
    return en
      ? `One line per block: <code>## </code>heading, <code>### </code>sub-heading, <code>- </code>bullet, <code>1. </code>numbered item, anything else is a paragraph. <code>**bold**</code> and <code>[label](https://link)</code> work inside a line.`
      : `พิมพ์บรรทัดละ 1 ย่อหน้า: <code>## </code>หัวข้อ, <code>### </code>หัวข้อย่อย, <code>- </code>ข้อย่อยแบบจุด, <code>1. </code>ข้อย่อยแบบตัวเลข บรรทัดอื่นเป็นย่อหน้าปกติ ใช้ <code>**ตัวหนา**</code> และ <code>[ข้อความ](https://ลิงก์)</code> ในบรรทัดได้`;
  }
  function adminPrivacyHtml(){
    const en = state.lang === "en";
    const box = lang => `<div class="field"><label class="label">${lang === "th" ? "ภาษาไทย" : "English"}</label><textarea class="input" rows="18" data-privacy-field="${lang}">${esc(privacyText(lang))}</textarea></div>`;
    return `<div class="card"><h3>${en ? "Privacy Policy" : "นโยบายความเป็นส่วนตัว"}</h3>
      <p class="hint">${richTextFormatHint(en)} ${en ? "A line reading <code>[contact]</code> shows the phone, LINE and email links." : "บรรทัดที่พิมพ์ว่า <code>[contact]</code> จะแสดงเบอร์โทร LINE และอีเมลแบบกดได้"}</p>
      ${box("th")}${box("en")}
      <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn primary" type="button" id="savePrivacyContent">${en ? "Save" : "บันทึก"}</button><button class="btn" type="button" id="resetPrivacyContent">${en ? "Restore the default text" : "คืนค่าข้อความเดิม"}</button></div>
      <p class="hint" id="privacyAdminStatus"></p>
    </div>`;
  }
  function readPrivacyFromAdmin(){
    const content = {};
    $$("[data-privacy-field]").forEach(input => { content[input.dataset.privacyField] = input.value.trim(); });
    return content;
  }
  async function savePrivacyContentFromAdmin(content){
    const en = state.lang === "en";
    const status = byId("privacyAdminStatus");
    if(content && (!content.th || !content.en)){ if(status) status.textContent = en ? "Both languages need text." : "ต้องมีข้อความทั้งภาษาไทยและอังกฤษ"; return; }
    if(status) status.textContent = en ? "Saving…" : "กำลังบันทึก…";
    try{
      const response = await fetch(`${CONFIG.apiBase}/api/admin/site-content/privacy`, {
        method:"PUT",
        headers:{"Content-Type":"application/json",Authorization:`Bearer ${state.adminToken}`},
        body:JSON.stringify({content})
      });
      if(response.status === 401) throw new Error("unauthorized");
      if(!response.ok) throw new Error(`HTTP ${response.status}`);
      privacyOverrides.th = content?.th || null;
      privacyOverrides.en = content?.en || null;
      renderAdmin();
      if(activeInfoPage === "privacy") renderInfoModal();
      toast(en ? "Privacy Policy saved" : "บันทึกนโยบายความเป็นส่วนตัวแล้ว");
    }catch(error){
      if(error.message === "unauthorized"){ forgetAdminSession(); closeAdmin(); openAdminLogin(); }
      else if(status) status.textContent = error.message;
    }
  }
  async function loadAdminTerms(useDefault=false){
    const en = state.lang === "en";
    adminTerms.loading = true;
    adminTerms.status = en ? "Loading…" : "กำลังโหลด…";
    renderAdmin();
    try{
      const response = await fetch(`${CONFIG.apiBase}/api/rental-terms?${useDefault ? "default=1&" : ""}_ts=${Date.now()}`, {cache:"no-store"});
      if(!response.ok) throw new Error(`HTTP ${response.status}`);
      const result = await response.json();
      adminTerms.th = result.th.text;
      adminTerms.en = result.en.text;
      if(!useDefault) adminTerms.version = result.version;
      adminTerms.loaded = true;
      syncAdminTermsFields();
      adminTerms.status = useDefault
        ? (en ? `The original text (version ${result.version}) is loaded below. It is not live until you publish it.` : `โหลดข้อความต้นฉบับ (เวอร์ชัน ${result.version}) ลงช่องด้านล่างแล้ว ยังไม่มีผลจนกว่าจะกดเผยแพร่`)
        : "";
    }catch(error){
      adminTerms.status = en ? `Could not load the terms: ${error.message}` : `โหลดเงื่อนไขไม่สำเร็จ: ${error.message}`;
    }finally{
      adminTerms.loading = false;
      renderAdmin();
    }
  }
  // renderAdmin reads the fields back, so loaded text is written into them first.
  function syncAdminTermsFields(){
    $$("[data-terms-field]").forEach(input => { input.value = adminTerms[input.dataset.termsField]; });
  }
  function adminTermsHtml(){
    const en = state.lang === "en";
    if(!adminTerms.loaded) return `<div class="card"><h3>${en ? "Terms & Conditions" : "ข้อกำหนดและเงื่อนไข"}</h3><p class="hint">${esc(adminTerms.status || (en ? "Loading…" : "กำลังโหลด…"))}</p></div>`;
    const box = lang => `<div class="field"><label class="label">${lang === "th" ? "ภาษาไทย" : "English"}</label><textarea class="input" rows="22" data-terms-field="${lang}">${esc(adminTerms[lang])}</textarea></div>`;
    const preview = lang => esc(`${CONFIG.apiBase}/rental-terms/?lang=${lang}`);
    return `<div class="card"><h3>${en ? "Terms & Conditions (Rental Terms)" : "ข้อกำหนดและเงื่อนไข (เงื่อนไขการเช่า)"}</h3>
      <p class="hint"><b>${en ? "Version in force" : "เวอร์ชันที่ใช้อยู่"}: ${esc(adminTerms.version)}</b> · <a href="${preview("th")}" target="_blank" rel="noopener">${en ? "View Thai" : "ดูหน้าภาษาไทย"}</a> · <a href="${preview("en")}" target="_blank" rel="noopener">${en ? "View English" : "ดูหน้าภาษาอังกฤษ"}</a></p>
      <p class="hint">${en
        ? "Publishing creates a new version and applies it everywhere at once: the terms customers accept when booking, the LINE contract form, and the contract and rental order PDFs. Rentals already accepted keep the version they accepted, and their PDFs keep printing it."
        : "กดเผยแพร่แล้วจะเป็นเวอร์ชันใหม่ และใช้ทุกที่พร้อมกัน: เงื่อนไขที่ลูกค้ากดยอมรับตอนทำรายการเช่า ฟอร์มทำสัญญาใน LINE และ PDF สัญญากับใบสั่งเช่า ส่วนรายการที่ลูกค้ายอมรับไปแล้วยังใช้เวอร์ชันเดิมที่ยอมรับไว้ และ PDF ของรายการนั้นก็ยังพิมพ์เวอร์ชันเดิม"}</p>
      <p class="hint">${richTextFormatHint(en)}</p>
      ${box("th")}${box("en")}
      <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn primary" type="button" id="publishRentalTerms" ${adminTerms.loading ? "disabled" : ""}>${en ? "Publish new version" : "เผยแพร่เวอร์ชันใหม่"}</button><button class="btn" type="button" id="loadDefaultRentalTerms" ${adminTerms.loading ? "disabled" : ""}>${en ? "Load the original text" : "โหลดข้อความต้นฉบับ"}</button></div>
      <p class="hint" id="termsAdminStatus">${esc(adminTerms.status)}</p>
    </div>`;
  }
  async function publishRentalTermsFromAdmin(){
    const en = state.lang === "en";
    $$("[data-terms-field]").forEach(input => { adminTerms[input.dataset.termsField] = input.value; });
    if(!adminTerms.th.trim() || !adminTerms.en.trim()){
      adminTerms.status = en ? "Both languages need text." : "ต้องมีข้อความทั้งภาษาไทยและอังกฤษ";
      renderAdmin();
      return;
    }
    const ok = confirm(en
      ? "Publish these Rental Terms as a new version? Every booking and contract from now on uses them."
      : "เผยแพร่เงื่อนไขการเช่านี้เป็นเวอร์ชันใหม่? การจองและสัญญาทุกรายการหลังจากนี้จะใช้เวอร์ชันนี้");
    if(!ok) return;
    adminTerms.loading = true;
    adminTerms.status = en ? "Publishing…" : "กำลังเผยแพร่…";
    renderAdmin();
    try{
      const response = await fetch(`${CONFIG.apiBase}/api/admin/rental-terms`, {
        method:"PUT",
        headers:{"Content-Type":"application/json",Authorization:`Bearer ${state.adminToken}`},
        body:JSON.stringify({th:adminTerms.th, en:adminTerms.en})
      });
      if(response.status === 401) throw new Error("unauthorized");
      const result = await response.json().catch(() => ({}));
      if(!response.ok){
        const reasons = {
          rental_terms_empty: en ? "Both languages need text." : "ต้องมีข้อความทั้งภาษาไทยและอังกฤษ",
          rental_terms_needs_heading: en ? "Each language needs at least one heading line starting with ## ." : "แต่ละภาษาต้องมีหัวข้ออย่างน้อย 1 บรรทัดที่ขึ้นต้นด้วย ## ",
          rental_terms_too_long: en ? "The text is too long (30,000 characters per language)." : "ข้อความยาวเกินไป (สูงสุด 30,000 ตัวอักษรต่อภาษา)"
        };
        throw new Error(reasons[result.error] || result.error || `HTTP ${response.status}`);
      }
      adminTerms.version = result.version;
      adminTerms.th = result.th.text;
      adminTerms.en = result.en.text;
      syncAdminTermsFields();
      RENTAL_TERMS_VERSION = result.version;
      adminTerms.status = en ? `Published version ${result.version}.` : `เผยแพร่เวอร์ชัน ${result.version} แล้ว`;
      toast(adminTerms.status);
    }catch(error){
      if(error.message === "unauthorized"){ forgetAdminSession(); closeAdmin(); openAdminLogin(); return; }
      adminTerms.status = error.message;
    }finally{
      adminTerms.loading = false;
      renderAdmin();
    }
  }
  // "คิวเช่าของฉัน / My rental": the renter's own page, opened by link with
  // nothing to type — the same link the confirmation email carries. The LINE
  // menu's page is separate and still asks the customer to identify themselves.
  function adminMyRentalLinksHtml(rental){
    if(!rental?.myRentalUrlTh && !rental?.myRentalUrlEn) return "";
    const en = state.lang === "en";
    const open = (url, label) => url ? `<a class="btn" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a>` : "";
    const copy = (lang, label) => (lang === "en" ? rental.myRentalUrlEn : rental.myRentalUrlTh) ? `<button class="btn" type="button" data-copy-my-rental="${lang}">${icon("link")} ${esc(label)}</button>` : "";
    return `<div class="my-rental" style="margin-top:12px">
        <div class="my-rental-row"><span>คิวเช่าของฉัน / My rental</span><b>${esc(en ? "Opens with no sign-in" : "เปิดได้เลย ไม่ต้องกรอกข้อมูล")}</b></div>
        <p class="hint" style="margin:6px 0 10px">${esc(en ? "The same link is in the confirmation email. Send it only to this renter: anyone with it can see this rental." : "ลิงก์เดียวกับในอีเมลยืนยัน ส่งให้เฉพาะลูกค้ารายนี้ เพราะใครมีลิงก์ก็เปิดดูรายการนี้ได้")}</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap">${open(rental.myRentalUrlTh, "คิวเช่าของฉัน (ไทย)")}${open(rental.myRentalUrlEn, "My rental (English)")}${copy("th", en ? "Copy Thai link" : "คัดลอกลิงก์ไทย")}${copy("en", en ? "Copy English link" : "คัดลอกลิงก์อังกฤษ")}</div>
      </div>`;
  }
  async function copyAdminMyRentalLink(lang){
    const rental = adminRental.rental;
    const value = lang === "en" ? rental?.myRentalUrlEn : rental?.myRentalUrlTh;
    if(!value) return;
    try{
      await navigator.clipboard.writeText(value);
    }catch(error){
      const input = document.createElement("textarea");
      input.value = value;
      input.setAttribute("readonly", "");
      input.style.position = "fixed";
      input.style.opacity = "0";
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      input.remove();
    }
    toast(state.lang === "en" ? "Link copied" : "คัดลอกลิงก์แล้ว");
  }
  function adminRentalsHtml(){
    const en = state.lang === "en";
    const rental = adminRental.rental;
    const row = (label, value) => `<div class="my-rental-row"><span>${esc(label)}</span><b>${esc(value || "-")}</b></div>`;
    const agreement = rental
      ? (rental.contractId || rental.masterAgreementId
        ? (rental.contractId || rental.masterAgreementId)
        : rental.noContract ? (en ? "Not required (no identity verification selected)" : "ไม่ต้องทำข้อตกลงหลัก (ลูกค้าเลือกไม่ยืนยันตัวตน)")
        : rental.agreementWaiting ? (en ? "Signed, not made yet: sending again makes it" : "เซ็นแล้วแต่ยังไม่ได้สร้าง: กดส่งอีกครั้งจะสร้างให้")
        : (en ? "None" : "ไม่มี"))
      : "";
    const emailStatus = rental
      ? (rental.emailStatus === "sent" ? (en ? `Sent to ${rental.emailSentTo}` : `ส่งแล้วถึง ${rental.emailSentTo}`)
        : rental.emailStatus ? (en ? `Not sent (${rental.emailStatus})` : `ส่งไม่สำเร็จ (${rental.emailStatus})`)
        : (en ? "No record" : "ไม่มีบันทึก"))
      : "";
    return `<div class="card"><h3>${en ? "Rentals: send the confirmation again" : "รายการเช่า: ส่งอีเมลยืนยันอีกครั้ง"}</h3>
      <p class="hint">${en ? "Find a rental by its Rental ID. If the renter did not get the confirmation email, send it again; a signed agreement that was not made yet is made first and attached as a PDF." : "ค้นหาด้วยรหัสการเช่า ถ้าลูกค้าไม่ได้รับอีเมลยืนยัน กดส่งอีกครั้งได้ ถ้าลูกค้าเซ็นแล้วแต่ยังไม่มีสัญญา ระบบจะสร้างสัญญาก่อนแล้วแนบ PDF ไปด้วย"}</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:flex-end"><div class="field" style="flex:1;min-width:220px"><label class="label" for="adminRentalCode">${en ? "Rental ID" : "รหัสการเช่า"}</label><input class="input" id="adminRentalCode" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="AJ-20260926-R0001" value="${esc(adminRental.code)}"></div><button class="btn primary" type="button" id="adminRentalFind" ${adminRental.busy ? "disabled" : ""}>${en ? "Find" : "ค้นหา"}</button></div>
      ${rental ? `${myRentalDetailsHtml(rental)}
      <div class="my-rental">${row(en ? "Customer email" : "อีเมลลูกค้า", rental.email)}${row(en ? "Rental agreement" : "สัญญาเช่า", agreement)}${row(en ? "Confirmation email" : "อีเมลยืนยัน", emailStatus)}</div>
      ${adminMyRentalLinksHtml(rental)}
      <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:flex-end;margin-top:12px"><div class="field" style="flex:1;min-width:220px"><label class="label" for="adminRentalEmail">${en ? "Send to" : "ส่งถึงอีเมล"}</label><input class="input" id="adminRentalEmail" type="email" value="${esc(rental.email)}"></div><button class="btn primary" type="button" id="adminRentalResend" ${adminRental.busy ? "disabled" : ""}>${en ? "Send confirmation email again" : "ส่งอีเมลยืนยันอีกครั้ง"}</button></div>` : ""}
      ${adminRental.message ? `<p class="${adminRental.tone === "error" ? "field-error" : "hint"}" style="margin-top:10px">${esc(adminRental.message)}</p>` : ""}
    </div>`;
  }
  async function adminRentalRequest(path, options = {}){
    const response = await fetch(`${CONFIG.apiBase}${path}`, {cache:"no-store", ...options, headers:{"Content-Type":"application/json", Authorization:`Bearer ${state.adminToken}`}});
    if(response.status === 401){ forgetAdminSession(); closeAdmin(); openAdminLogin(); throw new Error("unauthorized"); }
    const result = await response.json().catch(() => ({}));
    if(!response.ok) throw new Error(result.error || `HTTP ${response.status}`);
    return result;
  }
  async function findAdminRental(){
    const en = state.lang === "en";
    adminRental.code = String(byId("adminRentalCode")?.value || "").trim().toUpperCase();
    Object.assign(adminRental, {rental:null, message:en ? "Searching…" : "กำลังค้นหา…", tone:"", busy:true});
    renderAdmin();
    try{
      const result = await adminRentalRequest(`/api/admin/rentals/${encodeURIComponent(adminRental.code)}`);
      Object.assign(adminRental, {rental:result.rental, message:"", tone:""});
    }catch(error){
      if(error.message === "unauthorized") return;
      Object.assign(adminRental, {message:error.message === "not_found" ? (en ? "No rental with this Rental ID." : "ไม่พบรายการเช่านี้") : error.message, tone:"error"});
    }finally{
      adminRental.busy = false;
      if(state.adminToken) renderAdmin();
    }
  }
  async function resendAdminRentalConfirmation(){
    const en = state.lang === "en";
    const email = String(byId("adminRentalEmail")?.value || "").trim();
    Object.assign(adminRental, {message:en ? "Sending…" : "กำลังส่ง…", tone:"", busy:true});
    renderAdmin();
    try{
      const result = await adminRentalRequest(`/api/admin/rentals/${encodeURIComponent(adminRental.code)}/resend-confirmation`, {method:"POST", body:JSON.stringify({email})});
      adminRental.rental = result.rental;
      const parts = [
        result.sent ? (en ? `Email sent to ${result.to}.` : `ส่งอีเมลถึง ${result.to} แล้ว`) : (en ? `Email not sent: ${result.error}` : `ส่งอีเมลไม่สำเร็จ: ${result.error}`),
        result.agreementCreated ? (en ? "The rental agreement was made." : "สร้างสัญญาเช่าแล้ว") : "",
        result.agreementProblem ? (en ? `The agreement could not be made: ${result.agreementProblem}` : `สร้างสัญญาไม่สำเร็จ: ${result.agreementProblem}`) : "",
        result.sent ? (result.attached ? (en ? "The agreement PDF is attached." : "แนบ PDF สัญญาไปด้วยแล้ว") : (en ? "No agreement PDF was attached." : "ไม่ได้แนบ PDF สัญญา")) : ""
      ].filter(Boolean);
      Object.assign(adminRental, {message:parts.join(" "), tone:result.sent && !result.agreementProblem ? "" : "error"});
      if(result.sent) toast(en ? "Confirmation email sent" : "ส่งอีเมลยืนยันแล้ว");
    }catch(error){
      if(error.message === "unauthorized") return;
      Object.assign(adminRental, {message:error.message === "invalid_email" ? (en ? "Check the email address." : "ตรวจสอบอีเมลอีกครั้ง") : error.message, tone:"error"});
    }finally{
      adminRental.busy = false;
      if(state.adminToken) renderAdmin();
    }
  }
  function adminAnnouncementHtml(){
    const en = state.lang === "en";
    const content = announcementContent();
    const box = (lang, label) => `<div class="field"><label class="label">${esc(label)}</label><textarea class="input" rows="12" data-announcement-field="${lang}">${esc(content[lang])}</textarea></div>`;
    return `<div class="card"><h3>${en ? "Site announcement" : "ประกาศหน้าเว็บ"}</h3>
      <p class="hint">${en ? "Shown as a pop-up on every visit, before anything else, in Thai (left) and English (right). The first line is the heading. " : "ขึ้นเป็นหน้าต่างทุกครั้งที่เข้าเว็บ ก่อนหน้าอื่น ภาษาไทยซ้าย อังกฤษขวา บรรทัดแรกคือหัวข้อ "}${richTextFormatHint(en)}</p>
      <label class="option-row"><input type="checkbox" id="announcementEnabled" ${content.enabled ? "checked" : ""}><div><b>${en ? "Show the announcement" : "เปิดแสดงประกาศ"}</b><div class="hint">${en ? "Untick to stop showing it; the text is kept." : "เอาติ๊กออกเพื่อปิดประกาศ ข้อความยังเก็บไว้"}</div></div></label>
      <div class="grid2" style="margin-top:12px">${box("th", en ? "Thai" : "ภาษาไทย")}${box("en", en ? "English" : "ภาษาอังกฤษ")}</div>
      <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn primary" type="button" id="saveAnnouncement">${en ? "Save" : "บันทึก"}</button><button class="btn" type="button" id="previewAnnouncement">${en ? "Preview" : "ดูตัวอย่าง"}</button><button class="btn" type="button" id="resetAnnouncement">${en ? "Load the original text" : "โหลดข้อความเริ่มต้น"}</button></div>
      <p class="hint" id="announcementAdminStatus"></p>
    </div>`;
  }
  function readAnnouncementFromAdmin(){
    const content = {enabled: !!byId("announcementEnabled")?.checked, th:"", en:""};
    $$("[data-announcement-field]").forEach(input => { content[input.dataset.announcementField] = input.value.trim(); });
    return content;
  }
  async function saveAnnouncementFromAdmin(){
    const en = state.lang === "en";
    const content = readAnnouncementFromAdmin();
    const status = byId("announcementAdminStatus");
    if(!content.th || !content.en){ if(status) status.textContent = en ? "Both languages need text." : "ต้องมีข้อความทั้งภาษาไทยและอังกฤษ"; return; }
    if(status) status.textContent = en ? "Saving…" : "กำลังบันทึก…";
    try{
      const response = await fetch(`${CONFIG.apiBase}/api/admin/site-content/announcement`, {
        method:"PUT",
        headers:{"Content-Type":"application/json",Authorization:`Bearer ${state.adminToken}`},
        body:JSON.stringify({content})
      });
      if(response.status === 401) throw new Error("unauthorized");
      if(!response.ok) throw new Error(`HTTP ${response.status}`);
      siteAnnouncement = content;
      applySiteAnnouncement(content);
      renderAdmin();
      toast(content.enabled ? (en ? "Announcement saved and shown" : "บันทึกและเปิดแสดงประกาศแล้ว") : (en ? "Announcement saved and hidden" : "บันทึกแล้ว ปิดการแสดงประกาศ"));
    }catch(error){
      if(error.message === "unauthorized"){ forgetAdminSession(); closeAdmin(); openAdminLogin(); }
      else if(status) status.textContent = error.message;
    }
  }
  function adminLineFriendPromoHtml(){
    const en = state.lang === "en";
    const on = lineFriendPromoSetting ? lineFriendPromoSetting.enabled : true;
    return `<div class="card" style="margin-top:14px"><h3>${en ? "LINE add-friend pop-ups" : "ป๊อปอัพชวนเพิ่มเพื่อน LINE"}</h3>
      <p class="hint">${en ? "Both pop-ups, Thai and English: the invitation on the page before booking (at most once a day per device) and the one after connecting LINE in booking. Switched off, neither shows anywhere; the add-friend button in booking step 2 stays." : "คุมป๊อปอัพทั้งสองแบบ ทั้งไทยและอังกฤษ: ป๊อปอัพชวนเพิ่มเพื่อนหน้าก่อนเช่า (ไม่เกินวันละครั้งต่อเครื่อง) และป๊อปอัพหลังเชื่อม LINE ตอนจอง ปิดแล้วจะไม่ขึ้นที่หน้าไหนเลย ส่วนปุ่มเพิ่มเพื่อนในขั้นตอนที่ 2 ยังอยู่"}</p>
      <label class="option-row"><input type="checkbox" id="lineFriendPromoEnabled" ${on ? "checked" : ""}><div><b>${en ? "Show the pop-up" : "เปิดแสดงป๊อปอัพ"}</b></div></label>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:10px"><button class="btn primary" type="button" id="saveLineFriendPromo">${en ? "Save" : "บันทึก"}</button><button class="btn" type="button" id="previewLineFriendPromo">${en ? "Preview" : "ดูตัวอย่าง"}</button></div>
      <p class="hint" id="lineFriendPromoStatus"></p>
    </div>`;
  }
  async function saveLineFriendPromoFromAdmin(){
    const en = state.lang === "en";
    const enabled = !!byId("lineFriendPromoEnabled")?.checked;
    const status = byId("lineFriendPromoStatus");
    if(status) status.textContent = en ? "Saving…" : "กำลังบันทึก…";
    try{
      const response = await fetch(`${CONFIG.apiBase}/api/admin/site-content/line-friend-popup`, {
        method:"PUT",
        headers:{"Content-Type":"application/json",Authorization:`Bearer ${state.adminToken}`},
        body:JSON.stringify({content:{enabled}})
      });
      if(response.status === 401) throw new Error("unauthorized");
      if(!response.ok) throw new Error(`HTTP ${response.status}`);
      lineFriendPromoSetting = {enabled};
      if(status) status.textContent = enabled
        ? (en ? "Saved: the pop-up is on. Each phone or computer sees it once a day, so this one may already have had today's; use Preview to see it." : "บันทึกแล้ว: เปิดป๊อปอัพ ลูกค้าแต่ละเครื่องเห็นวันละครั้ง เครื่องนี้อาจเห็นของวันนี้ไปแล้ว กด ดูตัวอย่าง เพื่อดูหน้าตา")
        : (en ? "Saved: the pop-up is off." : "บันทึกแล้ว: ปิดป๊อปอัพ");
    }catch(error){
      if(error.message === "unauthorized"){ forgetAdminSession(); closeAdmin(); openAdminLogin(); }
      else if(status) status.textContent = error.message;
    }
  }

  function openAdminLogin(){
    byId("adminLoginError").textContent = "";
    byId("adminUserInput").value = "";
    byId("adminPassInput").value = "";
    byId("adminPasskeyLogin").hidden = !window.AJAdminPasskey?.supported?.();
    // Ask for the sign-in challenge now, while the window opens.
    window.AJAdminPasskey?.prepare?.(CONFIG.apiBase);
    byId("adminLoginOverlay").classList.add("open");
    setTimeout(() => byId("adminUserInput").focus(), 60);
  }
  function closeAdminLogin(){ byId("adminLoginOverlay").classList.remove("open"); }
  async function submitAdminLogin(){
    const user = byId("adminUserInput").value.trim();
    const pass = byId("adminPassInput").value;
    const submit = byId("adminLoginSubmit");
    submit.disabled = true;
    byId("adminLoginError").textContent = state.lang === "en" ? "Signing in..." : "กำลังเข้าสู่ระบบ...";
    try{
      const response = await fetch(`${CONFIG.apiBase}/api/admin/login`, {
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({username:user,password:pass,remember:byId("adminRememberInput").checked})
      });
      if(!response.ok) throw new Error("invalid");
      const result = await response.json();
      keepAdminSession(result, byId("adminRememberInput").checked);
      if(!state.adminToken) throw new Error("invalid");
      closeAdminLogin();
      openAdmin(true);
      return;
    }catch{
      byId("adminLoginError").textContent = tr("wrongPassword");
    }finally{
      submit.disabled = false;
    }
  }
  async function submitAdminPasskey(){
    const button = byId("adminPasskeyLogin");
    button.disabled = true;
    byId("adminLoginError").textContent = state.lang === "en" ? "Waiting for Passkey…" : "กำลังรอ Passkey…";
    try{
      const result = await window.AJAdminPasskey.login(CONFIG.apiBase);
      keepAdminSession(result, byId("adminRememberInput").checked);
      if(!state.adminToken) throw new Error("invalid");
      closeAdminLogin();
      openAdmin(true);
    }catch(error){
      console.error("Admin Passkey login failed", error);
      byId("adminLoginError").textContent = tr("adminPasskeyFailed");
    }finally{
      button.disabled = false;
    }
  }
  async function registerAdminPasskey(){
    const button = byId("adminPasskeyRegister");
    const label = window.prompt(tr("adminPasskeyLabel"), "") ?? "";
    button.disabled = true;
    try{
      await window.AJAdminPasskey.register(CONFIG.apiBase, state.adminToken, label);
      toast(tr("adminPasskeySaved"));
    }catch(error){
      console.error("Admin Passkey registration failed", error);
      toast(tr("adminPasskeyFailed"));
    }finally{
      button.disabled = false;
    }
  }
  function openAdmin(force=false){
    // Signed in already (this visit, or remembered on this device): no password.
    // A token the Bot no longer accepts comes back 401 and every admin call
    // then forgets it and opens the sign-in instead.
    if(!force && !state.adminToken){ openAdminLogin(); return; }
    void loadReservationAmounts().then(changed => { if(changed && byId("adminOverlay").classList.contains("open")) renderAdmin(); }).catch(() => {});
    byId("adminOverlay").classList.add("open");
    renderAdmin();
    fetchQueueClosuresForAdmin();
    void fetchPickupLocationsForAdmin();
    void fetchVipCustomersForAdmin();
    void loadAboutContent();
    void loadPrivacyContent();
    if(state.adminTab === "terms" && !adminTerms.loaded) void loadAdminTerms();
  }
  function closeAdmin(){
    byId("adminOverlay").classList.remove("open");
    heroAdminExpanded.length = 0;
  }
  function signOutAdmin(){
    forgetAdminSession();
    closeAdmin();
    toast(tr("adminSignedOut"));
  }
  function readFaqDraftIntoState(){
    if(!faqDraftDirty || !byId("adminFaq")?.querySelector("[data-faq]")) return;
    $$("[data-faq]").forEach(el => {
      const [idx,key] = el.dataset.faq.split(":");
      const item = state.faq[Number(idx)];
      if(!item || el.readOnly) return;
      if(el.value.trim() !== String(item[key] || "").trim()) item.custom = true;
      item[key] = el.value;
    });
  }
  function renderAdmin(){
    // Keep unpublished edits to the terms across re-renders of the panel.
    $$("[data-terms-field]").forEach(input => { adminTerms[input.dataset.termsField] = input.value; });
    if(vipDraftDirty && byId("adminVip")?.querySelector("[data-vip-row]")) state.vipCustomers.items = readVipCustomersFromAdmin();
    if(specialDraftDirty && byId("adminSpecial")?.querySelector("[data-sp]")) adminSpecial.campaigns = readAdminSpecialCampaigns();
    if(pricingDraftDirty && byId("adminPricing")) pricingDraft = readPricingDraft();
    readFaqDraftIntoState();
    byId("adminBody").innerHTML = `
      <div class="admin-tabs">
        ${["queue","announcement","rentals","special","vip","pickup","about","privacy","terms","pricing","consoles","home","reviews","faq","settings","sync","addons","growth"].map(tab => `<button class="tab ${state.adminTab===tab?"active":""}" data-admin-tab="${tab}" type="button">${tabLabel(tab)}</button>`).join("")}
      </div>
      <div class="admin-panel ${state.adminTab==="queue"?"active":""}" id="adminQueue">${adminRentalCutoffHtml()}${adminQueueHtml()}</div>
      <div class="admin-panel ${state.adminTab==="announcement"?"active":""}" id="adminAnnouncement">${adminAnnouncementHtml()}${adminLineFriendPromoHtml()}</div>
      <div class="admin-panel ${state.adminTab==="rentals"?"active":""}" id="adminRentals">${adminRentalsHtml()}</div>
      <div class="admin-panel ${state.adminTab==="special"?"active":""}" id="adminSpecial">${adminSpecialHtml()}</div>
      <div class="admin-panel ${state.adminTab==="vip"?"active":""}" id="adminVip">${adminVipHtml()}</div>
      <div class="admin-panel ${state.adminTab==="pickup"?"active":""}" id="adminPickup">${adminPickupHtml()}</div>
      <div class="admin-panel ${state.adminTab==="about"?"active":""}" id="adminAbout">${adminAboutHtml()}</div>
      <div class="admin-panel ${state.adminTab==="privacy"?"active":""}" id="adminPrivacy">${adminPrivacyHtml()}</div>
      <div class="admin-panel ${state.adminTab==="terms"?"active":""}" id="adminTerms">${adminTermsHtml()}</div>
      <div class="admin-panel ${state.adminTab==="pricing"?"active":""}" id="adminPricing">${adminPricingHtml()}</div>
      <div class="admin-panel ${state.adminTab==="consoles"?"active":""}" id="adminConsoles">${adminConsolesHtml()}</div>
      <div class="admin-panel ${state.adminTab==="home"?"active":""}" id="adminHome">${adminHomeHtml()}</div>
      <div class="admin-panel ${state.adminTab==="reviews"?"active":""}" id="adminReviews">${adminReviewsHtml()}</div>
      <div class="admin-panel ${state.adminTab==="faq"?"active":""}" id="adminFaq">${adminFaqHtml()}</div>
      <div class="admin-panel ${state.adminTab==="settings"?"active":""}" id="adminSettings">${adminSettingsHtml()}</div>
      <div class="admin-panel ${state.adminTab==="sync"?"active":""}" id="adminSync">${adminSyncHtml()}</div>
      <div class="admin-panel ${state.adminTab==="addons"?"active":""}" id="adminAddons">${adminAddonsHtml()}</div>
      <div class="admin-panel ${state.adminTab==="growth"?"active":""}" id="adminGrowth">${adminGrowthHtml()}</div>`;
    if(state.adminTab === "addons" && !adminControllers.loaded && !adminControllers.loading && !adminControllers.error) void loadAdminControllers();
    if(state.adminTab === "growth" && !adminGrowth.loaded && !adminGrowth.loading) void loadAdminGrowth();
    if(pricingDraftDirty) restorePricingDraft(pricingDraft);
    restoreAdminFieldDrafts();
    if(state.adminTab === "home") renderHeroAdminPreviews();
  }
  async function adminGrowthFetch(path, options = {}){
    const response = await bookingFetch(`${CONFIG.apiBase}${path}`, {...options, headers:{"Content-Type":"application/json", Authorization:`Bearer ${state.adminToken}`}}, 20000);
    const data = await response.json().catch(() => ({}));
    if(!response.ok) throw new Error(data.error || "failed");
    return data;
  }
  async function loadAdminGrowth(){
    adminGrowth.loading = true; adminGrowth.error = "";
    try{
      const [zones, growth] = await Promise.all([adminGrowthFetch("/api/admin/delivery-zones"), adminGrowthFetch("/api/admin/growth-programs")]);
      Object.assign(adminGrowth, {zones, growth:growth.settings, cards:growth.giftCards || [], loaded:true});
    }catch{ adminGrowth.error = "load"; }
    // The booking page's PromptPay QR switch (19/12/2026), on its own: a failure leaves the rest usable.
    try{ adminGrowth.features = (await adminGrowthFetch("/api/admin/booking-features")).settings; }catch{ adminGrowth.features = null; }
    adminGrowth.loading = false;
    if(state.adminTab === "growth") renderAdmin();
  }
  function adminGrowthHtml(){
    const en = state.lang === "en";
    if(!adminGrowth.loaded) return `<div class="card"><p>${adminGrowth.error ? (en ? "Could not load. Reopen the tab to try again." : "โหลดไม่ได้ ปิดแล้วเปิดแท็บนี้ใหม่") : (en ? "Loading…" : "กำลังโหลด…")}</p></div>`;
    const z = adminGrowth.zones; const g = adminGrowth.growth;
    const ringName = (max,i) => max === null ? `${z.rings[i-1]}+ km` : `${i ? z.rings[i-1] : 0}–${max} km`;
    const sug = (i) => z.suggested?.rings?.[i];
    const zoneRows = z.rings.map((max,i) => `<tr><td>${ringName(max,i)}</td><td><input class="input" type="number" min="0" step="10" data-zone-price="${i}" value="${Number(z.policy.prices[i]) || 0}" style="max-width:110px"></td>
      <td class="hint">${sug(i)?.trips ? `${sug(i).trips} ${en?"trips":"เที่ยว"} · ${en?"avg":"เฉลี่ย"} ฿${sug(i).averageLeg}${sug(i).suggestedRoundTrip ? ` · ${en?"suggest":"แนะนำ"} ฿${sug(i).suggestedRoundTrip}` : ""}` : (en?"no data yet":"ยังไม่มีข้อมูล")}</td></tr>`).join("");
    const card = (c) => `<tr><td><code>${esc(c.code)}</code></td><td>฿${c.amount}</td><td>฿${c.balance}</td><td>${esc(c.buyer || "")}</td><td>${c.voidedAt ? (en?"void":"ยกเลิก") : new Date(c.expiresAt) < new Date() ? (en?"expired":"หมดอายุ") : (en?"until ":"ถึง ")+String(c.expiresAt).slice(0,10)}</td>
      <td>${c.voidedAt ? "" : `<button class="btn" type="button" data-gift-void="${esc(c.code)}">${en?"Void":"ยกเลิก"}</button>`}</td></tr>`;
    const f = adminGrowth.features;
    const qrCard = `<div class="card"><h3>${en?"PromptPay QR on the booking page":"QR PromptPay ตอนจอง"}</h3>
      <p class="hint">${en?"Customers may upload their PromptPay QR instead of typing a Thai bank account for the deposit refund. The QR is checked on upload and becomes the customer's refund account once the booking is paid. Test first with your own booking at ajgamerental.com/?refundqr=1 (works while this is off), then turn it on.":"ลูกค้าอัปโหลดรูป QR PromptPay แทนการกรอกเลขบัญชีคืนค่าประกันได้ ระบบตรวจรูปตอนอัปโหลด และใช้เป็นบัญชีคืนเงินของลูกค้าหลังชำระเงิน ลองจองเองก่อนที่ ajgamerental.com/?refundqr=1 (ใช้ได้แม้ยังปิดอยู่) แล้วค่อยเปิด"}</p>
      ${f ? `<label class="option-row"><input type="checkbox" id="refundQrEnabled" ${f.refundQrAtBooking?"checked":""}><b>${en?"Offer PromptPay QR upload to customers":"เปิดให้ลูกค้าอัปโหลด QR PromptPay ตอนจอง"}</b></label>
      <button class="btn primary" id="saveBookingFeatures" type="button">${en?"Save":"บันทึก"}</button>` : `<p>${en?"Could not load. Reopen the tab to try again.":"โหลดไม่ได้ ปิดแล้วเปิดแท็บนี้ใหม่"}</p>`}</div>`;
    return `${qrCard}<div class="card"><h3>🚚 ${en?"Delivery priced by zone":"ค่าส่งตามโซน"}</h3>
      <p class="hint">${en?"One round-trip price per distance from the shop, instead of the live Lalamove quote. A zone left at 0 keeps the live quote. Suggestions come from what trips really cost in the last 90 days.":"ราคาไป-กลับต่อระยะทางจากร้าน ใช้แทนราคา Lalamove สด โซนที่ใส่ 0 ใช้ราคาสดเหมือนเดิม ราคาแนะนำมาจากค่ารถจริง 90 วันล่าสุด"}</p>
      <label class="option-row"><input type="checkbox" id="zoneEnabled" ${z.policy.enabled?"checked":""}><b>${en?"Use zone prices on the website":"ใช้ราคาตามโซนบนเว็บ"}</b></label>
      <table class="admin-table"><tr><th>${en?"Distance":"ระยะทาง"}</th><th>${en?"Round trip ฿":"ไป-กลับ (บาท)"}</th><th></th></tr>${zoneRows}</table>
      <button class="btn primary" id="saveZones" type="button">${en?"Save zone prices":"บันทึกค่าส่งตามโซน"}</button></div>
    <div class="card"><h3>🤝 ${en?"Referral":"ลิงก์ชวนเพื่อน"}</h3>
      <p class="hint">${en?"A friend who books through a customer's link gets the friend discount; the customer gets a credit. Both are added to that rental's deposit refund after the shop approves them in the Delivery App. Website prices do not change.":"เพื่อนที่จองผ่านลิงก์ได้ส่วนลด ผู้ชวนได้เครดิต ทั้งสองบวกเข้ายอดคืนค่าประกันของรายการนั้นหลังร้านอนุมัติใน Delivery App ราคาบนเว็บไม่เปลี่ยน"}</p>
      <label class="option-row"><input type="checkbox" id="refEnabled" ${g.referral.enabled?"checked":""}><b>${en?"Referral on":"เปิดใช้ลิงก์ชวนเพื่อน"}</b></label>
      <div class="grid2"><label class="field">${en?"Friend discount (฿)":"ส่วนลดเพื่อน (บาท)"}<input class="input" type="number" id="refFriend" min="0" value="${g.referral.friendDiscount}"></label>
      <label class="field">${en?"Referrer credit (฿)":"เครดิตผู้ชวน (บาท)"}<input class="input" type="number" id="refCredit" min="0" value="${g.referral.referrerCredit}"></label></div>
      <label class="option-row"><input type="checkbox" id="refWithReturning" ${g.referral.withReturningDiscount?"checked":""}>${en?"Also allowed with the 10% returning-customer discount":"ใช้ร่วมกับส่วนลดลูกค้าเก่า 10% ได้"}</label></div>
    <div class="card"><h3>🎁 ${en?"Gift cards":"บัตรของขวัญ"}</h3>
      <p class="hint">${en?"Issue a code after the buyer has paid. The customer types it when booking; staff use it in Console Pending, which takes it off what is due before delivery (not the deposit).":"ออกรหัสหลังผู้ซื้อชำระเงินแล้ว ลูกค้ากรอกรหัสตอนจอง พนักงานกดใช้บัตรใน Console Pending ระบบหักจากยอดที่ต้องชำระก่อนส่ง (ไม่หักค่าประกัน)"}</p>
      <label class="option-row"><input type="checkbox" id="giftEnabled" ${g.giftCards.enabled?"checked":""}><b>${en?"Gift cards on":"เปิดใช้บัตรของขวัญ"}</b></label>
      <div class="grid2"><label class="field">${en?"Amounts (฿, comma separated)":"มูลค่า (บาท คั่นด้วย ,)"}<input class="input" id="giftAmounts" value="${g.giftCards.amounts.join(", ")}"></label>
      <label class="field">${en?"Valid for (days)":"อายุ (วัน)"}<input class="input" type="number" id="giftDays" min="30" value="${g.giftCards.validityDays}"></label></div>
      <button class="btn primary" id="saveGrowth" type="button">${en?"Save referral and gift card settings":"บันทึกตั้งค่าชวนเพื่อนและบัตรของขวัญ"}</button>
      <h4 style="margin-top:16px">${en?"Issue a gift card":"ออกบัตรของขวัญ"}</h4>
      <div class="grid2"><label class="field">${en?"Amount":"มูลค่า"}<select class="input" id="giftIssueAmount">${g.giftCards.amounts.map(a => `<option value="${a}">฿${a}</option>`).join("")}</select></label>
      <label class="field">${en?"Buyer (name or phone)":"ผู้ซื้อ (ชื่อหรือเบอร์)"}<input class="input" id="giftIssueBuyer"></label></div>
      <button class="btn" id="issueGift" type="button">${en?"Issue code (after payment)":"ออกรหัส (หลังได้รับเงินแล้ว)"}</button>
      ${adminGrowth.lastCard ? `<p class="hint" style="font-weight:700">${en?"New code":"รหัสใหม่"}: <code>${esc(adminGrowth.lastCard.code)}</code> · ฿${adminGrowth.lastCard.amount}</p>` : ""}
      ${adminGrowth.cards.length ? `<table class="admin-table" style="margin-top:10px"><tr><th>${en?"Code":"รหัส"}</th><th>${en?"Value":"มูลค่า"}</th><th>${en?"Left":"คงเหลือ"}</th><th>${en?"Buyer":"ผู้ซื้อ"}</th><th></th><th></th></tr>${adminGrowth.cards.slice(0,50).map(card).join("")}</table>` : ""}
      <p id="growthStatus" role="status">${esc(adminGrowth.status)}</p></div>`;
  }
  async function adminGrowthAction(kind, extra){
    const en = state.lang === "en";
    try{
      if(kind === "zones"){
        const prices = $$("[data-zone-price]").map(input => Math.max(0, Math.round(Number(input.value) || 0)));
        const saved = await adminGrowthFetch("/api/admin/delivery-zones", {method:"PUT", body:JSON.stringify({enabled:byId("zoneEnabled").checked, prices})});
        adminGrowth.zones.policy = saved.policy;
        adminGrowth.status = en ? "Zone prices saved" : "บันทึกค่าส่งตามโซนแล้ว";
      }else if(kind === "growth"){
        const amounts = String(byId("giftAmounts").value).split(/[,\s]+/).map(Number).filter(Boolean);
        const body = {referral:{enabled:byId("refEnabled").checked, friendDiscount:Number(byId("refFriend").value), referrerCredit:Number(byId("refCredit").value), withReturningDiscount:byId("refWithReturning").checked},
          giftCards:{enabled:byId("giftEnabled").checked, amounts, validityDays:Number(byId("giftDays").value)}};
        adminGrowth.growth = (await adminGrowthFetch("/api/admin/growth-programs", {method:"PUT", body:JSON.stringify(body)})).settings;
        adminGrowth.status = en ? "Settings saved" : "บันทึกแล้ว";
      }else if(kind === "features"){
        adminGrowth.features = (await adminGrowthFetch("/api/admin/booking-features", {method:"PUT", body:JSON.stringify({refundQrAtBooking:byId("refundQrEnabled").checked})})).settings;
        bookingFeatures = {refundQrAtBooking: adminGrowth.features.refundQrAtBooking === true};
        adminGrowth.status = en ? "Saved" : "บันทึกแล้ว";
      }else if(kind === "issue"){
        const result = await adminGrowthFetch("/api/admin/gift-cards", {method:"POST", body:JSON.stringify({amount:Number(byId("giftIssueAmount").value), buyer:byId("giftIssueBuyer").value})});
        adminGrowth.lastCard = result.card; adminGrowth.cards.unshift(result.card);
        adminGrowth.status = en ? "Gift card issued" : "ออกบัตรของขวัญแล้ว";
      }else if(kind === "void"){
        if(!confirm(en ? `Void ${extra}?` : `ยกเลิกบัตร ${extra}?`)) return;
        await adminGrowthFetch(`/api/admin/gift-cards/${encodeURIComponent(extra)}/void`, {method:"POST"});
        await loadAdminGrowth(); adminGrowth.status = en ? "Voided" : "ยกเลิกแล้ว";
      }
    }catch{ adminGrowth.status = en ? "Could not save. Check the values and try again." : "บันทึกไม่สำเร็จ ตรวจตัวเลขแล้วลองใหม่"; }
    renderAdmin();
  }
  function tabLabel(tab){
    const en = state.lang === "en";
    return ({
      queue: en ? "Close queue" : "ปิดคิว",
      announcement: en ? "Announcement" : "ประกาศ",
      rentals: en ? "Rentals" : "รายการเช่า",
      vip: en ? "VIP members" : "สมาชิก VIP",
      special: en ? "Special rates" : "ราคาพิเศษ",
      pickup: en ? "Pickup points" : "จุดรับของ",
      about: en ? "About Us" : "เกี่ยวกับเรา",
      privacy: en ? "Privacy Policy" : "นโยบายความเป็นส่วนตัว",
      terms: en ? "Terms & Conditions" : "ข้อกำหนดและเงื่อนไข",
      consoles: en ? "Consoles" : "เครื่อง",
      pricing: en ? "Prices & deposits" : "ราคาและค่าประกัน",
      home: "Home",
      reviews: en ? "Reviews" : "รีวิว",
      faq: "FAQ",
      settings: "Settings",
      sync: "Gist Sync",
      addons: en ? "Add-ons & bundles" : "อุปกรณ์เสริม · Bundle",
      growth: en ? "Zones, referral, gift cards" : "ค่าส่งโซน · ชวนเพื่อน · บัตรของขวัญ"
    })[tab] || tab;
  }
  function queueRuleHtml(scope,target,label,disabled=false){
    const rules = scope === "all" ? {"*":state.queueClosures.rules.all} : state.queueClosures.rules[scope === "type" ? "types" : "devices"];
    const rule = normalizeQueueRule(rules?.[String(target).toLowerCase()] || emptyQueueRule());
    const key = `${scope}:${String(target).toLowerCase()}`;
    const startLabel = state.lang === "en" ? "Closed from (blank = today)" : "ปิดตั้งแต่วันที่ (ไม่ระบุ = วันนี้)";
    const endLabel = state.lang === "en" ? "Closed until, inclusive (blank = no bookings at all)" : "ถึงวันที่ รวมวันนี้ด้วย (ไม่ระบุ = ไม่รับจองเลย)";
    return `<div class="card" data-queue-rule="${esc(key)}" style="padding:14px">
      <label class="option-row"><input type="checkbox" data-queue-enabled ${rule.closed?"checked":""} ${disabled?"disabled":""}><div><b>${esc(label)}</b></div></label>
      <div class="grid2" style="margin-top:10px">
        <div class="field"><label class="label">${startLabel}</label><input class="input" type="date" data-queue-start value="${esc(bangkokDayOf(rule.startAt))}" ${disabled?"disabled":""}></div>
        <div class="field"><label class="label">${endLabel}</label><input class="input" type="date" data-queue-end value="${esc(rule.endAt ? bangkokDayOf(Date.parse(rule.endAt) - 60000) : "")}" ${disabled?"disabled":""}></div>
      </div>
    </div>`;
  }
  function adminQueueHtml(){
    const en = state.lang === "en";
    const labels = en
      ? {title:"Rental queue controls",help:"Close all devices, a device type, or one device. With an end date, only those days are closed: nothing is delivered or collected on them, and customers can still book other dates. With no end date, no bookings are taken at all.",all:"Close all device queues",types:"Close by device type",devices:"Close by device name",save:"Save queue schedule",loading:"Loading queue schedule..."}
      : {title:"ควบคุมการปิดคิวเช่า",help:"ปิดได้ทั้งทุกเครื่อง ตามประเภท หรือรายเครื่อง ถ้าใส่ \"ถึงวันที่\" จะปิดเฉพาะวันนั้น: ไม่มีส่งหรือรับคืนเครื่องในวันที่ปิด แต่ลูกค้ายังจองวันอื่นล่วงหน้าได้ ถ้าไม่ใส่ \"ถึงวันที่\" จะไม่รับจองเลย",all:"ปิดคิวทุกเครื่อง",types:"ปิดตามประเภทเครื่อง",devices:"ปิดเป็นรายเครื่อง",save:"บันทึกเวลาปิดคิว",loading:"กำลังโหลดเวลาปิดคิว..."};
    const types = [["console",tr("type_console")],["vr",tr("type_vr")],["handheld",tr("type_handheld")],["racing",tr("type_racing")]];
    return `<div class="card"><h3>${labels.title}</h3><p class="hint">${labels.help}</p>
      <div style="margin-top:12px">${queueRuleHtml("all","*",labels.all)}</div>
      <h4 style="margin:18px 0 10px">${labels.types}</h4><div class="grid2">${types.map(([type,label]) => queueRuleHtml("type",type,label)).join("")}</div>
      <h4 style="margin:18px 0 10px">${labels.devices}</h4><div class="grid2">${state.consoles.map(device => queueRuleHtml("device",String(device.id),cName(device))).join("")}</div>
      <div style="display:flex;align-items:center;gap:12px;margin-top:14px"><button class="btn primary" id="saveQueueClosures" type="button">${labels.save}</button><span class="hint" id="queueAdminStatus">${state.queueClosures.loading?labels.loading:""}</span></div>
    </div>`;
  }
  async function fetchQueueClosuresForAdmin(){
    if(!state.adminToken) return;
    state.queueClosures.loading = true;
    renderAdmin();
    try{
      const response = await fetch(`${CONFIG.apiBase}/api/admin/queue-closures?_ts=${Date.now()}`, {headers:{Authorization:`Bearer ${state.adminToken}`},cache:"no-store"});
      if(response.status === 401) throw new Error("unauthorized");
      if(!response.ok) throw new Error(`HTTP ${response.status}`);
      applyQueueClosures(await response.json());
      state.queueClosures.error = "";
    }catch(error){
      state.queueClosures.error = error.message;
      if(error.message === "unauthorized"){ forgetAdminSession(); closeAdmin(); openAdminLogin(); return; }
    }finally{
      state.queueClosures.loading = false;
      if(byId("adminOverlay").classList.contains("open")) renderAdmin();
    }
  }
  function queueRulePayload(box){
    // Whole Bangkok days: closed from the start of the first day to the end of
    // the last day given.
    const dayStart = day => day ? new Date(`${day}T00:00:00+07:00`).toISOString() : "";
    const dayAfter = day => day ? new Date(new Date(`${day}T00:00:00+07:00`).getTime() + 86400000).toISOString() : "";
    return {closed:Boolean($("[data-queue-enabled]",box)?.checked),startAt:dayStart($("[data-queue-start]",box)?.value),endAt:dayAfter($("[data-queue-end]",box)?.value)};
  }
  async function saveQueueClosuresFromAdmin(){
    const status = byId("queueAdminStatus");
    const all = queueRulePayload($("[data-queue-rule='all:*']"));
    const types = {}, devices = {};
    $$('[data-queue-rule^="type:"]').forEach(box => { types[box.dataset.queueRule.split(":")[1]] = queueRulePayload(box); });
    $$('[data-queue-rule^="device:"]').forEach(box => { devices[box.dataset.queueRule.split(":")[1]] = queueRulePayload(box); });
    if(all.startAt && all.endAt && all.endAt <= all.startAt) return alert(state.lang === "en" ? "The last closed day must be on or after the first." : "วันสุดท้ายที่ปิดต้องไม่ก่อนวันเริ่มปิด");
    for(const rule of [...Object.values(types),...Object.values(devices)]) if(rule.startAt && rule.endAt && rule.endAt <= rule.startAt) return alert(state.lang === "en" ? "The last closed day must be on or after the first." : "วันสุดท้ายที่ปิดต้องไม่ก่อนวันเริ่มปิด");
    if(status) status.textContent = state.lang === "en" ? "Saving..." : "กำลังบันทึก...";
    const button = byId("saveQueueClosures"); if(button) button.disabled = true;
    try{
      const response = await fetch(`${CONFIG.apiBase}/api/admin/queue-closures`, {method:"PUT",headers:{"Content-Type":"application/json",Authorization:`Bearer ${state.adminToken}`},body:JSON.stringify({rules:{all,types,devices}})});
      if(response.status === 401) throw new Error("unauthorized");
      if(!response.ok) throw new Error(`HTTP ${response.status}`);
      applyQueueClosures(await response.json());
      state.availability.gate = evaluateAvailability();
      render(); renderAdmin();
      toast(state.lang === "en" ? "Queue schedule saved" : "บันทึกเวลาปิดคิวแล้ว");
    }catch(error){
      if(error.message === "unauthorized"){ forgetAdminSession(); closeAdmin(); openAdminLogin(); }
      else if(status) status.textContent = error.message;
    }finally{ if(button) button.disabled = false; }
  }
  // Pickup points AJ dispatches from. The one marked current is the origin of
  // every delivery quotation, so the shop can move operations for a day without
  // touching any configuration.
  function adminPickupHtml(){
    const en = state.lang === "en";
    const box = state.pickupLocations;
    const rows = box.items.map((location, index) => `<div class="card" data-pickup-row="${index}" style="margin:0 0 12px">
      <div class="grid2">
        <div class="field"><label class="label">${en ? "Name" : "ชื่อจุดรับของ"}</label><input class="input" data-pickup-field="name" value="${esc(location.name)}"></div>
        <div class="field"><label class="label">${en ? "Address for the driver" : "ที่อยู่สำหรับคนขับ"}</label><input class="input" data-pickup-field="address" value="${esc(location.address)}"></div>
        <div class="field"><label class="label">Latitude</label><input class="input" data-pickup-field="lat" inputmode="decimal" value="${esc(location.lat)}"></div>
        <div class="field"><label class="label">Longitude</label><input class="input" data-pickup-field="lng" inputmode="decimal" value="${esc(location.lng)}"></div>
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-top:10px">
        <label class="option-row" style="flex:1 1 260px;margin:0"><input type="radio" name="pickupDefault" data-pickup-default="${index}" ${location.isDefault?"checked":""}><div><b>${en ? "Use this pickup point now" : "ใช้จุดนี้เป็นจุดรับของตอนนี้"}</b></div></label>
        <button class="btn" type="button" data-pickup-remove="${index}">${en ? "Delete" : "ลบ"}</button>
      </div>
    </div>`).join("");
    return `<div class="card"><h3>${en ? "Pickup points" : "จุดรับของ"}</h3>
      <p class="hint">${en ? "The point marked as current is where every delivery quotation and driver booking starts. Copy the coordinates from Google Maps: right-click the exact spot and click the numbers to copy them." : "จุดที่เลือกไว้จะเป็นต้นทางของการคิดค่าส่งและการเรียกรถทุกครั้ง คัดลอกพิกัดจาก Google Maps ได้โดยคลิกขวาตรงจุดที่ต้องการ แล้วคลิกที่ตัวเลขเพื่อคัดลอก"}</p>
      ${box.loading ? `<p class="hint">${en ? "Loading…" : "กำลังโหลด…"}</p>` : ""}
      ${box.error ? `<p class="hint" style="color:var(--aj-danger, #b42318)">${esc(box.error)}</p>` : ""}
      ${rows || `<p class="hint">${en ? "No pickup point yet. Add one and mark it as current." : "ยังไม่มีจุดรับของ เพิ่มแล้วเลือกให้เป็นจุดที่ใช้ตอนนี้"}</p>`}
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px">
        <button class="btn" type="button" id="addPickupLocation">${en ? "Add pickup point" : "เพิ่มจุดรับของ"}</button>
        <button class="btn primary" type="button" id="savePickupLocations">${en ? "Save" : "บันทึก"}</button>
      </div>
      <p class="hint" id="pickupAdminStatus"></p>
    </div>`;
  }
  async function fetchPickupLocationsForAdmin(){
    if(!state.adminToken) return;
    state.pickupLocations.loading = true;
    renderAdmin();
    try{
      const response = await fetch(`${CONFIG.apiBase}/api/admin/pickup-locations?_ts=${Date.now()}`, {headers:{Authorization:`Bearer ${state.adminToken}`},cache:"no-store"});
      if(response.status === 401) throw new Error("unauthorized");
      if(!response.ok) throw new Error(`HTTP ${response.status}`);
      const result = await response.json();
      state.pickupLocations.items = Array.isArray(result.locations) ? result.locations : [];
      state.pickupLocations.error = "";
    }catch(error){
      state.pickupLocations.error = error.message;
      if(error.message === "unauthorized"){ forgetAdminSession(); closeAdmin(); openAdminLogin(); return; }
    }finally{
      state.pickupLocations.loading = false;
      if(byId("adminOverlay").classList.contains("open")) renderAdmin();
    }
  }
  function readPickupLocationsFromAdmin(){
    return $$("[data-pickup-row]").map(row => ({
      id: state.pickupLocations.items[Number(row.dataset.pickupRow)]?.id || "",
      name: $("[data-pickup-field='name']", row)?.value || "",
      address: $("[data-pickup-field='address']", row)?.value || "",
      lat: $("[data-pickup-field='lat']", row)?.value || "",
      lng: $("[data-pickup-field='lng']", row)?.value || "",
      isDefault: Boolean($("[data-pickup-default]", row)?.checked)
    }));
  }
  async function savePickupLocationsFromAdmin(){
    const status = byId("pickupAdminStatus");
    const locations = readPickupLocationsFromAdmin();
    const en = state.lang === "en";
    if(locations.some(location => !location.name.trim() || !Number.isFinite(Number(location.lat)) || !Number.isFinite(Number(location.lng)))){
      if(status) status.textContent = en ? "Every pickup point needs a name and valid coordinates." : "ทุกจุดต้องมีชื่อและพิกัดที่ถูกต้อง";
      return;
    }
    if(locations.length && !locations.some(location => location.isDefault)) locations[0].isDefault = true;
    if(status) status.textContent = en ? "Saving…" : "กำลังบันทึก…";
    try{
      const response = await fetch(`${CONFIG.apiBase}/api/admin/pickup-locations`, {
        method:"PUT",
        headers:{"Content-Type":"application/json",Authorization:`Bearer ${state.adminToken}`},
        body:JSON.stringify({locations})
      });
      if(response.status === 401) throw new Error("unauthorized");
      if(!response.ok) throw new Error(`HTTP ${response.status}`);
      const result = await response.json();
      state.pickupLocations.items = Array.isArray(result.locations) ? result.locations : [];
      renderAdmin();
      toast(en ? "Pickup points saved" : "บันทึกจุดรับของแล้ว");
    }catch(error){
      if(error.message === "unauthorized"){ forgetAdminSession(); closeAdmin(); openAdminLogin(); }
      else if(status) status.textContent = error.message;
    }
  }
  function vipRateForConsole(customer, consoleItem){
    return customer?.deviceRates?.[String(consoleItem.id)] || customer?.deviceRates?.[vipDeviceKey(consoleItem)] || {};
  }
  // The Bot fills a blank LINE Unique ID from the shop's sheets when the phone
  // (or an unambiguous name) matches; say where it came from.
  function vipLineMatchHintHtml(match){
    if(!match?.source) return "";
    const en = state.lang === "en";
    const source = {
      contract: en ? "rental contracts" : "สัญญาเช่า",
      booking: en ? "booking log" : "ประวัติการจอง",
      delivery_customer: en ? "Delivery App customers" : "ลูกค้า Delivery App"
    }[match.source] || match.source;
    const by = match.matchedBy === "name" ? (en ? "name matched" : "ชื่อตรงกัน") : (en ? "phone matched" : "เบอร์โทรตรงกัน");
    return `<p class="hint" data-vip-line-hint style="color:var(--aj-ok, #176331)">${esc(en ? `Filled automatically from ${source} (${by})` : `ใส่อัตโนมัติจาก${source} (${by})`)}</p>`;
  }
  async function lookupVipLineForRow(row){
    const lineInput = $('[data-vip-field="lineUserId"]', row);
    if(!lineInput || lineInput.value.trim()) return;
    const index = Number(row.dataset.vipRow);
    const customers = readVipCustomersFromAdmin();
    const mine = customers[index];
    if(!mine || (!mine.name.trim() && !mine.phone.trim())) return;
    try{
      const response = await fetch(`${CONFIG.apiBase}/api/admin/vip-customers/line-lookup`, {
        method:"POST",
        headers:{"Content-Type":"application/json",Authorization:`Bearer ${state.adminToken}`},
        body:JSON.stringify({customers})
      });
      if(!response.ok) return;
      const match = (await response.json().catch(() => ({}))).matches?.[index];
      if(!match?.lineUserId || lineInput.value.trim() || !row.isConnected) return;
      lineInput.value = match.lineUserId;
      vipDraftDirty = true;
      lineInput.dataset.vipLineSource = match.source || "";
      lineInput.dataset.vipLineBy = match.matchedBy || "";
      $('[data-vip-line-hint]', row)?.remove();
      lineInput.insertAdjacentHTML("afterend", vipLineMatchHintHtml(match));
      toast(state.lang === "en" ? "LINE Unique ID found. Press Save VIP members to keep it." : "พบ LINE Unique ID แล้ว กดบันทึกสมาชิก VIP เพื่อเก็บไว้");
    }catch{}
  }
  async function adminSpecialFetch(path, options = {}){
    const response = await fetch(`${CONFIG.apiBase}${path}`, {cache:"no-store", ...options, headers:{"Content-Type":"application/json", Authorization:`Bearer ${state.adminToken}`}});
    const result = await response.json().catch(() => ({}));
    if(!response.ok || result?.ok === false) throw Object.assign(new Error(result?.error || `http_${response.status}`), {code:result?.error || ""});
    return result;
  }
  async function loadAdminSpecial(){
    adminSpecial.loading = true;
    try{
      const result = await adminSpecialFetch(`/api/admin/special-rates?_ts=${Date.now()}`);
      adminSpecial.campaigns = Array.isArray(result.campaigns) ? result.campaigns : [];
      adminSpecial.links = Array.isArray(result.links) ? result.links : [];
      adminSpecial.error = "";
      adminSpecial.loaded = true;
    }catch(error){
      adminSpecial.error = error.message || "load_failed";
    }finally{
      adminSpecial.loading = false;
      if(state.adminTab === "special") renderAdmin();
    }
  }
  function readAdminSpecialCampaigns(){
    return adminSpecial.campaigns.map((campaign, index) => {
      const field = name => byId("adminSpecial")?.querySelector(`[data-sp="${index}:${name}"]`);
      if(!field("titleTh")) return campaign;
      return {
        id: campaign.id,
        titleTh: field("titleTh").value.trim(),
        titleEn: field("titleEn").value.trim(),
        consoleIds: [...byId("adminSpecial").querySelectorAll(`[data-sp-device="${index}"]:checked`)].map(input => input.value),
        units: Number(field("units").value),
        mode: field("mode").value,
        amount: Number(field("amount").value),
        // How long a link works (26/11/2026): hours from making it, a set day and time, minutes from the first open, or no end.
        linkExpiry: adminSpecialReadLinkExpiry(field, campaign),
        lockStart: field("lockStart").value.trim(),
        // The day conditions (26/11/2026): every row with a number; all must hold.
        dayRules: adminSpecialRuleRows(index).filter(rule => rule.days !== "").map(rule => ({type:rule.type, days:Number(rule.days)})),
        startFrom: field("startFrom") ? field("startFrom").value.trim() : (campaign.startFrom || ""),
        enabled: field("enabled").checked,
        usage: campaign.usage,
      };
    });
  }
  /** A campaign's link lifetime, whether saved as linkExpiry or (before 26/11/2026) linkHours. */
  function adminSpecialLinkExpiryOf(campaign){
    const expiry = campaign?.linkExpiry;
    if(expiry && ["hours", "until", "after_open", "never"].includes(expiry.mode)) return expiry;
    return {mode:"hours", hours:Number(campaign?.linkHours) || 48};
  }
  /** The link-lifetime field: what kind, then the one value that kind needs (26/11/2026). */
  function adminSpecialLinkExpiryHtml(index, campaign){
    const en = state.lang === "en";
    const expiry = adminSpecialLinkExpiryOf(campaign);
    const option = (value, th, eng) => `<option value="${value}" ${expiry.mode === value ? "selected" : ""}>${en ? eng : th}</option>`;
    const hidden = mode => expiry.mode === mode ? "" : "hidden";
    return `<div class="field sp-expiry" data-sp-expiry="${index}"><label class="label">${en ? "Link expiry" : "อายุลิงก์"}</label>
      <select class="input" data-sp="${index}:linkMode">${option("hours", "นับจากเวลาสร้างลิงก์ (ชั่วโมง)", "Hours after the link is made")}${option("until", "หมดอายุวันและเวลาที่กำหนด", "On a set day and time")}${option("after_open", "นับจากลูกค้าเปิดลิงก์ (นาที)", "Minutes after the customer opens it")}${option("never", "ไม่หมดอายุ", "Never expires")}</select>
      <div class="sp-expiry-value" data-sp-expiry-for="hours" ${hidden("hours")}><input class="input" type="number" min="1" max="8760" step="1" inputmode="numeric" data-sp="${index}:linkHours" value="${esc(String(expiry.hours || 48))}"><span>${en ? "hours" : "ชั่วโมง"}</span></div>
      <div class="sp-expiry-value" data-sp-expiry-for="until" ${hidden("until")}><input class="input" type="datetime-local" data-sp="${index}:linkUntil" value="${esc(expiry.until || "")}"><span>${en ? "Bangkok time" : "เวลาไทย"}</span></div>
      <div class="sp-expiry-value" data-sp-expiry-for="after_open" ${hidden("after_open")}><input class="input" type="number" min="1" max="525600" step="1" inputmode="numeric" data-sp="${index}:linkMinutes" value="${esc(String(expiry.minutes || 30))}"><span>${en ? "minutes after the customer first opens it" : "นาที หลังลูกค้ากดเปิดลิงก์ครั้งแรก"}</span></div>
      <div class="hint" data-sp-expiry-hint>${esc(adminSpecialLinkExpiryHint(expiry))}</div>
    </div>`;
  }
  /** What the lifetime means, in words, under the field. */
  function adminSpecialLinkExpiryHint(expiry){
    const en = state.lang === "en";
    if(expiry.mode === "never") return en ? "Links keep working until they are used or cancelled." : "ลิงก์ใช้ได้จนกว่าจะจองแล้วหรือกดยกเลิก";
    if(expiry.mode === "after_open") return en ? `The clock starts when the customer first opens the link: ${expiry.minutes || "?"} minutes from then. Before that it does not expire.` : `เริ่มนับเมื่อลูกค้ากดเปิดลิงก์ครั้งแรก ใช้ได้ ${expiry.minutes || "?"} นาทีจากนั้น ก่อนลูกค้าเปิดลิงก์จะยังไม่หมดอายุ`;
    if(expiry.mode === "until"){
      const at = Date.parse(`${expiry.until}:00+07:00`);
      if(!Number.isFinite(at)) return en ? "Choose the day and time." : "เลือกวันและเวลา";
      const text = new Date(at).toLocaleString(en ? "en-GB" : "th-TH-u-ca-gregory", {timeZone:"Asia/Bangkok", weekday:"short", day:"numeric", month:"short", year:"numeric", hour:"2-digit", minute:"2-digit", hourCycle:"h23"});
      return at <= Date.now()
        ? (en ? `⚠️ ${text} has passed: new links cannot be made.` : `⚠️ ${text} ผ่านไปแล้ว: สร้างลิงก์ใหม่ไม่ได้`)
        : (en ? `Every link from this campaign stops working at ${text}.` : `ทุกลิงก์ของ campaign นี้ใช้ได้ถึง ${text} น.`);
    }
    const hours = Number(expiry.hours) || 0;
    const days = hours >= 24 ? (en ? ` (${+(hours / 24).toFixed(1)} days)` : ` (${+(hours / 24).toFixed(1)} วัน)`) : "";
    return en ? `Each link works for ${hours} hours${days} after it is made.` : `แต่ละลิงก์ใช้ได้ ${hours} ชั่วโมง${days} นับจากเวลาสร้าง`;
  }
  function adminSpecialReadLinkExpiry(field, campaign){
    const mode = field("linkMode")?.value || adminSpecialLinkExpiryOf(campaign).mode;
    if(mode === "until") return {mode, until:String(field("linkUntil")?.value || "").trim().slice(0, 16)};
    if(mode === "after_open") return {mode, minutes:Number(field("linkMinutes")?.value)};
    if(mode === "never") return {mode};
    return {mode:"hours", hours:Number(field("linkHours")?.value)};
  }
  /** The kind of lifetime changed, or its value: show that kind's field and say what it means. */
  function refreshAdminSpecialLinkExpiry(target){
    const box = target?.closest?.("[data-sp-expiry]");
    if(!box) return;
    const index = box.dataset.spExpiry;
    const field = name => box.querySelector(`[data-sp="${index}:${name}"]`);
    const expiry = adminSpecialReadLinkExpiry(field, null);
    box.querySelectorAll("[data-sp-expiry-for]").forEach(el => { el.hidden = el.dataset.spExpiryFor !== expiry.mode; });
    const hint = box.querySelector("[data-sp-expiry-hint]");
    if(hint) hint.textContent = adminSpecialLinkExpiryHint(expiry);
  }
  /** When a made link stops working, in words: a time, "N minutes once opened", or no end. */
  function adminSpecialLinkExpiryText(link, when){
    const en = state.lang === "en";
    if(link?.expiresAt) return when(link.expiresAt);
    if(Number(link?.openMinutes) > 0) return en ? `${link.openMinutes} min after the customer opens it (not opened yet)` : `${link.openMinutes} นาทีหลังลูกค้าเปิดลิงก์ (ยังไม่เปิด)`;
    return en ? "Never expires" : "ไม่หมดอายุ";
  }
  /** The day-condition rows of one campaign as typed: [{type, days}] (days "" when empty). */
  function adminSpecialRuleRows(index){
    return [...(byId("adminSpecial")?.querySelectorAll(`[data-sp-rule^="${index}:"]`) || [])].map(row => ({
      type: row.querySelector("[data-sp-rule-type]")?.value || "exact",
      days: String(row.querySelector("[data-sp-rule-days]")?.value || "").trim(),
    }));
  }
  /** One day-condition row (26/11/2026): exactly / at least / at most N days, and a button to remove it. */
  function adminSpecialRuleRowHtml(index, key, rule = {type:"exact", days:""}){
    const en = state.lang === "en";
    const option = (value, th, eng) => `<option value="${value}" ${rule.type === value ? "selected" : ""}>${en ? eng : th}</option>`;
    const days = rule.days === "" || rule.days === undefined || rule.days === null ? "" : esc(String(rule.days));
    return `<div class="sp-lock-days" data-sp-rule="${index}:${key}"><select class="input" data-sp="${index}:rule" data-sp-rule-type aria-label="${en ? "Condition" : "เงื่อนไข"}">${option("exact", "พอดี", "Exactly")}${option("min", "ขั้นต่ำ", "At least")}${option("max", "ไม่เกิน", "At most")}</select><input class="input" type="number" min="3" max="90" step="1" inputmode="numeric" placeholder="${en ? "days" : "จำนวนวัน"}" aria-label="${en ? "Number of days" : "จำนวนวัน"}" data-sp="${index}:rule" data-sp-rule-days value="${days}"><span>${en ? "days" : "วัน"}</span><button class="btn" type="button" data-sp-rule-remove="${index}:${key}" aria-label="${en ? "Remove this condition" : "ลบเงื่อนไขนี้"}">✕</button></div>`;
  }
  /**
   * What a campaign's date lock does, in words, with the return day worked out
   * (16/11/2026): start 19/11/2026 for 7 days returns on 26/11/2026. The days
   * are any number of conditions (26/11/2026), all of which must hold.
   */
  function adminSpecialLockPreview(startValue, ruleRows, fromValue){
    const en = state.lang === "en";
    const day = value => parseDate(value).toLocaleDateString(en ? "en-GB" : "th-TH-u-ca-gregory", {weekday:"short", day:"numeric", month:"short", year:"numeric"});
    const rawStart = String(startValue || "").trim();
    const start = /^\d{4}-\d{2}-\d{2}$/.test(rawStart) && parseDate(rawStart) ? rawStart : "";
    if(rawStart && !start) return {warn:true, text:en ? "Choose a valid start date." : "เลือกวันเริ่มให้ถูกต้อง"};
    const filled = (ruleRows || []).filter(rule => String(rule.days ?? "") !== "");
    if(filled.some(rule => !Number.isInteger(Number(rule.days)) || Number(rule.days) < 3 || Number(rule.days) > 90)){
      return {warn:true, text:en ? "Each number of days must be a whole number from 3 to 90." : "จำนวนวันแต่ละเงื่อนไขต้องเป็นจำนวนเต็ม 3–90 วัน"};
    }
    const rules = filled.map(rule => ({type:rule.type, days:Number(rule.days)}));
    const range = specialDayRange(rules);
    if(range.max && range.max < range.min){
      return {warn:true, text:en
        ? `These conditions leave no length: at least ${range.min} days but at most ${range.max}. Change or remove one.`
        : `เงื่อนไขขัดกัน: ต้องเช่าอย่างน้อย ${range.min} วัน แต่ไม่เกิน ${range.max} วัน แก้หรือลบเงื่อนไขใดเงื่อนไขหนึ่ง`};
    }
    const lock = {rules, minDays:range.min, maxDays:range.max, exact:range.exact};
    const length = specialLengthText(lock, en);
    const passed = start && !startDateAllowed(start)
      ? (en ? " ⚠️ This start date has passed: links cannot be made and customers cannot book." : " ⚠️ วันเริ่มนี้ผ่านไปแล้ว: สร้างลิงก์ไม่ได้และลูกค้าจองไม่ได้")
      : "";
    const rawFrom = String(fromValue || "").trim();
    const from = /^\d{4}-\d{2}-\d{2}$/.test(rawFrom) && parseDate(rawFrom) ? rawFrom : "";
    if(rawFrom && !from) return {warn:true, text:en ? "Choose a valid earliest start date." : "เลือกวัน \"เริ่มได้ตั้งแต่\" ให้ถูกต้อง"};
    // A locked start overrides "from": say so rather than drop it silently.
    const fromIgnored = start && from ? (en ? " (The start day is locked, so \"start from\" is not used.)" : " (ล็อควันเริ่มไว้แล้ว จึงไม่ใช้ \"เริ่มได้ตั้งแต่\")") : "";
    // The return days a start allows: one day, a span, or "or later".
    const returnWindow = startIso => {
      const first = day(fmtIso(addDays(parseDate(startIso), range.min)));
      if(range.exact) return first;
      if(range.max){
        const last = day(fmtIso(addDays(parseDate(startIso), range.max)));
        return en ? `${first} to ${last}` : `${first} ถึง ${last}`;
      }
      return en ? `${first} or later` : `ตั้งแต่ ${first} เป็นต้นไป`;
    };
    if(!start && from){
      const already = !startDateAllowed(from) ? (en ? " (This day has passed: customers choose as usual.)" : " (วันนี้เลยวันนั้นแล้ว ลูกค้าเลือกได้ตามปกติ)") : "";
      const head = en ? `📅 Customers can start from ${day(from)} onwards; earlier days cannot be chosen.` : `📅 ลูกค้าเลือกวันเริ่มได้ตั้งแต่ ${day(from)} เป็นต้นไป วันก่อนหน้านั้นเลือกไม่ได้`;
      const tail = rules.length
        ? (en ? ` ${length[0].toUpperCase()}${length.slice(1)} (e.g. start ${day(from)} → return ${returnWindow(from)}).` : ` ${length} (เช่น เริ่ม ${day(from)} → คืน ${returnWindow(from)})`)
        : (en ? " Customers choose the return day (at least 3 days)." : " ลูกค้าเลือกวันคืนเอง (ขั้นต่ำ 3 วัน)");
      return {warn:false, text:head + tail + already};
    }
    if(start && range.exact){
      return {warn:!!passed, text:(en
        ? `📅 Customers rent ${day(start)} → return ${returnWindow(start)} (${range.exact} days). The calendar picks these dates; no other dates can be chosen.`
        : `📅 ลูกค้าจะเช่า ${day(start)} → คืน ${returnWindow(start)} (${range.exact} วัน) ปฏิทินเลือกให้อัตโนมัติ ลูกค้าเลือกวันอื่นไม่ได้`) + passed + fromIgnored};
    }
    if(start && rules.length){
      return {warn:!!passed, text:(en
        ? `📅 Start fixed on ${day(start)}, ${length}. Customers choose the return day: ${returnWindow(start)}.`
        : `📅 ล็อควันเริ่ม ${day(start)} ${length} ลูกค้าเลือกวันคืนเอง: ${returnWindow(start)}`) + passed + fromIgnored};
    }
    if(start){
      return {warn:!!passed, text:(en
        ? `📅 Start fixed on ${day(start)}. Customers choose the return day (at least 3 days: ${returnWindow(start)}).`
        : `📅 ล็อควันเริ่ม ${day(start)} ลูกค้าเลือกวันคืนเอง (ขั้นต่ำ 3 วัน: ${returnWindow(start)})`) + passed + fromIgnored};
    }
    if(rules.length){
      const sample = earliestRentalStartIso();
      return {warn:false, text:range.exact
        ? (en
          ? `📅 Exactly ${range.exact} days. Customers choose the start; the return day is ${range.exact} days later (e.g. start ${day(sample)} → return ${returnWindow(sample)}).`
          : `📅 ล็อค ${range.exact} วันพอดี ลูกค้าเลือกวันเริ่มเอง วันคืนคือ ${range.exact} วันหลังวันเริ่ม (เช่น เริ่ม ${day(sample)} → คืน ${returnWindow(sample)})`)
        : (en
          ? `📅 ${length[0].toUpperCase()}${length.slice(1)}. Customers choose the start and the return day (e.g. start ${day(sample)} → return ${returnWindow(sample)}).`
          : `📅 ${length} ลูกค้าเลือกวันเริ่มและวันคืนเอง (เช่น เริ่ม ${day(sample)} → คืน ${returnWindow(sample)})`)};
    }
    return {warn:false, text:en ? "Dates not locked: customers choose the start and return days." : "ไม่ล็อควัน: ลูกค้าเลือกวันเริ่มและวันคืนเอง"};
  }
  function adminSpecialLockPreviewHtml(index, startValue, ruleRows, fromValue){
    const preview = adminSpecialLockPreview(startValue, ruleRows, fromValue);
    return `<div class="sp-lock-preview${preview.warn ? " is-warn" : ""}" data-sp-lock-preview="${index}" aria-live="polite">${esc(preview.text)}</div>`;
  }
  /** The admin typed a lock: the sentence under it follows at once. */
  function refreshAdminSpecialLockPreview(target){
    const index = String(target?.dataset?.sp || target?.closest?.("[data-sp-rules]")?.dataset?.spRules || "").match(/^(\d+)(?::(lockStart|rule|startFrom))?$/);
    if(!index) return;
    const host = byId("adminSpecial");
    const old = host?.querySelector(`[data-sp-lock-preview="${index[1]}"]`);
    if(!old) return;
    const field = name => host.querySelector(`[data-sp="${index[1]}:${name}"]`)?.value || "";
    old.outerHTML = adminSpecialLockPreviewHtml(index[1], field("lockStart"), adminSpecialRuleRows(index[1]), field("startFrom"));
  }
  function adminSpecialStateLabel(value){
    const en = state.lang === "en";
    return ({
      open: en ? "Not used yet" : "ยังไม่ได้ใช้",
      held: en ? "Booking now (unit held)" : "กำลังจอง (กันเครื่องไว้)",
      paid: en ? "Paid · used" : "ชำระแล้ว · ใช้แล้ว",
      expired: en ? "Expired" : "หมดอายุ",
      revoked: en ? "Cancelled" : "ยกเลิกแล้ว",
    })[value] || value;
  }
  function adminSpecialHtml(){
    const en = state.lang === "en";
    if(!adminSpecial.loaded){
      return `<div class="card"><h3>${en ? "Special rates" : "ราคาพิเศษ"}</h3><p class="hint">${adminSpecial.error ? esc(`${en ? "Could not load" : "โหลดไม่สำเร็จ"}: ${adminSpecial.error}`) : (en ? "Loading…" : "กำลังโหลด…")}</p>${adminSpecial.error ? `<button class="btn" type="button" data-sp-reload>${en ? "Try again" : "ลองใหม่"}</button>` : ""}</div>`;
    }
    const when = value => {
      const date = new Date(value);
      return Number.isFinite(date.getTime()) ? date.toLocaleString(en ? "en-GB" : "th-TH", {timeZone:"Asia/Bangkok", day:"2-digit", month:"2-digit", hour:"2-digit", minute:"2-digit"}) : "";
    };
    const campaigns = adminSpecial.campaigns.map((campaign, index) => {
      const usage = campaign.usage || {units:campaign.units, paid:0, held:0, remaining:campaign.units};
      const devices = state.consoles.map(device => `<label class="sp-device"><input type="checkbox" data-sp-device="${index}" value="${esc(String(device.id))}" ${(campaign.consoleIds || []).map(String).includes(String(device.id)) ? "checked" : ""}> ${esc(cName(device))} <span class="hint">${money(device.rate)}/${en ? "day" : "วัน"}</span></label>`).join("");
      const title = campaign.titleTh || campaign.titleEn || (en ? "New campaign" : "campaign ใหม่");
      const closed = campaign.enabled === false;
      return `<details class="card sp-campaign" data-sp-campaign="${esc(campaign.id)}" ${adminSpecial.open.has(campaign.id) ? "open" : ""}>
        <summary class="sp-head"><span class="sp-chevron" aria-hidden="true">▸</span><b>${esc(title)}</b><span class="bg-pill ${closed ? "red" : "green"}">${closed ? (en ? "Closed" : "ปิดใช้") : (en ? "Open" : "เปิดใช้")}</span><span class="hint">ID ${esc(campaign.id)} · ${en ? `Paid ${usage.paid} · held ${usage.held} · left ${usage.remaining} of ${usage.units}` : `จองแล้ว ${usage.paid} · กำลังจอง ${usage.held} · เหลือ ${usage.remaining} จาก ${usage.units} เครื่อง`}</span></summary>
        <div class="grid2">
          <div class="field"><label class="label">${en ? "Name (Thai)" : "ชื่อ (ไทย)"}</label><input class="input" data-sp="${index}:titleTh" value="${esc(campaign.titleTh || "")}" maxlength="80"></div>
          <div class="field"><label class="label">${en ? "Name (English)" : "ชื่อ (อังกฤษ)"}</label><input class="input" data-sp="${index}:titleEn" value="${esc(campaign.titleEn || "")}" maxlength="80"></div>
          <div class="field"><label class="label">${en ? "Units open for rent" : "จำนวนเครื่องที่เปิดให้เช่า"}</label><input class="input" type="number" min="1" max="500" data-sp="${index}:units" value="${esc(String(campaign.units || 1))}"></div>
          <div class="field"><label class="label">${en ? "Surcharge" : "การบวกเพิ่ม"}</label><select class="input" data-sp="${index}:mode"><option value="per_day" ${campaign.mode !== "per_rental" ? "selected" : ""}>${en ? "Per day" : "บวกต่อวัน"}</option><option value="per_rental" ${campaign.mode === "per_rental" ? "selected" : ""}>${en ? "Once per rental" : "บวกครั้งเดียวต่อการเช่า"}</option></select></div>
          <div class="field"><label class="label">${en ? "Amount added (฿)" : "ยอดบวกเพิ่ม (บาท)"}</label><input class="input" type="number" min="0" max="100000" data-sp="${index}:amount" value="${esc(String(campaign.amount ?? 0))}"></div>
          ${adminSpecialLinkExpiryHtml(index, campaign)}
        </div>
        <div class="sp-lock">
          <div class="sp-lock-title"><b>${en ? "Rental dates (optional)" : "ล็อควันเช่า (ไม่บังคับ)"}</b><span class="hint">${en ? "Leave empty to let the customer choose. Lock either one, or both. Days: add as many conditions as you need (exactly, at least, at most); all must hold, e.g. at least 7 and at most 10." : "เว้นว่างไว้ = ลูกค้าเลือกเอง ล็อคอย่างใดอย่างหนึ่ง หรือทั้งสองอย่างก็ได้ จำนวนวันเพิ่มเงื่อนไขได้หลายข้อ (พอดี / ขั้นต่ำ / ไม่เกิน) ต้องตรงทุกข้อ เช่น ขั้นต่ำ 7 และไม่เกิน 10 วัน"}</span></div>
          <div class="grid2">
            <div class="field"><label class="label">${en ? "Start day" : "วันเริ่มเช่า"}</label><div class="sp-lock-start"><input class="input" type="date" data-sp="${index}:lockStart" value="${esc(campaign.lockStart || "")}"><button class="btn" type="button" data-sp-lock-clear="${index}:start" aria-label="${en ? "Do not lock the start day" : "ไม่ล็อควันเริ่ม"}">✕ ${en ? "Not locked" : "ไม่ล็อค"}</button></div></div>
            <div class="field"><label class="label">${en ? "Number of days (all conditions must hold)" : "จำนวนวันเช่า (ต้องตรงทุกเงื่อนไข)"}</label><div class="sp-day-rules" data-sp-rules="${index}">${specialDayRules(campaign).map((rule, key) => adminSpecialRuleRowHtml(index, key, rule)).join("")}</div><button class="btn sp-rule-add" type="button" data-sp-rule-add="${index}">${en ? "+ Add a days condition" : "+ เพิ่มเงื่อนไขจำนวนวัน"}</button></div>
          </div>
          <div class="field"><label class="label">${en ? "Customers can start from (only when the start day is not locked)" : "เลือกวันเริ่มได้ตั้งแต่ (ใช้เมื่อไม่ได้ล็อควันเริ่ม)"}</label><div class="sp-lock-start"><input class="input" type="date" data-sp="${index}:startFrom" value="${esc(campaign.startFrom || "")}"><button class="btn" type="button" data-sp-lock-clear="${index}:from" aria-label="${en ? "No earliest start day" : "ไม่กำหนดวันเริ่มได้ตั้งแต่"}">✕ ${en ? "None" : "ไม่กำหนด"}</button></div></div>
          ${adminSpecialLockPreviewHtml(index, campaign.lockStart, specialDayRules(campaign), campaign.startFrom)}
          <div><button class="btn" type="button" data-sp-lock-clear="${index}:all">${en ? "Clear all date locks" : "ล้างการล็อควันทั้งหมด"}</button></div>
        </div>
        <div class="field"><label class="label">${en ? "Devices customers can choose" : "เครื่องที่ให้ลูกค้าเลือกได้"}</label><div class="sp-devices">${devices}</div></div>
        <label class="option-row"><input type="checkbox" data-sp="${index}:enabled" ${campaign.enabled !== false ? "checked" : ""}><div><b>${en ? "Open (links work)" : "เปิดใช้ (ลิงก์ใช้งานได้)"}</b></div></label>
        <div class="sp-actions">
          <input class="input" data-sp-note="${index}" placeholder="${en ? "Customer name / note (optional)" : "ชื่อลูกค้า / หมายเหตุ (ไม่บังคับ)"}" maxlength="80">
          <button class="btn primary" type="button" data-sp-link="${index}">${en ? "🔗 Create a one-time link" : "🔗 สร้างลิงก์ใช้ครั้งเดียว"}</button>
          <button class="btn" type="button" data-sp-remove="${index}">${en ? "Remove campaign" : "ลบ campaign"}</button>
        </div>
      </details>`;
    // Newest first: campaigns are kept in the order they were added.
    }).reverse().join("");
    const last = adminSpecial.lastLink;
    const sortedLinks = adminSpecial.links.slice().sort((a, b) => String(b.createdAt || "").localeCompare(String(a.createdAt || "")));
    const shownLinks = adminSpecial.linksOpen ? sortedLinks.slice(0, 60) : sortedLinks.slice(0, 1);
    const links = shownLinks.map(link => {
      const campaign = adminSpecial.campaigns.find(item => item.id === link.campaignId);
      return `<tr><td>${esc(link.note || "-")}</td><td>${esc(campaign?.titleTh || link.campaignId)}</td><td>${esc(adminSpecialStateLabel(link.state))}${link.holdUntil ? `<div class="hint">${en ? "Unit held until" : "กันเครื่องถึง"} ${esc(when(link.holdUntil))}</div>` : ""}${link.rentalCode ? `<div class="hint">${esc(link.rentalCode)}</div>` : ""}</td><td>${esc(adminSpecialLinkExpiryText(link, when))}${link.openedAt ? `<div class="hint">${en ? "Opened" : "เปิดเมื่อ"} ${esc(when(link.openedAt))}</div>` : ""}</td><td class="sp-link-actions">${["open", "held"].includes(link.state) ? `<button class="btn" type="button" data-sp-copy="${esc(link.url)}">${en ? "Copy" : "คัดลอก"}</button>${link.state === "held" ? `<button class="btn" type="button" data-sp-release="${esc(link.id)}">${en ? "Release unit" : "ปล่อยเครื่อง"}</button>` : ""}<button class="btn" type="button" data-sp-revoke="${esc(link.id)}">${en ? "Cancel" : "ยกเลิก"}</button>` : ""}</td></tr>`;
    }).join("");
    return `<div class="card"><h3>${en ? "Special rates" : "ราคาพิเศษ"}</h3>
        <p class="hint">${en
          ? "A private booking page for one customer: the devices you choose, the normal rental plus your surcharge, no discounts, delivery quoted as usual. Each link books once and expires. Units are taken when paid; a customer paying holds one for 10 minutes."
          : "หน้าจองส่วนตัวสำหรับลูกค้า 1 คน: เฉพาะเครื่องที่เลือก ราคาเช่าปกติ + ยอดที่บวกเพิ่ม ไม่มีส่วนลด ค่าส่งคิดแบบหน้าหลัก ลิงก์ใช้จองได้ครั้งเดียวและหมดอายุตามที่ตั้ง เครื่องจะถูกนับเมื่อชำระเงิน ระหว่างลูกค้ากำลังชำระเงินจะกันเครื่องไว้ให้ 10 นาที"}</p>
        ${last ? `<div class="special-rate-banner"><b>${en ? "New link — send it to the customer" : "ลิงก์ใหม่ — ส่งให้ลูกค้าได้เลย"}</b><code class="sp-url">${esc(last.url)}</code><div>${last.expiresAt ? `${en ? "Valid until" : "ใช้ได้ถึง"} ${esc(when(last.expiresAt))}` : esc(adminSpecialLinkExpiryText(last, when))}</div><div><button class="btn primary" type="button" data-sp-copy="${esc(last.url)}">${en ? "Copy link" : "คัดลอกลิงก์"}</button></div></div>` : ""}
        <div class="sp-actions"><button class="btn" type="button" data-sp-add>${en ? "+ Add campaign" : "+ เพิ่ม campaign"}</button><button class="btn primary" type="button" data-sp-save ${adminSpecial.saving ? "disabled" : ""}>${adminSpecial.saving ? (en ? "Saving…" : "กำลังบันทึก…") : (en ? "Save campaigns" : "บันทึก campaign")}</button><button class="btn" type="button" data-sp-reload>${en ? "Refresh" : "โหลดใหม่"}</button></div>
      </div>
      <div class="card sp-links"><h3>${en ? "Links" : "ลิงก์ที่สร้างแล้ว"}${sortedLinks.length ? ` <span class="hint">(${sortedLinks.length})</span>` : ""}</h3>
        ${links ? `<div class="sp-table-wrap"><table class="sp-table"><thead><tr><th>${en ? "Customer" : "ลูกค้า"}</th><th>Campaign</th><th>${en ? "Status" : "สถานะ"}</th><th>${en ? "Expires" : "หมดอายุ"}</th><th></th></tr></thead><tbody>${links}</tbody></table></div>` : `<p class="hint">${en ? "No links yet." : "ยังไม่มีลิงก์"}</p>`}
        ${sortedLinks.length > 1 ? `<button class="btn sp-links-toggle" type="button" data-sp-links-toggle>${adminSpecial.linksOpen ? (en ? "▴ Show the latest only" : "▴ ย่อ แสดงเฉพาะล่าสุด") : (en ? `▾ Show all ${Math.min(sortedLinks.length, 60)} links` : `▾ ดูทั้งหมด ${Math.min(sortedLinks.length, 60)} ลิงก์`)}</button>` : ""}
      </div>
      ${campaigns || `<div class="card"><p class="hint">${en ? "No campaigns yet." : "ยังไม่มี campaign"}</p></div>`}`;
  }
  async function adminSpecialAction(target){
    const en = state.lang === "en";
    // A phone's date picker has no way to empty the field (iOS "Reset" puts
    // the old date back), so the lock is cleared here (16/11/2026).
    const lockClear = target.closest("[data-sp-lock-clear]");
    if(lockClear){
      const [index, what] = String(lockClear.dataset.spLockClear || "").split(":");
      const host = byId("adminSpecial");
      const field = name => host?.querySelector(`[data-sp="${index}:${name}"]`);
      if(what !== "from"){
        if(field("lockStart")) field("lockStart").value = "";
      }
      if(what === "from" || what === "all"){
        if(field("startFrom")) field("startFrom").value = "";
      }
      if(what === "all") host?.querySelector(`[data-sp-rules="${index}"]`)?.replaceChildren();
      specialDraftDirty = true;
      if(field("lockStart")) refreshAdminSpecialLockPreview(field("lockStart"));
      toast(en ? "Cleared. Press Save campaigns to keep it." : "ล้างแล้ว กดบันทึก campaign เพื่อยืนยัน");
      return true;
    }
    // Days conditions (26/11/2026): add a row (the first "exactly", then "at most"), or remove one.
    const ruleAdd = target.closest("[data-sp-rule-add]");
    if(ruleAdd){
      const index = ruleAdd.dataset.spRuleAdd;
      const list = byId("adminSpecial")?.querySelector(`[data-sp-rules="${index}"]`);
      if(!list) return true;
      if(list.children.length >= 10){ toast(en ? "Up to 10 conditions." : "เพิ่มได้สูงสุด 10 เงื่อนไข"); return true; }
      const key = `n${Date.now().toString(36)}`;
      list.insertAdjacentHTML("beforeend", adminSpecialRuleRowHtml(index, key, {type:list.children.length ? "max" : "exact", days:""}));
      list.lastElementChild?.querySelector("[data-sp-rule-days]")?.focus();
      specialDraftDirty = true;
      refreshAdminSpecialLockPreview(list);
      return true;
    }
    const ruleRemove = target.closest("[data-sp-rule-remove]");
    if(ruleRemove){
      const row = byId("adminSpecial")?.querySelector(`[data-sp-rule="${ruleRemove.dataset.spRuleRemove}"]`);
      const list = row?.parentElement;
      row?.remove();
      specialDraftDirty = true;
      if(list) refreshAdminSpecialLockPreview(list);
      return true;
    }
    if(target.closest("[data-sp-links-toggle]")){
      adminSpecial.campaigns = readAdminSpecialCampaigns();
      adminSpecial.linksOpen = !adminSpecial.linksOpen;
      renderAdmin();
      return true;
    }
    if(target.closest("[data-sp-reload]")){ specialDraftDirty = false; adminSpecial.loaded = false; renderAdmin(); await loadAdminSpecial(); return true; }
    if(target.closest("[data-sp-add]")){
      const id = `sp-${Date.now().toString(36)}`;
      adminSpecial.open.add(id);
      adminSpecial.campaigns = [...readAdminSpecialCampaigns(), {id, titleTh:"", titleEn:"", consoleIds:[], units:1, mode:"per_day", amount:0, linkExpiry:{mode:"hours", hours:48}, lockStart:"", dayRules:[], startFrom:"", enabled:true}];
      renderAdmin();
      byId("adminSpecial")?.querySelector(`[data-sp-campaign="${id}"]`)?.scrollIntoView({behavior:"smooth", block:"start"});
      return true;
    }
    const remove = target.closest("[data-sp-remove]");
    if(remove){
      const list = readAdminSpecialCampaigns();
      const campaign = list[Number(remove.dataset.spRemove)];
      if(campaign?.usage?.paid || campaign?.usage?.held) { toast(en ? "This campaign has bookings; close it instead of removing it." : "campaign นี้มีการจองแล้ว ให้ปิดใช้แทนการลบ"); return true; }
      adminSpecial.campaigns = list.filter((_, index) => index !== Number(remove.dataset.spRemove));
      renderAdmin();
      return true;
    }
    if(target.closest("[data-sp-save]")){
      adminSpecial.campaigns = readAdminSpecialCampaigns();
      adminSpecial.saving = true; renderAdmin();
      try{
        await adminSpecialFetch("/api/admin/special-rates/campaigns", {method:"PUT", body:JSON.stringify({campaigns:adminSpecial.campaigns.map(({usage, ...campaign}) => campaign)})});
        specialDraftDirty = false;
        toast(en ? "Campaigns saved" : "บันทึก campaign แล้ว");
        await loadAdminSpecial();
      }catch(error){
        toast(`${en ? "Not saved" : "บันทึกไม่สำเร็จ"}: ${adminSpecialSaveError(error.code || error.message)}`);
      }finally{ adminSpecial.saving = false; renderAdmin(); }
      return true;
    }
    const make = target.closest("[data-sp-link]");
    if(make){
      const index = Number(make.dataset.spLink);
      const campaign = readAdminSpecialCampaigns()[index];
      const note = byId("adminSpecial")?.querySelector(`[data-sp-note="${index}"]`)?.value || "";
      make.disabled = true;
      try{
        const result = await adminSpecialFetch("/api/admin/special-rates/links", {method:"POST", body:JSON.stringify({campaignId:campaign.id, note})});
        adminSpecial.lastLink = result.link;
        adminSpecial.linksOpen = false;
        if(result.link?.campaignFull){
          // The campaign's units are all paid or held: the customer cannot pay
          // until one comes free (21/11/2026).
          const who = (result.link.holders || []).map(h => `• ${h.note || h.id}: ${h.state === "paid" ? (en ? "paid" : "ชำระแล้ว") : `${en ? "holding until" : "กันเครื่องถึง"} ${new Date(h.holdUntil).toLocaleString(en ? "en-GB" : "th-TH", {timeZone:"Asia/Bangkok", day:"2-digit", month:"2-digit", hour:"2-digit", minute:"2-digit"})}`}`).join("\n");
          alert(en
            ? `Link created, but all ${result.link.units} unit(s) of this campaign are taken, so the customer cannot pay yet:\n${who}\n\nRaise "Units open for rent" and save, or release / cancel the link holding it.`
            : `สร้างลิงก์แล้ว แต่เครื่องของ campaign นี้ถูกใช้ครบ ${result.link.units} เครื่อง ลูกค้าจะยังชำระเงินไม่ได้:\n${who}\n\nเพิ่ม "จำนวนเครื่องที่เปิดให้เช่า" แล้วบันทึก หรือกด "ปล่อยเครื่อง" / "ยกเลิก" ลิงก์ที่กันไว้`);
        }
        try{ await navigator.clipboard.writeText(result.link.url); toast(en ? "Link created and copied" : "สร้างลิงก์และคัดลอกแล้ว"); }catch{ toast(en ? "Link created" : "สร้างลิงก์แล้ว"); }
        await loadAdminSpecial();
      }catch(error){
        toast(`${en ? "No link" : "สร้างลิงก์ไม่สำเร็จ"}: ${adminSpecialSaveError(error.code || error.message)}`);
        make.disabled = false;
      }
      return true;
    }
    const copy = target.closest("[data-sp-copy]");
    if(copy){
      try{ await navigator.clipboard.writeText(copy.dataset.spCopy); toast(tr("copied")); }catch{ toast(copy.dataset.spCopy); }
      return true;
    }
    const release = target.closest("[data-sp-release]");
    if(release){
      if(!confirm(en
        ? "Release the unit this link holds? Another link can then book it. If this customer is paying right now, their payment may arrive for a unit someone else takes."
        : "ปล่อยเครื่องที่ลิงก์นี้กันไว้? ลิงก์อื่นจะจองเครื่องนี้ได้ ถ้าลูกค้าคนนี้กำลังชำระเงินอยู่ อาจได้เงินมาแต่เครื่องถูกคนอื่นจองไปแล้ว")) return true;
      try{ await adminSpecialFetch(`/api/admin/special-rates/links/${encodeURIComponent(release.dataset.spRelease)}/release`, {method:"POST", body:"{}"}); await loadAdminSpecial(); toast(en ? "Unit released" : "ปล่อยเครื่องแล้ว"); }
      catch(error){ toast(adminSpecialSaveError(error.code || error.message)); }
      return true;
    }
    const revoke = target.closest("[data-sp-revoke]");
    if(revoke){
      if(!confirm(en ? "Cancel this link? The customer can no longer book with it." : "ยกเลิกลิงก์นี้? ลูกค้าจะใช้ลิงก์นี้จองไม่ได้อีก")) return true;
      try{ await adminSpecialFetch(`/api/admin/special-rates/links/${encodeURIComponent(revoke.dataset.spRevoke)}/revoke`, {method:"POST", body:"{}"}); await loadAdminSpecial(); }
      catch(error){ toast(adminSpecialSaveError(error.code || error.message)); }
      return true;
    }
    return false;
  }
  function adminSpecialSaveError(code){
    const en = state.lang === "en";
    return ({
      special_campaign_title_invalid: en ? "Fill in both names (up to 80 characters)." : "กรอกชื่อทั้งไทยและอังกฤษ (ไม่เกิน 80 ตัวอักษร)",
      special_campaign_devices_invalid: en ? "Choose at least one device." : "เลือกเครื่องอย่างน้อย 1 รุ่น",
      special_campaign_units_invalid: en ? "Units must be 1–500." : "จำนวนเครื่องต้องเป็น 1–500",
      special_campaign_amount_invalid: en ? "The amount must be a whole number of baht." : "ยอดบวกเพิ่มต้องเป็นจำนวนเต็มบาท",
      special_campaign_mode_invalid: en ? "Choose per day or per rental." : "เลือกบวกต่อวันหรือต่อการเช่า",
      special_campaign_not_found: en ? "Save the campaign first." : "บันทึก campaign ก่อนสร้างลิงก์",
      special_campaign_closed: en ? "The campaign is closed." : "campaign นี้ปิดอยู่",
      special_link_used: en ? "This link has been paid for and cannot be cancelled." : "ลิงก์นี้ชำระเงินแล้ว ยกเลิกไม่ได้",
      special_campaign_lock_start_invalid: en ? "Choose a valid start date, or leave it empty." : "เลือกวันเริ่มเช่าให้ถูกต้อง หรือเว้นว่างไว้",
      special_campaign_start_from_invalid: en ? "Choose a valid \"start from\" date, or leave it empty." : "เลือกวัน \"เริ่มได้ตั้งแต่\" ให้ถูกต้อง หรือเว้นว่างไว้",
      special_campaign_lock_days_invalid: en ? "Each days condition must be a whole number from 3 to 90 (up to 10 conditions)." : "จำนวนวันแต่ละเงื่อนไขต้องเป็นจำนวนเต็ม 3–90 วัน (ไม่เกิน 10 เงื่อนไข)",
      special_campaign_link_expiry_invalid: en ? "Choose how long links work." : "เลือกอายุลิงก์",
      special_campaign_link_until_invalid: en ? "Choose the day and time links stop working." : "เลือกวันและเวลาที่ลิงก์หมดอายุ",
      special_campaign_link_minutes_invalid: en ? "Minutes after opening must be a whole number from 1 to 525,600 (one year)." : "จำนวนนาทีหลังเปิดลิงก์ต้องเป็นจำนวนเต็ม 1–525,600 (1 ปี)",
      special_link_until_passed: en ? "This campaign's link expiry time has passed: set a later one, save, then make the link." : "เวลาหมดอายุลิงก์ของ campaign นี้ผ่านไปแล้ว ตั้งเวลาใหม่ บันทึก แล้วสร้างลิงก์อีกครั้ง",
      special_campaign_lock_days_conflict: en ? "The days conditions leave no length (e.g. at least 10 but at most 7). Change or remove one." : "เงื่อนไขจำนวนวันขัดกัน (เช่น ขั้นต่ำ 10 แต่ไม่เกิน 7) แก้หรือลบเงื่อนไขใดเงื่อนไขหนึ่ง",
      special_dates_passed: en ? "The locked start date has passed. Change it or clear it, save, then make the link." : "วันเริ่มที่ล็อคไว้ผ่านไปแล้ว แก้หรือลบวันแล้วกดบันทึกก่อนสร้างลิงก์",
    })[code] || code;
  }
  function adminVipHtml(){
    const en = state.lang === "en";
    const box = state.vipCustomers;
    const rows = box.items.map((customer, index) => {
      const depositIds = Array.isArray(customer.depositDeviceIds) ? customer.depositDeviceIds.map(String) : [];
      const rateRows = state.consoles.map(consoleItem => {
        const rate = vipRateForConsole(customer, consoleItem);
        const enabled = Number(rate.daily) > 0 || Number(rate.weekly) > 0;
        return `<div class="card" data-vip-rate-row="${esc(String(consoleItem.id))}" style="padding:12px;margin:8px 0">
          <label class="option-row" style="margin:0"><input type="checkbox" data-vip-rate-enabled ${enabled?"checked":""}><div><b>${esc(cName(consoleItem))}</b></div></label>
          <div class="grid2" style="margin-top:8px">
            <div class="field"><label class="label">${en?"VIP daily rate":"ค่าเช่า VIP รายวัน"}</label><input class="input" data-vip-rate-daily type="number" min="0" step="1" value="${enabled?esc(Number(rate.daily)||""):""}"></div>
            <div class="field"><label class="label">${en?"VIP weekly rate":"ค่าเช่า VIP รายสัปดาห์"}</label><input class="input" data-vip-rate-weekly type="number" min="0" step="1" value="${enabled?esc(Number(rate.weekly)||""):""}"></div>
          </div>
        </div>`;
      }).join("");
      const depositDevices = state.consoles.map(consoleItem => `<label class="option-row" style="margin:6px 0"><input type="checkbox" data-vip-deposit-device="${esc(String(consoleItem.id))}" ${depositIds.includes(String(consoleItem.id))?"checked":""} ${customer.depositAllDevices!==false?"disabled":""}><div>${esc(cName(consoleItem))}</div></label>`).join("");
      const allRate = customer.deviceRates?.["*"] || {};
      const allRateEnabled = Number(allRate.daily)>0 || Number(allRate.weekly)>0;
      return `<div class="card" data-vip-row="${index}" style="margin:0 0 14px">
        <div class="grid2">
          <div class="field"><label class="label">${en?"Customer name":"ชื่อลูกค้า"}</label><input class="input" data-vip-field="name" value="${esc(customer.name||"")}"></div>
          <div class="field"><label class="label">${en?"Phone":"เบอร์โทร"}</label><input class="input" data-vip-field="phone" type="tel" inputmode="tel" maxlength="32" autocomplete="tel" value="${esc(customer.phone||"")}"><p class="hint">${en?"Thai or international number, 7–15 digits. You can start with + and use spaces or hyphens.":"เบอร์ไทยหรือเบอร์ต่างประเทศ 7–15 หลัก ใส่ + นำหน้า เว้นวรรค หรือขีดคั่นได้"}</p></div>
          <div class="field"><label class="label">LINE Unique ID (${en?"optional":"ไม่บังคับ"})</label><input class="input" data-vip-field="lineUserId" value="${esc(customer.lineUserId||"")}" data-vip-line-source="${esc(customer.lineMatch?.source||"")}" data-vip-line-by="${esc(customer.lineMatch?.matchedBy||"")}">${vipLineMatchHintHtml(customer.lineMatch)}</div>
          <label class="option-row"><input type="checkbox" data-vip-field="active" ${customer.active!==false?"checked":""}><div><b>${en?"Active":"เปิดใช้สิทธิ์"}</b></div></label>
        </div>
        <h4>${en?"Security-deposit benefit":"สิทธิ์ค่าประกัน"}</h4>
        <label class="option-row"><input type="checkbox" data-vip-field="depositAllDevices" ${customer.depositAllDevices!==false?"checked":""}><div><b>${en?"Apply to every device":"ใช้กับทุกเครื่อง"}</b></div></label>
        <div class="grid2" style="margin-top:8px">
          <div class="field"><label class="label">${en?"Normal ฿2,000 → VIP":"ปกติ 2,000 → VIP"}</label><input class="input" data-vip-deposit-base="2000" type="number" min="0" step="1" value="${esc(customer.depositByBase?.[2000]??"")}"></div>
          <div class="field"><label class="label">${en?"Normal ฿4,000 → VIP":"ปกติ 4,000 → VIP"}</label><input class="input" data-vip-deposit-base="4000" type="number" min="0" step="1" value="${esc(customer.depositByBase?.[4000]??"")}"></div>
        </div>
        <h4>${en?"VIP deposit without identity verification":"ค่าประกัน VIP เมื่อไม่ยืนยันตัวตน"}</h4>
        <p class="hint">${en?"Optional for this member only. Leave blank to use the regular no-identity deposit. The device selection above also applies here.":"กำหนดเฉพาะสมาชิกคนนี้ เว้นว่างไว้จะใช้ค่าประกันไม่ยืนยันตัวตนปกติ โดยใช้การเลือกเครื่องด้านบนด้วย"}</p>
        <div class="grid2" style="margin-top:8px">
          <div class="field"><label class="label">${en?"Without identity ฿5,000 → VIP":"ไม่ยืนยันตัวตน 5,000 → VIP"}</label><input class="input" data-vip-noid-base="5000" type="number" min="1" max="5000" step="1" value="${esc(customer.noIdentityDepositByBase?.[5000]??"")}"></div>
          <div class="field"><label class="label">${en?"Without identity ฿10,000 → VIP":"ไม่ยืนยันตัวตน 10,000 → VIP"}</label><input class="input" data-vip-noid-base="10000" type="number" min="1" max="10000" step="1" value="${esc(customer.noIdentityDepositByBase?.[10000]??"")}"></div>
          <div class="field"><label class="label">${en?"Without identity ฿15,000 → VIP":"ไม่ยืนยันตัวตน 15,000 → VIP"}</label><input class="input" data-vip-noid-base="15000" type="number" min="1" max="15000" step="1" value="${esc(customer.noIdentityDepositByBase?.[15000]??"")}"></div>
        </div>
        <details><summary>${en?"Choose deposit devices":"เลือกเครื่องสำหรับค่าประกัน"}</summary><div class="grid2" style="margin-top:8px">${depositDevices}</div></details>
        <details><summary>${en?"Set special rental rates":"กำหนดค่าเช่าพิเศษ"}</summary>
          <div class="card" style="padding:12px;margin:8px 0">
            <label class="option-row" style="margin:0"><input type="checkbox" data-vip-rate-all ${allRateEnabled?"checked":""}><div><b>${en?"Use one VIP rental rate for every device":"ใช้ค่าเช่า VIP นี้กับทุกเครื่อง"}</b></div></label>
            <div class="grid2" style="margin-top:8px">
              <div class="field"><label class="label">${en?"All-device daily rate":"ค่าเช่าทุกเครื่องรายวัน"}</label><input class="input" data-vip-rate-all-daily type="number" min="0" step="1" value="${allRateEnabled?esc(Number(allRate.daily)||""):""}"></div>
              <div class="field"><label class="label">${en?"All-device weekly rate":"ค่าเช่าทุกเครื่องรายสัปดาห์"}</label><input class="input" data-vip-rate-all-weekly type="number" min="0" step="1" value="${allRateEnabled?esc(Number(allRate.weekly)||""):""}"></div>
            </div>
          </div>
          <p class="hint">${en?"Optional per-device rates below override the all-device rate.":"หากกำหนดราคารายเครื่องด้านล่าง ระบบจะใช้ราคารายเครื่องแทนราคาทุกเครื่อง"}</p>${rateRows}</details>
        <button class="btn danger" type="button" data-vip-remove="${index}" style="margin-top:12px">${en?"Delete member":"ลบสมาชิก"}</button>
      </div>`;
    }).join("");
    return `<div class="card"><h3>${en?"VIP members":"สมาชิก VIP"}</h3>
      <p class="hint">${en?"Private member data is stored on the server. Set deposit benefits for every device or selected devices, and optional rental rates per device.":"ข้อมูลสมาชิกเก็บในระบบหลังบ้าน เลือกสิทธิ์ค่าประกันได้ทั้งทุกเครื่องหรือเฉพาะเครื่อง และกำหนดค่าเช่าพิเศษแยกรายเครื่องได้"}</p>
      ${box.loading?`<p class="hint">${en?"Loading…":"กำลังโหลด…"}</p>`:""}
      ${box.error?`<p class="hint" style="color:var(--aj-danger, #b42318)">${esc(box.error)}</p>`:""}
      ${rows||`<p class="hint">${en?"No VIP member yet.":"ยังไม่มีสมาชิก VIP"}</p>`}
      <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" id="addVipCustomer" type="button">${en?"Add VIP member":"เพิ่มสมาชิก VIP"}</button><button class="btn primary" id="saveVipCustomers" type="button">${en?"Save VIP members":"บันทึกสมาชิก VIP"}</button></div>
      <p class="hint" id="vipAdminStatus"></p>
    </div>`;
  }
  async function fetchVipCustomersForAdmin(){
    if(!state.adminToken) return;
    state.vipCustomers.loading = true;
    renderAdmin();
    try{
      const response = await fetch(`${CONFIG.apiBase}/api/admin/vip-customers?_ts=${Date.now()}`, {headers:{Authorization:`Bearer ${state.adminToken}`},cache:"no-store"});
      if(response.status === 401) throw new Error("unauthorized");
      if(!response.ok) throw new Error(`HTTP ${response.status}`);
      const result = await response.json();
      const lineMatches = result.lineMatches && typeof result.lineMatches === "object" ? result.lineMatches : {};
      if(!vipDraftDirty) state.vipCustomers.items = (Array.isArray(result.customers) ? result.customers : [])
        .map(customer => lineMatches[customer.id] ? {...customer, lineMatch:lineMatches[customer.id]} : customer);
      state.vipCustomers.error = "";
    }catch(error){
      state.vipCustomers.error = error.message;
      if(error.message === "unauthorized"){ forgetAdminSession(); closeAdmin(); openAdminLogin(); return; }
    }finally{
      state.vipCustomers.loading = false;
      if(byId("adminOverlay").classList.contains("open")) renderAdmin();
    }
  }
  function readVipCustomersFromAdmin(){
    return $$('[data-vip-row]').map(row => {
      const current = state.vipCustomers.items[Number(row.dataset.vipRow)] || {};
      const depositByBase = {};
      $$('[data-vip-deposit-base]',row).forEach(input => { if(input.value !== "") depositByBase[input.dataset.vipDepositBase] = Math.max(0,Number(input.value)||0); });
      const noIdentityDepositByBase = {};
      $$('[data-vip-noid-base]',row).forEach(input => { if(input.value !== "") noIdentityDepositByBase[input.dataset.vipNoidBase] = Number(input.value); });
      const deviceRates = {};
      if($('[data-vip-rate-all]',row)?.checked){
        deviceRates["*"] = {daily:Math.max(0,Number($('[data-vip-rate-all-daily]',row)?.value)||0),weekly:Math.max(0,Number($('[data-vip-rate-all-weekly]',row)?.value)||0)};
      }
      $$('[data-vip-rate-row]',row).forEach(rateRow => {
        if(!$('[data-vip-rate-enabled]',rateRow)?.checked) return;
        deviceRates[rateRow.dataset.vipRateRow] = {daily:Math.max(0,Number($('[data-vip-rate-daily]',rateRow)?.value)||0),weekly:Math.max(0,Number($('[data-vip-rate-weekly]',rateRow)?.value)||0)};
      });
      const lineInput = $('[data-vip-field="lineUserId"]',row);
      const lineMatch = lineInput?.value && lineInput.dataset.vipLineSource ? {source:lineInput.dataset.vipLineSource, matchedBy:lineInput.dataset.vipLineBy||""} : null;
      return {
        ...(lineMatch ? {lineMatch} : {}),
        id:current.id||"", name:$('[data-vip-field="name"]',row)?.value||"", phone:$('[data-vip-field="phone"]',row)?.value||"", lineUserId:lineInput?.value||"",
        active:Boolean($('[data-vip-field="active"]',row)?.checked), depositAllDevices:Boolean($('[data-vip-field="depositAllDevices"]',row)?.checked),
        depositDeviceIds:$$('[data-vip-deposit-device]:checked',row).map(input=>input.dataset.vipDepositDevice), depositByBase, noIdentityDepositByBase, deviceRates
      };
    });
  }
  function vipPhoneValid(value){
    const raw = String(value || "").trim();
    if(!/^\+?[0-9 ()-]+$/.test(raw)) return false;
    const digits = raw.replace(/\D/g, "").replace(/^00(?=\d{7,15}$)/, "");
    const normalized = digits.startsWith("66") && digits.length === 11 ? `0${digits.slice(2)}` : digits;
    return /^\d{7,15}$/.test(normalized) && (!normalized.startsWith("0") || /^0\d{9}$/.test(normalized));
  }
  async function saveVipCustomersFromAdmin(){
    const customers = readVipCustomersFromAdmin();
    const status = byId("vipAdminStatus");
    const en = state.lang === "en";
    if(customers.some(customer => !customer.name.trim() || !vipPhoneValid(customer.phone))){
      if(status) status.textContent = en?"Every member needs a name and a valid Thai or international phone number (7–15 digits).":"สมาชิกทุกคนต้องมีชื่อและเบอร์โทรไทยหรือต่างประเทศที่ถูกต้อง (7–15 หลัก)";
      return;
    }
    if(customers.some(customer => Object.entries(customer.noIdentityDepositByBase).some(([base,amount]) => !Number.isInteger(amount) || amount < 1 || amount > Number(base)))){
      if(status) status.textContent = en?"Set each VIP no-identity deposit between 1 and its regular amount.":"ค่าประกัน VIP แบบไม่ยืนยันตัวตนต้องอยู่ระหว่าง 1 บาทถึงยอดปกติของกลุ่มนั้น";
      return;
    }
    if(status) status.textContent = en?"Saving…":"กำลังบันทึก…";
    try{
      const response = await fetch(`${CONFIG.apiBase}/api/admin/vip-customers`, {method:"PUT",headers:{"Content-Type":"application/json",Authorization:`Bearer ${state.adminToken}`},body:JSON.stringify({customers})});
      const result = await response.json().catch(()=>({}));
      if(response.status === 401) throw new Error("unauthorized");
      if(!response.ok) throw new Error(result.error||`HTTP ${response.status}`);
      state.vipCustomers.items = Array.isArray(result.customers)?result.customers:[];
      vipDraftDirty = false;
      renderAdmin();
      toast(en?"VIP members saved":"บันทึกสมาชิก VIP แล้ว");
    }catch(error){
      if(error.message === "unauthorized"){ state.adminToken=""; closeAdmin(); openAdminLogin(); }
      else if(status) status.textContent = error.message;
    }
  }
  function reservationAmountsAdminHtml(en){
    const field = (lang,label) => `<label class="field">${label}<input class="input" data-reservation-amount="${lang}" type="number" min="1" max="1000000" step="1" required value="${esc(reservationDraft[lang] ?? reservationAmount(lang))}"></label>`;
    return `<div class="card"><h3>${en?"Reservation fee":"ค่าจองล็อกคิว"}</h3>
      <p class="hint">${en?"Applies to new reservation quotes. Existing payment links keep their agreed amount.":"ใช้กับยอดจองใหม่ ลิงก์ชำระที่ออกแล้วใช้ยอดเดิม"}</p>
      <div class="grid2">${field("th",en?"Thai customers (฿)":"ลูกค้าไทย (บาท)")}${field("en",en?"International customers (฿)":"ลูกค้าต่างชาติ / ภาษาอังกฤษ (บาท)")}</div>
      <button class="btn primary" id="saveReservationAmounts" type="button">${en?"Save reservation fees":"บันทึกค่าจอง"}</button>
      <p id="reservationAmountsStatus" role="status"></p></div>`;
  }
  async function saveReservationAmountsFromAdmin(){
    const button = byId("saveReservationAmounts");
    const amounts = Object.fromEntries($$("[data-reservation-amount]").map(input => [input.dataset.reservationAmount,input.valueAsNumber]));
    if(!validReservationAmounts(amounts)){
      byId("reservationAmountsStatus").textContent = state.lang === "en" ? "Enter whole amounts between 1 and 1,000,000 baht." : "กรอกยอดเต็มบาทระหว่าง 1–1,000,000 บาท";
      return;
    }
    button.disabled = true;
    try{
      const response = await bookingFetch(`${CONFIG.apiBase}/api/admin/reservation-amounts`,{
        method:"PUT",headers:{"Content-Type":"application/json",Authorization:`Bearer ${state.adminToken}`},body:JSON.stringify(amounts)
      },15000);
      if(!response.ok) throw new Error("reservation_amounts_save_failed");
      const saved = await response.json();
      if(!validReservationAmounts(saved)) throw new Error("reservation_amounts_save_failed");
      reservationAmounts = saved;
      reservationDraft = {};
      render();
      renderAdmin();
      byId("reservationAmountsStatus").textContent = state.lang === "en" ? "Reservation fees saved" : "บันทึกค่าจองแล้ว";
    }catch{
      byId("reservationAmountsStatus").textContent = state.lang === "en" ? "Could not save reservation fees. Try again." : "บันทึกค่าจองไม่สำเร็จ กรุณาลองใหม่";
    }finally{ button.disabled = false; }
  }
  function adminPricingHtml(){
    const en = state.lang === "en";
    const policy = pricingForAdmin();
    const special = new Set(["ps4","psportal","nintendoswitch1","xboxseriess"]);
    const groups = new Map();
    policy.devices.forEach((device,index) => {
      const groupKey = `${device.securityDeposit}:${device.noIdentityDeposit}:${special.has(pricingKey(device.name)) ? "special" : "standard"}`;
      const group = groups.get(groupKey) || {indexes:[],normal:device.securityDeposit,noIdentity:device.noIdentityDeposit,names:[]};
      group.indexes.push(index);group.names.push(device.name);groups.set(groupKey,group);
    });
    const tierRows = [...groups.values()].map(group => `<div class="admin-item"><b>${esc(group.names.join(", "))}</b><div class="grid2"><label class="field">${en?"Normal deposit":"ค่าประกันปกติ"}<input class="input" type="number" min="1" data-tier-normal="${group.indexes.join(",")}" value="${group.normal}"></label><label class="field">${en?"Without identity":"ไม่ยืนยันตัวตน"}<input class="input" type="number" min="1" data-tier-noid="${group.indexes.join(",")}" value="${group.noIdentity}"></label></div><button class="btn" type="button" data-apply-pricing-tier="${group.indexes.join(",")}">${en?"Apply to this tier":"ใช้กับกลุ่มนี้"}</button></div>`).join("");
    const rows = policy.devices.map((device,index) => `<div class="admin-item"><b>${esc(device.name)}</b><div class="grid2"><label class="field">${en?"Daily rate":"ค่าเช่ารายวัน"}<input class="input" type="number" min="0" data-price="${index}:dailyRate" value="${device.dailyRate}"></label><label class="field">${en?"Weekly rate":"ค่าเช่ารายสัปดาห์"}<input class="input" type="number" min="0" data-price="${index}:weeklyRate" value="${device.weeklyRate}"></label><label class="field">${en?"Normal deposit":"ค่าประกันปกติ"}<input class="input" type="number" min="1" data-price="${index}:securityDeposit" value="${device.securityDeposit}"></label><label class="field">${en?"Without identity":"ไม่ยืนยันตัวตน"}<input class="input" type="number" min="1" data-price="${index}:noIdentityDeposit" value="${device.noIdentityDeposit}"></label></div></div>`).join("");
    return reservationAmountsAdminHtml(en) + `<div class="card"><h3>${en?"Deposit tiers":"กลุ่มค่าประกัน"}</h3><p>${en?"Apply a tier, then save all prices below.":"ปรับยอดกลุ่ม แล้วกดใช้กับกลุ่มนี้ ก่อนบันทึกราคาทั้งหมด"}</p>${tierRows}<label class="field">${en?"Bundle deposit without identity":"ค่าประกัน Bundle ไม่ยืนยันตัวตน"}<input class="input" type="number" min="1" id="pricingBundle" value="${policy.bundleNoIdentityDeposit}"></label></div><div class="card"><h3>${en?"Device prices":"ราคาแต่ละเครื่อง"}</h3>${rows}<button class="btn primary" id="savePricingPolicy" type="button">${en?"Save and sync all systems":"บันทึกและซิงก์ทุกระบบ"}</button><div id="pricingSaveStatus" role="status"></div></div>`;
  }
  // The Bot only saves prices the Delivery App has taken. When it has not, say
  // why in words the owner can act on, not the bare error code.
  function pricingSyncFailureText(result){
    const en = state.lang === "en";
    const delivery = result?.delivery || {};
    const models = Array.isArray(delivery.data?.models) ? delivery.data.models.filter(Boolean) : [];
    if(models.length) return en
      ? `the Delivery App Inventory has models these prices do not cover: ${models.join(", ")}. Add them here, or rename the Inventory units to match a model above.`
      : `ในคลังของ Delivery App มีรุ่นที่ไม่อยู่ในราคานี้: ${models.join(", ")} — เพิ่มรุ่นนี้ในหน้านี้ หรือแก้ชื่อรุ่นในคลังให้ตรงกับรุ่นด้านบน`;
    if(delivery.skipped) return en ? "the Bot is not connected to the Delivery App." : "Bot ยังไม่ได้เชื่อมกับ Delivery App";
    const detail = delivery.data?.error || delivery.error || "";
    if(result?.error === "delivery_pricing_sync_failed") return en
      ? `the Delivery App did not accept the prices${detail ? ` (${detail})` : ""}. Nothing was changed; try again.`
      : `Delivery App ไม่รับราคา${detail ? ` (${detail})` : ""} ยังไม่มีอะไรถูกเปลี่ยน ลองใหม่อีกครั้ง`;
    return result?.error || "sync_failed";
  }
  async function savePricingPolicyFromAdmin(){
    const status = byId("pricingSaveStatus");
    const button = byId("savePricingPolicy");
    const policy = pricingForAdmin();
    policy.bundleNoIdentityDeposit = Number(byId("pricingBundle")?.value);
    $$("[data-price]").forEach(input => { const [index,field] = input.dataset.price.split(":"); policy.devices[Number(index)][field] = Number(input.value); });
    if(policy.devices.some(d => !Number.isSafeInteger(d.dailyRate) || !Number.isSafeInteger(d.weeklyRate) || !Number.isSafeInteger(d.securityDeposit) || !Number.isSafeInteger(d.noIdentityDeposit) || d.dailyRate < 0 || d.weeklyRate < 0 || d.securityDeposit < 1 || d.noIdentityDeposit < d.securityDeposit) || !Number.isSafeInteger(policy.bundleNoIdentityDeposit)){
      status.textContent = state.lang === "en" ? "Check the amounts. The no-identity deposit must be at least the normal deposit." : "ตรวจสอบยอด ค่าประกันเมื่อไม่ยืนยันตัวตนต้องไม่น้อยกว่าค่าประกันปกติ"; return;
    }
    button.disabled = true; status.textContent = state.lang === "en" ? "Syncing prices..." : "กำลังซิงก์ราคา...";
    try {
      const response = await fetch(`${CONFIG.apiBase}/api/admin/pricing-policy`,{method:"PUT",headers:{"Content-Type":"application/json",Authorization:`Bearer ${state.adminToken}`},body:JSON.stringify(policy)});
      const result = await response.json();
      if(!response.ok || !result.ok){
        const added = addMissingPricingModels(result);
        if(added){
          // Keep what was typed, show the new rows, and let the owner check
          // their prices before saving again.
          pricingDraftDirty = true;
          renderAdmin();
          byId("pricingSaveStatus").textContent = state.lang === "en"
            ? `${added} model(s) from the Delivery App Inventory were added below with their current Inventory prices. Check them, then save again.`
            : `เพิ่มรุ่นจากคลัง Delivery App ${added} รุ่นไว้ด้านล่างแล้ว พร้อมราคาที่ใช้อยู่ในคลัง ตรวจราคาแล้วกดบันทึกอีกครั้ง`;
          return;
        }
        throw new Error(pricingSyncFailureText(result));
      }
      pricingDraftDirty = false;
      pricingDraft = null;
      pricingInventoryModels = [];
      applyPricingPolicy(result.policy);
      adminTerms.loaded = false;
      saveLocal();
      byId("pricingSaveStatus").textContent = state.lang === "en" ? `Saved. Delivery updated ${result.delivery?.updated || 0} units. Terms ${result.termsVersion}.` : `บันทึกแล้ว Delivery อัปเดต ${result.delivery?.updated || 0} เครื่อง เงื่อนไขฉบับ ${result.termsVersion}`;
    } catch(error){ status.textContent = (state.lang === "en" ? "Save failed: " : "บันทึกไม่สำเร็จ: ") + error.message; }
    finally { if(byId("savePricingPolicy")) byId("savePricingPolicy").disabled = false; }
  }
  function adminConsolesHtml(){
    const en = state.lang === "en";
    return `<div class="card"><h3>${en ? "Add a device (every system)" : "เพิ่มเครื่อง (ทุกระบบ)"}</h3>
      <p class="hint">${en
        ? "Saved to the device registry (Game Devices sheet): the website, the Bot, the price list and the Delivery App quotation all read it. Prices and deposits can be fine-tuned later in Prices & deposits."
        : "บันทึกลงทะเบียนเครื่อง (ชีต Game Devices) ซึ่งเว็บ, Bot, ราคาและค่าประกัน และใบเสนอราคาใน Delivery App อ่านจากที่เดียวกัน ปรับราคา/ค่าประกันภายหลังได้ในแท็บราคาและค่าประกัน"}</p>
      ${adminRegistryFormHtml("new", null)}
      <button class="btn primary" data-registry-save="new" type="button">${en ? "Add device" : "เพิ่มเครื่อง"}</button>
      <span class="hint" data-registry-status="new"></span></div>
      <div class="admin-list">${state.consoles.map(adminConsoleRow).join("")}</div>`;
  }
  /** One form for adding a registry device or editing one ("new" or its sheet row). */
  function adminRegistryFormHtml(key, device){
    const en = state.lang === "en";
    const d = device || {};
    const company = d.company || {};
    const v = value => esc(value === null || value === undefined ? "" : String(value));
    const field = (name, label, value, type = "text", extra = "") => `<div class="field"><label class="label">${label}</label><input class="input" type="${type}" data-reg-field="${name}" value="${v(value)}" ${extra}></div>`;
    const area = (name, label, value, hint = "") => `<div class="field"><label class="label">${label}</label><textarea class="input" data-reg-field="${name}" placeholder="${esc(hint)}">${esc(value || "")}</textarea></div>`;
    const select = (name, label, options, value) => `<div class="field"><label class="label">${label}</label><select class="input" data-reg-field="${name}">${options.map(([k, l]) => `<option value="${k}" ${String(value || "") === k ? "selected" : ""}>${l}</option>`).join("")}</select></div>`;
    return `<div class="grid2" data-reg-form="${esc(key)}">
      ${field("name", en ? "Name (Thai list)" : "ชื่อเครื่อง", d.name)}
      ${field("nameEn", en ? "Name (English)" : "ชื่ออังกฤษ", d.nameEn || d.name)}
      ${field("dailyRate", en ? "Daily rate (฿)" : "ค่าเช่ารายวัน (฿)", d.dailyRate, "number", 'min="1"')}
      ${field("weeklyRate", en ? "Weekly rate (฿)" : "ค่าเช่ารายสัปดาห์ (฿)", d.weeklyRate, "number", 'min="1"')}
      ${field("securityDeposit", en ? "Deposit (฿)" : "ค่าประกัน (฿)", d.securityDeposit, "number", 'min="1"')}
      ${field("quantity", en ? "Units" : "จำนวนเครื่อง", d.quantity ?? 1, "number", 'min="0"')}
      ${select("type", en ? "Type" : "ประเภท", [["console","Console"],["vr","VR"],["glasses",en ? "Smart glasses / AR" : "แว่น / AR"],["handheld","PC Handheld"],["racing","Racing"]], d.type || "console")}
      ${select("brand", "Brand", Object.keys(BRAND_META).map(k => [k, brandLabel(k)]), d.brand || "other")}
      <label class="option-row"><input type="checkbox" data-reg-field="hasGames" ${d.hasGames === false ? "" : "checked"}><div><b>${en ? "Comes with games (game picker)" : "มีเกมให้เลือก (ปุ่มเลือกเกม)"}</b></div></label>
      ${field("gamePlatform", en ? "Game platform ID" : "Platform ID ของเกม", d.gamePlatform, "text", 'placeholder="ps5 / switch2 / meta"')}
      ${field("imageUrl", en ? "Photo URL (https)" : "ลิงก์รูป (https)", d.imageUrl)}
      ${field("readyDate", en ? "Available from" : "พร้อมให้บริการวันที่", d.readyDate, "date")}
      ${area("includedTh", en ? "What's included (Thai)" : "อุปกรณ์ที่ได้รับ (ไทย)", d.included?.th)}
      ${area("includedEn", en ? "What's included (English)" : "อุปกรณ์ที่ได้รับ (อังกฤษ)", d.included?.en)}
      <details style="grid-column:1/-1"><summary><b>${en ? "Company quotation (Delivery App)" : "ใบเสนอราคาบริษัท (Delivery App)"}</b></summary><div class="grid2">
        ${field("companyDayRate", en ? "Day rate, 3+ days" : "รายวัน (3 วันขึ้นไป)", company.dayRate, "number")}
        ${field("companyWeekRate", en ? "Week rate" : "รายสัปดาห์", company.weekRate, "number")}
        ${field("companyDeposit", en ? "Deposit, 3+ days" : "ค่าประกัน (3 วันขึ้นไป)", company.deposit, "number")}
        ${field("companyDayRate1", en ? "Day rate, 1–2 days" : "รายวัน (1–2 วัน)", company.dayRate1, "number")}
        ${field("companyDeposit1", en ? "Deposit, 1–2 days" : "ค่าประกัน (1–2 วัน)", company.deposit1, "number")}
        ${select("quoteFamily", en ? "Deposit kit type" : "ชุดอุปกรณ์ในใบค่าประกัน", [["",en ? "From type" : "ตามประเภท"],["console","Console"],["switch","Nintendo Switch"],["metaquest","Meta Quest"],["vr","VR"],["ar","Viture / AR"],["smartglasses",en ? "Smart glasses" : "แว่นอัจฉริยะ"],["racing","Racing"],["remoteplay","PS Portal"]], company.family)}
        ${area("companyKitTh", en ? "Deposit kit lines (Thai, one per line)" : "รายการอุปกรณ์ในใบค่าประกัน (ไทย บรรทัดละรายการ)", (company.kitTh || []).join("\n"))}
        ${area("companyKitEn", en ? "Deposit kit lines (English, one per line)" : "รายการอุปกรณ์ในใบค่าประกัน (อังกฤษ)", (company.kitEn || []).join("\n"))}
      </div></details>
    </div>`;
  }
  function readRegistryForm(key){
    const form = document.querySelector(`[data-reg-form="${CSS.escape(String(key))}"]`);
    const payload = {};
    form?.querySelectorAll("[data-reg-field]").forEach(input => {
      const name = input.dataset.regField;
      payload[name] = input.type === "checkbox" ? input.checked : input.value.trim();
    });
    for(const name of ["companyKitTh", "companyKitEn"]) if(typeof payload[name] === "string") payload[name] = payload[name].split(/\n/).map(line => line.trim()).filter(Boolean);
    return payload;
  }
  async function saveRegistryDevice(key){
    const en = state.lang === "en";
    const status = document.querySelector(`[data-registry-status="${CSS.escape(String(key))}"]`);
    const payload = readRegistryForm(key);
    if(!payload.name || !payload.includedTh || !payload.includedEn || !(Number(payload.dailyRate) > 0) || !(Number(payload.weeklyRate) > 0) || !(Number(payload.securityDeposit) > 0)){
      if(status) status.textContent = en ? "Fill in the name, rates, deposit and what's included in both languages." : "กรอกชื่อ ค่าเช่า ค่าประกัน และอุปกรณ์ที่ได้รับทั้งไทยและอังกฤษให้ครบ";
      return;
    }
    if(status) status.textContent = en ? "Saving…" : "กำลังบันทึก…";
    try{
      const isNew = key === "new";
      const response = await fetch(`${CONFIG.apiBase}/api/admin/devices${isNew ? "" : `/${encodeURIComponent(key)}`}`, {
        method:isNew ? "POST" : "PUT",
        headers:{"Content-Type":"application/json",Authorization:`Bearer ${state.adminToken}`},
        body:JSON.stringify(payload),
      });
      const result = await response.json().catch(() => ({}));
      if(!response.ok || result.ok === false) throw new Error(result.error || `HTTP ${response.status}`);
      clearAdminFieldDrafts("adminConsoles");
      await loadDeviceRegistry();
      toast(en ? "Saved to the device registry" : "บันทึกลงทะเบียนเครื่องแล้ว");
    }catch(error){
      if(status) status.textContent = (en ? "Not saved: " : "บันทึกไม่สำเร็จ: ") + error.message;
    }
  }
  function adminConsoleRow(c){
    const img = getConsoleImage(c);
    return `<div class="admin-item">
      <div class="admin-item-head"><div class="admin-thumb">${img?`<img src="${esc(img)}">`:esc(c.icon)}</div><div class="admin-main"><b>${esc(c.name)}</b><small>${esc(c.type)} | ${esc(c.brand)} | ${money(c.rate)}/${tr("day")} | ${esc(c.gamePlatform || "-")}</small></div><button class="btn" data-edit-console="${esc(String(c.id))}" type="button">${tr("edit")}</button><button class="btn danger" data-delete-console="${esc(String(c.id))}" type="button">${tr("delete")}</button></div>
      <div class="admin-edit" id="editConsole-${esc(String(c.id))}">
        <div class="grid2">
          <div class="field"><label class="label">Name TH</label><input class="input" data-c-field="name" value="${esc(c.name)}"></div>
          <div class="field"><label class="label">Name EN</label><input class="input" data-c-field="nameEn" value="${esc(c.nameEn)}"></div>
          <div class="field"><label class="label">Rate</label><input class="input" type="number" value="${esc(c.rate)}" readonly></div>
          <div class="field"><label class="label">Weekly</label><input class="input" type="number" value="${esc(c.weekly)}" readonly></div>
          <div class="field"><label class="label">Deposit</label><input class="input" type="number" value="${esc(c.deposit)}" readonly></div>
          <div class="field"><label class="label">Type</label><select class="input" data-c-field="type">${typeOptions(c.type)}</select></div>
          <div class="field"><label class="label">Brand</label><select class="input" data-c-field="brand">${brandOptions(c.brand)}</select></div>
          <div class="field"><label class="label">Platform ID</label><input class="input" data-c-field="gamePlatform" value="${esc(c.gamePlatform)}"></div>
          <div class="field"><label class="label">Ready Date</label><input class="input" type="date" data-c-field="readyDate" value="${esc(c.readyDate)}"></div>
          <div class="field"><label class="label">Image URL</label><input class="input" data-c-image value="${esc(img)}"></div>
          <div class="field"><label class="label">Details TH</label><textarea class="input" data-c-field="detailsTh">${esc(c.detailsTh.join("\n"))}</textarea></div>
          <div class="field"><label class="label">Details EN</label><textarea class="input" data-c-field="detailsEn">${esc(c.detailsEn.join("\n"))}</textarea></div>
        </div>
        <label class="option-row" style="margin-top:12px"><input type="checkbox" data-c-field="showGameButton" ${c.showGameButton?"checked":""}><div><b>Show game picker</b></div></label>
        <p class="hint">${state.lang === "en" ? "Edit rates and deposits in Prices & deposits." : "แก้ค่าเช่าและค่าประกันในแท็บ ราคาและค่าประกัน"}</p>
        <button class="btn primary" data-save-console="${esc(String(c.id))}" type="button">${tr("save")}</button>
        ${adminRegistryEditHtml(c)}
      </div>
    </div>`;
  }
  function adminRegistryEditHtml(c){
    const device = deviceRegistry.find(item => Number(item.rowNumber) === Number(c.registryRow));
    if(!device) return "";
    const en = state.lang === "en";
    return `<details style="margin-top:12px"><summary><b>${en ? "Edit in the device registry (every system)" : "แก้ในทะเบียนเครื่อง (ทุกระบบ)"}</b>${c.fromRegistry ? ` · <span class="hint">${en ? "this card comes from the registry" : "การ์ดนี้มาจากทะเบียน"}</span>` : ""}</summary>
      ${adminRegistryFormHtml(String(device.rowNumber), device)}
      <button class="btn primary" data-registry-save="${esc(String(device.rowNumber))}" type="button">${en ? "Save to registry" : "บันทึกลงทะเบียน"}</button>
      <span class="hint" data-registry-status="${esc(String(device.rowNumber))}"></span></details>`;
  }
  function typeOptions(selected="console"){ return [["console","Console"],["vr","VR & AR"],["handheld","PC Handheld"],["racing","Racing"]].map(([v,l]) => `<option value="${v}" ${selected===v?"selected":""}>${l}</option>`).join(""); }
  function brandOptions(selected="other"){ return Object.keys(BRAND_META).map(k => `<option value="${k}" ${selected===k?"selected":""}>${brandLabel(k)}</option>`).join(""); }
  function addConsoleFromAdmin(){
    const name = byId("newName").value.trim();
    if(!name) return alert("Name required");
    const rate = Number(byId("newRate").value) || 300;
    const pack = ratePack(rate);
    const c = normalizeConsole({id:`custom_${Date.now()}`,name,nameEn:byId("newNameEn").value.trim() || name,rate,weekly:pack.weekly,deposit:pack.deposit,type:byId("newType").value,brand:byId("newBrand").value,gamePlatform:byId("newPlatform").value,showGameButton:byId("newShowGame").checked});
    state.consoles.push(c);
    const img = byId("newImage").value.trim();
    if(img) state.images[String(c.id)] = img;
    saveAndRenderAdmin("Console added");
  }
  function saveConsoleFromAdmin(id){
    const c = consoleById(id);
    const box = byId(`editConsole-${id}`);
    if(!c || !box) return;
    $$("[data-c-field]", box).forEach(el => {
      const key = el.dataset.cField;
      if(key === "showGameButton") c[key] = el.checked;
      else if(["rate","weekly","deposit"].includes(key)) c[key] = Number(el.value) || 0;
      else if(["detailsTh","detailsEn"].includes(key)) c[key] = el.value.split(/\n+/).map(x => x.trim()).filter(Boolean);
      else c[key] = el.value.trim();
    });
    c.brand = normalizeBrand(c.brand);
    c.gamePlatform = normalizePlatform(c.gamePlatform, c);
    const img = $("[data-c-image]", box).value.trim();
    if(img) state.images[String(id)] = img; else delete state.images[String(id)];
    saveAndRenderAdmin("Console saved");
  }
  function deleteConsole(id){
    if(!confirm("Delete console?")) return;
    state.consoles = state.consoles.filter(c => String(c.id) !== String(id));
    delete state.images[String(id)];
    saveAndRenderAdmin("Console deleted");
  }
  function adminHomeHtml(){
    const sections = ["highlight","newGames"].map(sectionKey => {
      const s = state.home[sectionKey];
      return `<div class="card"><h3>${esc(sectionKey)}</h3>
        <label class="option-row"><input type="checkbox" data-home-enabled="${sectionKey}" ${s.enabled?"checked":""}><div><b>Enabled</b></div></label>
        <div class="grid2">
          <div class="field"><label class="label">Title TH</label><input class="input" data-home-title-th="${sectionKey}" value="${esc(s.titleTh)}"></div>
          <div class="field"><label class="label">Title EN</label><input class="input" data-home-title-en="${sectionKey}" value="${esc(s.titleEn)}"></div>
          <div class="field"><label class="label">Subtitle TH</label><input class="input" data-home-subtitle-th="${sectionKey}" value="${esc(s.subtitleTh)}"></div>
          <div class="field"><label class="label">Subtitle EN</label><input class="input" data-home-subtitle-en="${sectionKey}" value="${esc(s.subtitleEn)}"></div>
        </div>
        <div class="admin-list" style="margin-top:12px">${s.items.map(item => adminHomeItem(sectionKey,item)).join("")}</div>
        <button class="btn" data-add-home="${sectionKey}" type="button">${tr("add")}</button>
      </div>`;
    }).join("");
    return `${adminHeroCarouselHtml()}<div class="admin-home-sections">${sections}</div><button class="btn primary" id="saveHome" type="button" style="margin-top:14px">${tr("save")}</button>`;
  }
  function adminHeroCarouselHtml(){
    const carousel = heroCarouselDraft || state.home.carousel;
    const disabled = heroAdminBusy ? "disabled" : "";
    return `<div class="card" data-hero-admin style="margin-bottom:14px"><h3>${esc(tr("heroCarousel"))}</h3>
      <p class="hint">${esc(tr("heroSpecs"))}</p>
      <label class="option-row"><input id="heroEnable" type="checkbox" ${carousel.enabled ? "checked" : ""} ${disabled}> ${esc(tr("heroEnable"))}</label>
      <label class="field"><span class="label">${esc(tr("heroSeconds"))}</span><input class="input" id="heroSeconds" type="number" min="3" max="60" required value="${esc(carousel.seconds)}" ${disabled}></label>
      <label class="field"><span class="label">${esc(tr("heroUpload"))}</span><input id="heroUpload" type="file" accept="image/jpeg,image/png,image/webp" multiple ${disabled}></label>
      <div class="hero-admin-save">
        <button type="button" class="btn primary" id="heroSave" ${disabled}>${esc(tr("heroSave"))}</button>
        <span id="heroAdminStatus" class="hint hero-admin-status" role="status" data-error="${!!heroAdminStatus?.error}">${esc(heroAdminStatusText())}</span>
      </div>
      <div class="hero-admin-slider">${carousel.items.length ? carousel.items.map((item,index) => {
        const thumbnail = state.lang === "en" && !item.sameImage && item.urlEn ? item.urlEn : item.url;
        return `<details class="admin-item hero-admin-slide" data-hero-row="${index}" ${heroAdminExpanded[index] ? "open" : ""}>
          <summary class="hero-admin-summary">
            <span class="hero-admin-image" data-hero-image="${esc(thumbnail)}" aria-hidden="true"></span>
            <b class="hero-admin-index">${esc(heroAdminSlideTitle(item,index))}</b>
          </summary>
          <div class="hero-admin-editor">
            <div class="hero-admin-artwork">
              ${heroAdminImageHtml(item.url, item.sameImage ? "heroImageShared" : "heroImageTh", "url", index, disabled)}
              ${item.sameImage ? "" : heroAdminImageHtml(item.urlEn, "heroImageEn", "urlEn", index, disabled)}
            </div>
            <div>
              <label class="option-row"><input type="checkbox" data-hero-field="sameImage" data-index="${index}" ${item.sameImage ? "checked" : ""} ${disabled}> ${esc(tr("heroSameImage"))}</label>
              <div class="grid2">
                <label class="field"><span class="label">${esc(tr("heroAltTh"))}</span><input class="input" data-hero-field="altTh" data-index="${index}" value="${esc(item.altTh)}" ${disabled}></label>
                <label class="field"><span class="label">${esc(tr("heroAltEn"))}</span><input class="input" data-hero-field="altEn" data-index="${index}" value="${esc(item.altEn)}" ${disabled}></label>
              </div>
              <label class="field"><span class="label">${esc(tr("heroLink"))}</span><input class="input" inputmode="url" data-hero-field="href" data-index="${index}" value="${esc(item.href || "")}" placeholder="https://…" ${disabled}></label>
              <div class="hint">${esc(tr("heroLinkHelp"))}</div>
              <div class="hero-admin-actions">
                <button type="button" class="btn" data-hero-edit="up:${index}" ${index===0?"disabled":disabled}>${esc(tr("heroUp"))}</button>
                <button type="button" class="btn" data-hero-edit="down:${index}" ${index===carousel.items.length-1?"disabled":disabled}>${esc(tr("heroDown"))}</button>
                <button type="button" class="btn danger" data-hero-edit="remove:${index}" ${disabled}>${esc(tr("delete"))}</button>
              </div>
            </div>
          </div>
        </details>`;
      }).join("") : esc(tr("heroEmpty"))}</div>
    </div>`;
  }
  function heroAdminSlideTitle(item,index){
    const title = state.lang === "en" ? item.altEn || item.altTh : item.altTh || item.altEn;
    return `${index+1}. ${title || tr("heroDefaultAlt")}`;
  }
  function heroAdminImageHtml(url,label,field,index,disabled){
    return `<div>
      <span class="label">${esc(tr(label))}</span>
      <figure class="hero-admin-image" ${url ? `data-hero-image="${esc(url)}"` : ""}>
        <span>${esc(tr(url ? "heroImageLoading" : "heroAddEnglish"))}</span>
      </figure>
      <label class="field"><span class="label">${esc(tr(url ? "heroReplaceImage" : "heroAddEnglish"))}</span>
        <input type="file" accept="image/jpeg,image/png,image/webp" data-hero-replace="${field}" data-index="${index}" ${disabled}>
      </label>
    </div>`;
  }
  function renderHeroAdminPreviews(root=document){
    const selector = ".hero-admin-summary [data-hero-image], .hero-admin-slide[open] .hero-admin-editor [data-hero-image]";
    root.querySelectorAll(selector).forEach(preview => {
      if(preview.dataset.loading || preview.querySelector("img")) return;
      preview.dataset.loading = "true";
      void loadHeroImage(preview.dataset.heroImage).then(src => {
        if(!preview.isConnected) return;
        const image = new Image();
        image.alt = "";
        image.src = src;
        preview.replaceChildren(image);
      }).catch(() => {
        if(preview.tagName === "FIGURE") preview.textContent = tr("heroImageError");
      }).finally(() => { delete preview.dataset.loading; });
    });
  }
  function focusHeroAdminField(selector,index){
    const field = $(`${selector}[data-index="${index}"]`);
    if(!field) return;
    heroAdminExpanded[index] = true;
    field.closest("[data-hero-row]").open = true;
    field.focus();
  }
  function heroAdminStatusText(){
    return heroAdminStatus ? tr(heroAdminStatus.key).replace("{number}",heroAdminStatus.number || "") : "";
  }
  function setHeroAdminStatus(key, error=false, number){
    heroAdminStatus = key ? {key,error,number} : undefined;
    const el = byId("heroAdminStatus");
    if(el){ el.textContent = heroAdminStatusText(); el.dataset.error = String(error); }
  }
  function readHeroCarouselAdmin(){
    if(!byId("heroEnable")) return;
    $$("[data-hero-row]").forEach(row => { heroAdminExpanded[Number(row.dataset.heroRow)] = row.open; });
    const carousel = structuredClone(heroCarouselDraft || state.home.carousel);
    $$("[data-hero-field]").forEach(el => {
      const item = carousel.items[Number(el.dataset.index)];
      if(item) item[el.dataset.heroField] = el.type === "checkbox" ? el.checked : el.value;
    });
    heroCarouselDraft = {...carousel,enabled:byId("heroEnable").checked,seconds:byId("heroSeconds").value};
  }
  async function publishHeroCarousel(){
    if(heroAdminBusy) return;
    if(!localStorage.getItem(LS.gistToken)){ setHeroAdminStatus("heroNeedsSync",true); return; }
    readHeroCarouselAdmin();
    const draft = heroCarouselDraft;
    const invalid = draft.items.findIndex(item => item.href?.trim() && !heroDestination(item.href));
    if(invalid !== -1){
      setHeroAdminStatus("heroLinkInvalid",true,invalid+1);
      focusHeroAdminField('[data-hero-field="href"]',invalid);
      return;
    }
    const missingEnglish = draft.items.findIndex(item => !item.sameImage && !item.urlEn);
    if(draft.enabled && missingEnglish !== -1){
      setHeroAdminStatus("heroNeedsEnglish",true,missingEnglish+1);
      focusHeroAdminField('[data-hero-replace="urlEn"]',missingEnglish);
      return;
    }
    if(draft.enabled && !draft.items.length){ setHeroAdminStatus("heroNeedsImage",true); return; }
    if(!byId("heroSeconds").reportValidity()) return;
    const carousel = normalizeHeroCarousel(draft);
    heroAdminBusy = true;
    setHeroAdminStatus("heroSaving");
    renderAdmin();
    try{
      clearTimeout(state.autoPushTimer);
      await gistPush(false,{...state.home,carousel},AbortSignal.timeout(20000));
      state.home.carousel = carousel;
      heroCarouselDraft = undefined;
      saveLocal();
      render();
      setHeroAdminStatus(carousel.enabled ? "heroEnabledSaved" : "heroDisabledSaved");
    }catch{ setHeroAdminStatus("heroFailed",true); }
    finally{ heroAdminBusy = false; renderAdmin(); }
  }
  async function uploadHeroImages(input){
    const files = [...input.files];
    if(!files.length || heroAdminBusy) return;
    const token = localStorage.getItem(LS.gistToken);
    const gist = localStorage.getItem(LS.gistId) || CONFIG.defaultGistId;
    if(!token || !/^[a-f0-9]+$/i.test(gist)){ input.value = ""; setHeroAdminStatus("heroNeedsSync",true); return; }
    readHeroCarouselAdmin();
    const {heroReplace,index} = input.dataset;
    const item = heroCarouselDraft.items[Number(index)];
    heroAdminBusy = true;
    setHeroAdminStatus("heroUploadBusy");
    renderAdmin();
    const added = [];
    try{
      for(const file of files){
        if(!/^image\/(jpeg|png|webp)$/.test(file.type) || file.size > 20*1024*1024) throw new Error("invalid");
        const image = await createImageBitmap(file);
        const canvas = document.createElement("canvas");
        try{
          const scale = Math.min(1, 1600/image.width, 800/image.height);
          canvas.width = Math.max(1, Math.round(image.width*scale));
          canvas.height = Math.max(1, Math.round(image.height*scale));
          canvas.getContext("2d").drawImage(image,0,0,canvas.width,canvas.height);
        }finally{ image.close(); }
        const name = `rental-hero-${crypto.randomUUID()}.txt`;
        const encoded = canvas.toDataURL("image/webp",0.86);
        const content = encoded.startsWith("data:image/webp;") ? encoded : canvas.toDataURL("image/jpeg",0.86);
        const response = await fetch(`https://api.github.com/gists/${gist}`,{
          method:"PATCH", headers:{Authorization:`token ${token}`,"Content-Type":"application/json"},
          body:JSON.stringify({files:{[name]:{content}}}),
          signal:AbortSignal.timeout(20000),
        });
        if(!response.ok) throw new Error("upload");
        const json = await response.json();
        const slide = normalizeHeroCarousel({items:[{url:json.files?.[name]?.raw_url}]}).items[0];
        if(!slide) throw new Error("upload");
        added.push(slide);
      }
      setHeroAdminStatus("heroUploaded");
    }catch(error){ setHeroAdminStatus(error.message === "invalid" ? "heroInvalid" : "heroFailed",true); }
    finally{
      if(heroReplace){
        if(item && added.length) item[heroReplace] = added[0].url;
      }else heroCarouselDraft.items.push(...added);
      heroAdminBusy = false;
      if(byId("adminOverlay").classList.contains("open")) renderAdmin();
    }
  }

  function homeToneOptions(selected="red"){
    return ["red","blue","green","amber","dark"].map(tone => `<option value="${tone}" ${selected===tone?"selected":""}>${tone}</option>`).join("");
  }
  function adminHomeItem(sectionKey,item){
    return `<div class="admin-item"><div class="admin-edit open"><div class="grid2">
      <div class="field"><label class="label">Badge TH</label><input class="input" data-hi="${sectionKey}:${item.id}:badgeTh" value="${esc(item.badgeTh)}"></div>
      <div class="field"><label class="label">Badge EN</label><input class="input" data-hi="${sectionKey}:${item.id}:badgeEn" value="${esc(item.badgeEn)}"></div>
      <div class="field"><label class="label">Title TH</label><input class="input" data-hi="${sectionKey}:${item.id}:titleTh" value="${esc(item.titleTh)}"></div>
      <div class="field"><label class="label">Title EN</label><input class="input" data-hi="${sectionKey}:${item.id}:titleEn" value="${esc(item.titleEn)}"></div>
      <div class="field"><label class="label">Subtitle TH</label><input class="input" data-hi="${sectionKey}:${item.id}:subtitleTh" value="${esc(item.subtitleTh)}"></div>
      <div class="field"><label class="label">Subtitle EN</label><input class="input" data-hi="${sectionKey}:${item.id}:subtitleEn" value="${esc(item.subtitleEn)}"></div>
      <div class="field"><label class="label">Image URL</label><input class="input" data-hi="${sectionKey}:${item.id}:image" value="${esc(item.image)}"></div>
      <div class="field"><label class="label">URL</label><input class="input" data-hi="${sectionKey}:${item.id}:url" value="${esc(item.url)}"></div>
      <div class="field"><label class="label">Tone</label><select class="input" data-hi="${sectionKey}:${item.id}:overlayTone">${homeToneOptions(item.overlayTone)}</select></div>
      </div><label class="option-row"><input type="checkbox" data-hi-active="${sectionKey}:${item.id}" ${item.active?"checked":""}><div><b>Active</b></div></label><button class="btn danger" data-delete-home="${sectionKey}:${item.id}" type="button">${tr("delete")}</button></div></div>`;
  }
  function saveHomeFromAdmin(){
    ["highlight","newGames"].forEach(key => {
      state.home[key].enabled = $(`[data-home-enabled="${key}"]`)?.checked ?? true;
      state.home[key].titleTh = $(`[data-home-title-th="${key}"]`)?.value.trim() || state.home[key].titleTh;
      state.home[key].titleEn = $(`[data-home-title-en="${key}"]`)?.value.trim() || state.home[key].titleEn;
      state.home[key].subtitleTh = $(`[data-home-subtitle-th="${key}"]`)?.value.trim() || "";
      state.home[key].subtitleEn = $(`[data-home-subtitle-en="${key}"]`)?.value.trim() || "";
    });
    $$("[data-hi]").forEach(el => {
      const [section,id,field] = el.dataset.hi.split(":");
      const item = state.home[section].items.find(x => x.id === id);
      if(item) item[field] = el.value.trim();
    });
    $$("[data-hi-active]").forEach(el => {
      const [section,id] = el.dataset.hiActive.split(":");
      const item = state.home[section].items.find(x => x.id === id);
      if(item) item.active = el.checked;
    });
    saveAndRenderAdmin("Home saved");
  }
  function addHomeItem(section){
    state.home[section].items.push(normalizeHomeItem({id:`itm_${Date.now()}`, titleTh:"รายการใหม่", titleEn:"New item", badgeTh:"New", badgeEn:"New", url:section==="highlight"?"#calculator":"game_index.html"}));
    saveAndRenderAdmin("Home item added");
  }
  function deleteHomeItem(value){
    const [section,id] = value.split(":");
    state.home[section].items = state.home[section].items.filter(x => x.id !== id);
    saveAndRenderAdmin("Home item deleted");
  }
  function adminFaqHtml(){
    return `<div class="admin-list">${state.faq.map((f,i) => `<div class="admin-item"><div class="admin-edit open"><div class="grid2">
      <div class="field"><label class="label">Question TH</label><input class="input" data-faq="${i}:qTh" value="${esc(f.qTh)}"></div>
      <div class="field"><label class="label">Answer TH</label><input class="input" data-faq="${i}:aTh" value="${esc(f.kind === "noContractTerms" ? pricingExplanation("th") : f.aTh)}" ${f.kind === "noContractTerms" ? "readonly" : ""}></div>
      <div class="field"><label class="label">Question EN</label><input class="input" data-faq="${i}:qEn" value="${esc(f.qEn)}"></div>
      <div class="field"><label class="label">Answer EN</label><input class="input" data-faq="${i}:aEn" value="${esc(f.kind === "noContractTerms" ? pricingExplanation("en") : f.aEn)}" ${f.kind === "noContractTerms" ? "readonly" : ""}></div>
      </div><button class="btn danger" data-delete-faq="${i}" type="button">${tr("delete")}</button></div></div>`).join("")}</div><button class="btn" id="addFaq" type="button">${tr("add")}</button><button class="btn primary" id="saveFaq" type="button">${tr("save")}</button>`;
  }
  function saveFaqFromAdmin(){
    $$("[data-faq]").forEach(el => {
      const [idx,key] = el.dataset.faq.split(":");
      const item = state.faq[Number(idx)];
      if(!item || el.readOnly) return;
      const value = el.value.trim();
      // Changed here: the shop's words, which normalizeFaq keeps.
      if(value !== String(item[key] || "").trim()) item.custom = true;
      item[key] = value;
    });
    state.faq = normalizeFaq(state.faq);
    faqDraftDirty = false;
    saveAndRenderAdmin("FAQ saved");
  }
  function adminReviewsHtml(){
    const social = state.social;
    const field = (key, label, type = "text") => `<div class="field"><label class="label">${label}</label><input class="input" type="${type}" data-social="${key}" value="${esc(social[key])}"></div>`;
    const rows = social.reviews.map((review, index) => `<div class="admin-item"><div class="admin-edit open"><div class="grid2">
      <div class="field"><label class="label">Name</label><input class="input" data-review="${index}:name" value="${esc(review.name)}"></div>
      <div class="field"><label class="label">Source</label><select class="input" data-review="${index}:source"><option value="google" ${review.source==="google"?"selected":""}>Google Maps</option><option value="facebook" ${review.source==="facebook"?"selected":""}>Facebook</option></select></div>
      <div class="field"><label class="label">Stars (1-5)</label><input class="input" type="number" min="1" max="5" data-review="${index}:stars" value="${esc(review.stars)}"></div>
      <div class="field"><label class="label">Show on page</label><select class="input" data-review="${index}:active"><option value="1" ${review.active!==false?"selected":""}>Yes</option><option value="0" ${review.active===false?"selected":""}>No</option></select></div>
      <div class="field wide"><label class="label">Review text (exactly as the customer wrote it)</label><textarea class="input" rows="3" data-review="${index}:text">${esc(review.text)}</textarea></div>
      </div><button class="btn danger" data-delete-review="${index}" type="button">${tr("delete")}</button></div></div>`).join("");
    const highlightRows = social.highlights.map((item, index) => `<div class="admin-item"><div class="admin-edit open"><div class="grid2">
      <div class="field"><label class="label">Title TH</label><input class="input" data-highlight="${index}:titleTh" value="${esc(item.titleTh)}"></div>
      <div class="field"><label class="label">Title EN</label><input class="input" data-highlight="${index}:titleEn" value="${esc(item.titleEn)}"></div>
      <div class="field wide"><label class="label">Image path or URL</label><input class="input" data-highlight="${index}:image" value="${esc(item.image)}"></div>
      <div class="field wide"><label class="label">Facebook detail URL</label><input class="input" data-highlight="${index}:url" value="${esc(item.url)}"></div>
      <div class="field"><label class="label">Show on page</label><select class="input" data-highlight="${index}:active"><option value="1" ${item.active!==false?"selected":""}>Yes</option><option value="0" ${item.active===false?"selected":""}>No</option></select></div>
      </div><button class="btn danger" data-delete-highlight="${index}" type="button">${tr("delete")}</button></div></div>`).join("");
    return `<div class="card"><h3>Trust strip</h3>
      <label class="option-row"><input type="checkbox" id="socialEnabled" ${social.enabled?"checked":""}><div><b>Show trust strip and reviews</b></div></label>
      <label class="option-row"><input type="checkbox" id="socialAutoplay" ${social.autoplay?"checked":""}><b>${esc(tr("reviewAutoplay"))}</b></label>
      <button class="btn" id="saveReviewsTop" type="button"${reviewsSaving ? " disabled" : ""}>${tr("save")}</button>
      <div class="grid2">
        ${field("googleRating","Google rating")}
        ${field("googleCount","Google review count")}
        ${field("facebookRecommend","Facebook recommend %")}
        ${field("facebookCount","Facebook review count")}
        ${field("followers","Facebook followers")}
      </div>
      <label class="option-row"><input type="checkbox" id="socialVerified" ${social.verified?"checked":""}><div><b>Verified page badge</b></div></label>
      <p class="hint">Google: ${esc(CONFIG.googleMapsUrl)}<br>Facebook: ${esc(CONFIG.facebookPageUrl)}</p>
      <p class="hint">${social.googleAuto
        ? `Google sync: rating ${esc(social.googleAuto.rating || "-")} from ${esc(social.googleAuto.count || "-")} ratings, ${(social.googleAuto.reviews || []).length} reviews, last run ${esc(displayDate((social.googleAuto.syncedAt || "").slice(0,10)))}. These override the Google fields above.`
        : "Google sync has not run yet, so the Google fields above are used."}</p>
      <p class="hint">${social.facebookAuto
        ? `Facebook sync: ${esc(social.facebookAuto.followers || "-")} followers, last run ${esc(displayDate((social.facebookAuto.syncedAt || "").slice(0,10)))}. This overrides the Facebook followers field above.`
        : "Facebook sync has not run yet, so the Facebook followers field above is used."}</p>
    </div>
    <div class="admin-list">${rows}</div>
    <button class="btn" id="addReview" type="button">${tr("add")}</button>
    <div class="card" style="margin-top:18px"><h3>Customer Reviews &amp; Past Events</h3>
      <div class="field"><label class="label">View all details URL</label><input class="input" data-social="highlightsUrl" value="${esc(social.highlightsUrl)}"></div>
      <p class="hint">Images are displayed in a square 1:1 frame. Changes are included in socialProof when pushing to Gist.</p>
    </div>
    <div class="admin-list">${highlightRows}</div>
    <button class="btn" id="addHighlight" type="button">${tr("add")}</button>
    <button class="btn primary" id="saveReviews" type="button"${reviewsSaving ? " disabled" : ""}>${tr("save")}</button>`;
  }
  async function saveReviewsFromAdmin(){
    if(reviewsSaving) return;
    $$("[data-social]", byId("adminReviews")).forEach(el => { state.social[el.dataset.social] = el.value.trim(); });
    state.social.enabled = byId("socialEnabled").checked;
    state.social.autoplay = byId("socialAutoplay").checked;
    state.social.verified = byId("socialVerified").checked;
    $$("[data-review]").forEach(el => {
      const [index, key] = el.dataset.review.split(":");
      const review = state.social.reviews[Number(index)];
      if(!review) return;
      if(key === "active") review.active = el.value === "1";
      else if(key === "stars") review.stars = Number(el.value) || 5;
      else review[key] = el.value.trim();
    });
    $$("[data-highlight]").forEach(el => {
      const [index, key] = el.dataset.highlight.split(":");
      const item = state.social.highlights[Number(index)];
      if(!item) return;
      if(key === "active") item.active = el.value === "1";
      else item[key] = el.value.trim();
    });
    state.social = normalizeSocial(state.social);
    const canSync = Boolean(localStorage.getItem(LS.gistToken));
    reviewsSaving = canSync;
    saveLocal();
    render();
    renderAdmin();
    if(!canSync){ toast(tr("reviewsLocalOnly")); return; }
    clearTimeout(state.autoPushTimer);
    try{
      await gistPush(false, state.home, AbortSignal.timeout(15000));
      toast(tr("reviewsSynced"));
    }catch(error){
      console.warn("Review sync failed", error);
      toast(tr("reviewsSyncFailed"));
    }finally{
      reviewsSaving = false;
      for(const id of ["saveReviews", "saveReviewsTop"]){
        const button = byId(id);
        if(button) button.disabled = false;
      }
    }
  }
  function rentalPromotionAdminHtml(){
    const en = state.lang === "en";
    const campaigns = rentalPromotions.campaigns || [];
    const editing = promotionEditingId === "new"
      ? {id:"",titleTh:"",titleEn:"",enabled:true,startDate:"",endDate:"",startWeekdays:[],days:3,deviceKeys:[],excludedDeviceKeys:[],mode:"fixed",fixedPrice:0,percent:0,pricesByDevice:{},pricesByDailyRate:{}}
      : campaigns.find(c => c.id === promotionEditingId);
    const list = campaigns.map(c => `<div class="admin-item-head"><div class="admin-main"><b>${esc(state.lang === "en" ? c.titleEn : c.titleTh)}</b><small>${c.startDate ? `${esc(c.startDate)} – ${esc(c.endDate)}` : (en ? "Every week" : "ทุกสัปดาห์")} · ${c.days} ${en ? "days" : "วัน"}${(c.excludedDeviceKeys || []).length ? ` · ${en ? "off for" : "ปิดโปร"} ${(c.excludedDeviceKeys || []).length} ${en ? "model(s)" : "รุ่น"}` : ""}</small></div><span class="bg-pill ${c.enabled ? "green" : "red"}">${c.enabled ? (en ? "Active" : "ใช้งานอยู่") : (en ? "Inactive" : "ปิดใช้งาน")}</span><button class="btn" type="button" data-edit-rental-promo="${esc(c.id)}">${tr("edit")}</button><button class="btn danger" type="button" data-delete-rental-promo="${esc(c.id)}">${tr("delete")}</button></div>`).join("");
    const form = !editing ? "" : `<div class="admin-edit open" data-rental-promo-form>
      <h4>${promotionEditingId === "new" ? (en ? "New promotion" : "โปรโมชั่นใหม่") : (en ? "Edit promotion" : "แก้ไขโปรโมชั่น")}</h4>
      <div class="grid2"><label class="field">${en ? "Thai name" : "ชื่อภาษาไทย"}<input class="input" name="titleTh" value="${esc(editing.titleTh)}"></label><label class="field">${en ? "English name" : "ชื่อภาษาอังกฤษ"}<input class="input" name="titleEn" value="${esc(editing.titleEn)}"></label>
      <label class="field">${en ? "First eligible start date" : "วันเริ่มเช่าวันแรกที่ร่วมโปร"}<input class="input" type="date" name="startDate" value="${esc(editing.startDate)}"></label><label class="field">${en ? "Last eligible start date" : "วันเริ่มเช่าวันสุดท้ายที่ร่วมโปร"}<input class="input" type="date" name="endDate" value="${esc(editing.endDate)}"></label>
      <label class="field">${en ? "Rental length (days)" : "ระยะเวลาเช่า (วัน)"}<input class="input" type="number" min="1" max="365" name="days" value="${editing.days}"></label><label class="field">${en ? "Price mode" : "รูปแบบราคา"}<select class="input" name="mode"><option value="fixed" ${editing.mode === "fixed" ? "selected" : ""}>${en ? "Fixed price" : "ราคาที่กำหนด"}</option><option value="percent" ${editing.mode === "percent" ? "selected" : ""}>${en ? "Percent discount" : "ลดเป็นเปอร์เซ็นต์"}</option></select></label>
      <label class="field">${en ? "Fixed rental price" : "ค่าเช่าโปร (บาท)"}<input class="input" type="number" min="0" name="fixedPrice" value="${editing.fixedPrice}"></label><label class="field">${en ? "Discount percent" : "ส่วนลด (%)"}<input class="input" type="number" min="0" max="100" name="percent" value="${editing.percent}"></label>
      <label class="field">${en ? "Device selection" : "เลือกเครื่อง"}<select class="input" name="scope"><option value="all" ${!editing.deviceKeys.length ? "selected" : ""}>${en ? "All devices" : "ทุกเครื่อง"}</option><option value="type">${en ? "By device type" : "ตามประเภทเครื่อง"}</option><option value="devices" ${editing.deviceKeys.length ? "selected" : ""}>${en ? "Individual devices" : "เลือกทีละเครื่อง"}</option></select></label><label class="field">${en ? "Device type" : "ประเภทเครื่อง"}<select class="input" name="deviceType">${["console","handheld","vr","racing"].map(type => `<option value="${type}">${esc(type)}</option>`).join("")}</select></label></div>
      <label class="option-row"><input type="checkbox" name="enabled" ${editing.enabled ? "checked" : ""}><b>${en ? "Enabled" : "เปิดใช้งาน"}</b></label>
      <div class="hint">${en ? "Leave both dates empty for a recurring offer. Choose weekdays below only if needed." : "เว้นวันที่ทั้งสองช่องว่างไว้สำหรับโปรที่ใช้ซ้ำทุกสัปดาห์ เลือกวันในสัปดาห์ด้านล่างได้"}</div>
      <div class="guide-actions">${["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map((day,i) => `<label><input type="checkbox" data-promo-weekday="${i}" ${editing.startWeekdays.includes(i) ? "checked" : ""}> ${day}</label>`).join("")}</div>
      <details class="promo-devices" open><summary>${en ? "Devices in this promotion and fixed prices" : "เครื่องแต่ละรุ่นและราคาโปรรายเครื่อง"}</summary>
        <p class="hint">${en ? "Untick a model to switch this promotion off for it: that model is charged its normal price. A fixed price here overrides the campaign price for that model." : "ติ๊กออก = ปิดโปรนี้สำหรับเครื่องรุ่นนั้น ลูกค้าจ่ายราคาปกติ · ใส่ราคาโปรรายเครื่องเพื่อใช้แทนราคาของโปรนี้"}</p>
        <div class="grid2">${state.consoles.map(c => {const key=promotionKey(c.nameEn || c.name);const on=editing.deviceKeys.length ? editing.deviceKeys.includes(key) : !(editing.excludedDeviceKeys || []).includes(key);return `<div class="field promo-device-row ${on ? "" : "is-off"}"><label class="option-row"><input type="checkbox" data-promo-device="${esc(key)}" data-promo-type="${esc(c.type || "")}" ${on ? "checked" : ""}><span><b>${esc(en ? (c.nameEn || c.name) : (c.name || c.nameEn))}</b><small class="promo-device-state">${on ? (en ? "In this promotion" : "ร่วมโปรนี้") : (en ? "Promotion off · normal price" : "ปิดโปร · ใช้ราคาปกติ")}</small></span></label><input class="input" type="number" min="0" data-promo-device-price="${esc(key)}" value="${Number(editing.pricesByDevice?.[key]) || ""}" placeholder="${en ? "Fixed price for this model (optional)" : "ราคาโปรรายเครื่อง (ถ้ามี)"}" ${on ? "" : "disabled"}></div>`;}).join("")}</div></details>
      <details><summary>${en ? "Fixed prices by daily rate" : "ราคาโปรตามเรทรายวัน"}</summary><div class="grid2">${[...new Set(state.consoles.map(c => Number(c.rate)))].sort((a,b)=>a-b).map(rate => `<label class="field">${money(rate)} / ${en ? "day" : "วัน"}<input class="input" type="number" min="0" data-promo-rate="${rate}" value="${Number(editing.pricesByDailyRate?.[rate]) || 0}"></label>`).join("")}</div></details>
      <div class="guide-actions"><button class="btn primary" type="button" id="saveRentalPromotion">${en ? "Save and sync promotion" : "บันทึกและซิงก์โปรโมชั่น"}</button><button class="btn" type="button" id="cancelRentalPromotion">${en ? "Cancel" : "ยกเลิก"}</button></div><p class="hint" id="rentalPromotionStatus"></p>
    </div>`;
    return `<div class="card"><h3>${en ? "Rental promotions" : "โปรโมชั่นค่าเช่า"}</h3><p class="hint">${en ? "Current offers, shared with the booking page, Delivery App and LINE cards." : "โปรที่ใช้ร่วมกันระหว่างหน้าเว็บ Delivery App และการ์ด LINE"}</p><div class="admin-list">${list}</div><button class="btn" type="button" id="addRentalPromotion">${en ? "Add promotion" : "เพิ่มโปรโมชั่น"}</button>${form}</div>`;
  }
  function adminThemePreviewHtml(){
    const appearance = globalThis.AJAppearance?.state;
    if(!appearance?.showControls) return "";
    return `<div class="card"><h3>${tr("themePreview")}</h3><p class="hint">${tr(appearance.locked ? "themeLocked" : "themePreviewHelp")}</p>
      <button id="adminThemePreviewSwitch" type="button" class="btn" role="switch" aria-label="${tr("themePreview")}" aria-checked="${appearance.canChoose}"${appearance.locked || appearance.saving ? " disabled" : ""}>${tr(appearance.canChoose ? "themePreviewOff" : "themePreviewOn")}</button></div>`;
  }
  function adminSettingsHtml(){
    return `<div id="adminThemePreview">${adminThemePreviewHtml()}</div>${rentalPromotionAdminHtml()}${adminWisePaymentHtml()}<div class="card"><h3>Feature Settings</h3>
      <label class="option-row"><input type="checkbox" id="setRet" ${state.retEnabled?"checked":""}><div><b>Returning customer discount 10%</b></div></label>
      <label class="option-row"><input type="checkbox" id="setBoardGame" ${state.boardGameEnabled?"checked":""}><div><b>Show board-game bundle</b><div class="hint">Hidden from customers when disabled</div></div></label>
      <h3 style="margin-top:18px">Promotions</h3>
      ${promoAdmin("console")} ${promoAdmin("bg")}
    </div><button class="btn primary" id="saveSettings" type="button">${tr("save")}</button>`;
  }
  function promoAdmin(kind){
    const p = state.promos[kind];
    return `<div class="card"><h3>${kind}</h3><label class="option-row"><input type="checkbox" data-promo-enabled="${kind}" ${p.enabled?"checked":""}><div><b>Enabled</b></div></label><div class="grid2"><div class="field"><label class="label">Mode</label><select class="input" data-promo-mode="${kind}"><option value="percent" ${p.mode==="percent"?"selected":""}>Percent</option><option value="fixed" ${p.mode==="fixed"?"selected":""}>Fixed</option></select></div><div class="field"><label class="label">Value</label><input class="input" type="number" data-promo-value="${kind}" value="${esc(p.value)}"></div></div></div>`;
  }
  function saveSettings(){
    state.retEnabled = byId("setRet").checked;
    state.boardGameEnabled = byId("setBoardGame").checked;
    if(!state.boardGameEnabled){ state.calc.boardgames = []; state.calc.bgOpen = false; }
    ["console","bg"].forEach(kind => {
      state.promos[kind] = {
        enabled: $(`[data-promo-enabled="${kind}"]`).checked,
        mode: $(`[data-promo-mode="${kind}"]`).value,
        value: Number($(`[data-promo-value="${kind}"]`).value) || 0
      };
    });
    saveAndRenderAdmin("Settings saved");
  }
  function adminSyncHtml(){
    const gid = localStorage.getItem(LS.gistId) || CONFIG.defaultGistId;
    const tok = localStorage.getItem(LS.gistToken) || "";
    return `<div class="card"><h3>GitHub Gist Sync</h3><div class="grid2"><div class="field"><label class="label">Gist ID</label><input class="input" id="gistId" value="${esc(gid)}"></div><div class="field"><label class="label">Token</label><input class="input" id="gistToken" type="password" value="${esc(tok)}"></div></div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px"><button class="btn" id="saveGist" type="button">${tr("save")}</button><button class="btn" id="pullGist" type="button">${tr("pull")}</button><button class="btn primary" id="pushGist" type="button">${tr("push")}</button><button class="btn" id="createGist" type="button">Create New</button></div><p class="hint" id="syncStatus"></p></div>`;
  }
  async function loadAdminControllers(){
    adminControllers.loading = true;
    try{ applyAdminControllers(await adminGrowthFetch("/api/admin/controller-stock")); }
    catch{ adminControllers.error = true; }
    adminControllers.loading = false;
    if(state.adminTab === "addons") renderAdmin();
  }
  function applyAdminControllers(answer){
    if(!Array.isArray(answer?.models) || !answer.models.length) throw new Error("controller_stock");
    Object.assign(adminControllers, {models:answer.models, set:answer.set === true, loaded:true, error:false});
  }
  async function saveAdminControllers(){
    if(adminControllers.saving) return;
    const en = state.lang === "en";
    const totals = {}, typed = {};
    let bad = "";
    adminControllers.models.forEach(model => {
      const text = String(byId(`controllers-${model.id}`)?.value ?? "").trim();
      if(!/^\d{1,2}$/.test(text)) bad = bad || model.name;
      totals[model.id] = Number(text);
      typed[model.id] = text;
    });
    // The page clears its own drafts on Save: kept here until the save has worked.
    adminControllers.typed = typed;
    if(bad){ byId("controllersStatus").textContent = en ? `Enter how many controllers ${bad} has (0-99).` : `ใส่จำนวนจอยของ ${bad} เป็นตัวเลข 0-99`; return; }
    adminControllers.saving = true;
    byId("saveControllers").disabled = true;
    byId("controllersStatus").textContent = en ? "Saving..." : "กำลังบันทึก...";
    try{
      applyAdminControllers(await adminGrowthFetch("/api/admin/controller-stock", {method:"PUT", body:JSON.stringify({totals})}));
      adminControllers.typed = null;
      adminControllers.status = en ? "Saved. The booking page uses these numbers now." : "บันทึกแล้ว หน้าจองใช้จำนวนนี้ทันที";
      accessoryStockState = {key:"", status:"", stock:null, at:0};
    }catch{ adminControllers.status = en ? "Could not save. Nothing was changed; try again." : "บันทึกไม่สำเร็จ ยังไม่มีอะไรเปลี่ยน ลองใหม่อีกครั้ง"; }
    adminControllers.saving = false;
    renderAdmin();
  }
  function adminControllersHtml(){
    const en = state.lang === "en";
    const title = `<h3>${en ? "Extra controllers per model" : "จำนวนจอยเสริมแยกตามรุ่น"}</h3>`;
    if(adminControllers.error) return `<div class="card">${title}<p>${en ? "Could not load the numbers." : "โหลดจำนวนจอยไม่ได้"}</p><button class="btn" id="reloadControllers" type="button">${en ? "Try again" : "ลองใหม่"}</button></div>`;
    if(!adminControllers.loaded) return `<div class="card">${title}<p>${en ? "Loading..." : "กำลังโหลด..."}</p></div>`;
    const pairs = id => id === "sw1" || id === "sw2";
    return `<div class="card">${title}
      <p class="hint">${en
        ? "How many spare controllers the shop has for each model, not counting the ones that come with the console. The booking page, the Bot and the Delivery App stop offering more once they are all booked for the dates."
        : "จำนวนจอยที่ร้านมีไว้ให้เช่าเพิ่ม ไม่รวมจอยที่มากับเครื่อง เมื่อถูกจองครบในช่วงวันนั้น หน้าจอง Bot และแอป Delivery จะไม่ให้เพิ่มอีก"}</p>
      ${adminControllers.set ? "" : `<p class="hint" style="font-weight:700">${en
        ? "Not set yet: PS5 and PS5 Pro share 4 controllers, and Switch 1 and 2 share 8 (4 pairs), until you save."
        : "ยังไม่ได้กำหนด ตอนนี้ PS5 กับ PS5 Pro ใช้จอยร่วมกัน 4 อัน และ Switch 1 กับ 2 ใช้ร่วมกัน 8 อัน (4 คู่) จนกว่าจะกดบันทึก"}</p>`}
      <div class="grid2">${adminControllers.models.map(model => `<div class="field"><label class="label" for="controllers-${esc(model.id)}">${esc(model.name)}</label>
        <input class="input" type="number" inputmode="numeric" min="0" max="99" step="${pairs(model.id) ? 2 : 1}" id="controllers-${esc(model.id)}" value="${esc(adminControllers.typed?.[model.id] ?? model.total ?? "")}" placeholder="${en ? "controllers" : "จำนวน (อัน)"}">
        <span class="hint">${en
          ? `Out today ${model.today} · most booked at once in the next 90 days ${model.peak}${pairs(model.id) ? " · rented in pairs" : ""}`
          : `วันนี้ใช้อยู่ ${model.today} อัน · 90 วันข้างหน้าใช้พร้อมกันสูงสุด ${model.peak} อัน${pairs(model.id) ? " · ให้เช่าเป็นคู่ (2 อัน)" : ""}`}</span></div>`).join("")}</div>
      <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin-top:12px"><button class="btn primary" id="saveControllers" type="button">${en ? "Save controller numbers" : "บันทึกจำนวนจอย"}</button>
      <span class="hint" id="controllersStatus" role="status">${esc(adminControllers.status)}</span></div></div>`;
  }
  function adminAddonsHtml(){
    return `${adminControllersHtml()}<div class="card"><h3>PS5 Bundles</h3>${state.bundles.map((b,i)=>`<div class="admin-item"><div class="admin-edit open"><div class="grid2"><input class="input" data-bundle="${i}:th" value="${esc(b.th)}"><input class="input" data-bundle="${i}:en" value="${esc(b.en)}"><input class="input" data-bundle="${i}:rate" type="number" value="${esc(b.rate)}"><input class="input" data-bundle="${i}:weekly" type="number" value="${esc(b.weekly)}"><input class="input" data-bundle="${i}:deposit" type="number" value="${esc(b.deposit)}"><div class="field"><label class="label">Ready Date</label><input class="input" data-bundle="${i}:readyDate" type="date" value="${esc(b.readyDate || "")}"></div></div><button class="btn danger" data-delete-bundle="${i}" type="button">${tr("delete")}</button></div></div>`).join("")}<button class="btn" id="addBundle" type="button">${tr("add")}</button></div>
    <div class="card"><h3>Accessories</h3>${state.accessories.map((a,i)=>`<div class="admin-item"><div class="admin-edit open"><div class="grid2"><input class="input" data-acc="${i}:th" value="${esc(a.th)}"><input class="input" data-acc="${i}:en" value="${esc(a.en)}"><input class="input" data-acc="${i}:daily" type="number" value="${esc(a.daily)}"><input class="input" data-acc="${i}:weekly" type="number" value="${esc(a.weekly)}"><input class="input" data-acc="${i}:consoleIds" value="${esc(a.consoleIds.join(","))}"></div><button class="btn danger" data-delete-acc="${i}" type="button">${tr("delete")}</button></div></div>`).join("")}<button class="btn" id="addAcc" type="button">${tr("add")}</button></div><button class="btn primary" id="saveAddons" type="button">${tr("save")}</button>`;
  }
  function saveAddons(){
    $$("[data-bundle]").forEach(el => {
      const [i,k] = el.dataset.bundle.split(":");
      if(state.bundles[i]) state.bundles[i][k] = ["rate","weekly","deposit"].includes(k) ? Number(el.value)||0 : el.value.trim();
    });
    $$("[data-acc]").forEach(el => {
      const [i,k] = el.dataset.acc.split(":");
      if(!state.accessories[i]) return;
      if(k === "consoleIds") state.accessories[i][k] = el.value.split(",").map(x=>x.trim()).filter(Boolean);
      else state.accessories[i][k] = ["daily","weekly"].includes(k) ? Number(el.value)||0 : el.value.trim();
    });
    saveAndRenderAdmin("Bundles saved");
  }
  function saveAndRenderAdmin(message){
    saveLocal();
    render();
    renderAdmin();
    scheduleAutoPush();
    toast(message);
  }
  function scheduleAutoPush(){
    clearTimeout(state.autoPushTimer);
    if(!(localStorage.getItem(LS.gistToken) && (localStorage.getItem(LS.gistId) || CONFIG.defaultGistId))) return;
    state.autoPushTimer = setTimeout(() => gistPush(false).catch(console.warn), 1200);
  }
