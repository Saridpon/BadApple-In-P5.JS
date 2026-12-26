# Bad Apple in p5.js

Plays the Bad Apple!! music video as live ASCII art in the browser, using p5.js.

![Bad Apple as ASCII art](https://raw.githubusercontent.com/Saridpon/Portfolio/1481e8babacc034d2b313ac39431c89f09a5a3c1/image/Badapple.png)

ย่อวิดีโอเหลือ 256 × 144 พิกเซล แล้วแปลงความสว่างของแต่ละพิกเซลเป็นตัวอักษร จนได้ภาพเคลื่อนไหวจากตัวหนังสือล้วน ๆ

[เปิดใน p5.js Editor](https://editor.p5js.org/Saritphon/sketches/Qvlw_-7pz) · [ดูคลิป](https://www.youtube.com/watch?v=1_MYwNaXWIo)

## Controls

| ปุ่ม | การทำงาน |
| --- | --- |
| `F` | เล่นหรือหยุดวิดีโอ |
| `C` | สลับระหว่างขาวดำล้วนกับไล่ระดับความสว่าง |

## How it works

1. อ่านสีของแต่ละพิกเซล แล้วเฉลี่ยแดง เขียว น้ำเงินเป็นความสว่าง 0 ถึง 255
2. ใช้ `map()` เทียบความสว่างกับตัวอักษรในชุด `@%#*+=-:.` ยิ่งสว่างยิ่งใช้ตัวที่ดูแน่น ส่วนจุดที่มืดสนิทเว้นว่างไว้
3. ต่อตัวอักษรทั้งหมดเป็นหนึ่งเฟรม แล้วแสดงใน `div`

โค้ดหลักอยู่ใน [`sketch.js`](sketch.js)

## Run locally

1. วางไฟล์วิดีโอชื่อ `Badapple.mp4` ไว้ในโฟลเดอร์เดียวกับ `index.html` เพราะ Repository นี้ไม่ได้รวมวิดีโอไว้
2. รัน Web server ในโฟลเดอร์นี้ เช่น `npx serve`
3. เปิดลิงก์ที่ได้ แล้วกด `F`
