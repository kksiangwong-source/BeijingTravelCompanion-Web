BEIJING JOURNEY — iPHONE RESPONSIVE V1
=====================================

ทำให้หน้าแอปปรับขนาดตามหน้าจอ iPhone รุ่น Pro โดยไม่ fix ขนาดเฉพาะรุ่น
รองรับ iPhone 16 Pro / iPhone 18 Pro ในแนวตั้งและแนวนอน โดยใช้ viewport จริง
และ safe-area ของ iOS (Dynamic Island / Home Indicator)

ไฟล์ใน ZIP:
1) index.html — ใช้แทน index.html เดิม
2) iphone-responsive.css — เพิ่มไฟล์ใหม่ไว้ระดับเดียวกับ index.html

วิธีติดตั้ง:
1. แตก ZIP
2. GitHub Repository -> Add file -> Upload files
3. อัปโหลด iphone-responsive.css และแทนที่ index.html ด้วยไฟล์ใน ZIP
4. Commit changes
5. เปิดเว็บใหม่บน iPhone; ปิด PWA จาก App Switcher แล้วเปิดอีกครั้ง
6. หากยังเป็น layout เก่า ให้ล้าง Website Data/Cache ของ GitHub Pages แล้วเปิดใหม่

หมายเหตุ:
- CSS ใหม่นี้ถูกเรียกหลัง stylesheet เดิมทั้งหมด เพื่อ override เฉพาะ layout/responsive
- ไม่เปลี่ยน JavaScript, Supabase, ข้อมูลสมาชิก, โพสต์ หรือฐานข้อมูล
- ไม่บังคับล็อกความสูงหน้าเว็บ เพราะเนื้อหาแต่ละหน้าไม่เท่ากัน ให้เลื่อนแนวตั้งได้ตามธรรมชาติ
- ต้องทดสอบบนอุปกรณ์จริงเพื่อยืนยันการแสดงผลของ PWA, Safari และคีย์บอร์ด iOS
