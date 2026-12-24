# วิธีอัปเดต Beijing Journey ผ่าน GitHub

**Repository:** https://github.com/kksiangwong-source/BeijingTravelCompanion-Web  
**Branch:** `main`

1. เปิด Repository แล้วกด **Add file → Upload files**
2. อัปโหลด `itinerary-update.js` ไปที่ root ของ repository (ระดับเดียวกับ `index.html` และ `app.js`)
3. เปิด `index.html` กด Edit (ไอคอนดินสอ)
   - เพิ่ม `<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css">` ภายใน `<head>` ก่อน `</head>`
   - เพิ่มสองบรรทัดนี้ท้าย `<body>` หลัง script เดิมทั้งหมด และก่อน `</body>`:
     `<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>`
     `<script src="itinerary-update.js"></script>`
4. เปิด `sw.js` แล้วเปลี่ยน CACHE เป็น `beijing-journey-itinerary-2026-12-24-1` และเพิ่ม `"./itinerary-update.js"` เข้าไปใน CORE array
5. กด Commit changes
6. เปิดเว็บที่ deploy แล้ว Refresh แบบล้าง cache (desktop: Ctrl+Shift+R; iPhone: ปิดแท็บแล้วเปิดใหม่)
7. เข้า Plan ตรวจวันที่ 1 Jan 2027 ว่ามี Destination Club และเข้า Explore ตรวจหมุด 27 จุด

**สำคัญก่อนใช้งาน:** Export Backup จากหน้า More/Settings ก่อนอัปเดต. Migration ทำงานครั้งเดียวต่อ browser profile และไม่ลบรูป/ตั๋ว/บันทึก/ค่าใช้จ่าย/รายการ packing. แต่จะเขียนทับ itinerary และ destinations เดิมด้วยแผนใหม่นี้. หากเคยทดสอบไฟล์นี้แล้วและต้องการให้ migration ทำงานซ้ำ ต้องลบ key `beijingItineraryRevision` จาก Local Storage ก่อน (ไม่แนะนำหากไม่ได้สำรองข้อมูล).

**ข้อมูลที่ยังต้องยืนยัน:** เวลาเที่ยวบินขากลับ CA885, สาขาแน่นอนของ Shui Guo Tangquan, เวลาเข้า/บัตร Countdown Jinbaohui และตาราง Drag/Go-go ของ Destination Club วันที่ 1 Jan 2027. หมุด Shui Guo Tangquan เป็นพิกัดโดยประมาณจนกว่าจะยืนยันสาขา. แผนที่ใช้ OpenStreetMap ผ่าน Leaflet และต้องเชื่อมต่ออินเทอร์เน็ต.
