# เว็บไซต์ทางการ Linux UBON OS Pro 1.1 ("Southern Isaan")

- **เว็บไซต์จริง (GitHub Pages):** [https://room316ster.github.io/ubonos/](https://room316ster.github.io/ubonos/)

หน้าเว็บประชาสัมพันธ์และศูนย์ดาวน์โหลดแบบ Static สำหรับ **Linux UBON OS Pro 1.1 (`Southern Isaan`)** ออกแบบให้เปิดใช้งานได้ทันทีทั้งบน **GitHub Pages** และทดสอบบนเครื่องตัวเอง พร้อมคู่มือสร้าง USB ด้วย **Rufus**, ตัวนับยอดดาวน์โหลด และหน้าต่าง **Admin Login**

## ทดสอบเปิดหน้าเว็บแบบออฟไลน์บนเครื่อง (Local Preview)
เปิดเว็บเซิร์ฟเวอร์จำลองภายในโฟลเดอร์ `UBON-OS/website/`:

```powershell
python -m http.server 8080 --directory UBON-OS/website
```

จากนั้นเปิดเบราว์เซอร์ไปที่ `http://localhost:8080`

## การ Deploy ขึ้น GitHub Pages อัตโนมัติ
1. นำโฟลเดอร์ `UBON-OS/` อัปโหลดขึ้น GitHub Repository (branch `main`)
   - หากอัปโหลดโฟลเดอร์ `UBON-OS/` เป็น Root ของ Repository ตัว Workflow `.github/workflows/deploy-website.yml` จะตรวจจับโฟลเดอร์ `website/` ให้อัตโนมัติ
   - หากอัปโหลดโฟลเดอร์แม่ที่ครอบ `UBON-OS/` อยู่ ให้คัดลอก `UBON-OS/.github/workflows/deploy-website.yml` ไปวางไว้ที่ `.github/workflows/` ที่ Root ของ Repository เพื่อให้ GitHub Actions ทำงาน
2. เปิดหน้า Repository บน GitHub -> **Settings** -> **Pages**
3. ในหัวข้อ **Build and deployment -> Source** ให้เลือกเป็น **GitHub Actions**
4. รอประมาณ 30 วินาที (หรือกดสั่งรัน **Deploy UBON OS Website (GitHub Pages)** เองในแท็บ **Actions**) URL เว็บจริงจะแสดงในหน้า **Settings -> Pages** (`https://<username>.github.io/<repo>/`)

## จัดการลิงก์ดาวน์โหลด & ตัวนับยอดคลิก (Admin Login & `config.json`)
- **ลิงก์ดาวน์โหลดหลักปัจจุบัน:** เก็บอยู่ใน [`config.json`](config.json) (ชี้ไปที่ [Google Drive](https://drive.google.com/drive/folders/1zy2g4wcIlfMNQ9qYCQ93nKBz26yNCBeC?usp=sharing))
- **ปุ่ม Admin บนหน้าเว็บ (`🔐 Admin` ที่ Footer):**
  - เพื่อความปลอดภัยบนเว็บ Static จึงไม่ฝังรหัสผ่านตายตัวไว้ในโค้ด — ผู้ดูแลสามารถสร้าง **GitHub Fine-Grained Personal Access Token** (กำหนดสิทธิ์ `Contents: Read and write` เฉพาะ Repo นี้) เพื่อล็อกอินและบันทึกค่าลง `config.json` ขึ้น GitHub ให้ผู้เยี่ยมชมทุกคนเห็นตรงกันได้ทันที
  - มีโหมดแก้ไขพรีวิวบนเบราว์เซอร์ (`Local Preview`) และปุ่มดาวน์โหลดไฟล์ `config.json` ให้ด้วย
- **ตัวนับยอดดาวน์โหลด:** นับอัตโนมัติเมื่อมีการกดปุ่มดาวน์โหลดผ่าน `CounterAPI` (`api.counterapi.dev`) พร้อมระบบสำรอง `localStorage` และช่องตั้งค่า `base_download_count` สำหรับบวกยอดตั้งต้น

## การทำงานร่วมกับ OTA APT Repository (`ota.html`)
สคริปต์ `packages/build-apt-repo.sh` จะคัดลอกไฟล์ทั้งหมดใน `website/` ไปยัง Root ของ APT Repo และเขียนหน้าแนะนำ APT ไว้ที่ `ota.html` เพื่อให้การปล่อยอัปเดต OTA ไม่ทับหน้าแรก `index.html`

## การฝากไฟล์ `.iso` ขนาดใหญ่ (> 2 GB) บน GitHub
- **ห้าม** `git push` ไฟล์ `.iso` เข้าไปในโค้ด Git โดยตรง (GitHub บล็อกไฟล์ที่ใหญ่กว่า 100 MB ใน Commit)
- สำหรับไฟล์ไม่เกิน **2 GiB** สามารถแนบใน **GitHub Releases** คู่กับ `SHA256SUMS` ได้
- หากไฟล์ `.iso` ใหญ่เกิน 2 GiB (เช่นรุ่น `Enterprise` ~2.7 GB) แนะนำให้อัปโหลดขึ้น **Google Drive / SourceForge / Internet Archive** แล้วนำลิงก์มาตั้งในหน้าต่าง **Admin** หรือแก้ไขใน [`config.json`](config.json)
