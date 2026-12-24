Beijing Journey — More Screen Premium White/Red v1

แพตช์นี้ปรับหน้า More ให้ใกล้เคียงภาพตัวอย่าง:
- Header branding + ภาพ Temple of Heaven
- Member profile card
- Trip settings / Backup & restore / App language
- Tickets & bookings / Packing list / Emergency information / About
- แถบเลือกภาษา ไทย / English / 中文
- การ์ดสีขาว ขอบบาง เงานุ่ม และไอคอนแดง
- ภาพประกอบพระราชวังด้านล่าง

ไฟล์ใน ZIP:
1) index.html — ใช้แทนที่ไฟล์เดิม
2) sw.js — ใช้แทนที่ไฟล์เดิม (เปลี่ยน cache version)
3) more-dashboard.js — เพิ่มไฟล์ใหม่
4) more-dashboard.css — เพิ่มไฟล์ใหม่
5) more-header-art.webp — เพิ่มไฟล์ใหม่
6) more-footer-art.webp — เพิ่มไฟล์ใหม่

วิธีติดตั้ง:
- แตก ZIP
- GitHub repo: kksiangwong-source/BeijingTravelCompanion-Web
- Upload ทั้ง 6 ไฟล์ที่ root (ระดับเดียวกับ app.js)
- Commit to main
- รอ GitHub Pages deploy แล้วเปิดเว็บใน Incognito หรือ Ctrl+Shift+R

การ์ดจะพาไปยังหน้าเดิมของ Trip settings, Tickets, Packing และ Emergency;
Backup & restore เปิดหน้า Settings เดิม; Profile เปิด Memories/บัญชีสมาชิก.
ไม่ได้แก้ app.js, Supabase schema, posts, likes, comments หรือข้อมูลทริป.
