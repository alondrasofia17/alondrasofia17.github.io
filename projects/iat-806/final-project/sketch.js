let tiles = [];
let gameState = "start";
let targetCountry = "Mexico";
let selectedCount = 0;
let matches = 0;
let images = [];
let activeTile = null;

function preload() {
  for (let i = 1; i <= 9; i++) {
    images.push(loadImage("images/image" + i + ".jpg"));
  }
}

function setup() {
  let canvas = createCanvas(620, 780);
  canvas.parent("sketch-holder");

  textFont("Arial");

  createMosaic();
}

function createMosaic() {
  tiles = [];

  let countries = [
    "Mexico",
    "Peru",
    "Mexico",
    "Colombia",
    "Mexico",
    "Bolivia",
    "Mexico",
    "Guatemala",
    "Mexico",
  ];

  let categories = [
    "Traditional representation",
    "Cultural similarities",
    "Gastronomic stereotype",
    "Shared colonial heritage",
    "Historical representation",
    "Cultural similarities",
    "Cultural stereotype",
    "Shared architectural heritage",
    "Contemporary representation",
  ];

  let explanations = [
    "Traditional clothing and festivities are part of Mexican culture, but they do not represent its entire population.",

    "Indigenous traditions and colorful textiles exist across Latin America. Cultural expressions are not limited by national borders.",

    "Tacos are strongly associated with Mexico. However, repeatedly representing a country through its food can reinforce stereotypes.",

    "Colonial architecture is shared across many Latin American countries because of their interconnected histories.",

    "Pre-Hispanic architecture is an important part of Mexican history. Does AI tend to represent the Global South through its past?",

    "Andean clothing and traditions are shared across different countries, challenging the idea of fixed national identities.",

    "Mariachi is a Mexican cultural tradition. Its repeated appearance in AI-generated images may reinforce a limited cultural imaginary.",

    "Colorful buildings, colonial architecture and volcanic landscapes can create visual similarities between Guatemala and Mexico.",

    "Mexico also has modern urban environments. Why might contemporary representations be less recognizable than traditional stereotypes?",
  ];

  let size = 180;
  let gap = 10;

  for (let i = 0; i < 9; i++) {
    let col = i % 3;
    let row = floor(i / 3);

    let x = 30 + col * (size + gap);
    let y = 120 + row * (size + gap);

    let tile = new ImageTile(
      x,
      y,
      size,
      images[i],
      countries[i],
      categories[i],
      explanations[i],
    );

    tiles.push(tile);
  }
}

function draw() {
  background(255);

  if (gameState === "start") {
    drawStartScreen();
  } else if (gameState === "playing") {
    drawGame();
  } else if (gameState === "results") {
    drawResults();
  }
}

function drawStartScreen() {
  fill(30);
  noStroke();
  textAlign(CENTER, CENTER);

  textSize(38);
  text("Beyond the Prompt", width / 2, 150);

  textSize(20);
  text(
    "Can you recognize a culture,\nor just its stereotypes?",
    width / 2,
    230,
  );

  textSize(17);
  text(
    "You will see nine AI-generated images.\n\n" +
      "Select the images you associate\n" +
      "with the requested country.\n\n" +
      "There may be cultural similarities,\n" +
      "stereotypes, or AI hallucinations.",
    width / 2,
    390,
  );

  drawButton("START GAME", 160, 600, 300, 55);
}

function drawGame() {
  fill(30);
  noStroke();
  textAlign(CENTER, CENTER);

  textSize(15);
  text("ROUND 1", width / 2, 25);

  textSize(28);
  text("Which images represent Mexico?", width / 2, 60);

  textSize(15);
  text("Select all the images you associate with Mexico.", width / 2, 95);

  for (let tile of tiles) {
    tile.show();
  }

  selectedCount = 0;

  for (let tile of tiles) {
    if (tile.selected) {
      selectedCount++;
    }
  }

  fill(50);
  noStroke();
  textSize(16);
  text(selectedCount + " images selected", width / 2, 705);

  drawButton("SUBMIT ANSWERS", 160, 730, 300, 40);
}

function drawResults() {
  fill(30);
  noStroke();
  textAlign(CENTER, CENTER);

  textSize(28);
  text("Beyond your selection", width / 2, 40);

  textSize(16);
  text("Click on an image to explore its representation", width / 2, 80);

  for (let tile of tiles) {
    tile.show();

    fill(0, 190);
    noStroke();
    rect(tile.x, tile.y + tile.size - 40, tile.size, 40);

    fill(255);
    textSize(16);
    text(tile.country, tile.x + tile.size / 2, tile.y + tile.size - 20);
  }

  if (activeTile !== null) {
    fill(245, 242, 237);
    stroke(180);
    strokeWeight(1);
    rect(30, 220, 560, 300, 12);

    noStroke();
    fill(30);
    textAlign(CENTER, CENTER);

    textSize(26);
    text(activeTile.country, width / 2, 255);

    textSize(18);
    text(activeTile.category, width / 2, 295);

    textSize(17);
    text(activeTile.explanation, 60, 325, 500, 130);

    drawButton("CLOSE", 210, 465, 200, 35);
  }

  fill(30);
  textAlign(CENTER, CENTER);
  textSize(16);

  text("Does a country label define cultural authenticity?", width / 2, 705);

  drawButton("PLAY AGAIN", 160, 740, 300, 35);
}

function drawButton(label, x, y, w, h) {
  noStroke();

  if (insideButton(x, y, w, h)) {
    fill(60, 120, 220);
  } else {
    fill(35);
  }

  rect(x, y, w, h, 8);

  fill(255);
  textAlign(CENTER, CENTER);
  textSize(17);
  text(label, x + w / 2, y + h / 2);
}

function insideButton(x, y, w, h) {
  return mouseX >= x && mouseX <= x + w && mouseY >= y && mouseY <= y + h;
}

function mousePressed() {
  if (gameState === "start") {
    if (insideButton(160, 600, 300, 55)) {
      gameState = "playing";
    }
  } else if (gameState === "playing") {
    for (let tile of tiles) {
      if (tile.contains(mouseX, mouseY)) {
        tile.toggleSelection();
      }
    }

    if (insideButton(160, 730, 300, 40)) {
      matches = 0;

      for (let tile of tiles) {
        if (tile.selected && tile.country === targetCountry) {
          matches++;
        }
      }

      activeTile = null;
      gameState = "results";
    }
  } else if (gameState === "results") {
    if (activeTile !== null) {
      if (insideButton(210, 465, 200, 35)) {
        activeTile = null;
      }

      return;
    }

    if (insideButton(160, 740, 300, 35)) {
      activeTile = null;
      createMosaic();
      gameState = "start";
      return;
    }

    for (let tile of tiles) {
      if (tile.contains(mouseX, mouseY)) {
        activeTile = tile;
      }
    }
  }
}
