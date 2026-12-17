// Classroom practice only. Uses p5.js (https://p5js.org/).
// Click the sky to add stars. Press R to reset.
let stars = [];

function setup() {
  let sky = createCanvas(400, 400);
  if (select("#sky")) sky.parent("sky");
  noLoop();
}

function mousePressed(event) {
  if (event.target !== drawingContext.canvas) return;
  if (mouseX >= 0 && mouseX < width && mouseY >= 0 && mouseY < height) {
    addStar(mouseX, mouseY);
  }
}

function addStar(x, y) {
  stars.push({ x, y });
  redraw();
}

function keyPressed() {
  if (key === "r" || key === "R") resetSky();
}

function resetSky() {
  stars = [];
  for (let spot of selectAll("#sky button")) spot.removeAttribute("disabled");
  redraw();
}

function draw() {
  background(16, 18, 46);
  fill(255);
  stroke(255);
  let links = drawConstellation(stars, 80);
  let count = "Stars: " + stars.length + "   Links: " + links;
  if (select("#count")) select("#count").html(count);
  else text(count, 10, 390);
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
