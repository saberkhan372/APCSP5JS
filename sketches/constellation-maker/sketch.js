// Constellation Maker: classroom practice only, not a final AP Create submission.
// Uses the p5.js library: https://p5js.org/
// From docs/exam-practice.md. Click to place stars; close consecutive stars link.

let stars = [];

function setup() {
  createCanvas(400, 400);
}

function mousePressed() {
  stars.push({ x: mouseX, y: mouseY });
}

function draw() {
  background(10, 10, 40);
  fill(255);
  stroke(255);
  let links = drawConstellation(stars, 80);
  text("Links: " + links, 10, 390);
}

function drawConstellation(starList, maxDist) {
  let links = 0;
  for (let i = 0; i < starList.length; i++) {
    let s = starList[i];
    circle(s.x, s.y, 6);
    if (i > 0) {
      let prev = starList[i - 1];
      if (dist(s.x, s.y, prev.x, prev.y) < maxDist) {
        line(prev.x, prev.y, s.x, s.y);
        links = links + 1;
      }
    }
  }
  return links;
}
