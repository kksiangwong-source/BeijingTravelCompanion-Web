# Beijing Journey V3 — Midnight Dynasty

## สิ่งที่เปลี่ยน
- เปลี่ยน visual theme เป็น Midnight Dynasty: midnight navy, champagne gold, muted crimson
- Photo Gallery แตะรูปเพื่อเปิด Full-screen Viewer
- ปัดซ้าย/ขวาเพื่อเปลี่ยนรูป, ปุ่มก่อนหน้า/ถัดไป, ซูม 2.2x, ดับเบิลแตะเพื่อซูม, กด Esc เพื่อปิด (คีย์บอร์ด)
- แก้ Reset ให้ล้างทั้ง tripConfig, IndexedDB media และ files หลังยืนยันเพียงครั้งเดียว
- ปรับ Backup Restore ให้ตรวจสอบโครงสร้างและไฟล์แนบก่อนเขียน และใช้ IndexedDB transaction เดียวกับทั้งสอง stores
- แก้ target ของ Google Maps/Amap ให้เปิดแท็บใหม่อย่างถูกต้อง
- เปลี่ยน Service Worker cache version เป็น v3.0.0

## วิธีติดตั้ง
แตก ZIP แล้วอัปโหลดไฟล์ทับลงใน root ของ repository เดิม:
- index.html
- sw.js
- manifest.webmanifest
และเพิ่มไฟล์ใหม่:
- v3.css
- v3.js

เก็บไฟล์เดิม `app.js`, `styles.css`, `v2.js`, `v2.css`, `logo.svg`, `icon.svg` ไว้ตามเดิม
ห้ามลบหรือแทนที่ app.js / v2.js เพราะมีข้อมูลเริ่มต้นและ logic เดิมที่ V3 ใช้งานต่อ

## รักษาข้อมูลเดิม
V3 ไม่เปลี่ยน schema ของ `localStorage.tripConfig` หรือ IndexedDB database `beijing-companion-db` (stores: media, files)
การติดตั้งโค้ดใหม่ไม่ล้างข้อมูลใน browser โดยอัตโนมัติ
ก่อนทดสอบ Restore/Reset ให้ Export Backup ไว้ก่อนเสมอ

## ทดสอบหลัง deploy
1. เปิดแอปและตรวจ Home / Plan / Explore / Memories / More
2. ใน Memories แตะรูป: ต้องเปิดเต็มหน้าจอ; ปัดซ้าย/ขวา; แตะ + เพื่อซูม; แตะ × เพื่อปิด
3. ทดลอง Export JSON แล้ว Import ใน browser test profile ก่อน
4. Reset จะลบ trip data และไฟล์ media/tickets หลัง confirmation
5. ปิด/เปิดแอปใหม่เพื่อตรวจ PWA cache update
6. ทดสอบบน Safari iPhone จริง: swipe, safe areas, zoom, offline และ file picker

หมายเหตุ: ZIP เป็น source patch สำหรับ deploy; ยังไม่ใช่การยืนยันผลทดสอบบน iPhone จริงหรือการ deploy ไป GitHub Pages
