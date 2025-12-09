let a = 0;
let x = 400;
let speed = -5;
let rotation = 45;

function setup() {
  createCanvas(700, 650);
}

function draw() {
  
  background(43, 0, 61);
  
  //legs
  fill (158, 124, 98);
  ellipse (155, 495, 40, 75);
  ellipse (200, 495, 40, 75);
  ellipse (245, 495, 40, 75);
  ellipse (450, 495, 40, 75);
  ellipse (495, 495, 40, 75);
  ellipse (540, 495, 40, 75);
  
  //triangle
  strokeJoin(round);
  fill(99, 68, 52);
  strokeWeight(0);
  triangle (350,50, 50,500, 650,500);
  
  //white
  fill(255,255,255);
  ellipse (280, 340, 100, 100);
  ellipse (420, 340, 100, 100);
  
  //orange
  fill(255, 122, 33);
  push();
  
  translate(275,340);
  rotate(radians(rotation));
  ellipse(13,0, 66, 75);
  
  rotation = rotation +1;
  
  pop();
  
  //black
  fill(0,0,0);
  push();
  
  translate(275,340);
  rotate(radians(rotation));
  ellipse(13,0, 35, 35);
  
  rotation = rotation +3;
  
  pop();
  
  fill(255, 122, 33);
  push();
  
  translate(415,340);
  rotate(radians(rotation));
  ellipse(13,0, 66, 75);
  
  rotation = rotation +1;
  
  pop();
  
  fill(0,0,0);
  push();
  
  translate(415,340);
  rotate(radians(rotation));
  ellipse(13,0, 35, 35);
  
  pop();
  
  
    console.log(x);
  x = x -speed; 
  
  if ( x < 0)
    speed = -speed;
  if ( x > 400)
    speed = -speed;
  
  //redmouth
  fill (255, 80, 74);
  ellipse(350, 445, 100, 75);
  
  //blackmouth
  fill(0,0,0);
  ellipse(350, 445, 75, 50);
  
  //teeth
  fill(255,255,255);
  ellipse(340, 433, 10, 25);
  ellipse(360, 433, 10, 25);
}

function drawGrid() {
  textSize(10);
  stroke(200);
  fill(120);
  for (let x = -width; x < width; x += 40) {
    line(x, -height, x, height);
    text(x, x + 1, 12);
  }
  for (let y = -height; y < height; y += 40) {
    line(-width, y, width, y);
    fill(255, 100, 0);
    text(y, 1, y + 12);
  }
}