BEIJING JOURNEY — ITINERARY UPDATE v4 (FORCE MIGRATION)

เหตุผลที่ทำ v4:
- v3 อัปโหลดไฟล์หลักขึ้น GitHub แล้ว แต่หน้าจอยังแสดงแผนเดิม
- v4 เปลี่ยน Migration Revision จาก r1 เป็น r2 เพื่อให้แอปนำข้อมูล itinerary ชุดใหม่เข้าอีกครั้ง
- เปลี่ยน Service Worker cache เป็น v4 เพื่อบังคับสร้าง cache ใหม่

ติดตั้ง:
1. สำรองข้อมูลแอปก่อน โดยเฉพาะ Daily Itinerary และ Destination Pins
2. แตก ZIP นี้
3. อัปโหลดไฟล์ 3 ไฟล์ในโฟลเดอร์ ZIP ไปยัง repository root และ Replace:
   index.html
   sw.js
   itinerary-update.js
4. Commit changes แล้วรอ GitHub Pages deploy สำเร็จ
5. ปิดแท็บ/แอป Beijing Journey ให้หมด แล้วเปิด URL ใหม่
6. เปิด Plan > Daily Itinerary ตรวจสอบวันที่ 29 ธ.ค. ว่ามีกิจกรรมหรือไม่

หากยังเห็นข้อมูลเดิม:
- เปิดเว็บไซต์ผ่าน browser ปกติ ไม่ใช่ไอคอน PWA ที่ติดตั้งไว้ก่อน
- ทดลองเปิด Private/Incognito window
- ถ้าในหน้าต่างส่วนตัวแสดงข้อมูลใหม่ แปลว่าเครื่องเดิมยังเก็บข้อมูล localStorage หรือ service worker เก่าไว้

ข้อควรระวัง:
- การ migrate จะเขียนทับ Daily Itinerary และ Destination Pins ด้วยชุดข้อมูลในไฟล์นี้
- ข้อมูล Journal/รูปภาพ/Tickets/Expenses/Packing ไม่ได้ถูกตั้งใจลบ
- Shui Guo Tangquan ยังเป็นพิกัดโดยประมาณจนกว่าจะยืนยันสาขา
- Beijing Zoo เป็นจุดทางเลือก ไม่ใช่กิจกรรมหลัก
- รายการงาน Destination Club วันที่ 1 ม.ค. 2027 ยังต้องยืนยันกับสถานที่
