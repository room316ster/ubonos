(() => {
  const I18N = {
    th: {
      nav_features: "ความสามารถ",
      nav_wallpapers: "วอลเปเปอร์",
      nav_compare: "เทียบความต่าง",
      nav_install: "การติดตั้ง",
      nav_download: "ดาวน์โหลด",
      nav_ota: "อัปเดต APT",
      nav_support: "สนับสนุน",
      nav_faq: "FAQ",
      nav_cta: "ดาวน์โหลด ISO",
      hero_pill: "UBON OS Pro 2026 — Lotus Edition • Debian 13 Trixie • KDE Plasma 6.3.6",
      hero_h1: 'Linux เดสก์ท็อปภาษาไทย<br><span class="grad-text">ครบจบ พร้อมทำงานทันที</span>',
      hero_lead: "ปรับแต่งบนฐาน Debian 13 Trixie ให้คุ้นมือแบบ Windows 11 มาพร้อม LINE, Antigravity IDE, ชุดออฟฟิศไทย TH Sarabun New 16pt, OCR ภาษาไทย, อ่านบัตรประชาชนสมาร์ทการ์ด และอัปเดตอัตโนมัติผ่าน APT Repository",
      hero_btn_dl: "ดาวน์โหลด ISO (5.4 GB)",
      hero_btn_apt: "คลังอัปเดต APT",
      hero_btn_guide: "ดูขั้นตอนติดตั้ง",
      stat_boot: "บูตได้ทุกเครื่อง",
      stat_apps: "พร้อมใช้งานทันที",
      stat_ota: "อัปเดตอัตโนมัติ",
      zoom_hint: "คลิกเพื่อขยายเต็มจอ",
      tab_desktop: "หน้าจอเดสก์ท็อปจริง",
      tab_sunset: "City Sunset Lotus",
      tab_dusk: "Lotus Temple Dusk",
      tab_glass: "Resonance Glass",
      feat_eyebrow: "FEATURES & BUNDLED APPS",
      feat_title: "ทุกเครื่องมือที่คนทำงานไทยต้องการ อยู่ในระบบเดียว",
      feat_sub: "ติดตั้งเสร็จใช้งานได้ทันที ไม่ต้องไล่หาโปรแกรมพื้นฐาน ฟอนต์ไทย หรือสคริปต์ปรับแต่งเอง",
      f1_t: "LINE & แอปทำงานครบ",
      f1_d: "รองรับ LINE หลายผู้ใช้ (Wine 11.23 staging แบบสะอาด), Antigravity IDE & New, Google Chrome และ VLC พร้อมใช้งานทันทีหลังติดตั้ง",
      f2_t: "ชุดเอกสารไทย & ราชการ",
      f2_d: "LibreOffice ตั้งค่า Thai CTL + ฟอนต์ TH Sarabun New 16pt + บันทึกเป็น .docx/.xlsx/.pptx พร้อม ONLYOFFICE, KrubOffice และแม่แบบ Create New",
      f3_t: "คลิกขวาอัจฉริยะ (Smart Menu)",
      f3_d: "แปลงไฟล์ Office เป็น PDF ทันที, ย่อ/แปลงรูป JPG/PNG/WebP, OCR ภาษาไทยจากภาพ & PDF, เซ็นชื่อ PDF ด้วย Xournal++ และ Recycle Bin ล้างขยะแท้",
      f4_t: "อ่านบัตรประชาชนสมาร์ทการ์ด",
      f4_d: "แอปอ่านบัตรประชาชนไทย (PyQt6 + PC/SC) แสดงรูปถ่ายและข้อมูลครบถ้วน คัดลอกข้อความหรือส่งออกเป็น JSON / TXT ได้ในคลิกเดียว",
      f5_t: "คุ้นมือแบบ Windows 11 & Dual-Boot",
      f5_d: "สลับภาษาด้วยปุ่ม ` , คีย์ลัด Win+E, Win+V, Win+Shift+S, Ctrl+Shift+Esc รองรับอ่าน-เขียน NTFS, แชร์ไฟล์ Windows SMB และ KDE Connect",
      f6_t: "บูตไว ลื่น กันค้าง",
      f6_d: "ปรับ non-blocking boot, จูน ZRAM (swappiness=150) พร้อม earlyoom กันเครื่องค้าง, เร่งวิดีโอฮาร์ดแวร์ Intel VA-API และ TLP ประหยัดแบตเตอรี่",
      f7_t: "ปลอดภัย & กู้คืนง่าย",
      f7_d: "มี Timeshift สร้างจุดย้อนคืนอัตโนมัติก่อน apt upgrade, ClamAV อัปเดตฐานข้อมูลไวรัสอัตโนมัติ และกฎ Polkit สมดุลสำหรับ Discover/Flatpak",
      f8_t: "อัปเดตอัตโนมัติผ่าน APT Repo",
      f8_d: "ฝังคลังอัปเดตอย่างเป็นทางการ (Ed25519 Signed) เครื่องที่ลงไปแล้วสามารถรับแพ็กเกจใหม่ผ่าน Discover, ubon-update หรือ apt upgrade ได้ทันที",
      wp_eyebrow: "LOTUS WALLPAPER COLLECTION",
      wp_title: "คอลเลกชันวอลเปเปอร์ชุดพิเศษ UbonOS Lotus",
      wp_sub: "รวมภาพพื้นหลังความละเอียดสูงสไตล์ดอกบัวและเมืองอุบลราชธานี มาพร้อมกับระบบตั้งแต่เปิดเครื่องครั้งแรก (คลิกเพื่อดูภาพใหญ่)",
      cmp_eyebrow: "COMPARISON",
      cmp_title: "เทียบความต่าง: UBON OS Pro 2026 vs ระบบอื่น",
      cmp_col_feat: "คุณสมบัติ",
      gal_eyebrow: "INSTALLATION GUIDE",
      gal_title: "ภาพขั้นตอนติดตั้งจริง (Calamares Installer)",
      gal_sub: "ติดตั้งง่ายเป็นขั้นตอน รองรับทั้งติดตั้งเดี่ยวและ Dual-Boot คู่กับ Windows 10/11 (คลิกที่ภาพเพื่อขยาย)",
      usb_title: "คำแนะนำการเขียนลงแฟลชไดรฟ์ (8 GB ขึ้นไป)",
      tip_ventoy: "แนะนำที่สุด — คัดลอกไฟล์ ISO วางลงแฟลชไดรฟ์แล้วบูตได้ทันที",
      tip_rufus: "เลือกโหมด DD Image เพราะไฟล์ระบบใหญ่กว่า 4 GB (ISO-9660 Level 3)",
      tip_sb: "ปิด Secure Boot และปิด Fast Startup ใน Windows ชั่วคราวก่อนบูตติดตั้ง",
      dl_eyebrow: "DOWNLOAD ISO",
      dl_title: "ดาวน์โหลด UBON OS Pro 2026 — Lotus Edition",
      dl_sub: "ฟรี 100% ตรวจสอบความถูกต้องด้วยค่า SHA256 ก่อนนำไปเขียนลงแฟลชไดรฟ์",
      dl_btn_drive: "ดาวน์โหลดผ่าน Google Drive",
      dl_btn_repo: "ดูคลัง APT บน GitHub",
      copy_btn: "คัดลอก",
      copy_num: "คัดลอกเบอร์",
      apt_eyebrow: "OFFICIAL APT REPOSITORY",
      apt_title: "รับอัปเดต UbonOS ต่อเนื่องผ่าน GitHub Pages",
      apt_sub: "เครื่องที่ติดตั้งจาก ISO 2026 จะมีคลังอัปเดตนี้ฝังมาแล้ว หรือเพิ่มเองบนเครื่องเดิมได้ด้วยคำสั่งด้านล่าง",
      apt_link_label: "ลิงก์คลังอัปเดต:",
      sup_eyebrow: "VOLUNTARY SUPPORT",
      sup_title: "ร่วมสนับสนุนการพัฒนา (ไม่บังคับ)",
      sup_sub: "UBON OS Pro เปิดให้ดาวน์โหลดและใช้งานฟรี 100% หากชอบและอยากเลี้ยงกาแฟผู้พัฒนา สามารถสแกน PromptPay ด้านล่างได้ตามความสมัครใจครับ",
      sup_card_title: "สนับสนุนโปรเจกต์ UBON OS",
      sup_card_desc: "สแกนผ่านแอปธนาคารไทยได้ทุกธนาคาร ระบุยอดเงินได้เองตามสะดวก ขอบคุณทุกกำลังใจที่ช่วยพัฒนา Linux ภาษาไทยครับ",
      faq_title: "คำถามที่พบบ่อย",
      share_title: "แชร์ UBON OS Pro ให้เพื่อน:",
      share_copy: "คัดลอกลิงก์",
      share_more: "แชร์อื่นๆ",
      dev_fb_btn: "ติดต่อผู้พัฒนาทาง Facebook (room316)",
      footer_fb: "Facebook ผู้พัฒนา",
      link_copied: "คัดลอกลิงก์เว็บไซต์แล้ว!",
      copied: "คัดลอกเรียบร้อยแล้ว!",
    },
    en: {
      nav_features: "Features",
      nav_wallpapers: "Wallpapers",
      nav_compare: "Compare",
      nav_install: "Install",
      nav_download: "Download",
      nav_ota: "APT Updates",
      nav_support: "Support",
      nav_faq: "FAQ",
      nav_cta: "Download ISO",
      hero_pill: "UBON OS Pro 2026 — Lotus Edition • Debian 13 Trixie • KDE Plasma 6.3.6",
      hero_h1: 'Thai-Ready Linux Desktop<br><span class="grad-text">Everything Ready Out of the Box</span>',
      hero_lead: "Built on Debian 13 Trixie with Windows 11 familiarity. Ships with multi-user LINE, Antigravity IDE, Thai Office defaults (TH Sarabun New 16pt), Thai OCR, SmartCard ID Reader, and signed APT Repository updates.",
      hero_btn_dl: "Download ISO (5.4 GB)",
      hero_btn_apt: "APT Repository",
      hero_btn_guide: "Install Guide",
      stat_boot: "Boots on any PC",
      stat_apps: "Ready out of box",
      stat_ota: "Auto-updates",
      zoom_hint: "Click to zoom",
      tab_desktop: "Live Desktop",
      tab_sunset: "City Sunset Lotus",
      tab_dusk: "Lotus Temple Dusk",
      tab_glass: "Resonance Glass",
      feat_eyebrow: "FEATURES & BUNDLED APPS",
      feat_title: "Everything Thai professionals need in one OS",
      feat_sub: "Ready to work immediately after install — no hunting for fonts, tweaks, or essential tools.",
      f1_t: "LINE & Essential Work Apps",
      f1_d: "Multi-user clean LINE (Wine 11.23 staging), Antigravity IDE & New, Google Chrome, and VLC pre-installed and ready.",
      f2_t: "Thai Office & Gov Forms",
      f2_d: "LibreOffice pre-configured with Thai CTL, TH Sarabun New 16pt, .docx/.xlsx/.pptx defaults, ONLYOFFICE, KrubOffice & Create New templates.",
      f3_t: "Smart Context Menu",
      f3_d: "Right-click Office-to-PDF, image resize/convert (JPG/PNG/WebP), Thai OCR for images & PDFs, PDF signing via Xournal++, and native Empty Trash.",
      f4_t: "Thai National ID Reader",
      f4_d: "Native PyQt6 SmartCard reader app with photo preview, Buddhist Era dates, clipboard copy, and JSON/TXT export.",
      f5_t: "Windows 11 Feel & Dual-Boot",
      f5_d: "Grave key (`) language toggle, Win+E / Win+V / Win+Shift+S / Ctrl+Shift+Esc shortcuts, NTFS read/write, SMB LAN, and KDE Connect.",
      f6_t: "Fast Boot & Smooth RAM",
      f6_d: "Non-blocking boot services, tuned ZRAM (swappiness=150), earlyoom freeze protection, Intel VA-API video accel, and TLP battery saver.",
      f7_t: "Safe & Recoverable",
      f7_d: "Timeshift auto-snapshot hook before apt upgrades, active ClamAV signature updates, and balanced Polkit rules for Discover/Flatpak.",
      f8_t: "Official Signed APT Repo",
      f8_d: "Ed25519-signed GitHub Pages repository embedded inside the ISO. Existing installations update seamlessly via Discover or apt upgrade.",
      wp_eyebrow: "LOTUS WALLPAPER COLLECTION",
      wp_title: "Curated UbonOS Lotus Wallpapers",
      wp_sub: "High-resolution lotus and Ubon Ratchathani themed wallpapers included from first boot (click to enlarge).",
      cmp_eyebrow: "COMPARISON",
      cmp_title: "UBON OS Pro 2026 vs Others",
      cmp_col_feat: "Feature",
      gal_eyebrow: "INSTALLATION GUIDE",
      gal_title: "Real Installation Steps (Calamares)",
      gal_sub: "Easy guided installer supporting clean install or Dual-Boot alongside Windows 10/11 (click to enlarge).",
      usb_title: "USB Flashing Tips (8 GB+ Flash Drive)",
      tip_ventoy: "Recommended — simply copy the ISO file to a Ventoy USB drive and boot.",
      tip_rufus: "Use DD Image mode because filesystem.squashfs exceeds 4 GB (ISO-9660 Level 3).",
      tip_sb: "Temporarily disable Secure Boot and Windows Fast Startup before dual-booting.",
      dl_eyebrow: "DOWNLOAD ISO",
      dl_title: "Download UBON OS Pro 2026 — Lotus Edition",
      dl_sub: "100% free. Always verify the SHA256 checksum before flashing.",
      dl_btn_drive: "Download via Google Drive",
      dl_btn_repo: "View APT Repo on GitHub",
      copy_btn: "Copy",
      copy_num: "Copy Number",
      apt_eyebrow: "OFFICIAL APT REPOSITORY",
      apt_title: "Continuous Updates via GitHub Pages",
      apt_sub: "Pre-configured inside the 2026 ISO — or enable manually on existing systems with the commands below.",
      apt_link_label: "Repository URL:",
      sup_eyebrow: "VOLUNTARY SUPPORT",
      sup_title: "Support Development (Optional)",
      sup_sub: "UBON OS Pro is completely free. If you enjoy it, feel free to buy the developer a coffee via PromptPay.",
      sup_card_title: "Support the UBON OS Project",
      sup_card_desc: "Scan with any Thai banking app and enter any amount you wish. Thank you for supporting Thai open-source Linux!",
      faq_title: "Frequently Asked Questions",
      share_title: "Share UBON OS Pro:",
      share_copy: "Copy Link",
      share_more: "More",
      dev_fb_btn: "Contact Developer on Facebook (room316)",
      footer_fb: "Developer Facebook",
      link_copied: "Website link copied!",
      copied: "Copied to clipboard!",
    },
  };

  let currentLang = "th";
  const applyLang = (lang) => {
    currentLang = lang;
    document.documentElement.lang = lang;
    const dict = I18N[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (dict[k]) el.textContent = dict[k];
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const k = el.getAttribute("data-i18n-html");
      if (dict[k]) el.innerHTML = dict[k];
    });
  };

  const langBtn = document.getElementById("lang-toggle-btn");
  if (langBtn) {
    langBtn.addEventListener("click", () => applyLang(currentLang === "th" ? "en" : "th"));
  }

  // Mobile nav toggle
  const navToggle = document.getElementById("nav-toggle");
  const navLinks = document.getElementById("nav-links");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      })
    );
  }

  // Toast helper
  const toast = document.getElementById("toast");
  let toastTimer = null;
  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2000);
  };

  // Copy buttons
  document.querySelectorAll("[data-copy-target]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const id = btn.getAttribute("data-copy-target");
      const target = document.getElementById(id);
      if (!target) return;
      const text = target.textContent.trim();
      try {
        await navigator.clipboard.writeText(text);
        showToast(I18N[currentLang].copied);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        showToast(I18N[currentLang].copied);
      }
    });
  });

  // Hero showcase tabs
  const showcaseImg = document.getElementById("showcase-img");
  const showcaseTitle = document.getElementById("showcase-title");
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const src = btn.getAttribute("data-src");
      const caption = btn.getAttribute("data-caption") || "";
      if (showcaseImg && src) {
        showcaseImg.style.opacity = "0.25";
        setTimeout(() => {
          showcaseImg.src = src;
          showcaseImg.alt = caption;
          showcaseImg.style.opacity = "1";
        }, 120);
      }
      if (showcaseTitle) showcaseTitle.textContent = caption;
    });
  });

  // Lightbox
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lb-img");
  const lbCap = document.getElementById("lb-caption");
  const lbClose = document.getElementById("lb-close");
  const lbPrev = document.getElementById("lb-prev");
  const lbNext = document.getElementById("lb-next");

  const galleryItems = Array.from(document.querySelectorAll("[data-lightbox]")).map((el) => ({
    src: el.getAttribute("data-lightbox"),
    caption: el.getAttribute("data-caption") || "",
  }));
  let lbIndex = -1;

  const openLightbox = (src, caption, idx = -1) => {
    if (!lightbox || !lbImg) return;
    lbImg.src = src;
    lbImg.alt = caption;
    if (lbCap) lbCap.textContent = caption;
    lbIndex = idx;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    if (lbPrev) lbPrev.style.display = idx >= 0 ? "grid" : "none";
    if (lbNext) lbNext.style.display = idx >= 0 ? "grid" : "none";
  };
  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
  };
  const stepLightbox = (dir) => {
    if (lbIndex < 0 || galleryItems.length === 0) return;
    lbIndex = (lbIndex + dir + galleryItems.length) % galleryItems.length;
    openLightbox(galleryItems[lbIndex].src, galleryItems[lbIndex].caption, lbIndex);
  };

  document.querySelectorAll("[data-lightbox]").forEach((el, idx) => {
    el.addEventListener("click", () => openLightbox(galleryItems[idx].src, galleryItems[idx].caption, idx));
  });

  const showcaseTrigger = document.getElementById("showcase-trigger");
  if (showcaseTrigger && showcaseImg) {
    showcaseTrigger.addEventListener("click", () =>
      openLightbox(showcaseImg.getAttribute("src"), showcaseTitle ? showcaseTitle.textContent : "", -1)
    );
  }

  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lbPrev) lbPrev.addEventListener("click", () => stepLightbox(-1));
  if (lbNext) lbNext.addEventListener("click", () => stepLightbox(1));
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (!lightbox || !lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });

  // Social Share helpers
  const SHARE_URL = "https://room316ster.github.io/ubonos/";
  const shareCopyBtn = document.getElementById("share-copy-btn");
  if (shareCopyBtn) {
    shareCopyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(SHARE_URL);
        showToast(I18N[currentLang].link_copied);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = SHARE_URL;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        showToast(I18N[currentLang].link_copied);
      }
    });
  }
  const shareNativeBtn = document.getElementById("share-native-btn");
  if (shareNativeBtn && navigator.share) {
    shareNativeBtn.hidden = false;
    shareNativeBtn.addEventListener("click", () => {
      navigator.share({
        title: "UBON OS Pro 2026 — Lotus Edition",
        text: "Linux เดสก์ท็อปภาษาไทย พร้อม LINE, Antigravity และชุดออฟฟิศไทย",
        url: SHARE_URL,
      }).catch(() => {});
    });
  }

  // Load config.json cleanly (falls back gracefully on file://)
  fetch("./config.json")
    .then((r) => (r.ok ? r.json() : null))
    .then((cfg) => {
      if (!cfg) return;
      const fn = document.getElementById("dl-filename");
      const meta = document.getElementById("dl-meta");
      const sz = document.getElementById("dl-size");
      const dt = document.getElementById("dl-date");
      const sha = document.getElementById("dl-sha");
      const btn = document.getElementById("dl-primary-btn");
      if (fn && cfg.iso_filename) fn.textContent = cfg.iso_filename;
      if (meta && cfg.iso_version) meta.textContent = `${cfg.iso_version} • ${cfg.base_os || ""}`;
      if (sz && cfg.iso_size) sz.textContent = cfg.iso_size;
      if (dt && cfg.updated_at) dt.textContent = `อัปเดต ${cfg.updated_at}`;
      if (sha && cfg.sha256) sha.textContent = cfg.sha256;
      if (btn && cfg.iso_download_url) btn.href = cfg.iso_download_url;
    })
    .catch(() => {});
})();
