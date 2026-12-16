let snow = [];
let twinkles = [];
let clickables = []; 
let clickGlow = 0;

function setup() {
  createCanvas(600, 820);
  frameRate(60);

  for (let i = 0; i < 90; i++) {
    twinkles.push({
      x: random(width),
      y: random(height * 0.72),
      r: random(0.3, 1.8),
      speed: random(0.005, 0.02),
      phase: random(TWO_PI)
    });
  }

  for (let i = 0; i < 140; i++) {
    snow.push({
      x: random(width),
      y: random(height),
      r: random(1, 4.2),
      speed: random(0.35, 1.6),
      alpha: random(110, 220),
      drift: random(-0.25, 0.25)
    });
  }
}

function draw() {
  background(18, 12, 38);

  drawSkyGradient();
  drawTwinkles();
  drawGround();
  drawChristmasTree();
  drawTopStar();
  drawSnow();
  drawClickables(); 
  drawMessage();

  clickGlow = constrain(clickGlow - 4, 0, 255);
}

function drawSkyGradient() {
  noStroke();
  for (let y = 0; y < height * 0.45; y++) {
    let alpha = map(y, 0, height * 0.45, 70, 0);
    fill(255, 120, 200, alpha);
    rect(0, y, width, 2);
  }
}

function drawTwinkles() {
  for (let i = 0; i < twinkles.length; i++) {
    let t = twinkles[i];
    let brightness = 110 + sin(frameCount * t.speed + t.phase) * 90;
    noStroke();
    fill(255, 240, 255, brightness);
    circle(t.x, t.y, t.r);
  }
}

function drawGround() {
  noStroke();
  fill(255, 210, 235, 200);
  rect(0, height - 70, width, 70);

  stroke(255, 140, 200, 180);
  strokeWeight(2);
  line(0, height - 70, width, height - 70);
  noStroke();
}

function drawChristmasTree() {
  push();
  translate(width / 2, height * 0.5);

  noStroke();
  fill(90, 50, 28);
  rect(-22, 140, 44, 120);

  treeLayer(0, 140, 180, color(20, 130, 90));
  treeLayer(0, 70, 148, color(28, 155, 105));
  treeLayer(0, 10, 116, color(36, 175, 120));
  treeLayer(0, -50, 84, color(44, 195, 135));

  stroke(255, 130, 190, 90);
  strokeWeight(1.5);
  noFill();
  treeLayerOutline(0, 140, 180);
  treeLayerOutline(0, 70, 148);
  treeLayerOutline(0, 10, 116);
  treeLayerOutline(0, -50, 84);

  pop();
}

function treeLayer(x, y, size, col) {
  fill(col);
  noStroke();
  triangle(x, y - size * 0.42, x - size * 0.5, y + size * 0.32, x + size * 0.5, y + size * 0.32);
}

function treeLayerOutline(x, y, size) {
  beginShape();
  vertex(x, y - size * 0.42);
  vertex(x - size * 0.5, y + size * 0.32);
  vertex(x + size * 0.5, y + size * 0.32);
  endShape(CLOSE);
}

function drawTopStar() {
  let x = width / 2;
  let y = height * 0.37;
  let pulse = sin(frameCount * 0.055) * 14;

  noStroke();
  fill(255, 100, 180, 45 + clickGlow * 0.1);
  circle(x, y, 210 + pulse);

  fill(255, 150, 210, 75 + clickGlow * 0.12);
  circle(x, y, 140 + pulse * 0.7);

  fill(255, 200, 240, 130);
  circle(x, y, 80 + pulse * 0.4);

  fill(255, 255, 200);
  stroke(255, 110, 170);
  strokeWeight(2.5);
  drawStarShape(x, y, 42, 18, 5);
}

function drawStarShape(x, y, outerR, innerR, numPoint) {
  beginShape();
  for (let i = 0; i < numPoint * 2; i++) {
    let r = i % 2 === 0 ? outerR : innerR;
    let ang = (i * PI) / numPoint - PI / 2;
    vertex(x + cos(ang) * r, y + sin(ang) * r);
  }
  endShape(CLOSE);
}

function drawSnow() {
  for (let i = 0; i < snow.length; i++) {
    let s = snow[i];
    noStroke();
    fill(255, 255, 255, s.alpha);
    circle(s.x, s.y, s.r);

    s.y += s.speed;
    s.x += s.drift + sin(s.y * 0.008) * 0.15;

    if (s.y > height) {
      s.y = -10;
      s.x = random(width);
    }
  }
}

function drawClickables() {
  for (let i = clickables.length - 1; i >= 0; i--) {
    let c = clickables[i];

    c.y -= c.speed;
    c.life -= 1.2;

    if (c.type === "gift") {
      drawGift(c.x, c.y, c.size, c.life);
    } else {
      drawYellowStar(c.x, c.y, c.size, c.life);
    }

    if (c.life <= 0) {
      clickables.splice(i, 1);
    }
  }
}

function drawGift(x, y, size, life) {
  push();
  translate(x, y);
  scale(size);

  noStroke();
  fill(255, 105, 180, life);
  rect(-22, -18, 44, 36);

  fill(255, 255, 180, life);
  rect(-6, -18, 12, 36);
  rect(-22, -6, 44, 12);

  fill(255, 105, 180, life);
  ellipse(-14, -18, 12, 10);
  ellipse(14, -18, 12, 10);
  triangle(-6, -18, 6, -18, 0, -28);

  pop();
}

function drawYellowStar(x, y, size, life) {
  push();
  translate(x, y);
  scale(size);

  noStroke();
  fill(255, 230, 120, life);
  drawStarShape(0, 0, 18, 8, 5);

  fill(255, 255, 255, life * 0.6);
  circle(0, 0, 10);

  pop();
}

function drawMessage() {
  textAlign(CENTER, CENTER);
  textSize(40);
  textStyle(BOLD);
  textFont("Georgia");

  for (let i = 0; i < 8; i++) {
    fill(255, 100, 180, 20);
    text("Merry Christmas", width / 2, height - 34);
  }

  fill(255, 255, 255);
  text("Merry Christmas", width / 2, height - 34);
}

function mousePressed() {
  clickGlow = 255;

  if (clickables.length > 25) {
    clickables.splice(0, clickables.length - 25);
  }

  let type = random(["gift", "star"]);
  clickables.push({
    x: mouseX,
    y: mouseY,
    size: random(0.5, 0.9),
    speed: random(0.4, 0.9),
    life: 255,
    type: type
  });
}