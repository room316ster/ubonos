(function () {
  "use strict";

  var TRANSLATIONS = {
    th: {
      nav_preview: "ทดลองหน้าจอ",
      nav_gallery: "ภาพติดตั้งจริง",
      nav_features: "ความสามารถหลัก",
      nav_editions: "การใช้งานจริง",
      nav_compare: "เทียบความต่าง",
      nav_download: "ดาวน์โหลด & ติดตั้ง",
      nav_support: "สนับสนุน",
      nav_faq: "FAQ",
      nav_cta: "ดาวน์โหลด ISO",
      hero_pill: 'Linux UBON OS Pro 1.1 "Southern Isaan" • Debian 12 Bookworm • Open Source',
      hero_h1_top: "Linux เดสก์ท็อปสำหรับผู้ใช้ไทย",
      hero_h1_accent: "ปรับให้คุ้นเคยแบบ Windows และเริ่มใช้งานได้ทันที",
      hero_desc: "ต่อยอดจาก Debian 12 + XFCE 4.18 เพื่อลดความยุ่งยากของการตั้งค่า Linux เอง — มาพร้อมปุ่มตัวหนอน (~) สลับไทย-อังกฤษ, ตัวติดตั้งไฟล์ .deb และ .tar.gz แบบ GUI, ระบบแชร์และ Map ไดรฟ์ Windows (SMB/WSDD) รวมถึงรองรับโปรแกรม .exe พื้นฐานผ่าน Wine",
      hero_cta_primary: "ดาวน์โหลด ISO (v1.1)",
      hero_cta_secondary: "ดูตัวอย่างหน้าจอเดสก์ท็อป",
      metric_ram: "เสถียรภาพระยะยาว (XFCE 4.18)",
      metric_apps: "สลับไทย-อังกฤษพร้อมใช้ทันที",
      metric_layouts: "ติดตั้งแอปผ่าน GUI + App Store",
      metric_ota: "ใช้งานฟรี ไม่มีค่าลิขสิทธิ์",
      hero_card_sub: "XFCE 4.18 Desktop • Calamares Installer • Thai Ready",
      preview_eyebrow: "DESKTOP PREVIEW",
      preview_title: "ลองสลับเลย์เอาต์แถบงานและวอลเปเปอร์ที่มีในระบบ",
      preview_sub: "ทดลองคลิกปุ่ม Start, สลับสไตล์แถบงาน 4 แบบ, กดสลับภาษา TH/EN มุมขวาล่าง หรือเปิด Quick Settings (Win+A)",
      preview_layout_lbl: "สไตล์แถบงาน (Layout):",
      preview_wall_lbl: "วอลเปเปอร์:",
      start_search_ph: "ค้นหาแอป, ไฟล์, คำนวณเลข, แปลง พ.ศ. (Alt+Space)",
      qs_sub: "ตั้งค่าด่วน",
      feat_eyebrow: "KEY FEATURES",
      feat_title: "ความสามารถหลักที่ช่วยให้ใช้งานได้สะดวกขึ้น",
      feat_sub: "โฟกัสจุดที่ผู้ใช้จาก Windows เจอบ่อยเวลาเริ่มใช้ Linux และเตรียมเครื่องมือสำเร็จรูปไว้ให้เรียบร้อย",
      f1_title: "หน้าตาคุ้นเคย & ปุ่มตัวหนอน (~)",
      f1_desc: "จัดแถบงานแบบ Windows 11, ดับเบิลคลิกแถบ Titlebar เพื่อย่อ/ขยายหน้าต่างได้ทันที, มี Quick Settings (Win+A), ปุ่มภาษา EN/TH เดี่ยว และเปลี่ยนภาษาด้วยปุ่ม ~ เหมือน Windows",
      f2_title: "ลงโปรแกรมง่าย (.deb / .tar.gz / Store)",
      f2_desc: "ติดตั้งโปรแกรมผ่าน Software Hub (Flathub + APT), GNOME Software (ปิด Autostart เพื่อไม่กิน RAM), จัดการใน Add/Remove Programs, ดับเบิลคลิกไฟล์ .deb และคลิกขวาติดตั้ง .tar.gz",
      f3_title: "ใช้งานร่วมกับเครือข่าย Windows (SMB / WSDD)",
      f3_desc: "เชื่อมต่อและปักหมุดโฟลเดอร์แชร์ของ Windows เข้าแถบซ้าย Thunar ในคลิกเดียว รองรับ wsdd ให้ Windows 10/11 เห็นชื่อเครื่องใน Network พร้อมส่งไฟล์ QR และ Remote Desktop (RDP)",
      f4_title: "KrubOffice งานเอกสารไทย & โปรแกรม .exe",
      f4_desc: "มาพร้อม KrubOffice (เขียนครับ/คิดครับ/พูดครับ, MIT/Apache-2.0) คู่กับ LibreOffice และฟอนต์ไทยมาตรฐาน จัดคำไทยแม่นยำ รวมถึงแอปเว็บ PWA และรันโปรแกรม Windows (.exe/.msi) พื้นฐานใน Wine",
      f5_title: "ประหยัดทรัพยากร & ชุดดูแลเครื่อง",
      f5_desc: "เปิดใช้ ZRAM, EarlyOOM, TLP, Thermald, SSD TRIM และ NTP อัตโนมัติ พร้อมแอป Disk Cleanup ล้างไฟล์ขยะ, Disks จัดการพาร์ติชัน/USB, Camera และเมนู Safe Graphics สำหรับบูต",
      f6_title: "ความปลอดภัย & การอัปเดตระบบ",
      f6_desc: "แยกสิทธิ์ผู้ดูแลผ่าน Polkit, มี Firewall UFW และจุดคืนค่า Timeshift รวมถึงเครื่องมือ Active Directory, CIS Hardening และ OTA APT Repository สำหรับหน่วยงาน",
      dd_eyebrow: "INSIDE THE OS",
      dd_title: "รายละเอียดส่วนประกอบภายในระบบ",
      dd_tab1: "ตัวติดตั้ง & ฮาร์ดแวร์",
      dd_tab2: "คีย์ลัด & ความคุ้นเคย Windows",
      dd_tab3: "ความปลอดภัย & อัปเดต",
      dd_tab4: "เครื่องมือประจำวัน",
      dd1_title: "ติดตั้งด้วย Calamares พร้อมเช็กฮาร์ดแวร์ก่อนลง",
      dd1_li1: "รวมแพ็กเกจเฟิร์มแวร์ Debian 12 Non-Free (Wi-Fi, เสียง Intel SOF, Microcode)",
      dd1_li2: "มีเมนู GRUB Safe Graphics (nomodeset) และโหมด Copy-to-RAM (toram) สำหรับ Live USB",
      dd1_li3: "แจ้งเตือนหากเครื่องเปิด Intel VMD/RST หรือเห็นดิสก์ไม่ครบก่อนเริ่มติดตั้ง",
      dd1_li4: "ติดตั้ง GRUB ทั้ง UEFI (พร้อม fallback BOOTX64.EFI) และ Legacy BIOS อัตโนมัติ",
      dd2_title: "คีย์ลัดและรูปแบบการใช้งานที่คุ้นเคย",
      dd2_li1: "ปุ่ม ~ (Grave) สลับภาษาไทย-อังกฤษระดับ XKB และกดดับเบิลคลิก Titlebar เพื่อย่อ/ขยายหน้าต่าง",
      dd2_li2: "คีย์ลัด Win+E (ไฟล์), Win+I (ตั้งค่า), Win+A (Quick Settings), Win+V (คลิปบอร์ด), Ctrl+Shift+Esc (System Monitor)",
      dd2_li3: "Super+Shift+T (OCR อ่านข้อความไทย/อังกฤษจากหน้าจอ) และ Alt+Space (ค้นหาไฟล์/คำนวณเลข/แปลง พ.ศ.)",
      dd2_li4: "เชื่อมเครือข่าย Windows ผ่านปุ่ม Map Windows Network Drive และส่งไฟล์ด้วย QR Bridge",
      dd3_title: "ควบคุมสิทธิ์ชัดเจนและสำรองข้อมูลได้",
      dd3_li1: "คำสั่งระดับแอดมินทำงานผ่าน Polkit Allowlist (ubon-helper) พร้อมบันทึก Audit Log",
      dd3_li2: "รองรับการตั้งค่า Firewall UFW, สแกนไฟล์ ClamAV และสร้าง Snapshot ด้วย Timeshift",
      dd3_li3: "มีโหมด Guest ชั่วคราว และ Safe Powerwash สำหรับรีเซ็ตค่าตั้งค่าผู้ใช้โดยเก็บเอกสารไว้",
      dd3_li4: "รองรับอัปเดตแพ็กเกจความปลอดภัยจาก Debian APT และ UBON OTA Repo",
      dd4_title: "ชุดเครื่องมือดูแลระบบและงานประจำวัน",
      dd4_li1: "จัดการโปรแกรมครบ: Software Hub (พร้อม KrubOffice 1 คลิก), Add/Remove Programs, ตัวติดตั้ง .deb และตัวติดตั้ง .tar.gz",
      dd4_li2: "ดูแลดิสก์และเครื่อง: Disk Cleanup, Disks (ฟอร์แมต USB / เช็ก SMART), Startup Apps และ Repair Center",
      dd4_li3: "ใช้งานสื่อทั่วไป: กล้อง Webcam (guvcview), VLC, แปลงภาพเป็น PDF, เปิดไฟล์ RAR/ZIP/HEIC/AppImage",
      dd4_li4: "มี USB Writer สำหรับสร้าง USB บูตจากไฟล์ .iso ภายในเครื่อง",
      ed_eyebrow: "PRACTICAL USE CASES",
      ed_title: "เหมาะกับการใช้งานแบบไหนบ้าง",
      ed_sub: "ออกแบบให้ตอบโจทย์ทั้งเครื่องใช้งานทั่วไป ออฟฟิศที่ใช้เครือข่าย Windows และงานดูแลระบบ",
      uc1_title: "ใช้งานทั่วไป & งานเอกสาร",
      uc1_desc: "เล่นเว็บ ดูวิดีโอ พิมพ์เอกสารไทยด้วย KrubOffice (เขียนครับ/คิดครับ/พูดครับ) และ LibreOffice เปิด PDF/RAR/HEIC สลับภาษาปุ่ม ~ และลงแอปจาก Store ได้ง่าย",
      uc2_title: "ใช้งานร่วมกับเครือข่าย Windows",
      uc2_desc: "แชร์โฟลเดอร์ให้ Windows 10/11 มองเห็นอัตโนมัติด้วย wsdd, Map Windows Network Drive ในคลิกเดียว, ส่งไฟล์ผ่าน QR และรีโมตหน้าจอด้วย RDP",
      uc3_title: "งานซ่อมบำรุง & สำนักงาน",
      uc3_desc: "มีเครื่องมือสำรองข้อมูล Timeshift, ล้างขยะ Disk Cleanup, จัดการพาร์ติชัน/USB, Firewall UFW รวมถึงเครื่องมือ Join Active Directory สำหรับฝ่าย IT",
      cmp_eyebrow: "HONEST COMPARISON",
      cmp_title: "เปรียบเทียบตรงไปตรงมากับระบบปฏิบัติการอื่น",
      cmp_col_feat: "หัวข้อเปรียบเทียบ",
      cmp_col_linux: "Linux ทั่วไป",
      cmp_r1: "เปลี่ยนภาษาด้วยปุ่ม ~ (ตัวหนอน) ทันที",
      cmp_r2: "การใช้ RAM และความต้องการสเปก",
      cmp_r3: "ค่า License / ลิขสิทธิ์ระบบ",
      cmp_r4: "การรันโปรแกรม Windows (.exe / เกม)",
      cmp_r5: "เชื่อมต่อเครือข่าย Windows (SMB / WSDD)",
      cmp_r6: "ติดตั้ง .deb / .tar.gz และ App Store",
      dl_eyebrow: "DOWNLOAD & INSTALL",
      dl_title: "ดาวน์โหลด ISO และทดลองติดตั้งใน 3 ขั้นตอน",
      dl_sub: "สามารถทดลองบูตแบบ Live USB เพื่อดูหน้าตาและการรองรับฮาร์ดแวร์ก่อนติดตั้งลงเครื่องจริงได้",
      dl_card_desc: "ไฟล์ Hybrid ISO รองรับเครื่อง 64-bit ทั้งโหมด UEFI และ Legacy BIOS มาพร้อมโหมด Live USB ทดลองใช้งานก่อนติดตั้ง",
      dl_count_lbl: "ดาวน์โหลดแล้ว:",
      dl_count_unit: "ครั้ง",
      dl_btn_release: "ดาวน์โหลด ISO (Google Drive)",
      dl_btn_mirror: "ลิงก์สำรอง (Mirror)",
      dl_btn_ota: "คู่มือ OTA APT Repo",
      req_title: "สเปกแนะนำ & ขั้นตอนติดตั้ง",
      rufus_title: "วิธีสร้าง USB สำหรับติดตั้งด้วยโปรแกรม Rufus (Windows)",
      rufus_btn_dl: "ดาวน์โหลด Rufus (rufus.ie) ↗",
      rufus_cfg_dev: "แฟลชไดรฟ์ USB 8 GB ขึ้นไป",
      rufus_cfg_part: "GPT (UEFI) / MBR (Legacy BIOS)",
      rufus_cfg_fs: "FAT32 (ค่าเริ่มต้น)",
      rufus_cfg_mode: "ISO Image Mode (แนะนำ)",
      rufus_s1: "1) เตรียมแฟลชไดรฟ์ USB ขนาด 8 GB ขึ้นไป (สำรองข้อมูลในแฟลชไดรฟ์ก่อน เพราะจะถูกล้างทั้งหมด) แล้วดาวน์โหลดโปรแกรม Rufus จาก rufus.ie",
      rufus_s2: "2) เสียบแฟลชไดรฟ์เข้าเครื่อง Windows และเปิดโปรแกรม Rufus จากนั้นตรวจชื่อแฟลชไดรฟ์ในช่อง Device ให้ถูกต้อง",
      rufus_s3: "3) คลิกปุ่ม SELECT (เลือก) แล้วเลือกไฟล์ UBON-OS-enterprise-1.1-amd64.iso ที่ดาวน์โหลดมาจาก Google Drive",
      rufus_s4: "4) ตั้งค่า Partition scheme: เลือก GPT สำหรับคอมพิวเตอร์รุ่นใหม่ (UEFI) หรือ MBR สำหรับเครื่องรุ่นเก่า (Legacy BIOS) และตั้ง File system เป็น FAT32",
      rufus_s5: "5) กดปุ่ม START — หากมีหน้าต่างเด้งถาม ให้เลือก Write in ISO Image mode (หรือเลือก DD Image mode หากเครื่องเป้าหมายบูตไม่ขึ้น) แล้วรอจนแถบสถานะขึ้น READY",
      rufus_s6: "6) นำ USB ไปเสียบเครื่องที่ต้องการติดตั้ง กดปุ่ม Boot Menu ตอนเปิดเครื่อง (เช่น F12, F11, F8, F2 หรือ ESC) เพื่อบูตจาก USB แล้วเปิดตัวติดตั้งบนหน้าจอ (หากจอดำให้เลือก Safe Graphics)",
      rufus_tip: "⚠️ คำเตือน: การเขียนด้วย Rufus จะล้างข้อมูลในแฟลชไดรฟ์ทั้งหมด กรุณาสำรองไฟล์สำคัญก่อนกด START และหากโน้ตบุ๊กบูต USB ไม่ผ่าน ให้ลองปิด Secure Boot ใน BIOS/UEFI",
      cli_title: "สำหรับนักพัฒนาที่ต้องการ Build ไฟล์ ISO เองจากซอร์สโค้ด (Windows WSL2)",
      copy_btn: "คัดลอกคำสั่ง",
      gal_eyebrow: "REAL INSTALLATION SCREENSHOTS",
      gal_title: "ภาพขั้นตอนการติดตั้งจริงบนเครื่อง (Step 1 – 8)",
      gal_sub: "ภาพถ่ายจริงจากโน้ตบุ๊กขณะติดตั้ง Linux UBON OS Pro 1.1 พร้อมหน้าต่าง DOS Progress แบบเรียลไทม์ — คลิกที่รูปเพื่อขยาย",
      gal_1: "หน้าแรกต้อนรับ & เลือกภาษาไทยติดตั้ง",
      gal_2: "ตั้งค่าโซนเวลา Asia/Bangkok อัตโนมัติ",
      gal_3: "เลือกแป้นพิมพ์ภาษาไทย & ทดสอบพิมพ์",
      gal_4: "เลือกดิสก์ปลายทาง & จัดการพาร์ติชัน",
      gal_5: "สร้างบัญชีผู้ใช้ & ตั้งรหัสผ่านเครื่อง",
      gal_6: "หน้าสรุปการแบ่งพาร์ติชันก่อนเริ่มติดตั้ง",
      gal_7: "ยืนยันการเขียนลงดิสก์อย่างปลอดภัย",
      gal_8: "กำลังติดตั้งพร้อมเวลาคงเหลือ & DOS Log",
      sup_eyebrow: "VOLUNTARY SUPPORT",
      sup_title: "ร่วมสนับสนุนการพัฒนา (ไม่บังคับ)",
      sup_sub: "Linux UBON OS Pro 1.1 เปิดให้ดาวน์โหลดและใช้งานฟรี หากเพื่อน ๆ ลองใช้แล้วชอบและอยากเลี้ยงกาแฟผู้พัฒนา สามารถสแกน PromptPay ด้านล่างได้ตามความสมัครใจเลยครับ",
      sup_card_title: "สนับสนุนโปรเจกต์ UBON OS",
      sup_card_desc: "สแกนผ่านแอปธนาคารไทยได้ทุกธนาคาร และระบุยอดเงินได้เองตามสะดวก ทุกการสนับสนุนช่วยเป็นกำลังใจและค่าเช่าเซิร์ฟเวอร์ทดสอบครับ",
      sup_copy_btn: "คัดลอกหมายเลข",
      sup_owner: "ผู้พัฒนา: นายวีระยุทธ ประชุมรักษ์",
      sup_note: "• ใช้งาน OS ฟรี 100% แม้ไม่โดเนท",
      share_hero_lbl: "แชร์ให้เพื่อน:",
      share_card_title: "หรือช่วยแชร์หน้าเว็บ Linux UBON OS Pro 1.1 ให้เพื่อน ๆ ได้ลองใช้:",
      share_copy_btn: "คัดลอกลิงก์",
      share_native_btn: "แชร์...",
      faq_title: "คำถามที่พบบ่อย",
      faq1_q: "Linux UBON OS Pro 1.1 ใช้งานฟรีหรือไม่ มีค่าใช้จ่ายแอบแฝงไหม?",
      faq1_a: "ใช้งานฟรีครับ เป็นโปรเจกต์ Open Source บนพื้นฐาน Debian 12 และเครื่องมือฝั่ง UBON (MIT) ไม่มีค่า Product Key",
      faq2_q: "รันโปรแกรม Windows (.exe) ได้ทุกตัวเลยไหม?",
      faq2_a: "ไม่ได้ทุกตัวครับ ตัวระบบมี Wine/EXE Manager สำหรับรันโปรแกรม Windows พื้นฐานได้ แต่โปรแกรมเฉพาะทางขนาดใหญ่ (เช่น Adobe รุ่นใหม่) หรือเกมที่มี Anti-cheat ยังควรใช้บน Windows หรือผ่านแอปทางเลือกบน Linux แทน",
      faq3_q: "พิมพ์ภาษาไทยด้วยปุ่มตัวหนอน (~) และลงไฟล์ .deb / .tar.gz ได้เลยไหม?",
      faq3_a: "ได้เลยครับ ระบบตั้งค่าปุ่มตัวหนอน (~) สลับภาษา ไทย-อังกฤษ มาให้ตั้งแต่ต้น สามารถดับเบิลคลิกติดตั้งไฟล์ .deb หรือคลิกขวาติดตั้งแอป .tar.gz เข้า Start Menu รวมถึงค้นหาแอปจาก Software Hub ได้",
      faq4_q: "ใช้งานร่วมกับเครือข่าย Windows และแชร์ไฟล์ในออฟฟิศได้ไหม?",
      faq4_a: "ได้ครับ เปิดแชร์ Samba พร้อม wsdd ให้ Windows 10/11 มองเห็นในหน้า Network และใช้ปุ่ม Map Windows Network Drive ใน UBON Connect เพื่อเชื่อมโฟลเดอร์แชร์ของ Windows เข้า Thunar ได้ทันที",
      faq5_q: "หน้าเว็บนี้ Deploy ขึ้น GitHub Pages อย่างไร?",
      faq5_a: "นำโค้ดขึ้น GitHub แล้วเปิด Settings -> Pages -> Source: GitHub Actions จากนั้น Workflow (.github/workflows/deploy-website.yml) จะอัปโหลดโฟลเดอร์ website ขึ้นออนไลน์ให้อัตโนมัติ",
      footer_dev: "พัฒนาโดย นายวีระยุทธ ประชุมรักษ์ (Weerayut Prachumrak — UBON OS Project)",
      footer_license: "Open Source Desktop OS • Debian 12 Bookworm Base",
      footer_top: "กลับขึ้นด้านบน ↑",
      footer_admin: "🔐 Admin",
      adm_title: "ผู้ดูแลระบบ: จัดการลิงก์ดาวน์โหลด & ตัวนับ",
      adm_login_note: "หน้าเว็บนี้รันบน GitHub Pages เพื่อความปลอดภัยจึงไม่ฝังรหัสผ่านตายตัวไว้ในโค้ด — ให้ล็อกอินด้วย GitHub Personal Access Token (Fine-Grained: Contents Read/Write) เพื่ออัปเดตไฟล์ config.json ให้ผู้เยี่ยมชมทุกคนเห็นตรงกัน หรือเลือกโหมดทดสอบบนเครื่องนี้",
      adm_repo_lbl: "GitHub Repo (owner/repo)",
      adm_path_lbl: "พาธไฟล์ config.json ใน Repo",
      adm_token_lbl: "GitHub Fine-Grained Token (เก็บในหน่วยความจำเท่านั้น)",
      adm_btn_login: "เข้าสู่ระบบด้วย GitHub Token",
      adm_btn_local_mode: "แก้ไขแบบพรีวิวเฉพาะเครื่องนี้",
      adm_btn_logout: "ออกจากระบบ",
      adm_iso_url_lbl: "ลิงก์ดาวน์โหลดหลัก (Primary ISO / Release URL)",
      adm_mirror_url_lbl: "ลิงก์สำรอง Mirror (Google Drive / MediaFire / ว่างถ้าไม่มี)",
      adm_iso_name_lbl: "ชื่อไฟล์ ISO",
      adm_iso_ver_lbl: "เวอร์ชันที่แสดง",
      adm_iso_size_lbl: "ขนาดไฟล์",
      adm_base_count_lbl: "ยอดตั้งต้น / ชดเชยตัวนับ (+Offset)",
      adm_sha_lbl: "SHA256 Checksum (ถ้ามี)",
      adm_ns_lbl: "Counter Namespace",
      adm_btn_save_gh: "บันทึกขึ้น GitHub (Global)",
      adm_btn_save_local: "บันทึกพรีวิวบนเครื่องนี้",
      adm_btn_export: "ดาวน์โหลด config.json",
      adm_btn_clear: "ล้างพรีวิว"
    },
    en: {
      nav_preview: "Preview",
      nav_gallery: "Install Photos",
      nav_features: "Features",
      nav_editions: "Use Cases",
      nav_compare: "Compare",
      nav_download: "Download & Install",
      nav_support: "Support",
      nav_faq: "FAQ",
      nav_cta: "Download ISO",
      hero_pill: 'Linux UBON OS Pro 1.1 "Southern Isaan" • Debian 12 Bookworm • Open Source',
      hero_h1_top: "Thai-Ready Debian Desktop",
      hero_h1_accent: "Windows-familiar layout that works right out of the box",
      hero_desc: "Built on Debian 12 + XFCE 4.18 to save setup time—featuring native Grave (~) EN/TH key toggling, GUI installers for .deb and .tar.gz apps, Windows SMB/WSDD network sharing, and optional Wine support for basic .exe tools.",
      hero_cta_primary: "Download ISO (v1.1)",
      hero_cta_secondary: "View Desktop Preview",
      metric_ram: "Debian 12 LTS Stability (XFCE 4.18)",
      metric_apps: "EN/TH Grave (~) Ready at Boot",
      metric_layouts: "GUI .deb / .tar.gz / App Store",
      metric_ota: "Free & Open Source",
      hero_card_sub: "XFCE 4.18 Desktop • Calamares Installer • Thai Ready",
      preview_eyebrow: "DESKTOP PREVIEW",
      preview_title: "Switch Panel Layouts & Wallpapers Live",
      preview_sub: "Click Start Menu, toggle 4 panel layouts, click the single TH/EN indicator, or open Quick Settings (Win+A).",
      preview_layout_lbl: "Panel Layout:",
      preview_wall_lbl: "Wallpaper:",
      start_search_ph: "Search apps, files, math, Thai BE/CE & VAT (Alt+Space)",
      qs_sub: "Quick Controls",
      feat_eyebrow: "KEY FEATURES",
      feat_title: "Practical Improvements Built Into the System",
      feat_sub: "Focused on solving everyday friction when switching from Windows to a Debian desktop.",
      f1_title: "Familiar UX & Grave (~) Language Key",
      f1_desc: "Windows 11-style taskbar, double-click titlebar to maximize/restore, Quick Settings (Win+A), single clean EN/TH indicator, and native Grave (~) key switching.",
      f2_title: "Easy Software Installs (.deb / .tar.gz / Store)",
      f2_desc: "Install apps via Software Hub (Flathub + APT), GNOME Software (autostart disabled to save RAM), Add/Remove Programs, double-click .deb, and right-click .tar.gz installer.",
      f3_title: "Windows Network Sharing (SMB / WSDD)",
      f3_desc: "Map and pin Windows SMB shares to Thunar in 1 click, advertise your PC to Windows 10/11 Network via wsdd, share files via QR Bridge, and connect via RDP.",
      f4_title: "KrubOffice Thai Suite & Basic .exe Support",
      f4_desc: "Includes KrubOffice (KhianKrub/KhitKrub/PhutKrub, MIT/Apache-2.0) alongside LibreOffice, Thai fonts, PWA Web Apps, and Wine sandbox for basic .exe tools.",
      f5_title: "Lightweight Tuning & Maintenance Tools",
      f5_desc: "Pre-configured ZRAM, EarlyOOM, TLP, Thermald, SSD TRIM, and NTP sync, plus 1-click Disk Cleanup, Disks (SMART/USB format), Camera, and GRUB Safe Graphics.",
      f6_title: "Security Controls & Clean Updates",
      f6_desc: "Polkit allowlist isolation, UFW firewall, Timeshift snapshots, plus optional Active Directory, CIS hardening, and OTA APT repo support for IT admins.",
      dd_eyebrow: "INSIDE THE OS",
      dd_title: "What Is Included Under the Hood",
      dd_tab1: "Installer & Hardware",
      dd_tab2: "Shortcuts & Windows UX",
      dd_tab3: "Security & Updates",
      dd_tab4: "Daily Maintenance Tools",
      dd1_title: "Calamares Installer With Hardware Pre-Checks",
      dd1_li1: "Includes Debian 12 non-free firmware (Wi-Fi, Intel SOF audio, CPU microcode)",
      dd1_li2: "Boot menu includes GRUB Safe Graphics (nomodeset) and Copy-to-RAM (toram)",
      dd1_li3: "Warns about Intel VMD/RST or missing internal disks before installation starts",
      dd1_li4: "Configures UEFI GRUB (with BOOTX64.EFI fallback) and Legacy BIOS automatically",
      dd2_title: "Familiar Shortcuts & Desktop Behavior",
      dd2_li1: "Native XKB Grave (~) TH/EN switch and double-click titlebar to maximize/restore",
      dd2_li2: "Win+E (Files), Win+I (Settings), Win+A (Quick Settings), Win+V (Clipboard), Ctrl+Shift+Esc (Monitor)",
      dd2_li3: "Super+Shift+T (Thai/English screen OCR) and Alt+Space (quick search, math & BE/CE)",
      dd2_li4: "1-click Map Windows Network Drive (SMB) and QR Quick-Share over LAN",
      dd3_title: "Explicit Permissions & Recovery Options",
      dd3_li1: "Privileged actions go through an allowlisted Polkit helper with JSON audit logging",
      dd3_li2: "UFW firewall, ClamAV scanner, and Timeshift system snapshots ready to configure",
      dd3_li3: "Ephemeral Guest browser and Safe Powerwash profile reset that keeps user Documents",
      dd3_li4: "Standard Debian APT security updates plus optional UBON OTA repository",
      dd4_title: "Everyday Productivity & System Care",
      dd4_li1: "Full software tooling: Software Hub (with 1-click KrubOffice), Add/Remove Programs, .deb & .tar.gz installers",
      dd4_li2: "System care: Disk Cleanup, Disks (USB format / SMART health), Startup Apps & Repair Center",
      dd4_li3: "Media & files: Camera (guvcview), VLC, image-to-PDF, RAR/ZIP/HEIC/AppImage support",
      dd4_li4: "Built-in USB Writer for flashing .iso images to removable USB drives",
      ed_eyebrow: "PRACTICAL USE CASES",
      ed_title: "Who UBON OS Pro 1.1 Is Built For",
      ed_sub: "Tailored for everyday home computing, mixed Windows office networks, and IT maintenance.",
      uc1_title: "Everyday Desktop & Documents",
      uc1_desc: "Web browsing, video playback, Thai documents via KrubOffice & LibreOffice, PDF/RAR/HEIC files, Grave (~) toggle, and GUI app installation.",
      uc2_title: "Mixed Windows Office Networks",
      uc2_desc: "Appear in Windows 10/11 Network Neighborhood via wsdd, map Windows SMB drives in 1 click, share via QR, and access desktops over RDP.",
      uc3_title: "IT Support & Organizations",
      uc3_desc: "Timeshift recovery snapshots, Disk Cleanup, Disks/SMART checks, UFW firewall, plus Active Directory join and OTA tooling for admins.",
      cmp_eyebrow: "HONEST COMPARISON",
      cmp_title: "A Straightforward Comparison",
      cmp_col_feat: "Aspect",
      cmp_col_linux: "Stock Linux",
      cmp_r1: "Grave (~) EN/TH toggle out of the box",
      cmp_r2: "Memory & hardware footprint",
      cmp_r3: "OS licensing cost",
      cmp_r4: "Windows (.exe / games) compatibility",
      cmp_r5: "Windows LAN sharing (SMB / WSDD)",
      cmp_r6: "GUI .deb / .tar.gz / App Store",
      dl_eyebrow: "DOWNLOAD & INSTALL",
      dl_title: "Download ISO & Try Live USB in 3 Steps",
      dl_sub: "Boot into Live USB mode to test Wi-Fi, sound, and display before installing to disk.",
      dl_card_desc: "64-bit Hybrid ISO supporting UEFI and Legacy BIOS with try-before-install Live mode.",
      dl_count_lbl: "Downloads:",
      dl_count_unit: "times",
      dl_btn_release: "Download ISO (Google Drive)",
      dl_btn_mirror: "Mirror Download",
      dl_btn_ota: "View OTA APT Repo Guide",
      req_title: "Recommended Specs & Install Steps",
      rufus_title: "How to Create a Bootable USB Drive with Rufus (Windows)",
      rufus_btn_dl: "Download Rufus (rufus.ie) ↗",
      rufus_cfg_dev: "8 GB+ USB Flash Drive",
      rufus_cfg_part: "GPT (UEFI) / MBR (Legacy BIOS)",
      rufus_cfg_fs: "FAT32 (Default)",
      rufus_cfg_mode: "ISO Image Mode (Recommended)",
      rufus_s1: "1) Prepare an 8 GB+ USB flash drive (back up existing files first) and download Rufus from rufus.ie.",
      rufus_s2: "2) Plug in your USB drive, open Rufus on Windows, and verify the correct drive in the Device dropdown.",
      rufus_s3: "3) Click SELECT and choose the UBON-OS-enterprise-1.1-amd64.iso file downloaded from Google Drive.",
      rufus_s4: "4) Set Partition scheme to GPT for modern UEFI PCs (or MBR for Legacy BIOS) and keep File system as FAT32.",
      rufus_s5: "5) Click START — when prompted, select Write in ISO Image mode (or DD Image mode if a PC fails to boot) and wait until READY appears.",
      rufus_s6: "6) Insert the USB into the target PC, press the Boot Menu key at power-on (F12, F11, F8, F2, or ESC), boot from USB, and run the Calamares installer (pick Safe Graphics on black screen).",
      rufus_tip: "⚠️ Warning: Rufus erases all data on the selected USB drive. Back up important files before clicking START, and disable Secure Boot in BIOS/UEFI if your laptop blocks unsigned USB boot.",
      cli_title: "Optional: Build Custom ISO From Source (Windows WSL2)",
      copy_btn: "Copy Command",
      gal_eyebrow: "REAL INSTALLATION SCREENSHOTS",
      gal_title: "Real Hardware Installation Walkthrough (Step 1 – 8)",
      gal_sub: "Actual photos taken on a laptop during Linux UBON OS Pro 1.1 setup with live DOS progress console — click any image to zoom",
      gal_1: "Welcome Screen & Thai Language Selector",
      gal_2: "Automatic Asia/Bangkok Timezone Setup",
      gal_3: "Thai Keyboard Layout Selection & Test Box",
      gal_4: "Target Disk Selection & Partitioning",
      gal_5: "Create User Account & Password",
      gal_6: "Partition & Install Summary",
      gal_7: "Safe Disk Write Confirmation Prompt",
      gal_8: "Live Installation Progress & Side DOS Console",
      sup_eyebrow: "VOLUNTARY SUPPORT",
      sup_title: "Support Development (Optional)",
      sup_sub: "Linux UBON OS Pro 1.1 is completely free to download and use. If you enjoy it and would like to buy the developer a coffee, you can scan the Thai PromptPay QR below.",
      sup_card_title: "Support UBON OS Project",
      sup_card_desc: "Compatible with all Thai mobile banking apps—enter any voluntary amount you wish. Every contribution helps cover testing hardware and server costs.",
      sup_copy_btn: "Copy Number",
      sup_owner: "Developer: Weerayut Prachumrak",
      sup_note: "• 100% Free to use without donating",
      share_hero_lbl: "Share:",
      share_card_title: "Or share Linux UBON OS Pro 1.1 with friends:",
      share_copy_btn: "Copy Link",
      share_native_btn: "Share...",
      faq_title: "Frequently Asked Questions",
      faq1_q: "Is Linux UBON OS Pro 1.1 free to use?",
      faq1_a: "Yes. It is free Open Source software built on Debian 12 and MIT-licensed UBON utilities with no product keys.",
      faq2_q: "Will every Windows .exe program run on UBON OS?",
      faq2_a: "No. Wine/EXE Manager can run many lightweight or older Windows utilities, but complex commercial suites (e.g. modern Adobe apps) or anti-cheat games still require Windows or native Linux alternatives.",
      faq3_q: "Does Thai/English switching (~) and .deb / .tar.gz installation work via GUI?",
      faq3_a: "Yes. Native XKB Grave (~) switching works out of the box, .deb files open in our GUI installer on double-click, and .tar.gz portable apps can be right-clicked to install to the Start Menu.",
      faq4_q: "Can it share files and map folders on a Windows network?",
      faq4_a: "Yes. Samba + wsdd lets Windows 10/11 PCs discover UBON OS in Network Neighborhood, and UBON Connect maps Windows SMB folders into Thunar in 1 click.",
      faq5_q: "How is this website deployed to GitHub Pages?",
      faq5_a: "Push the repository to GitHub and select Settings -> Pages -> Source: GitHub Actions. The included workflow publishes the website/ folder automatically.",
      footer_dev: "Developed by Weerayut Prachumrak (UBON OS Project)",
      footer_license: "Open Source Desktop OS • Debian 12 Bookworm Base",
      footer_top: "Back to Top ↑",
      footer_admin: "🔐 Admin",
      adm_title: "Admin: Manage Download Links & Counter",
      adm_login_note: "Since this is a static GitHub Pages site, no password is embedded in source code. Sign in with a GitHub Fine-Grained Token (Contents: Read/Write) to update config.json globally, or use Local Preview mode.",
      adm_repo_lbl: "GitHub Repo (owner/repo)",
      adm_path_lbl: "Path to config.json in Repo",
      adm_token_lbl: "GitHub Fine-Grained Token (memory-only)",
      adm_btn_login: "Sign in with GitHub Token",
      adm_btn_local_mode: "Edit in Local Preview Mode",
      adm_btn_logout: "Log out",
      adm_iso_url_lbl: "Primary Download URL (ISO / Releases)",
      adm_mirror_url_lbl: "Mirror Download URL (optional)",
      adm_iso_name_lbl: "ISO Filename",
      adm_iso_ver_lbl: "Displayed Version",
      adm_iso_size_lbl: "File Size",
      adm_base_count_lbl: "Base Download Count (+Offset)",
      adm_sha_lbl: "SHA256 Checksum (optional)",
      adm_ns_lbl: "Counter Namespace",
      adm_btn_save_gh: "Publish to GitHub (Global)",
      adm_btn_save_local: "Save Local Preview",
      adm_btn_export: "Download config.json",
      adm_btn_clear: "Reset Local Preview"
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

  function copyTextSafe(text, toastMsg) {
    var val = String(text || "");
    if (!val) { return; }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(val).then(function () {
        showToast(toastMsg);
      }).catch(function () {
        fallbackCopy(val, toastMsg);
      });
      return;
    }
    fallbackCopy(val, toastMsg);
  }

  function fallbackCopy(val, toastMsg) {
    try {
      var ta = document.createElement("textarea");
      ta.value = val;
      ta.setAttribute("readonly", "");
      ta.className = "sr-only";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast(toastMsg);
    } catch (err) {
      showToast(val);
    }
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
    updateSocialShareHrefs();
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
    var footerReleases = document.getElementById("footer-releases-link");
    if (footerReleases) { footerReleases.href = releasesUrl; }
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

  function initGalleryLightbox() {
    var cards = document.querySelectorAll("#gallery-grid .gallery-card");
    var lb = document.getElementById("lightbox");
    var lbImg = document.getElementById("lightbox-img");
    var lbCap = document.getElementById("lightbox-caption");
    var lbClose = document.getElementById("lb-close");
    var lbPrev = document.getElementById("lb-prev");
    var lbNext = document.getElementById("lb-next");
    if (!cards.length || !lb || !lbImg || !lbCap) {
      return;
    }
    var activeIdx = 0;

    function renderAt(idx) {
      activeIdx = (idx + cards.length) % cards.length;
      var card = cards[activeIdx];
      var imgEl = card.querySelector("img");
      var capEl = card.querySelector(".gallery-caption");
      var stepEl = card.querySelector(".gallery-step");
      if (imgEl) {
        lbImg.src = imgEl.getAttribute("src") || "";
        lbImg.alt = imgEl.getAttribute("alt") || "";
      }
      var prefix = stepEl ? stepEl.textContent + ": " : "";
      lbCap.textContent = prefix + (capEl ? capEl.textContent : "");
    }

    function openAt(idx) {
      renderAt(idx);
      lb.classList.remove("hidden");
    }

    function closeLb() {
      lb.classList.add("hidden");
    }

    for (var i = 0; i < cards.length; i++) {
      (function (index) {
        cards[index].addEventListener("click", function () { openAt(index); });
        cards[index].addEventListener("keydown", function (ev) {
          if (ev.key === "Enter" || ev.key === " ") {
            ev.preventDefault();
            openAt(index);
          }
        });
      })(i);
    }

    if (lbClose) { lbClose.addEventListener("click", closeLb); }
    if (lbPrev) { lbPrev.addEventListener("click", function () { renderAt(activeIdx - 1); }); }
    if (lbNext) { lbNext.addEventListener("click", function () { renderAt(activeIdx + 1); }); }
    lb.addEventListener("click", function (ev) {
      if (ev.target === lb) { closeLb(); }
    });
    document.addEventListener("keydown", function (ev) {
      if (lb.classList.contains("hidden")) { return; }
      if (ev.key === "Escape") { closeLb(); }
      else if (ev.key === "ArrowLeft") { renderAt(activeIdx - 1); }
      else if (ev.key === "ArrowRight") { renderAt(activeIdx + 1); }
    });
  }

  function getShareContext() {
    var proto = window.location.protocol || "";
    var pageUrl = (proto === "http:" || proto === "https:")
      ? (window.location.origin + window.location.pathname)
      : "https://room316ster.github.io/ubonos/";
    var shareText = currentLang === "th"
      ? 'Linux UBON OS Pro 1.1 "Southern Isaan" — Linux เดสก์ท็อปบน Debian 12 ที่คุ้นเคยแบบ Windows สำหรับผู้ใช้ไทย'
      : 'Linux UBON OS Pro 1.1 "Southern Isaan" — Thai-Ready Debian 12 Desktop familiar like Windows';
    return { pageUrl: pageUrl, shareText: shareText };
  }

  function updateSocialShareHrefs() {
    var ctx = getShareContext();
    var encUrl = encodeURIComponent(ctx.pageUrl);
    var encTxt = encodeURIComponent(ctx.shareText);
    var anchors = document.querySelectorAll("a[data-share]");
    for (var i = 0; i < anchors.length; i++) {
      var kind = anchors[i].getAttribute("data-share");
      if (kind === "facebook") {
        anchors[i].href = "https://www.facebook.com/sharer/sharer.php?u=" + encUrl;
      } else if (kind === "line") {
        anchors[i].href = "https://social-plugins.line.me/lineit/share?url=" + encUrl + "&text=" + encTxt;
      } else if (kind === "x") {
        anchors[i].href = "https://twitter.com/intent/tweet?url=" + encUrl + "&text=" + encTxt;
      } else if (kind === "telegram") {
        anchors[i].href = "https://t.me/share/url?url=" + encUrl + "&text=" + encTxt;
      }
    }
  }

  function initSocialShare() {
    updateSocialShareHrefs();
    var shareBtns = document.querySelectorAll("[data-share]");
    if (!shareBtns.length) {
      return;
    }
    var hasNative = typeof navigator.share === "function";
    for (var n = 0; n < shareBtns.length; n++) {
      if (shareBtns[n].getAttribute("data-share") === "native" && hasNative) {
        shareBtns[n].classList.remove("hidden");
      }
      if (shareBtns[n].tagName === "BUTTON") {
        shareBtns[n].addEventListener("click", function () {
          var kind = this.getAttribute("data-share");
          var ctx = getShareContext();
          if (kind === "copy") {
            copyTextSafe(
              ctx.pageUrl,
              currentLang === "th" ? "คัดลอกลิงก์หน้าเว็บเรียบร้อยแล้ว" : "Website link copied"
            );
          } else if (kind === "native" && hasNative) {
            navigator.share({
              title: 'Linux UBON OS Pro 1.1 "Southern Isaan"',
              text: ctx.shareText,
              url: ctx.pageUrl
            }).catch(function () {
              /* user cancelled native share */
            });
          }
        });
      }
    }
  }

  var CONFIG_LOCAL_KEY = "ubon_admin_preview_config_v1";
  var COUNT_LOCAL_KEY = "ubon_dl_clicks_local_v1";
  var DEFAULT_DOWNLOAD_CONFIG = {
    iso_download_url: "https://drive.google.com/drive/folders/1zy2g4wcIlfMNQ9qYCQ93nKBz26yNCBeC?usp=sharing",
    mirror_url: "",
    iso_filename: "UBON-OS-enterprise-1.1-amd64.iso",
    iso_version: "1.1 (Southern Isaan)",
    iso_size: "2.70 GB",
    sha256: "",
    base_download_count: 0,
    counter_namespace: "ubon-os-southern-isaan",
    counter_key: "iso-downloads-v11",
    updated_at: "2026-12-09"
  };
  var activeDownloadConfig = Object.assign({}, DEFAULT_DOWNLOAD_CONFIG);
  var remoteCounterCount = 0;

  function isSafeHttpUrl(url) {
    if (!url || typeof url !== "string") { return false; }
    var trimmed = url.trim();
    if (/[\x00-\x1f\x7f\s]/.test(trimmed)) { return false; }
    try {
      var u = new URL(trimmed);
      return u.protocol === "https:";
    } catch (err) {
      return false;
    }
  }

  function isValidGitHubRepo(repo) {
    return /^[A-Za-z0-9_.-]{1,100}\/[A-Za-z0-9_.-]{1,100}$/.test(repo) && repo.indexOf("..") === -1;
  }

  function isValidConfigPath(path) {
    if (!path || path.charAt(0) === "/" || path.indexOf("..") !== -1) { return false; }
    return /^[A-Za-z0-9_./-]{1,160}$/.test(path) && path.slice(-11) === "config.json";
  }

  function isValidSha256(val) {
    if (!val) { return true; }
    return /^[a-fA-F0-9]{64}$/.test(val);
  }

  function sanitizeSlug(val, fallback) {
    var s = String(val || "").toLowerCase().replace(/[^a-z0-9._-]/g, "");
    return s || fallback;
  }

  function formatNumber(n) {
    var num = Math.max(0, Math.floor(Number(n) || 0));
    try {
      return num.toLocaleString("en-US");
    } catch (err) {
      return String(num);
    }
  }

  function renderDownloadCount(rawCount) {
    remoteCounterCount = Math.max(0, Math.floor(Number(rawCount) || 0));
    var base = Math.max(0, Math.floor(Number(activeDownloadConfig.base_download_count) || 0));
    var el = document.getElementById("dl-count-num");
    if (el) {
      el.textContent = formatNumber(base + remoteCounterCount);
    }
  }

  function applyDownloadConfig(cfg) {
    activeDownloadConfig = Object.assign({}, DEFAULT_DOWNLOAD_CONFIG, cfg || {});
    var primaryBtn = document.getElementById("dl-releases-btn");
    var mirrorBtn = document.getElementById("dl-mirror-btn");
    var verTag = document.getElementById("dl-version-tag");
    var fileInfo = document.getElementById("dl-file-info");

    if (primaryBtn && isSafeHttpUrl(activeDownloadConfig.iso_download_url)) {
      primaryBtn.href = activeDownloadConfig.iso_download_url.trim();
    }
    if (mirrorBtn) {
      if (isSafeHttpUrl(activeDownloadConfig.mirror_url)) {
        mirrorBtn.href = activeDownloadConfig.mirror_url.trim();
        mirrorBtn.classList.remove("hidden");
      } else {
        mirrorBtn.classList.add("hidden");
      }
    }
    if (verTag && activeDownloadConfig.iso_version) {
      verTag.textContent = "RELEASE v" + activeDownloadConfig.iso_version;
    }
    if (fileInfo) {
      var parts = [];
      if (activeDownloadConfig.iso_filename) { parts.push("ISO: " + activeDownloadConfig.iso_filename); }
      if (activeDownloadConfig.iso_size) { parts.push("Size: " + activeDownloadConfig.iso_size); }
      if (activeDownloadConfig.sha256) {
        parts.push("SHA256: " + String(activeDownloadConfig.sha256).slice(0, 16) + "...");
      }
      if (parts.length > 0) {
        fileInfo.textContent = parts.join("  |  ");
        fileInfo.classList.remove("hidden");
      } else {
        fileInfo.classList.add("hidden");
      }
    }
    renderDownloadCount(remoteCounterCount);
  }

  function initDownloadCounter() {
    var localClicks = 0;
    try {
      localClicks = Math.max(0, parseInt(window.localStorage.getItem(COUNT_LOCAL_KEY) || "0", 10) || 0);
    } catch (err) {
      localClicks = 0;
    }
    renderDownloadCount(localClicks);

    var ns = sanitizeSlug(activeDownloadConfig.counter_namespace, "ubon-os-southern-isaan");
    var key = sanitizeSlug(activeDownloadConfig.counter_key, "iso-downloads-v11");
    var apiBase = "https://api.counterapi.dev/v1/" + encodeURIComponent(ns) + "/" + encodeURIComponent(key);

    if (typeof window.fetch === "function" && window.location.protocol !== "file:") {
      window.fetch(apiBase + "/", { method: "GET" })
        .then(function (res) { return res.ok ? res.json() : null; })
        .then(function (data) {
          if (data && typeof data.count === "number") {
            renderDownloadCount(Math.max(data.count, localClicks));
          }
        })
        .catch(function () {
          /* offline or blocked tracker: keep localClicks fallback */
        });
    }

    var lastDownloadClickMs = 0;
    var trackLinks = document.querySelectorAll("[data-track-download]");
    for (var i = 0; i < trackLinks.length; i++) {
      trackLinks[i].addEventListener("click", function () {
        var nowMs = Date.now();
        if (nowMs - lastDownloadClickMs < 5000) {
          return;
        }
        lastDownloadClickMs = nowMs;
        var nextLocal = remoteCounterCount + 1;
        renderDownloadCount(nextLocal);
        try {
          window.localStorage.setItem(COUNT_LOCAL_KEY, String(nextLocal));
        } catch (err) {
          /* ignore storage error */
        }
        var curNs = sanitizeSlug(activeDownloadConfig.counter_namespace, "ubon-os-southern-isaan");
        var curKey = sanitizeSlug(activeDownloadConfig.counter_key, "iso-downloads-v11");
        var upUrl = "https://api.counterapi.dev/v1/" + encodeURIComponent(curNs) + "/" + encodeURIComponent(curKey) + "/up";
        if (typeof window.fetch === "function") {
          window.fetch(upUrl, { method: "GET", keepalive: true })
            .then(function (res) { return res.ok ? res.json() : null; })
            .then(function (data) {
              if (data && typeof data.count === "number") {
                renderDownloadCount(data.count);
              }
            })
            .catch(function () {
              /* optimistic count already updated */
            });
        }
      });
    }
  }

  function loadDownloadConfig() {
    var localPreview = null;
    try {
      var raw = window.localStorage.getItem(CONFIG_LOCAL_KEY);
      if (raw) { localPreview = JSON.parse(raw); }
    } catch (err) {
      localPreview = null;
    }

    if (localPreview && typeof localPreview === "object") {
      applyDownloadConfig(localPreview);
      initDownloadCounter();
      return;
    }

    if (typeof window.fetch !== "function" || window.location.protocol === "file:") {
      applyDownloadConfig(DEFAULT_DOWNLOAD_CONFIG);
      initDownloadCounter();
      return;
    }

    window.fetch("./config.json?ts=" + Date.now(), { cache: "no-store" })
      .then(function (res) { return res.ok ? res.json() : DEFAULT_DOWNLOAD_CONFIG; })
      .then(function (cfg) {
        applyDownloadConfig(cfg);
        initDownloadCounter();
      })
      .catch(function () {
        applyDownloadConfig(DEFAULT_DOWNLOAD_CONFIG);
        initDownloadCounter();
      });
  }

  function encodeUtf8Base64(str) {
    var bytes = new TextEncoder().encode(str);
    var bin = "";
    for (var i = 0; i < bytes.length; i++) {
      bin += String.fromCharCode(bytes[i]);
    }
    return window.btoa(bin);
  }

  function initAdminModal() {
    var modal = document.getElementById("admin-modal");
    var openBtn = document.getElementById("open-admin-btn");
    var closeBtn = document.getElementById("adm-close-btn");
    var loginView = document.getElementById("admin-login-view");
    var editorView = document.getElementById("admin-editor-view");
    var modeBadge = document.getElementById("adm-mode-badge");
    var statusEl = document.getElementById("adm-status");

    var repoInput = document.getElementById("adm-repo");
    var pathInput = document.getElementById("adm-path");
    var tokenInput = document.getElementById("adm-token");
    var ghLoginBtn = document.getElementById("adm-gh-login-btn");
    var localModeBtn = document.getElementById("adm-local-mode-btn");
    var logoutBtn = document.getElementById("adm-logout-btn");

    var isoUrlInput = document.getElementById("adm-iso-url");
    var mirrorUrlInput = document.getElementById("adm-mirror-url");
    var isoNameInput = document.getElementById("adm-iso-name");
    var isoVerInput = document.getElementById("adm-iso-ver");
    var isoSizeInput = document.getElementById("adm-iso-size");
    var shaInput = document.getElementById("adm-sha256");
    var baseCountInput = document.getElementById("adm-base-count");
    var nsInput = document.getElementById("adm-counter-ns");

    var saveGhBtn = document.getElementById("adm-save-github-btn");
    var saveLocalBtn = document.getElementById("adm-save-local-btn");
    var clearLocalBtn = document.getElementById("adm-clear-local-btn");
    var exportBtn = document.getElementById("adm-export-json-btn");

    if (!modal || !openBtn) { return; }

    var sessionAuth = { repo: "", path: "UBON-OS/website/config.json", token: "", connected: false };
    var sessionIdleTimer = null;

    var host = window.location.hostname || "";
    if (host.endsWith(".github.io") && repoInput && !repoInput.value) {
      var owner = host.replace(/\.github\.io$/, "");
      var segs = window.location.pathname.split("/").filter(Boolean);
      var repoName = segs.length > 0 ? segs[0] : owner + ".github.io";
      repoInput.value = owner + "/" + repoName;
    }

    function setAdminStatus(msg, kind) {
      if (!statusEl) { return; }
      if (!msg) {
        statusEl.textContent = "";
        statusEl.className = "admin-status hidden";
        return;
      }
      statusEl.textContent = msg;
      statusEl.className = "admin-status " + (kind || "");
    }

    function wipeAdminSession() {
      sessionAuth.token = "";
      sessionAuth.connected = false;
      if (sessionIdleTimer) {
        window.clearTimeout(sessionIdleTimer);
        sessionIdleTimer = null;
      }
      if (tokenInput) { tokenInput.value = ""; }
      if (editorView) { editorView.classList.add("hidden"); }
      if (loginView) { loginView.classList.remove("hidden"); }
    }

    function bumpSessionIdleTimer() {
      if (sessionIdleTimer) {
        window.clearTimeout(sessionIdleTimer);
        sessionIdleTimer = null;
      }
      if (sessionAuth.connected) {
        sessionIdleTimer = window.setTimeout(function () {
          wipeAdminSession();
          setAdminStatus(
            currentLang === "th" ? "ล้าง Token จากหน่วยความจำอัตโนมัติหลังไม่ใช้งาน 15 นาที" : "Session cleared after 15 minutes of inactivity.",
            ""
          );
        }, 900000);
      }
    }

    function populateEditorFields() {
      if (isoUrlInput) { isoUrlInput.value = activeDownloadConfig.iso_download_url || ""; }
      if (mirrorUrlInput) { mirrorUrlInput.value = activeDownloadConfig.mirror_url || ""; }
      if (isoNameInput) { isoNameInput.value = activeDownloadConfig.iso_filename || ""; }
      if (isoVerInput) { isoVerInput.value = activeDownloadConfig.iso_version || ""; }
      if (isoSizeInput) { isoSizeInput.value = activeDownloadConfig.iso_size || ""; }
      if (shaInput) { shaInput.value = activeDownloadConfig.sha256 || ""; }
      if (baseCountInput) { baseCountInput.value = String(activeDownloadConfig.base_download_count || 0); }
      if (nsInput) { nsInput.value = activeDownloadConfig.counter_namespace || "ubon-os-southern-isaan"; }
    }

    function showEditor(isGitHub) {
      populateEditorFields();
      if (loginView) { loginView.classList.add("hidden"); }
      if (editorView) { editorView.classList.remove("hidden"); }
      if (modeBadge) {
        modeBadge.textContent = isGitHub
          ? "GitHub API Connected (" + sessionAuth.repo + ")"
          : "Local Preview Mode";
      }
      if (saveGhBtn) { saveGhBtn.disabled = !isGitHub; }
      if (isGitHub) { bumpSessionIdleTimer(); }
    }

    function readFormConfig() {
      var primaryUrl = isoUrlInput ? isoUrlInput.value.trim() : "";
      var mirrorUrl = mirrorUrlInput ? mirrorUrlInput.value.trim() : "";
      var shaVal = shaInput ? shaInput.value.trim() : "";
      if (primaryUrl && !isSafeHttpUrl(primaryUrl)) {
        throw new Error(currentLang === "th" ? "เพื่อความปลอดภัย ลิงก์หลักต้องเป็น HTTPS เท่านั้น" : "Primary URL must use HTTPS.");
      }
      if (mirrorUrl && !isSafeHttpUrl(mirrorUrl)) {
        throw new Error(currentLang === "th" ? "เพื่อความปลอดภัย ลิงก์สำรองต้องเป็น HTTPS เท่านั้น" : "Mirror URL must use HTTPS.");
      }
      if (!isValidSha256(shaVal)) {
        throw new Error(currentLang === "th" ? "SHA256 ต้องเป็นตัวอักษรฐานสิบหก 64 หลัก (หรือเว้นว่าง)" : "SHA256 must be a 64-character hex digest or empty.");
      }
      return {
        iso_download_url: primaryUrl,
        mirror_url: mirrorUrl,
        iso_filename: isoNameInput ? isoNameInput.value.trim() : DEFAULT_DOWNLOAD_CONFIG.iso_filename,
        iso_version: isoVerInput ? isoVerInput.value.trim() : DEFAULT_DOWNLOAD_CONFIG.iso_version,
        iso_size: isoSizeInput ? isoSizeInput.value.trim() : DEFAULT_DOWNLOAD_CONFIG.iso_size,
        sha256: shaVal,
        base_download_count: Math.max(0, parseInt(baseCountInput ? baseCountInput.value : "0", 10) || 0),
        counter_namespace: sanitizeSlug(nsInput ? nsInput.value : "", "ubon-os-southern-isaan"),
        counter_key: activeDownloadConfig.counter_key || "iso-downloads-v11",
        updated_at: new Date().toISOString().slice(0, 10)
      };
    }

    window.addEventListener("pagehide", wipeAdminSession);
    window.addEventListener("beforeunload", wipeAdminSession);

    openBtn.addEventListener("click", function () {
      setAdminStatus("", "");
      modal.classList.remove("hidden");
      if (sessionAuth.connected) {
        showEditor(true);
      } else {
        if (loginView) { loginView.classList.remove("hidden"); }
        if (editorView) { editorView.classList.add("hidden"); }
      }
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", function () { modal.classList.add("hidden"); });
    }
    modal.addEventListener("click", function (e) {
      if (e.target === modal) { modal.classList.add("hidden"); }
    });

    if (localModeBtn) {
      localModeBtn.addEventListener("click", function () {
        setAdminStatus("", "");
        showEditor(false);
      });
    }

    if (logoutBtn) {
      logoutBtn.addEventListener("click", function () {
        wipeAdminSession();
        setAdminStatus("", "");
      });
    }

    if (ghLoginBtn) {
      ghLoginBtn.addEventListener("click", function () {
        var repo = (repoInput ? repoInput.value : "").trim().replace(/^https?:\/\/github\.com\//, "").replace(/\/+$/, "");
        var path = (pathInput ? pathInput.value : "UBON-OS/website/config.json").trim().replace(/^\/+/, "");
        var token = (tokenInput ? tokenInput.value : "").trim();
        if (!isValidGitHubRepo(repo) || !isValidConfigPath(path) || !token) {
          setAdminStatus(
            currentLang === "th" ? "กรุณาระบุ owner/repo, พาธลงท้ายด้วย config.json และ Token ให้ถูกต้อง" : "Please enter valid owner/repo, a config.json path, and GitHub Token.",
            "err"
          );
          return;
        }
        setAdminStatus(currentLang === "th" ? "กำลังตรวจสอบสิทธิ์กับ GitHub API..." : "Verifying permissions with GitHub API...", "");
        window.fetch("https://api.github.com/repos/" + repo, {
          headers: {
            "Authorization": "Bearer " + token,
            "Accept": "application/vnd.github+json",
            "X-GitHub-Api-Version": "2022-11-28"
          }
        })
          .then(function (res) {
            if (!res.ok) { throw new Error("GitHub API HTTP " + res.status); }
            return res.json();
          })
          .then(function (data) {
            if (!data.permissions || !data.permissions.push) {
              throw new Error(currentLang === "th" ? "Token นี้ไม่มีสิทธิ์ Push (Contents: Read & Write) ใน Repo" : "Token lacks push access to this repository.");
            }
            sessionAuth = { repo: repo, path: path, token: token, connected: true };
            if (tokenInput) { tokenInput.value = ""; }
            setAdminStatus(currentLang === "th" ? "ยืนยันตัวตนกับ GitHub สำเร็จ!" : "GitHub authentication verified!", "ok");
            showEditor(true);
          })
          .catch(function (err) {
            if (tokenInput) { tokenInput.value = ""; }
            setAdminStatus((currentLang === "th" ? "เข้าสู่ระบบไม่สำเร็จ: " : "Login failed: ") + err.message, "err");
          });
      });
    }

    if (saveLocalBtn) {
      saveLocalBtn.addEventListener("click", function () {
        try {
          var cfg = readFormConfig();
          window.localStorage.setItem(CONFIG_LOCAL_KEY, JSON.stringify(cfg, null, 2));
          applyDownloadConfig(cfg);
          setAdminStatus(
            currentLang === "th" ? "บันทึกพรีวิวลงเบราว์เซอร์เครื่องนี้แล้ว (หน้าเว็บอัปเดตทันที)" : "Saved local preview in this browser.",
            "ok"
          );
        } catch (err) {
          setAdminStatus(err.message, "err");
        }
      });
    }

    if (clearLocalBtn) {
      clearLocalBtn.addEventListener("click", function () {
        try { window.localStorage.removeItem(CONFIG_LOCAL_KEY); } catch (err) { /* ignore */ }
        loadDownloadConfig();
        setAdminStatus(currentLang === "th" ? "ล้างค่าพรีวิวเฉพาะเครื่องแล้ว โหลดค่าจาก config.json กลับมาใช้งาน" : "Cleared local preview; restored config.json.", "ok");
      });
    }

    if (exportBtn) {
      exportBtn.addEventListener("click", function () {
        try {
          var cfg = readFormConfig();
          var blob = new Blob([JSON.stringify(cfg, null, 2) + "\n"], { type: "application/json" });
          var url = URL.createObjectURL(blob);
          var a = document.createElement("a");
          a.href = url;
          a.download = "config.json";
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
          setAdminStatus(currentLang === "th" ? "ดาวน์โหลด config.json แล้ว สามารถนำไป Commit ลง GitHub ได้ทันที" : "Downloaded config.json.", "ok");
        } catch (err) {
          setAdminStatus(err.message, "err");
        }
      });
    }

    if (saveGhBtn) {
      saveGhBtn.addEventListener("click", function () {
        if (!sessionAuth.connected || !sessionAuth.token) {
          setAdminStatus(currentLang === "th" ? "กรุณาล็อกอินด้วย GitHub Token ก่อนบันทึกแบบ Global" : "Please sign in with a GitHub Token first.", "err");
          return;
        }
        var cfg;
        try {
          cfg = readFormConfig();
        } catch (err) {
          setAdminStatus(err.message, "err");
          return;
        }
        bumpSessionIdleTimer();
        var encodedPath = sessionAuth.path.split("/").map(encodeURIComponent).join("/");
        var apiUrl = "https://api.github.com/repos/" + sessionAuth.repo + "/contents/" + encodedPath;
        setAdminStatus(currentLang === "th" ? "กำลังอ่าน SHA ล่าสุดและบันทึก config.json ขึ้น GitHub..." : "Publishing config.json to GitHub...", "");

        window.fetch(apiUrl, {
          headers: {
            "Authorization": "Bearer " + sessionAuth.token,
            "Accept": "application/vnd.github+json",
            "X-GitHub-Api-Version": "2022-11-28"
          }
        })
          .then(function (res) {
            if (res.status === 404) { return null; }
            if (!res.ok) { throw new Error("GET contents failed: HTTP " + res.status); }
            return res.json();
          })
          .then(function (meta) {
            var body = {
              message: "chore(website): update download config via Admin modal",
              content: encodeUtf8Base64(JSON.stringify(cfg, null, 2) + "\n")
            };
            if (meta && meta.sha) { body.sha = meta.sha; }
            return window.fetch(apiUrl, {
              method: "PUT",
              headers: {
                "Authorization": "Bearer " + sessionAuth.token,
                "Accept": "application/vnd.github+json",
                "X-GitHub-Api-Version": "2022-11-28",
                "Content-Type": "application/json"
              },
              body: JSON.stringify(body)
            });
          })
          .then(function (res) {
            if (!res.ok) { throw new Error("PUT contents failed: HTTP " + res.status); }
            return res.json();
          })
          .then(function () {
            try { window.localStorage.removeItem(CONFIG_LOCAL_KEY); } catch (err) { /* ignore */ }
            applyDownloadConfig(cfg);
            setAdminStatus(
              currentLang === "th"
                ? "บันทึกขึ้น GitHub สำเร็จ! GitHub Actions จะอัปเดตหน้าเว็บภายใน ~1 นาที"
                : "Published to GitHub! GitHub Pages will update in ~1 minute.",
              "ok"
            );
          })
          .catch(function (err) {
            setAdminStatus((currentLang === "th" ? "บันทึกขึ้น GitHub ไม่สำเร็จ: " : "GitHub publish failed: ") + err.message, "err");
          });
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyLanguage(currentLang);
    wireGitHubLinks();
    loadDownloadConfig();
    initDesktopPreview();
    initTabsAndFaq();
    initGalleryLightbox();
    initSocialShare();
    initAdminModal();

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
        if (!codeEl) { return; }
        copyTextSafe(
          codeEl.textContent || "",
          currentLang === "th" ? "คัดลอกเรียบร้อยแล้ว" : "Copied to clipboard"
        );
      });
    }
  });
})();
