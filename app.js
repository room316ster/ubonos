(function () {
  "use strict";

  var TRANSLATIONS = {
    th: {
      nav_preview: "ทดลองเดสก์ท็อป",
      nav_features: "จุดเด่น 6 ด้าน",
      nav_editions: "5 รุ่นใช้งาน",
      nav_compare: "เทียบความแตกต่าง",
      nav_download: "ดาวน์โหลด & ติดตั้ง",
      nav_faq: "FAQ",
      nav_cta: "ดาวน์โหลดฟรี",
      hero_pill: 'UBON OS Pro 1.1 "Andaman" • Debian 12 Stable • Open Source ฟรี 100%',
      hero_h1_top: "ระบบปฏิบัติการสำหรับคนไทย",
      hero_h1_accent: "คุ้นเคยเหมือน Windows 11 แต่เบาและเสถียรกว่า",
      hero_desc: "พัฒนาบนพื้นฐาน Debian 12 Stable พร้อมปุ่มตัวหนอน (~) เปลี่ยนภาษาไทย-อังกฤษทันที, ศูนย์แอป Dual App Store (กิน RAM พื้นหลัง 0 MB), ดับเบิลคลิกติดตั้งไฟล์ .deb, รันโปรแกรม Windows (.exe/.msi) ใน Sandbox และอัปเกรดอัตโนมัติผ่าน OTA",
      hero_cta_primary: "ดาวน์โหลด ISO ฟรี (v1.1)",
      hero_cta_secondary: "ทดลองหน้าจอเดสก์ท็อปแบบโต้ตอบ",
      metric_ram: "Idle RAM หลังบูต",
      metric_apps: "UBON Pro Tools ในตัว",
      metric_layouts: "Win11 / ChromeOS / macOS",
      metric_ota: "ไร้ค่า License + OTA อัตโนมัติ",
      hero_card_sub: "XFCE 4.18 Fluent UX • Kernel LTS + Universal Firmware",
      preview_eyebrow: "INTERACTIVE DESKTOP SANDBOX",
      preview_title: "ลองสลับหน้าตาเดสก์ท็อปและวอลเปเปอร์ได้ทันที",
      preview_sub: "คลิกปุ่ม Start, สลับเลย์เอาต์ 4 สไตล์, เปลี่ยนปุ่มภาษา TH/EN มุมขวาล่าง หรือเปิด Quick Settings (Win+A) เพื่อจำลองการใช้งานจริง",
      preview_layout_lbl: "สไตล์แถบงาน (Layout):",
      preview_wall_lbl: "วอลเปเปอร์:",
      start_search_ph: "ค้นหาแอป, ไฟล์, คำนวณเลข, แปลง พ.ศ. (Alt+Space)",
      qs_sub: "ตั้งค่าด่วน",
      feat_eyebrow: "WHY UBON OS PRO 1.1",
      feat_title: "6 จุดเด่นที่ออกแบบมาเพื่อการใช้งานจริงทุกวัน",
      feat_sub: "ผสานความลื่นไหลของ Debian 12 เข้ากับความสะดวกแบบ Windows 11, ChromeOS และเครื่องมือระดับองค์กร",
      f1_title: "Windows 11 Fluent UX & ปุ่มตัวหนอน (~)",
      f1_desc: "ทาสก์บาร์กึ่งกลาง 48px, มุมหน้าต่างโค้งมน, Quick Settings (Win+A), Clipboard History (Win+V), ตัวแสดงภาษา EN/TH เดี่ยวไม่ซ้ำซ้อน และเปลี่ยนภาษาด้วยปุ่มตัวหนอน (~) ทันที",
      f2_title: "Dual App Store & ติดตั้ง .deb คลิกเดียว",
      f2_desc: "ค้นหาและติดตั้งแอปเหมือนมือถือผ่าน Software Hub 2.0 (Flathub + APT) และ GNOME Software (กิน RAM พื้นหลัง 0 MB) พร้อม Add/Remove Programs และดับเบิลคลิกติดตั้ง .deb",
      f3_title: "รัน .exe/.msi & ย้ายฟอนต์จาก Windows",
      f3_desc: "รันโปรแกรม Windows ใน Sandbox แยก Prefix อย่างปลอดภัยผ่าน UBON EXE Manager พร้อม Migration Assistant นำเข้าฟอนต์ไทยมาตรฐาน (Tahoma, Sarabun, Angsana) และ Bookmarks",
      f4_title: "UBON Connect & ChromeOS Fusion",
      f4_desc: "สแกน QR ส่งไฟล์ข้าม Windows/Mac/Android/iPhone ได้ทันที, สร้าง Web App / PWA, โหมด Guest ล้างข้อมูลอัตโนมัติหลังปิด และ Safe Powerwash รีเซ็ตระบบโดยไม่ลบไฟล์งาน",
      f5_title: "เบา เร็ว พร้อมชุดดูแลฮาร์ดแวร์ครบ",
      f5_desc: "ติดตั้งครบทั้ง ZRAM, EarlyOOM, TLP, Thermald, SSD TRIM, NTP Auto Clock, Disk Cleanup ล้างไฟล์ขยะคลิกเดียว, Disks (SMART/Format USB), Camera และเมนูป้องกันจอดำ Safe Graphics",
      f6_title: "ปลอดภัยระดับองค์กร & OTA อัตโนมัติ",
      f6_desc: "ป้องกันสิทธิ์ด้วย Polkit Allowlist, Firewall UFW, ClamAV, Timeshift Backup, Enterprise Active Directory / CIS Level 1 / SIEM และอัปเดตเวอร์ชันใหม่ผ่าน GitHub Pages OTA Repo",
      dd_eyebrow: "INSIDE THE OS",
      dd_title: "เจาะลึกความสามารถเด่นใน UBON OS Pro 1.1",
      dd_tab1: "ติดตั้งง่าย & รองรับทุกเครื่อง",
      dd_tab2: "เข้ากันได้กับ Windows & คีย์ลัดไทย",
      dd_tab3: "ความปลอดภัย & องค์กร",
      dd_tab4: "22 แอปโปร & ดูแลเครื่อง",
      ed_eyebrow: "5 TAILORED EDITIONS",
      ed_title: "เลือก Build ได้ 5 รุ่นตามลักษณะการใช้งาน",
      ed_sub: "ทุก Edition ใช้แกนกลางเดียวกัน แต่ปรับแพ็กเกจให้เหมาะกับกลุ่มผู้ใช้",
      ed_home_desc: "สำหรับผู้ใช้ทั่วไป นักเรียน และเครื่องสเปกประหยัด เล่นเว็บ เอกสาร ดูหนัง ฟังเพลง ลื่นไหลแม้ RAM 2-4 GB",
      ed_pro_desc: "รุ่นยอดนิยม ครบทั้งเครื่องมือทำงาน, Windows .exe Sandbox, UBON Connect, Software Hub และงานซ่อมบำรุง",
      ed_tech_desc: "สำหรับช่างคอมและฝ่าย IT Support พร้อมเครื่องมือกู้ข้อมูล วิเคราะห์ดิสก์ เขียน USB และซ่อมระบบบูต",
      ed_ent_desc: "สำหรับองค์กรและหน่วยงานรัฐ เพิ่มโมดูล Active Directory, CIS Level 1 Hardening, USB Policy, SIEM และ OTA",
      ed_ai_desc: "สำหรับนักพัฒนาและสาย AI มาพร้อมเครื่องมือ Dev, Virtualization/Containers และ UBON AI Assistant",
      cmp_eyebrow: "SIDE-BY-SIDE COMPARISON",
      cmp_title: "เทียบ UBON OS Pro 1.1 กับระบบปฏิบัติการอื่น",
      cmp_col_feat: "คุณสมบัติ",
      cmp_col_linux: "Linux ทั่วไป",
      dl_eyebrow: "DOWNLOAD & DEPLOY",
      dl_title: "ดาวน์โหลด ISO และสร้าง USB ติดตั้งใน 3 ขั้นตอน",
      dl_sub: "พร้อมใช้งานทั้งการดาวน์โหลดไฟล์ .iso จาก GitHub Releases และคำสั่ง Build ISO ด้วยตนเองจากโค้ดต้นฉบับ",
      dl_card_desc: "ไฟล์ Hybrid ISO รองรับทั้ง UEFI (64-bit / 32-bit IA32) และ Legacy BIOS พร้อม Live USB Mode ทดลองใช้งานก่อนติดตั้ง",
      dl_btn_release: "ไปยังหน้าดาวน์โหลด GitHub Releases",
      dl_btn_ota: "ดูคู่มือ OTA APT Repository",
      req_title: "สเปกแนะนำ & วิธีติดตั้ง",
      cli_title: "คำสั่ง Build ISO บน Windows (WSL2) หรือเปิดใช้งาน OTA บนเครื่อง UBON OS",
      copy_btn: "คัดลอกคำสั่ง",
      faq_title: "คำถามที่พบบ่อย",
      faq1_q: "UBON OS Pro 1.1 ฟรีจริงหรือไม่ มีวันหมดอายุหรือเปล่า?",
      faq1_a: "ฟรี 100% ตลอดชีพบนพื้นฐาน Debian Open Source และ License MIT สามารถนำไปใช้งานส่วนตัว สำนักงาน โรงเรียน หรือองค์กรได้โดยไม่ต้องซื้อ Product Key",
      faq2_q: "ไม่เคยใช้ Linux มาก่อน จะพิมพ์ภาษาไทยด้วยปุ่มตัวหนอน (~) และลงโปรแกรมได้ไหม?",
      faq2_a: "ได้ทันทีครับ ระบบตั้งค่าปุ่มตัวหนอน (~) สลับไทย-อังกฤษระดับ XKB ไว้ให้แล้ว มี Software Hub ให้ค้นหาแอปแบบ Play Store และดับเบิลคลิกติดตั้งไฟล์ .deb หรือรัน .exe ใน Sandbox ได้เลย",
      faq3_q: "คอมพิวเตอร์สเปกเก่าหรือโน้ตบุ๊กรุ่นใหม่ใช้งานได้หรือไม่?",
      faq3_a: "ใช้งานได้ทั้งคู่ครับ สำหรับเครื่องเก่าใช้ RAM เพียง ~450 MB มี ZRAM + EarlyOOM ช่วยกันค้าง ส่วนเครื่องใหม่มี Firmware Wi-Fi/Sound/Microcode ครบ พร้อมเมนู Safe Graphics และแจ้งเตือน Intel VMD/RST ก่อนติดตั้ง",
      faq4_q: "ถ้าติดตั้ง UBON OS ไปแล้ว จะได้รับฟีเจอร์ใหม่ในอนาคตอย่างไร?",
      faq4_a: "สามารถอัปเดตได้ทันทีผ่าน UBON Update Manager โดยเชื่อมต่อกับ GitHub Pages OTA APT Repository เพื่ออัปเดตชุด /opt/ubon-os และความปลอดภัยโดยไม่ต้องลง OS ใหม่ทั้งหมด",
      faq5_q: "หน้าเว็บนี้ Deploy ขึ้น GitHub Pages อย่างไรให้ทำงานอัตโนมัติ?",
      faq5_a: "เพียงนำโค้ดขึ้น GitHub Repository แล้วเปิด Settings -> Pages -> Source: GitHub Actions ระบบ Workflow (.github/workflows/deploy-website.yml) จะอัปโหลดหน้าเว็บขึ้นออนไลน์ให้อัตโนมัติทุกครั้งที่ Push",
      footer_dev: "พัฒนาโดย นายวีระยุทธ ประชุมรักษ์ (Weerayut Prachumrak — UBON OS Project)",
      footer_license: "Open Source Desktop OS • Debian 12 Bookworm Base • MIT & GPL Compatible",
      footer_top: "กลับขึ้นด้านบน ↑"
    },
    en: {
      nav_preview: "Desktop Preview",
      nav_features: "Features",
      nav_editions: "5 Editions",
      nav_compare: "Compare",
      nav_download: "Download & Install",
      nav_faq: "FAQ",
      nav_cta: "Download Free",
      hero_pill: 'UBON OS Pro 1.1 "Andaman" • Debian 12 Stable • 100% Free Open Source',
      hero_h1_top: "Modern Thai & Enterprise Desktop OS",
      hero_h1_accent: "Familiar like Windows 11, lighter & rock-solid",
      hero_desc: "Built on Debian 12 Stable with native Grave (~) EN/TH key toggle, Dual App Store (0 MB idle RAM), 1-click .deb installer, sandboxed Windows (.exe/.msi) compatibility, and automated GitHub Pages OTA upgrades.",
      hero_cta_primary: "Download Free ISO (v1.1)",
      hero_cta_secondary: "Try Interactive Desktop",
      metric_ram: "Idle RAM at Boot",
      metric_apps: "Built-in Pro Tools",
      metric_layouts: "Win11 / ChromeOS / macOS",
      metric_ota: "Zero License Cost + OTA",
      hero_card_sub: "XFCE 4.18 Fluent UX • LTS Kernel + Universal Firmware",
      preview_eyebrow: "INTERACTIVE DESKTOP SANDBOX",
      preview_title: "Switch Desktop Layouts & Wallpapers Live",
      preview_sub: "Click Start Menu, toggle 4 desktop layouts, click the single TH/EN language indicator, or open Quick Settings (Win+A).",
      preview_layout_lbl: "Panel Layout:",
      preview_wall_lbl: "Wallpaper:",
      start_search_ph: "Search apps, files, math, Thai BE/CE & VAT (Alt+Space)",
      qs_sub: "Quick Controls",
      feat_eyebrow: "WHY UBON OS PRO 1.1",
      feat_title: "6 Pillars Built for Everyday Productivity",
      feat_sub: "Combining Debian 12 stability with Windows 11 familiarity, ChromeOS PWA tools, and enterprise security.",
      f1_title: "Windows 11 Fluent UX & Grave (~) Toggle",
      f1_desc: "Centered 48px taskbar, rounded windows, Quick Settings (Win+A), Clipboard History (Win+V), single clean EN/TH panel indicator, and native Grave (~) language switching.",
      f2_title: "Dual App Store & 1-Click .deb Installs",
      f2_desc: "Mobile-style Software Hub 2.0 (Flathub + APT) paired with GNOME Software (0 MB idle RAM), Add/Remove Programs, and double-click GDebi .deb installation.",
      f3_title: "Sandboxed .exe/.msi & Windows Migration",
      f3_desc: "Run Windows apps cleanly inside isolated Wine/Bottles prefixes with UBON EXE Manager, and import Thai fonts (Tahoma, Sarabun, Angsana) plus bookmarks.",
      f4_title: "UBON Connect & ChromeOS Fusion",
      f4_desc: "QR Quick-Share across Windows, macOS, Android & iPhone, PWA Web App Studio, Ephemeral Guest Browser, and Safe Powerwash profile reset.",
      f5_title: "Lightweight Speed & Full Hardware Care",
      f5_desc: "Ships with ZRAM, EarlyOOM, TLP, Thermald, SSD TRIM, NTP auto-sync, 1-click Disk Cleanup, Disks (SMART/USB format), Camera app, and GRUB Safe Graphics.",
      f6_title: "Enterprise Security & OTA Pipeline",
      f6_desc: "Polkit allowlist enforcement, UFW firewall, ClamAV, Timeshift snapshots, Active Directory / CIS Level 1 / SIEM tooling, and signed GitHub Pages OTA updates.",
      dd_eyebrow: "INSIDE THE OS",
      dd_title: "Explore What Ships Inside UBON OS Pro 1.1",
      dd_tab1: "Universal Boot & Installer",
      dd_tab2: "Windows UX & Thai Shortcuts",
      dd_tab3: "Security & Enterprise",
      dd_tab4: "22 Pro Tools & Maintenance",
      ed_eyebrow: "5 TAILORED EDITIONS",
      ed_title: "5 Purpose-Built Editions From One Core",
      ed_sub: "Every edition shares the same hardened core while tailoring packages to your workflow.",
      ed_home_desc: "Ideal for everyday home users, students, and older 2-4 GB RAM PCs for browsing, office docs, and media.",
      ed_pro_desc: "Recommended flagship edition featuring EXE Sandbox, UBON Connect, Software Hub, and system maintenance tools.",
      ed_tech_desc: "Tailored for PC technicians and IT support with disk diagnostics, USB imaging, and bootloader repair tools.",
      ed_ent_desc: "Ready for organizations with Active Directory join, CIS Level 1 hardening, USB lock policy, SIEM syslog & OTA.",
      ed_ai_desc: "Equipped for developers and AI workflows with virtualization, containers, and UBON AI Assistant.",
      cmp_eyebrow: "SIDE-BY-SIDE COMPARISON",
      cmp_title: "How UBON OS Pro 1.1 Compares",
      cmp_col_feat: "Capability",
      cmp_col_linux: "Stock Linux",
      dl_eyebrow: "DOWNLOAD & DEPLOY",
      dl_title: "Download ISO & Install in 3 Simple Steps",
      dl_sub: "Grab ready-to-boot ISOs from GitHub Releases or build your own customized ISO cleanly via WSL2.",
      dl_card_desc: "Hybrid ISO supporting 64-bit/32-bit UEFI and Legacy BIOS with Live USB try-before-install mode.",
      dl_btn_release: "Open GitHub Releases Downloads",
      dl_btn_ota: "View OTA APT Repository Guide",
      req_title: "Recommended Specs & Install Steps",
      cli_title: "Build ISO Command on Windows (WSL2)",
      copy_btn: "Copy Command",
      faq_title: "Frequently Asked Questions",
      faq1_q: "Is UBON OS Pro 1.1 completely free with no expiration?",
      faq1_a: "Yes. It is 100% free Open Source built on Debian 12 and MIT-licensed UBON tools—no product keys or per-seat license fees.",
      faq2_q: "Can beginners switch Thai/English with (~) and install apps easily?",
      faq2_a: "Yes. Native XKB Grave (~) switching works out of the box, Software Hub installs Flatpak/APT apps in 1 click, and .deb files install by double-clicking.",
      faq3_q: "Does it run on both older PCs and modern laptops?",
      faq3_a: "Yes. Idle memory sits around ~450-650 MB with ZRAM and EarlyOOM, while modern laptops get Intel/AMD microcode, Wi-Fi/SOF audio firmware, NVMe checks, and Safe Graphics.",
      faq4_q: "How do installed systems stay up to date?",
      faq4_a: "Connect UBON Update Manager to the GitHub Pages OTA APT repository for automatic signed updates to /opt/ubon-os without reinstalling.",
      faq5_q: "How does automatic deployment to GitHub Pages work?",
      faq5_a: "Push to GitHub and set Settings -> Pages -> Source to GitHub Actions. The included deploy-website.yml workflow publishes the site automatically.",
      footer_dev: "Developed by Weerayut Prachumrak (UBON OS Project)",
      footer_license: "Open Source Desktop OS • Debian 12 Bookworm Base • MIT & GPL Compatible",
      footer_top: "Back to Top ↑"
    }
  };

  var currentLang = "th";
  try {
    var saved = window.localStorage.getItem("ubon_site_lang");
    if (saved === "en" || saved === "th") {
      currentLang = saved;
    }
  } catch (err) {
    currentLang = "th";
  }

  function showToast(msg) {
    var toast = document.getElementById("toast");
    if (!toast) { return; }
    toast.textContent = msg;
    toast.classList.add("show");
    window.clearTimeout(showToast._timer);
    showToast._timer = window.setTimeout(function () {
      toast.classList.remove("show");
    }, 2400);
  }

  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "th";
    document.documentElement.lang = currentLang;
    var dict = TRANSLATIONS[currentLang];
    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      if (dict && Object.prototype.hasOwnProperty.call(dict, key)) {
        nodes[i].textContent = dict[key];
      }
    }
    var btn = document.getElementById("lang-toggle-btn");
    if (btn) {
      btn.textContent = currentLang === "th" ? "TH / EN" : "EN / TH";
    }
    try {
      window.localStorage.setItem("ubon_site_lang", currentLang);
    } catch (err) {
      /* ignore storage errors */
    }
  }

  function wireGitHubLinks() {
    var host = window.location.hostname || "";
    if (!host.endsWith(".github.io")) {
      return;
    }
    var owner = host.replace(/\.github\.io$/, "");
    var parts = window.location.pathname.split("/").filter(Boolean);
    var repo = parts.length > 0 ? parts[0] : owner + ".github.io";
    var repoUrl = "https://github.com/" + owner + "/" + repo;
    var releasesUrl = repoUrl + "/releases";

    ["nav-github-link", "footer-github-link"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) { el.href = repoUrl; }
    });
    ["dl-releases-btn", "footer-releases-link"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) { el.href = releasesUrl; }
    });
  }

  function initDesktopPreview() {
    var frame = document.getElementById("desktop-frame");
    var bgImg = document.getElementById("desktop-bg-img");
    var startPopup = document.getElementById("start-popup");
    var qsPopup = document.getElementById("qs-popup");
    var startBtn = document.getElementById("mock-start-btn");
    var qsBtn = document.getElementById("mock-qs-btn");
    var langBtn = document.getElementById("mock-lang-btn");

    var layoutBtns = document.querySelectorAll("#layout-buttons .pill-btn");
    for (var i = 0; i < layoutBtns.length; i++) {
      layoutBtns[i].addEventListener("click", function () {
        var layout = this.getAttribute("data-layout");
        frame.className = "desktop-frame layout-" + layout;
        for (var j = 0; j < layoutBtns.length; j++) {
          layoutBtns[j].classList.remove("active");
        }
        this.classList.add("active");
      });
    }

    var swatches = document.querySelectorAll("#wallpaper-swatches .swatch");
    for (var s = 0; s < swatches.length; s++) {
      swatches[s].addEventListener("click", function () {
        var wall = this.getAttribute("data-wall");
        if (bgImg && wall) { bgImg.src = wall; }
        for (var k = 0; k < swatches.length; k++) {
          swatches[k].classList.remove("active");
        }
        this.classList.add("active");
      });
    }

    if (startBtn && startPopup) {
      startBtn.addEventListener("click", function () {
        startPopup.classList.toggle("hidden");
        if (qsPopup) { qsPopup.classList.add("hidden"); }
      });
    }
    if (qsBtn && qsPopup) {
      qsBtn.addEventListener("click", function () {
        qsPopup.classList.toggle("hidden");
        if (startPopup) { startPopup.classList.add("hidden"); }
      });
    }
    if (langBtn) {
      langBtn.addEventListener("click", function () {
        this.textContent = this.textContent === "TH" ? "EN" : "TH";
      });
    }

    var qsTiles = document.querySelectorAll(".qs-tile");
    for (var q = 0; q < qsTiles.length; q++) {
      qsTiles[q].addEventListener("click", function () {
        this.classList.toggle("active");
      });
    }

    var clockEl = document.getElementById("mock-clock");
    if (clockEl) {
      var updateClock = function () {
        var now = new Date();
        var hh = String(now.getHours()).padStart(2, "0");
        var mm = String(now.getMinutes()).padStart(2, "0");
        var dd = String(now.getDate()).padStart(2, "0");
        var mo = String(now.getMonth() + 1).padStart(2, "0");
        var yyyy = now.getFullYear();
        clockEl.textContent = hh + ":" + mm + " • " + dd + "/" + mo + "/" + yyyy;
      };
      updateClock();
      window.setInterval(updateClock, 30000);
    }
  }

  function initTabsAndFaq() {
    var tabBtns = document.querySelectorAll("#deepdive-tabs .tab-btn");
    var panels = document.querySelectorAll(".tab-panel");
    for (var i = 0; i < tabBtns.length; i++) {
      tabBtns[i].addEventListener("click", function () {
        var target = this.getAttribute("data-tab");
        for (var j = 0; j < tabBtns.length; j++) { tabBtns[j].classList.remove("active"); }
        for (var k = 0; k < panels.length; k++) {
          panels[k].classList.toggle("active", panels[k].getAttribute("data-panel") === target);
        }
        this.classList.add("active");
      });
    }

    var faqItems = document.querySelectorAll(".faq-item .faq-q");
    for (var f = 0; f < faqItems.length; f++) {
      faqItems[f].addEventListener("click", function () {
        var item = this.parentElement;
        var isOpen = item.classList.toggle("open");
        this.setAttribute("aria-expanded", String(isOpen));
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyLanguage(currentLang);
    wireGitHubLinks();
    initDesktopPreview();
    initTabsAndFaq();

    var langToggle = document.getElementById("lang-toggle-btn");
    if (langToggle) {
      langToggle.addEventListener("click", function () {
        applyLanguage(currentLang === "th" ? "en" : "th");
      });
    }

    var navToggle = document.getElementById("nav-toggle");
    var navLinks = document.getElementById("nav-links");
    if (navToggle && navLinks) {
      navToggle.addEventListener("click", function () {
        var open = navLinks.classList.toggle("open");
        navToggle.setAttribute("aria-expanded", String(open));
      });
    }

    var copyBtns = document.querySelectorAll(".copy-btn");
    for (var c = 0; c < copyBtns.length; c++) {
      copyBtns[c].addEventListener("click", function () {
        var targetId = this.getAttribute("data-copy-target");
        var codeEl = targetId ? document.getElementById(targetId) : null;
        if (!codeEl || !navigator.clipboard) { return; }
        navigator.clipboard.writeText(codeEl.textContent || "").then(function () {
          showToast(currentLang === "th" ? "คัดลอกคำสั่งเรียบร้อยแล้ว" : "Command copied to clipboard");
        });
      });
    }
  });
})();
