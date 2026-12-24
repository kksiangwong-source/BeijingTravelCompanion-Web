# วิธีแก้ไขรอบที่ 2 — สำคัญ

สาเหตุ: script รอบแรกตรวจ `state` และ `$` ผ่าน `window` แต่แอปต้นฉบับประกาศเป็น top-level `const` จึงไม่พบตัวแปรและไม่ทำ migration. ไฟล์ JS รอบนี้แก้ให้ใช้ global lexical bindings ที่แอปเดิมประกาศไว้โดยตรงแล้ว

## อัปเดต GitHub
Repository: https://github.com/kksiangwong-source/BeijingTravelCompanion-Web
Branch: main

1. Upload/replace `itinerary-update.js` ที่ root ของ repository.
2. แก้ `index.html` ตาม `index.html.patch.txt`: เพิ่ม Leaflet CSS ใน head และ Leaflet JS + itinerary-update.js หลัง script เดิมทั้งหมด.
3. แก้ `sw.js` ตาม `sw.js.patch.txt`: เปลี่ยน CACHE เป็น `beijing-journey-itinerary-2026-12-24-2` และเพิ่ม update JS เข้า CORE.
4. Commit changes และรอ deploy.
5. เปิดเว็บไซต์ใหม่ แล้ว hard refresh (Windows: Ctrl+Shift+R). บน iPhone ให้ปิดแท็บเว็บทั้งหมดแล้วเปิดใหม่.

## ถ้ายังไม่เปลี่ยน
เปิด DevTools Console แล้วดู error แรก. ตรวจ Network ว่า `itinerary-update.js` และ Leaflet โหลดได้ status 200. ใน Application > Service Workers กด Unregister แล้ว Clear site data เฉพาะเมื่อได้ Export Backup แล้วเท่านั้น. Migration marker `beijingItineraryRevision` ใช้กันการเขียนซ้ำ; หาก migration เคยรันแล้วและต้องรันใหม่ให้ลบ marker นี้จาก Local Storage หลังสำรองข้อมูล.

## สิ่งที่ migration เขียนทับ / เก็บไว้
เขียนทับ itinerary และ destination pins ด้วยแผนล่าสุด; คง trip title, hotel, flight details, budget, expenses, journal, IndexedDB photos/tickets, packing, app language/theme preferences. แผนที่มี 27 หมุด. พิกัด Shui Guo Tangquan ยังเป็นจุดประมาณจนกว่าจะทราบสาขาแน่นอน.
