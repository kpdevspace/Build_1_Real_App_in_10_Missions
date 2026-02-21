# Build 1 Real App in 10 Missions (SwiftUI)

หลักสูตร mini-project สำหรับนักเรียนมัธยมปลายที่มีพื้นฐานเขียนโปรแกรมเล็กน้อย

เป้าหมาย: ทำงานทีละโมดูลเล็ก ๆ แต่ต่อกันจนกลายเป็น 1 แอปที่ใช้งานได้จริง

## โครงสร้างโฟลเดอร์

- `curriculum/` แผนภาพรวม + rubric
- `missions/` ใบสอนราย mission
- `starter-code/` โค้ดเริ่มต้นสำหรับแต่ละ mission
- `instructor-pack/` เอกสารครูพร้อมใช้ในโรงเรียน
- `webapp/` เว็บแอป e-learning สำหรับเปิดใช้งานหลักสูตรแบบรวดเร็ว

## เส้นทาง 10 Missions

1. Hello App + UI พื้นฐาน
2. State & Interaction
3. List + CRUD เบื้องต้น
4. Navigation & App Structure
5. Data Persistence (SwiftData)
6. Dashboard + Charts
7. Networking + API
8. Authentication Concept
9. Notifications & Deadline Alerts
10. Polish + Demo Day

> ชุดนี้ปล่อยพร้อมใช้งานครบ Mission 1-10

## การติดตั้งและเริ่มใช้งาน

### 1) ใช้งานแบบเอกสาร + webapp (อ่านหลักสูตรเร็ว)
รันจากโฟลเดอร์ `workspace`:

```bash
python -m http.server 8000
```

แล้วเปิด:

```text
http://localhost:8000/SwiftUI/Build_1_Real_App_in_10_Missions/webapp/
```

### 2) ใช้งานแบบระบบ e-learning (Full Mission Platform)
รันจากโฟลเดอร์ `platform`:

```bash
cd SwiftUI/Build_1_Real_App_in_10_Missions/platform
node server.js
```

แล้วเปิด:

```text
http://localhost:8787
```

บัญชีทดลอง:
- ครู: `teacher / 1234`
- นักเรียน: `student01 / 1234`

## หมายเหตุสำหรับการต่อยอด
- ฝั่ง `webapp/` เหมาะกับเปิดสอนและเข้าถึงเอกสารอย่างรวดเร็ว
- ฝั่ง `platform/` คือ MVP สำหรับต่อยอดเป็นระบบจริง (ส่งงาน/แดชบอร์ดครู/API)
