// Packet Journey · p5.js. One tick is one simulated second.
const chunks = ["RO", "CK", "ET"];
const routers = [
  { name: "North", y: 120, delay: 4, online: true },
  { name: "South", y: 280, delay: 2, online: true }
];
let sender, receiver, packets, elapsed, paused;
let endpoints, statusLine, arrivals, pauseButton;

function setup() {
  const board = select("#journey") || createDiv();
  const mapBox = createDiv().parent(board);
  mapBox.elt.style.cssText = "position:relative;max-width:540px";
  const canvas = createCanvas(540, 400).parent(mapBox);
  canvas.elt.style.cssText = "display:block;width:100%;height:auto";
  canvas.attribute("aria-label", "Two paths between A and B. North takes four ticks and South takes two.");

  function node(label, x, y, action) {
    const button = createButton(label).parent(mapBox).class(x === 270 ? "router" : "endpoint");
    button.elt.style.cssText = "position:absolute;transform:translate(-50%,-50%);left:" +
      (100 * x / width) + "%;top:" + (100 * y / height) + "%";
    button.elt.onclick = action;
    return button;
  }

  endpoints = [node("A", 50, 200, () => choose(0)), node("B", 490, 200, () => choose(1))];
  for (const route of routers) {
    route.button = node(route.name, 270, route.y < height / 2 ? 50 : 350, () => {
      route.online = !route.online;
      send();
    });
  }
  statusLine = createDiv().parent(board).attribute("role", "status");
  arrivals = createDiv().parent(board).attribute("aria-live", "polite");
  pauseButton = createButton("Pause").parent(board);
  pauseButton.elt.onclick = () => {
    paused = !paused;
    pauseButton.html(paused ? "Resume" : "Pause");
    if (paused) noLoop();
    else loop();
  };
  createButton("Reset").parent(board).elt.onclick = resetNetwork;
  resetNetwork();
}

function resetNetwork() {
  sender = receiver = null;
  for (const route of routers) route.online = true;
  send();
}

function choose(index) {
  if (sender === null || receiver !== null || sender === index) {
    sender = index;
    receiver = null;
  } else {
    receiver = index;
  }
  send();
}

function send() {
  const paths = routers.filter(route => route.online);
  packets = [];
  elapsed = 0;
  paused = false;
  pauseButton.html("Pause");
  endpoints.forEach((button, i) => button.attribute("aria-pressed", String(i === sender)));
  for (const route of routers) {
    route.button.html(route.name + (route.online ? " · " + route.delay + " ticks" : " · off"));
    route.button.attribute("aria-pressed", String(route.online));
  }
  if (!paths.length) statusLine.html("No route. Turn a router back on.");
  else if (sender === null) statusLine.html("Choose A or B to start.");
  else if (receiver === null) statusLine.html("Choose " + (sender === 0 ? "B" : "A") + " to send.");
  else {
    statusLine.html(sender === 0 ? "Sending A → B" : "Sending B → A");
    // Alternate between available paths. Launch one packet per tick.
    for (let i = 0; i < chunks.length; i++) {
      const path = paths[i % paths.length];
      packets.push({ number: i + 1, data: chunks[i], path, start: i, end: i + path.delay });
    }
  }
  arrivals.html("Arrival order · —");
  pauseButton.elt.disabled = !packets.length;
  loop();
}

function draw() {
  background(16, 18, 46);
  for (const route of routers) {
    stroke(route.online ? "#777da6" : "#292e4e");
    strokeWeight(3);
    line(50, 200, 270, route.y);
    line(270, route.y, 490, 200);
    noStroke();
    fill(route.online ? "#74e4d3" : "#464a66");
    circle(270, route.y, 16);
  }
  if (!packets.length) return noLoop();
  if (!paused) elapsed += min(deltaTime, 100) / 1000;
  for (const p of packets) {
    if (elapsed < p.start || elapsed >= p.end) continue;
    const t = (elapsed - p.start) / p.path.delay;
    const x = lerp(50, 490, sender === 0 ? t : 1 - t);
    const y = lerp(200, p.path.y, 1 - abs(2 * t - 1));
    noStroke();
    fill("#ffcc65");
    circle(x, y, 36);
    fill("#10122e");
    textAlign(CENTER, CENTER);
    textSize(22);
    text(p.number, x, y);
  }

  const received = packets.filter(p => elapsed >= p.end).sort((a, b) => a.end - b.end);
  const order = received.map(p => p.number + " " + p.data).join(" → ");
  if (order && arrivals.elt.textContent !== "Arrival order · " + order) {
    arrivals.html("Arrival order · " + order);
  }
  if (received.length === packets.length) {
    received.sort((a, b) => a.number - b.number);
    statusLine.html("Reassembled · " + received.map(p => p.data).join(""));
    pauseButton.elt.disabled = true;
    noLoop();
  }
}
