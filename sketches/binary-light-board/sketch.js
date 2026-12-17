// Binary Light Board · p5.js (https://p5js.org/)
// Each lamp contributes its place value when switched on.
let bits = 8;
let value = 0;
let lamps = [];
let widthButton, summary, shade, message;

function setup() {
  noCanvas();
  const board = select("#board") || createDiv();
  const controls = createDiv().parent(board).class("controls");
  widthButton = createButton("Use 4 bits").parent(controls);
  widthButton.elt.onclick = changeWidth;
  createButton("Add 1").parent(controls).elt.onclick = () => showValue(value + 1);
  createButton("Reset").parent(controls).elt.onclick = () => showValue(0);

  const row = createDiv().parent(board).class("lamps");
  for (let i = 7; i >= 0; i--) {
    const weight = 2 ** i;
    const lamp = createButton("").parent(row);
    lamp.attribute("aria-label", "Toggle " + weight);
    lamp.elt.onclick = () => showValue(isOn(weight) ? value - weight : value + weight);
    lamps.push({ weight, lamp });
  }

  summary = createDiv().parent(board).class("summary");
  summary.attribute("aria-live", "polite");
  shade = createDiv().parent(board).class("shade");
  message = createDiv().parent(board).class("message");
  message.attribute("role", "status");
  showValue(0);
}

function isOn(weight) {
  return floor(value / weight) % 2 === 1;
}

function changeWidth() {
  bits = bits === 8 ? 4 : 8;
  widthButton.html(bits === 8 ? "Use 4 bits" : "Use 8 bits");
  showValue(value);
}

function showValue(next) {
  const limit = 2 ** bits;
  value = next % limit; // Simulate an unsigned register with only this many bits.
  const terms = [];
  const standalone = !select("#board");
  for (const { weight, lamp } of lamps) {
    lamp.elt.hidden = weight >= limit;
    const on = isOn(weight);
    lamp.attribute("aria-pressed", String(on));
    lamp.html(weight + "<br><b>" + (on ? 1 : 0) + "</b>");
    if (standalone) lamp.style("background", on ? "gold" : "white").style("color", "black");
    if (on) terms.push(weight);
  }

  const binary = value.toString(2).padStart(bits, "0");
  const sum = terms.join(" + ") || "0";
  summary.html("<strong>" + binary + " = " + value + "</strong><br>" + sum);
  const gray = round(255 * value / (limit - 1));
  shade.style("background", color(gray).toString());
  shade.style("color", gray < 118 ? "white" : "black");
  shade.html("Gray " + gray + " / 255");
  message.html(next >= limit
    ? "Overflow! " + next + " is " + next.toString(2) + " in binary. Keep the rightmost " + bits + " bits: " + binary + " = " + value + "."
    : bits + " bits can store whole numbers from 0 to " + (limit - 1) + ".");
}
