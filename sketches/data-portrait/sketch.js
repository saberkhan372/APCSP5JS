// Data Portrait · p5.js. Add trips.csv beside sketch.js in the Web Editor.
let trips, countBlank, calculation, longestTrip;

function preload() {
  trips = loadTable("trips.csv", "csv", "header");
}

function setup() {
  const board = select("#portrait") || createDiv();
  countBlank = createCheckbox("Count the blank as zero minutes", false).parent(board);
  countBlank.changed(() => redraw());
  longestTrip = max(1, max(trips.getColumn("minutes").map(Number)));
  const chart = createCanvas(400, 110 + 31 * trips.getRowCount()).parent(board);
  chart.elt.style.maxWidth = "100%";
  chart.elt.style.height = "auto";
  calculation = createDiv().parent(board);
  calculation.attribute("aria-live", "polite");
  noLoop();
}

// A blank is unknown. A recorded zero is a real answer.
function minutesFor(entry) {
  if (entry === "") return countBlank.checked() ? 0 : null;
  return Number(entry);
}

function drawGroup(mode, y, ink) {
  const rows = trips.findRows(mode, "mode");
  let sum = 0;
  let count = 0;
  const labels = [];

  fill(ink);
  textStyle(BOLD);
  textSize(17);
  text(mode, 20, y);
  textStyle(NORMAL);
  textSize(14);
  for (const row of rows) {
    y += 31;
    const id = row.getString("id");
    const entry = row.getString("minutes").trim();
    const minutes = minutesFor(entry);
    const label = minutes === null ? "No answer" : entry || "0 (assumed)";
    fill("white");
    text(id, 20, y);
    labels.push(id + ": " + label);
    if (minutes === null) {
      text(label, 54, y);
      continue;
    }
    sum += minutes;
    count++;
    const end = map(minutes, 0, longestTrip, 54, 334);
    fill(ink);
    rect(54, y - 2, end - 54, 4);
    circle(end, y, 12);
    fill("white");
    text(label, end + 14, y);
  }
  const result = count === 0 ? mode + ": no times reported"
    : mode + ": " + sum + " ÷ " + count + " = " + round(sum / count, 1) + " min";
  return { result, description: mode + " in minutes. " + labels.join(", ") };
}

function draw() {
  background(16, 18, 46);
  noStroke();
  textAlign(LEFT, CENTER);
  const walk = drawGroup("Walk", 26, "#74e4d3");
  const bus = drawGroup("Bus", 78 + 31 * trips.findRows("Walk", "mode").length, "#ffabc4");
  calculation.html(walk.result + "<br>" + bus.result);
  drawingContext.canvas.setAttribute("aria-label", walk.description + ". " + bus.description);
}
