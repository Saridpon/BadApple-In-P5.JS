//ตัวแปรสำหรับอักษรที่จะนำมาใช้แทน pixel
//const density = "Ñ@#W$9876543210?!abc;:+=-,.";
//const density = ".:-=+*#%@";
const density = "@%#*+=-:.";

//ตัวแปรดำสำหรับเริ่มหยุดและแสดงผล
let fullblack = true;
let colorr =0;
let colorg =0;
let colorb=0;
let video;
let asciiDiv;
let played = false;
//ตั้งค่า video ที่จะนำมาใช้
let videotoplay = "Badapple.mp4";
function preload() {}
function setup() {
  video2 = createVideo(videotoplay);
  //ตัวแปรสำหรับ div
  asciiDiv = createDiv();
  video2.size(640, 360);
  video = createVideo(videotoplay);
  video.size(256, 144);
  video.volume(1);
  video2.volume(0);
  video.hide();
  if(videotoplay == "Badapple.mp4"){
    let fullblack = false;
  }
  createCanvas(1000, 100);
  
}

function draw() {
  colorb=colorb+1;
  push();
  textAlign(CENTER, CENTER);
  fill("yellow");
  textSize(25);
  text("Press F to start and stop (If It doesn't Start wait a bit)", width / 2, height / 2);
  pop();
  //ฟังชั่นในการเปลี่ยน video เป็น pixel
  badapple();
}
function badapple() {
  video.loadPixels();
  let asciiImage = "";
  //จุดที่ใช้ในการตรวจสอบค่าสี pixel
  for (let j = 0; j < video.height; j++) {
    for (let i = 0; i < video.width; i++) {
      const pixelIndex = (i + j * video.width) * 4;
      const r = video.pixels[pixelIndex + 0];
      const g = video.pixels[pixelIndex + 1];
      const b = video.pixels[pixelIndex + 2];
      //เปลี่ยนค่าสีทั้งหมดเป็นความสว่าง
      let avg = (r + g + b) / 3;
      //ฟังชั่น full black
      if (fullblack) {
        if (avg > 127) {
          avg = 255;
        } else {
          avg = 0;
        }
      }
      //นำค่าความสว่างมาแล้วแทนที่ pixel ต่าง ๆ
      const len = density.length;
      const charIndex = floor(map(avg, 0, 255, len, 0));
      const c = density.charAt(charIndex);
      if (c == "") asciiImage += "&nbsp;";
      else asciiImage += c;
    }

    asciiImage += "<br/>";
  }
  asciiDiv.html(asciiImage);
}
//ฟังชั่นสำหรับโหมดและการเริ่มและหยุดเปลี่ยนสี
function keyPressed() {
  if (keyCode === 70) {
    played = !played;
  }
  if (keyCode === 67) {
    fullblack = !fullblack;
  }
  if (played == true) {
    video.play();
    video2.play();
  } else if (played == false) {
    video.pause();
    video2.pause();
  }
}
