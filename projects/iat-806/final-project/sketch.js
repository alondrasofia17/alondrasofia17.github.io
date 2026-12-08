let tiles = [];
let gameState = "start";
let targetCountry = "Mexico";
let selectedCount = 0;
let images = [];
let reflectionIndex = 0;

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

    "Mariachi is a Mexican cultural tradition. Repeatedly using it to represent Mexico may reinforce a limited cultural imaginary.",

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
  } else if (gameState === "reflection") {
    drawReflection();
  } else if (gameState === "final") {
    drawFinalScreen();
  }
}

// Welcome screen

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
      "Explore cultural similarities, stereotypes,\n" +
      "and possible AI hallucinations.",
    width / 2,
    390,
  );

  drawButton("START GAME", 160, 600, 300, 55);
}

// Mosaic game

function drawGame() {
  fill(30);
  noStroke();
  textAlign(CENTER, CENTER);

  textSize(15);
  text("ROUND 1", width / 2, 25);

  textSize(26);
  text(
    "Which images do you associate with " + targetCountry + "?",
    width / 2,
    60,
  );

  textSize(15);
  text("Select as many images as you like.", width / 2, 95);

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

// Reveal intended countries

function drawResults() {
  fill(30);
  noStroke();
  textAlign(CENTER, CENTER);

  textSize(28);
  text("Beyond your selection", width / 2, 35);

  textSize(16);
  text("Intended country of representation", width / 2, 70);

  textSize(13);
  text("Blue borders indicate your selections.", width / 2, 95);

  for (let tile of tiles) {
    tile.show();

    fill(0, 190);
    noStroke();

    rect(tile.x, tile.y + tile.size - 40, tile.size, 40);

    fill(255);
    textSize(16);

    text(tile.country, tile.x + tile.size / 2, tile.y + tile.size - 20);
  }

  fill(30);
  textSize(15);

  text(
    "A country label does not define cultural authenticity.",
    width / 2,
    705,
  );

  drawButton("EXPLORE THE IMAGES", 160, 730, 300, 40);
}

// Guided cultural reflections

function drawReflection() {
  let tile = tiles[reflectionIndex];

  fill(30);
  noStroke();
  textAlign(CENTER, CENTER);

  textSize(28);
  text("Beyond your selection", width / 2, 35);

  textSize(15);
  text("Image " + (reflectionIndex + 1) + " of " + tiles.length, width / 2, 75);

  // Progress bar

  fill(225);
  rect(60, 100, 500, 6, 3);

  fill(60, 120, 220);
  rect(60, 100, (500 * (reflectionIndex + 1)) / tiles.length, 6, 3);

  // Display current image

  image(tile.img, 160, 130, 300, 300);

  // Show the player's selection

  if (tile.selected) {
    fill(60, 120, 220);
    textSize(16);
    text("You associated this image with Mexico.", width / 2, 455);
  } else {
    fill(100);
    textSize(16);
    text("You did not select this image.", width / 2, 455);
  }

  fill(100);
  textSize(13);
  text("Intended country of representation", width / 2, 490);

  fill(30);
  textSize(28);
  text(tile.country, width / 2, 520);

  textSize(18);
  text(tile.category, width / 2, 555);

  // Cultural explanation

  fill(245, 242, 237);
  noStroke();
  rect(40, 580, 540, 115, 12);

  fill(30);
  textSize(17);

  text(tile.explanation, 60, 590, 500, 95);

  // Navigation buttons

  if (reflectionIndex > 0) {
    drawButton("PREVIOUS", 40, 720, 170, 45);
  }

  if (reflectionIndex < tiles.length - 1) {
    drawButton("NEXT IMAGE", 230, 720, 350, 45);
  } else {
    drawButton("FINAL REFLECTION", 230, 720, 350, 45);
  }
}

// Final reflection

function drawFinalScreen() {
  fill(30);
  noStroke();
  textAlign(CENTER, CENTER);

  textSize(32);
  text("Beyond the Prompt", width / 2, 65);

  textSize(26);
  text("What shaped your choices?", width / 2, 125);

  fill(245, 242, 237);
  rect(40, 175, 540, 440, 15);

  fill(30);
  textSize(19);

  text(
    "Did you recognize a culture, or the stereotypes you have been exposed to?",
    65,
    195,
    490,
    85,
  );

  textSize(17);

  text(
    "Our cultural imaginaries are shaped by personal experiences, education, media and social contexts.",
    65,
    285,
    490,
    85,
  );

  text(
    "AI-generated images may reproduce stereotypes, overlook cultural diversity or introduce inaccurate cultural elements.",
    65,
    375,
    490,
    95,
  );

  text(
    "Cultural similarities remind us that identities and traditions cannot always be separated by national borders.",
    65,
    480,
    490,
    100,
  );

  fill(100);
  textSize(14);

  text(
    "This game is an invitation to reflect,\nnot a measurement of individual bias.",
    width / 2,
    660,
  );

  drawButton("PLAY AGAIN", 160, 720, 300, 45);
}

// Button design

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

// Game interactions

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
      reflectionIndex = 0;
      gameState = "results";
    }
  } else if (gameState === "results") {
    if (insideButton(160, 730, 300, 40)) {
      reflectionIndex = 0;
      gameState = "reflection";
    }
  } else if (gameState === "reflection") {
    if (reflectionIndex > 0 && insideButton(40, 720, 170, 45)) {
      reflectionIndex--;
      return;
    }

    if (insideButton(230, 720, 350, 45)) {
      if (reflectionIndex < tiles.length - 1) {
        reflectionIndex++;
      } else {
        gameState = "final";
      }
    }
  } else if (gameState === "final") {
    if (insideButton(160, 720, 300, 45)) {
      reflectionIndex = 0;
      selectedCount = 0;
      createMosaic();
      gameState = "start";
    }
  }
}
