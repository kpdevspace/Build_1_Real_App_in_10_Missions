# เว็บแอป E-learning (SwiftUI 10 Missions)

เว็บแอปนี้เป็นหน้าอ่านเอกสารแบบเบา ๆ สำหรับชุดหลักสูตร SwiftUI 10 Missions
ใช้เพียง HTML/CSS/JavaScript และโหลดไฟล์ Markdown/CSV จากโฟลเดอร์หลักสูตรโดยตรง

## Quick Start

1. เปิดเทอร์มินัลที่โฟลเดอร์ workspace (ระดับเดียวกับ `SwiftUI/`)
2. รันคำสั่ง:

```
python -m http.server 8000
```

3. เปิดเบราว์เซอร์ไปที่:

```
http://localhost:8000/SwiftUI/Build_1_Real_App_in_10_Missions/webapp/
```

> เหตุผลที่ต้องรันจาก workspace root: เพื่อให้เส้นทาง `../missions/...` และ `../instructor-pack/...`
> ทำงานถูกต้องเมื่อ fetch ไฟล์จากฝั่งเว็บ

## ฟีเจอร์หลัก

- เมนูด้านซ้ายรวมภารกิจ 1-10 และเอกสารชุดครู
- ช่องค้นหาเพื่อกรองบทเรียนอย่างรวดเร็ว
- ติ๊กความคืบหน้ารายภารกิจ (บันทึกในเครื่องด้วย localStorage)
- รองรับการแสดงผล Markdown, CSV และไฟล์ข้อความ
