(() => {
  const I18N = {
    th: {
      nav_highlights: "จุดเด่นพิเศษ",
      nav_features: "ความสามารถ",
      nav_wallpapers: "วอลเปเปอร์",
      nav_compare: "เทียบความต่าง",
      nav_install: "การติดตั้ง",
      nav_download: "ดาวน์โหลด",
      nav_ota: "อัปเดต APT",
      nav_support: "สนับสนุน",
      nav_faq: "FAQ",
      nav_cta: "ดาวน์โหลด ISO",
      hero_pill: "UBON OS Pro 2026 (v1.0.5) — Lotus Edition • Debian 13 Trixie • KDE Plasma 6.3.6",
      hero_h1: 'Linux เดสก์ท็อปภาษาไทย<br><span class="grad-text">ครบจบ พร้อมทำงานทันที</span>',
      hero_lead: "ปรับแต่งบนฐาน Debian 13 Trixie ให้คุ้นมือแบบ Windows 11 มาพร้อม LINE หลายผู้ใช้, รองรับไฟล์ Microsoft Office (.docx/.xlsx/.pptx) ไม่เพี้ยน, VS Code & Antigravity IDE, Native Rust Engine, บูต UEFI Secure Boot ได้ทันที, ตัวจัดการไดรฟ์ C:/D:, ศูนย์ซ่อมระบบ และอัปเดตอัตโนมัติผ่าน APT Repo",
      hero_btn_dl: "ดาวน์โหลด ISO (6.1 GB)",
      hero_btn_apt: "คลังอัปเดต APT",
      hero_btn_guide: "ดูขั้นตอนติดตั้ง",
      stat_boot: "UEFI + Legacy BIOS",
      stat_apps: "พร้อมใช้งานทันที",
      stat_ota: "เร็ว ลื่น อัปเดตอัตโนมัติ",
      zoom_hint: "คลิกเพื่อขยายเต็มจอ",
      tab_desktop: "หน้าจอเดสก์ท็อปจริง",
      tab_sunset: "City Sunset Lotus",
      tab_dusk: "Lotus Temple Dusk",
      tab_glass: "Resonance Glass",
      hl_eyebrow: "SPECIAL HIGHLIGHTS • v1.0.5",
      hl_title: "จุดเด่นพิเศษ: ใช้ LINE, Microsoft Office และเครื่องมือยุคใหม่ได้เต็มที่",
      hl_sub: "ออกแบบมาเพื่อลดกำแพงการย้ายจาก Windows มา Linux ทั้งงานแชท งานเอกสารราชการ เขียนโค้ด และความปลอดภัย",
      spot1_badge: "LINE Desktop",
      spot1_t: "แชท LINE บน Linux ได้เหมือน Windows",
      spot1_d: "ติดตั้งสภาพแวดล้อม Wine Staging ที่ปรับแต่งฟอนต์ไทยและอิโมจิมาแล้ว เปิดใช้งานได้ทันทีหลังลงเครื่อง",
      spot1_l1: "รองรับหลายผู้ใช้แบบสะอาด (Auto-Profile) ไม่มีแชทหรือล็อกอินของเครื่องต้นฉบับติดไป",
      spot1_l2: "พิมพ์ภาษาไทย วางสระ-วรรณยุกต์ และรับส่งรูปภาพ/ไฟล์เอกสารได้ครบถ้วน",
      spot1_l3: "แจ้งเตือนข้อความผ่าน KDE Notification และจัดการอัปเดตได้ผ่าน ubonos-line-helper",
      spot2_badge: "Microsoft Office",
      spot2_t: "รองรับไฟล์ Microsoft Office (.docx/.xlsx/.pptx) ไม่เพี้ยน",
      spot2_d: "เปิด-แก้ไข-บันทึกส่งต่อให้ผู้ใช้ Windows ได้มั่นใจ ด้วย 3 ชุดออฟฟิศและการจับคู่ฟอนต์ไทยมาตรฐาน",
      spot2_l1: "รวม ONLYOFFICE (หน้าตาและการจัดหน้าตรง MS Office), LibreOffice และ KrubOffice พร้อมแม่แบบ Create New",
      spot2_l2: "จับคู่ฟอนต์ Windows (Angsana/Cordia/Tahoma) → TH Sarabun New 16pt และ Noto Sans Thai อัตโนมัติ",
      spot2_l3: "ตั้งค่าตัดคำไทย (hyphen-th/mythes-th), แป้นเกษมณี & ปัตตะโชติ และใช้งาน Microsoft 365 Web ได้ทันที",
      spot3_badge: "Dev + Rust Engine",
      spot3_t: "เครื่องมือสายพัฒนา + Native Rust Engine + โหลดไฟล์แรง",
      spot3_d: "เร็ว ปลอดภัย และทันสมัย ตั้งแต่เขียนโค้ด ตรวจสุขภาพเครื่อง ไปจนถึงดาวน์โหลดไฟล์และวิดีโอ",
      spot3_l1: "มาพร้อม VS Code (Official Microsoft APT Repo) และ Google Antigravity IDE / Antigravity (New)",
      spot3_l2: "Native Rust ไร้ unsafe (ubon-syshealth, ubon-disk-scan) + 7 Rust CLI (eza, btm, dust, rg, bat, fd, zoxide)",
      spot3_l3: "ติดตั้ง Mister Download Manager + yt-dlp พร้อมตัวแจ้งเตือนอัปเดตอัตโนมัติ (APT, VS Code, Flatpak, GitHub)",
      spot4_badge: "Secure Boot & C:/D:",
      spot4_t: "บูตได้แม้เปิด Secure Boot • แยกไดรฟ์ C:/D: • ซ่อมระบบเองได้",
      spot4_d: "ออกแบบให้ติดตั้งง่ายสำหรับมือใหม่และเสถียรเมื่อนำไปใช้งานจริงบนคอมพิวเตอร์หลายรุ่น",
      spot4_l1: "รองรับ UEFI Secure Boot (Microsoft-signed Shim + Signed GRUB) และ Legacy BIOS ใน ISO เดียว",
      spot4_l2: "ตัวช่วยเลือกดิสก์ติดตั้งภาษาไทยเข้าใจง่าย: ลง OS ดิสก์แรก และจัดอีกก้อนเป็นไดรฟ์ D: เก็บข้อมูลเหมือน Windows",
      spot4_l3: "มี UBON OS Repair Center (ubon-repair) + Timeshift สำรองก่อนอัปเกรด ช่วยกู้คืนและซ่อมระบบในคลิกเดียว",
      feat_eyebrow: "FEATURES & BUNDLED APPS",
      feat_title: "ทุกเครื่องมือที่คนทำงานไทยต้องการ อยู่ในระบบเดียว",
      feat_sub: "ติดตั้งเสร็จใช้งานได้ทันที ไม่ต้องไล่หาโปรแกรมพื้นฐาน ฟอนต์ไทย หรือสคริปต์ปรับแต่งเอง",
      f1_t: "LINE, VS Code & แอปทำงานครบ",
      f1_d: "รวม LINE หลายผู้ใช้, VS Code, Antigravity IDE & New, Google Chrome, VLC และ Mister Download Manager + yt-dlp พร้อมใช้ทันที",
      f2_t: "Microsoft Office & เอกสารราชการ",
      f2_d: "ONLYOFFICE, LibreOffice (Thai CTL + hyphen-th + TH Sarabun New 16pt + .docx/.xlsx/.pptx), KrubOffice และจับคู่ฟอนต์ Windows อัตโนมัติ",
      f3_t: "คลิกขวาอัจฉริยะ (Smart Menu)",
      f3_d: "แปลง Office เป็น PDF ทันที, ย่อ/แปลงรูป JPG/PNG/WebP, OCR ภาษาไทยจากภาพ & PDF, เซ็นชื่อ PDF ด้วย Xournal++ และ Recycle Bin ล้างขยะแท้",
      f4_t: "อ่านบัตรประชาชนสมาร์ทการ์ด",
      f4_d: "แอปอ่านบัตรประชาชนไทย (PyQt6 + PC/SC) แสดงรูปถ่ายและข้อมูลครบถ้วน คัดลอกข้อความหรือส่งออกเป็น JSON / TXT ได้ในคลิกเดียว",
      f5_t: "Windows 11 Feel & ไดรฟ์ C:/D:",
      f5_d: "สลับภาษาปุ่ม ` , คีย์ลัด Win+E/V/Shift+S/Ctrl+Shift+Esc, รองรับ NTFS/SMB, KDE Connect และตัวช่วยจัดการฮาร์ดดิสก์ 2 ก้อน (C:/D:)",
      f6_t: "แรง ลื่น จูนระดับเคอร์เนล + Rust",
      f6_d: "TCP BBR, smart I/O scheduler (bfq/mq-deadline/none), ZRAM + earlyoom, irqbalance, systemd-resolved, Intel VA-API และเครื่องมือ Rust",
      f7_t: "Repair Center & กู้คืนง่าย",
      f7_d: "มีศูนย์ซ่อมระบบ UBON OS Repair Center (ubon-repair), Timeshift สำรองก่อน apt upgrade, ClamAV แบบตั้งเวลา และกฎ Polkit ที่สมดุล",
      f8_t: "APT Repo & แจ้งเตือนอัปเดตอัตโนมัติ",
      f8_d: "ฝังคลังอัปเดต Ed25519 Signed + ubon-update-checker ตรวจอัปเดต APT, VS Code, Flatpak และ Mister Download Manager ให้อัตโนมัติ",
      wp_eyebrow: "LOTUS WALLPAPER COLLECTION",
      wp_title: "คอลเลกชันวอลเปเปอร์ชุดพิเศษ UbonOS Lotus",
      wp_sub: "รวมภาพพื้นหลังความละเอียดสูงสไตล์ดอกบัวและเมืองอุบลราชธานี มาพร้อมกับระบบตั้งแต่เปิดเครื่องครั้งแรก (คลิกเพื่อดูภาพใหญ่)",
      cmp_eyebrow: "COMPARISON",
      cmp_title: "เทียบความต่าง: UBON OS Pro 2026 vs ระบบอื่น",
      cmp_col_feat: "คุณสมบัติ",
      cmp_r1: "ราคา / ลิขสิทธิ์",
      cmp_r2: "LINE + Microsoft Office (ONLYOFFICE/LibreOffice) + VS Code + Antigravity",
      cmp_r3: "ฟอนต์ราชการ TH Sarabun New 16pt & แม่แบบ",
      cmp_r4: "คลิกขวา OCR ไทย / แปลง PDF / เซ็น Xournal++",
      cmp_r5: "สลับภาษาปุ่ม ` & คีย์ลัด Win+E/V/Shift+S",
      cmp_r6: "อ่านบัตรประชาชนไทย (SmartCard)",
      cmp_r7: "Timeshift Restore Point + APT Auto-Update",
      cmp_r8: "UEFI Secure Boot + ตัวช่วยแยกไดรฟ์ C:/D:",
      cmp_r9: "UBON OS Repair Center + Native Rust Engine",
      gal_eyebrow: "INSTALLATION GUIDE",
      gal_title: "ภาพขั้นตอนติดตั้งจริง (Calamares Installer)",
      gal_sub: "ติดตั้งง่ายเป็นขั้นตอน รองรับทั้งติดตั้งเดี่ยวและ Dual-Boot คู่กับ Windows 10/11 (คลิกที่ภาพเพื่อขยาย)",
      gal_1: "หน้าต้อนรับ & เลือกภาษา",
      gal_2: "เลือกโซนเวลา Asia/Bangkok",
      gal_3: "ตั้งค่าแป้นพิมพ์ไทย / อังกฤษ",
      gal_4: "แบ่งพาร์ทิชัน / Dual-Boot",
      gal_5: "สร้างบัญชีผู้ใช้ & รหัสผ่าน",
      gal_6: "ตรวจสอบสรุปก่อนติดตั้ง",
      gal_7: "ยืนยันเริ่มการติดตั้ง",
      gal_8: "กำลังติดตั้งพร้อมแถบความคืบหน้า",
      usb_title: "คำแนะนำการเขียนลงแฟลชไดรฟ์ (8 GB ขึ้นไป)",
      tip_ventoy: "แนะนำที่สุด — คัดลอกไฟล์ ISO วางลงแฟลชไดรฟ์แล้วบูตได้ทันที",
      tip_rufus: "เลือกโหมด DD Image เพราะไฟล์ระบบใหญ่กว่า 4 GB (ขนาด ~6.1 GB, ISO-9660 Level 3)",
      tip_sb_title: "Secure Boot & Dual-Boot",
      tip_sb: "รองรับ UEFI Secure Boot ในตัว (Microsoft-signed) บูตได้ทันทีไม่ต้องปิด Secure Boot — หากติดตั้งคู่ Windows แนะนำปิด Fast Startup ก่อน",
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
      faq_q1: "สามารถติดตั้งคู่กับ Windows 10 / 11 (Dual-Boot) และเปิด Secure Boot ไว้ได้ไหม?",
      faq_a1: "ได้ครับ ไฟล์ ISO รองรับ UEFI Secure Boot (Microsoft-signed Shim) บูตได้ทันทีโดยไม่ต้องปิด Secure Boot ในตัวติดตั้ง Calamares เลือก Install alongside หรือแบ่งพาร์ทิชันเองได้ แนะนำให้ปิด Fast Startup (และ BitLocker) ใน Windows ก่อนเริ่มติดตั้ง",
      faq_q2: "ทำไมเขียนแฟลชไดรฟ์ด้วย Rufus แบบ ISO ปกติแล้วไม่ได้?",
      faq_a2: "เพราะไฟล์ ISO มีขนาดประมาณ 6.1 GB (เกินขีดจำกัด 4 GB ของ FAT32) แนะนำให้ใช้ Ventoy หรือเลือกโหมด DD Image ใน Rufus หรือใช้โปรแกรม ubon-usb-writer / คำสั่ง dd ครับ",
      faq_q3: "ถ้ามีการอัปเดต UBON OS ใหม่ เครื่องที่ลงไปแล้วต้องลง ISO ใหม่ไหม?",
      faq_a3: "ไม่ต้องครับ ระบบฝังคลังอัปเดต APT Repo และตัวแจ้งเตือน ubon-update-checker มาให้แล้ว คอยแจ้งอัปเดตทั้ง APT, VS Code, Flatpak และ Mister Download Manager กดอัปเดตผ่าน Discover หรือ sudo apt full-upgrade ได้ทันที",
      faq_q4: "เปิด LINE ครั้งแรกบนเครื่องใหม่ต้องรอนานไหม?",
      faq_a4: "ครั้งแรกจะใช้เวลาประมาณ 20–30 วินาทีเพื่อคัดลอกสภาพแวดล้อม Wine ส่วนตัวให้ผู้ใช้นั้น (ไม่มีข้อมูลแชทของคนอื่นติดมา) ครั้งถัดไปจะเปิดได้ทันทีครับ",
      faq_q5: "สเปกเครื่องขั้นต่ำที่แนะนำคือเท่าไร?",
      faq_a5: "CPU 64-bit Dual-Core ขึ้นไป, RAM ขั้นต่ำ 4 GB (แนะนำ 8 GB สำหรับใช้งาน Chrome + LINE + Antigravity พร้อมกัน) และพื้นที่ดิสก์ว่างอย่างน้อย 30 GB (แนะนำ SSD)",
      faq_q6: "ใช้งานฟรีจริงหรือมีค่าใช้จ่ายแอบแฝงไหม?",
      faq_a6: "ฟรี 100% ครับ ไม่มีค่าลิขสิทธิ์ สามารถนำไปใช้งานส่วนตัว สำนักงาน หรือการศึกษาได้อย่างอิสระ",
      faq_q7: "เปิดและแก้ไขไฟล์ Microsoft Office (.docx, .xlsx, .pptx) จาก Windows ได้ไหม?",
      faq_a7: "ได้ครับ UBON OS Pro รวมทั้ง ONLYOFFICE (การจัดหน้าใกล้เคียง Microsoft Office สูงมาก), LibreOffice ที่ตั้งค่า Thai CTL + TH Sarabun New 16pt + บันทึกเป็น .docx/.xlsx/.pptx เป็นค่าเริ่มต้น และ KrubOffice พร้อมจับคู่ฟอนต์ไทย Windows (Angsana/Cordia/Tahoma) และรองรับ Microsoft 365 ผ่านเว็บ",
      faq_q8: "ถ้าคอมพิวเตอร์มีฮาร์ดดิสก์ 2 ก้อน แยกลง OS ก้อนแรกและเก็บข้อมูลก้อนสองเหมือน Drive C:/D: ได้ไหม?",
      faq_a8: "ได้ครับ ตอนติดตั้งครั้งแรกจะมีตัวช่วยภาษาไทยเข้าใจง่าย (ubon-install-wizard) ตรวจจำนวนฮาร์ดดิสก์ให้เลือกก้อนลง OS และก้อนเก็บข้อมูล และหลังติดตั้งยังจัดการ/เมานท์ไดรฟ์ข้อมูลเพิ่มได้ผ่านแอป ubon-drive-manager ครับ",
      share_title: "แชร์ UBON OS Pro ให้เพื่อน:",
      share_copy: "คัดลอกลิงก์",
      share_more: "แชร์อื่นๆ",
      dev_fb_btn: "ติดต่อผู้พัฒนาทาง Facebook (room316)",
      footer_fb: "Facebook ผู้พัฒนา",
      link_copied: "คัดลอกลิงก์เว็บไซต์แล้ว!",
      copied: "คัดลอกเรียบร้อยแล้ว!",
    },
    en: {
      nav_highlights: "Highlights",
      nav_features: "Features",
      nav_wallpapers: "Wallpapers",
      nav_compare: "Compare",
      nav_install: "Install",
      nav_download: "Download",
      nav_ota: "APT Updates",
      nav_support: "Support",
      nav_faq: "FAQ",
      nav_cta: "Download ISO",
      hero_pill: "UBON OS Pro 2026 (v1.0.5) — Lotus Edition • Debian 13 Trixie • KDE Plasma 6.3.6",
      hero_h1: 'Thai-Ready Linux Desktop<br><span class="grad-text">Everything Ready Out of the Box</span>',
      hero_lead: "Built on Debian 13 Trixie with Windows 11 familiarity. Ships with multi-user LINE, seamless Microsoft Office (.docx/.xlsx/.pptx) compatibility, VS Code & Antigravity IDE, Native Rust Engine, UEFI Secure Boot, Drive C:/D: Manager, Repair Center, and signed APT updates.",
      hero_btn_dl: "Download ISO (6.1 GB)",
      hero_btn_apt: "APT Repository",
      hero_btn_guide: "Install Guide",
      stat_boot: "UEFI + Legacy BIOS",
      stat_apps: "Ready out of box",
      stat_ota: "Fast & auto-updated",
      zoom_hint: "Click to zoom",
      tab_desktop: "Live Desktop",
      tab_sunset: "City Sunset Lotus",
      tab_dusk: "Lotus Temple Dusk",
      tab_glass: "Resonance Glass",
      hl_eyebrow: "SPECIAL HIGHLIGHTS • v1.0.5",
      hl_title: "Built for LINE, Microsoft Office, and Modern Workflows",
      hl_sub: "Designed to remove every barrier when moving from Windows to Linux — chat, Office docs, coding, and security.",
      spot1_badge: "LINE Desktop",
      spot1_t: "Use LINE on Linux Just Like Windows",
      spot1_d: "Pre-tuned Wine Staging environment with Thai font and emoji support ready from first boot.",
      spot1_l1: "Clean multi-user auto-profile with zero personal chats or logins left behind.",
      spot1_l2: "Full Thai typing, vowel/tone rendering, image/file sharing, and drag-and-drop.",
      spot1_l3: "Native KDE desktop notifications and easy updates via ubonos-line-helper.",
      spot2_badge: "Microsoft Office",
      spot2_t: "Microsoft Office (.docx/.xlsx/.pptx) Ready Without Broken Layouts",
      spot2_d: "Open, edit, and share documents confidently with Windows users across 3 office suites and mapped Thai fonts.",
      spot2_l1: "Includes ONLYOFFICE (high MS Office fidelity), LibreOffice, and KrubOffice with Create New templates.",
      spot2_l2: "Automatic Windows Thai font mapping (Angsana/Cordia/Tahoma → TH Sarabun New 16pt & Noto Sans Thai).",
      spot2_l3: "Built-in Thai word-break (hyphen-th/mythes-th), Kedmanee & Pattachote layouts, and Microsoft 365 Web support.",
      spot3_badge: "Dev + Rust Engine",
      spot3_t: "Developer Suite + Native Rust Engine + Fast Downloader",
      spot3_d: "Fast, memory-safe, and modern — from coding and system diagnostics to high-speed downloads.",
      spot3_l1: "Includes VS Code (official Microsoft APT repo) plus Google Antigravity IDE & Antigravity (New).",
      spot3_l2: "Zero-unsafe native Rust tools (ubon-syshealth, ubon-disk-scan) + 7 Rust CLI tools (eza, btm, dust, rg, bat, fd, zoxide).",
      spot3_l3: "Bundled Mister Download Manager + yt-dlp with automatic update notifier (APT, VS Code, Flatpak, GitHub).",
      spot4_badge: "Secure Boot & C:/D:",
      spot4_t: "UEFI Secure Boot • Dual-Disk C:/D: • Self-Repair Ready",
      spot4_d: "Beginner-friendly installation and dependable day-to-day stability across modern and older hardware.",
      spot4_l1: "Microsoft-signed Shim + Debian-signed GRUB UEFI Secure Boot and Legacy BIOS in one hybrid ISO.",
      spot4_l2: "Friendly Thai Multi-Disk Install Wizard: OS on Disk 1 and dedicated Drive D: storage on Disk 2.",
      spot4_l3: "Built-in UBON OS Repair Center (ubon-repair) + Timeshift auto-snapshots before upgrades.",
      feat_eyebrow: "FEATURES & BUNDLED APPS",
      feat_title: "Everything Thai professionals need in one OS",
      feat_sub: "Ready to work immediately after install — no hunting for fonts, tweaks, or essential tools.",
      f1_t: "LINE, VS Code & Work Apps",
      f1_d: "Multi-user LINE, VS Code, Antigravity IDE & New, Google Chrome, VLC, and Mister Download Manager + yt-dlp ready out of the box.",
      f2_t: "Microsoft Office & Thai Forms",
      f2_d: "ONLYOFFICE, LibreOffice (Thai CTL + hyphen-th + TH Sarabun New 16pt + .docx/.xlsx/.pptx), KrubOffice, and Windows font mapping.",
      f3_t: "Smart Context Menu",
      f3_d: "Right-click Office-to-PDF, image resize/convert (JPG/PNG/WebP), Thai OCR for images & PDFs, PDF signing via Xournal++, and native Empty Trash.",
      f4_t: "Thai National ID Reader",
      f4_d: "Native PyQt6 SmartCard reader app with photo preview, Buddhist Era dates, clipboard copy, and JSON/TXT export.",
      f5_t: "Windows 11 Feel & Drive C:/D:",
      f5_d: "Grave key (`) toggle, Win+E / Win+V / Win+Shift+S / Ctrl+Shift+Esc shortcuts, NTFS/SMB, KDE Connect, and Dual-Disk C:/D: manager.",
      f6_t: "Kernel Tuning & Rust Speed",
      f6_d: "TCP BBR, smart I/O schedulers (bfq/mq-deadline/none), ZRAM + earlyoom, irqbalance, systemd-resolved, Intel VA-API, and Rust utilities.",
      f7_t: "Repair Center & Recovery",
      f7_d: "UBON OS Repair Center (ubon-repair), Timeshift auto-snapshot hook before apt upgrade, scheduled ClamAV, and balanced Polkit rules.",
      f8_t: "APT Repo & Auto Update Alerts",
      f8_d: "Ed25519-signed APT repo plus ubon-update-checker monitoring APT, VS Code, Flatpak, and Mister Download Manager automatically.",
      wp_eyebrow: "LOTUS WALLPAPER COLLECTION",
      wp_title: "Curated UbonOS Lotus Wallpapers",
      wp_sub: "High-resolution lotus and Ubon Ratchathani themed wallpapers included from first boot (click to enlarge).",
      cmp_eyebrow: "COMPARISON",
      cmp_title: "UBON OS Pro 2026 vs Others",
      cmp_col_feat: "Feature",
      cmp_r1: "Price / License",
      cmp_r2: "LINE + Microsoft Office (ONLYOFFICE/LibreOffice) + VS Code + Antigravity",
      cmp_r3: "TH Sarabun New 16pt & Gov Templates",
      cmp_r4: "Right-click Thai OCR / PDF Convert / Sign",
      cmp_r5: "Grave (`) Switch & Win+E/V/Shift+S",
      cmp_r6: "Thai National ID Card Reader (SmartCard)",
      cmp_r7: "Timeshift Restore Point + APT Auto-Update",
      cmp_r8: "UEFI Secure Boot + Drive C:/D: Wizard",
      cmp_r9: "UBON OS Repair Center + Native Rust Engine",
      gal_eyebrow: "INSTALLATION GUIDE",
      gal_title: "Real Installation Steps (Calamares)",
      gal_sub: "Easy guided installer supporting clean install or Dual-Boot alongside Windows 10/11 (click to enlarge).",
      gal_1: "Welcome & Language",
      gal_2: "Location (Asia/Bangkok)",
      gal_3: "Thai / English Keyboard",
      gal_4: "Partition / Dual-Boot",
      gal_5: "User Account & Password",
      gal_6: "Review Summary",
      gal_7: "Confirm Installation",
      gal_8: "Installing with Progress",
      usb_title: "USB Flashing Tips (8 GB+ Flash Drive)",
      tip_ventoy: "Recommended — simply copy the ISO file to a Ventoy USB drive and boot.",
      tip_rufus: "Use DD Image mode because the ISO exceeds 4 GB (~6.1 GB, ISO-9660 Level 3).",
      tip_sb_title: "Secure Boot & Dual-Boot",
      tip_sb: "Supports UEFI Secure Boot natively (Microsoft-signed) — boot without disabling it. Disable Windows Fast Startup before dual-booting.",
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
      faq_q1: "Can I dual-boot with Windows 10 / 11 with Secure Boot enabled?",
      faq_a1: "Yes! The ISO uses a Microsoft-signed Shim so it boots cleanly with UEFI Secure Boot enabled. Choose Install alongside or manual partitioning in Calamares, and disable Fast Startup (and BitLocker) in Windows beforehand.",
      faq_q2: "Why doesn't Rufus normal ISO mode work?",
      faq_a2: "The ISO is ~6.1 GB (larger than FAT32's 4 GB limit). Use Ventoy (recommended), Rufus DD Image mode, ubon-usb-writer, or dd.",
      faq_q3: "Do I need to reinstall the ISO when UBON OS releases updates?",
      faq_a3: "No. The signed APT repo and ubon-update-checker are pre-installed to alert you for APT, VS Code, Flatpak, and Mister Download Manager updates via Discover or sudo apt full-upgrade.",
      faq_q4: "How long does LINE take on first launch?",
      faq_a4: "About 20–30 seconds on first launch to copy a clean personal Wine profile (no chats from other users). Subsequent launches are instant.",
      faq_q5: "What are the recommended system specs?",
      faq_a5: "64-bit Dual-Core CPU or better, 4 GB RAM minimum (8 GB recommended for Chrome + LINE + Antigravity), and at least 30 GB free disk space (SSD recommended).",
      faq_q6: "Is UBON OS Pro completely free?",
      faq_a6: "100% free with no hidden fees. Use it freely for personal, office, or educational work.",
      faq_q7: "Can I open and edit Microsoft Office (.docx, .xlsx, .pptx) files from Windows?",
      faq_a7: "Yes! UBON OS Pro bundles ONLYOFFICE (very high MS Office layout fidelity), LibreOffice pre-set with Thai CTL, TH Sarabun New 16pt, and .docx/.xlsx/.pptx defaults, plus KrubOffice and Windows Thai font mapping.",
      faq_q8: "With 2 hard drives, can I install the OS on Disk 1 and use Disk 2 as Drive D:?",
      faq_a8: "Yes! The friendly Thai first-time wizard (ubon-install-wizard) detects multiple disks so you can assign OS and Data drives easily, and ubon-drive-manager lets you manage Drive D: afterward.",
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
  let loadedIsoSize = "6.1 GB";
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
    const heroBtn = document.getElementById("hero-dl-btn-text");
    if (heroBtn && loadedIsoSize) {
      heroBtn.textContent =
        lang === "th" ? `ดาวน์โหลด ISO (${loadedIsoSize})` : `Download ISO (${loadedIsoSize})`;
    }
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
        title: "UBON OS Pro 2026 (v1.0.5) — Lotus Edition",
        text: "Linux ภาษาไทย พร้อม LINE, Microsoft Office (.docx/.xlsx/.pptx), VS Code, Antigravity IDE และ Rust Engine",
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
      const heroStatSz = document.getElementById("hero-stat-size");
      const heroBtn = document.getElementById("hero-dl-btn-text");
      const dt = document.getElementById("dl-date");
      const sha = document.getElementById("dl-sha");
      const btn = document.getElementById("dl-primary-btn");
      if (fn && cfg.iso_filename) fn.textContent = cfg.iso_filename;
      if (meta && cfg.iso_version) meta.textContent = `${cfg.iso_version} • ${cfg.base_os || ""}`;
      if (cfg.iso_size) {
        loadedIsoSize = cfg.iso_size;
        if (sz) sz.textContent = cfg.iso_size;
        if (heroStatSz) heroStatSz.textContent = cfg.iso_size;
        if (heroBtn) {
          heroBtn.textContent =
            currentLang === "th"
              ? `ดาวน์โหลด ISO (${cfg.iso_size})`
              : `Download ISO (${cfg.iso_size})`;
        }
      }
      if (dt && cfg.updated_at) dt.textContent = `อัปเดต ${cfg.updated_at}`;
      if (sha && cfg.sha256) sha.textContent = cfg.sha256;
      if (btn && cfg.iso_download_url) btn.href = cfg.iso_download_url;
    })
    .catch(() => {});
})();
