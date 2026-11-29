let crystalColor = "#a78bfa";
let stars = [];

function setup() {
  let canvas = createCanvas(500, 320);
  canvas.parent("sketch-holder");

  for (let i = 0; i < 60; i++) {
    stars.push({
      x: random(width),
      y: random(height),
      size: random(1, 4),
    });
  }
}

function draw() {
  clear();

  // Animated stars
  noStroke();

  for (let star of stars) {
    let brightness = map(sin(frameCount * 0.03 + star.x), -1, 1, 60, 255);

    fill(255, 230, 190, brightness);
    circle(star.x, star.y, star.size);
  }

  // Crystal ball glow
  let glow = color(crystalColor);

  for (let i = 300; i > 180; i -= 10) {
    glow.setAlpha(12);
    fill(glow);
    circle(width / 2, 140, i);
  }

  // Golden base
  fill("#a67c45");
  ellipse(width / 2, 255, 150, 35);

  fill("#e8c98b");
  rect(width / 2 - 50, 220, 100, 35, 10);

  // Crystal ball
  fill(crystalColor);
  circle(width / 2, 140, 200);

  // Animated light inside the ball
  fill(255, 255, 255, 35);

  let pulse = 100 + sin(frameCount * 0.04) * 20;

  circle(width / 2, 140, pulse);

  // Reflection
  fill(255, 255, 255, 100);
  ellipse(width / 2 - 40, 90, 45, 22);
}

// Our own prompt
const promptInstructions = `
You are a mystical and playful fortune teller.
Create an imaginative, positive fortune for entertainment.
Keep the fortune under 40 words.
Choose a lucky color from this list:
pink, purple, blue, green, gold, orange, red, white.

Return exactly two lines:
The first line is the fortune.
The second line is only the lucky color.
Do not add labels or extra formatting.
`;

const luckyColors = {
  pink: "#ff99cc",
  purple: "#a78bfa",
  blue: "#60a5fa",
  green: "#6ee7b7",
  gold: "#fbbf24",
  orange: "#fb923c",
  red: "#f87171",
  white: "#f5f5ff",
};

document.getElementById("prompt-description").textContent = promptInstructions;

document.getElementById("send").onclick = async function () {
  let question = document.getElementById("question").value.trim();
  let output = document.getElementById("output");
  let luckyColor = document.getElementById("lucky-color");
  let button = document.getElementById("send");

  if (!question) {
    output.textContent = "Ask the universe a question first.";
    return;
  }

  button.disabled = true;
  output.textContent = "The universe is listening...";
  luckyColor.textContent = "";

  let prompt = promptInstructions + "\nThe user's question is: " + question;

  try {
    let answer = await chat(prompt);

    let lines = answer
      .trim()
      .split("\n")
      .filter((line) => line.trim() !== "");

    let selectedColor = lines[lines.length - 1].trim().toLowerCase();

    // Check the model's answer before using it
    if (lines.length >= 2 && Object.hasOwn(luckyColors, selectedColor)) {
      crystalColor = luckyColors[selectedColor];

      output.textContent = lines.slice(0, -1).join(" ");

      luckyColor.textContent = "Your lucky color is " + selectedColor + ".";
    } else {
      output.textContent = "The universe sent an unclear message. Try again.";
    }
  } catch (error) {
    output.textContent = "The universe is temporarily unavailable. Try again.";

    console.error(error);
  }

  button.disabled = false;
};
