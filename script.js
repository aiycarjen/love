// เอาตัวแปร pic เก็บ element รูปภาพจากหน้าเว็บที่มี id="pic"
const pic = document.getElementById("pic");

// เอาตัวแปร btn เก็บ element ปุ่มจากหน้าเว็บที่มี id="change"
const btn = document.getElementById("change");

// ตั้งค่า event ให้ปุ่ม btn เมื่อมีการคลิก
btn.onclick = () => {
  // สร้างตัวเลขสุ่มตั้งแต่ 0-999 เพื่อเอาไปต่อท้าย URL
  let r = Math.floor(Math.random() * 1000); // สุ่มเลขใหม่

  // เปลี่ยนรูปภาพใน element pic โดยใช้ URL ของ Picsum พร้อมเลขสุ่มเพื่อให้รูปเปลี่ยน
  pic.src = `https://picsum.photos/200?random=${r}`;
};
