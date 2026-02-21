# Common Errors & Quick Fixes

## 1) Xcode Build Failed (Signing)
- เลือก Team ใน Signing & Capabilities
- ใช้ Personal Team ได้สำหรับเรียน

## 2) Preview ไม่ขึ้น
- Product > Clean Build Folder
- ปิด/เปิด Xcode ใหม่

## 3) SwiftData error
- เช็กว่าเพิ่ม `.modelContainer(for:)` ใน App แล้ว
- เช็กว่า class model ใส่ `@Model`

## 4) API decode fail
- เช็ก key ใน struct Codable ให้ตรง JSON
- เพิ่ม do/catch แล้ว print error ชัด ๆ

## 5) Notification ไม่เด้ง
- เช็ก permission อนุญาตแล้วหรือยัง
- ทดสอบบนเครื่องจริงจะเห็นผลชัดกว่า simulator
