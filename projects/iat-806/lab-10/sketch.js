// IAT 806 · Lab 10

// Idea 1: State.
// I added a sleeping state so creatures can fall asleep.

const STATES = {
  wandering: "wandering",
  chasing: "chasing",
  fleeing: "fleeing",
  sleeping: "sleeping",
};

let creatures = [];
let enemy;

function setup() {
  let canvas = createCanvas(600, 400);
  canvas.parent("sketch-holder");

  enemy = new Ball();

  for (let i = 0; i < 20; i++) {
    creatures.push(
      new Creature(random(width), random(height), randomPersonality()),
    );
  }
}

function draw() {
  background(240);

  let target = { x: mouseX, y: mouseY };

  for (let c of creatures) {
    c.update(target);
    c.show(target);
  }

  // Instructions for the new behaviours.

  noStroke();
  fill(0);
  textSize(12);
  text("Move the mouse near them · Click to scare them", 10, 20);
  text("Pink creatures orbit · Purple creatures are sleeping", 10, 38);
  text("Move closer to wake them up", 10, 56);
}

function mousePressed() {
  for (let c of creatures) {
    if (dist(c.x, c.y, mouseX, mouseY) < 150) {
      c.state = STATES.fleeing;
    }
  }
}

class Creature {
  constructor(x, y, personality) {
    this.x = x;
    this.y = y;
    this.personality = personality;
    this.state = STATES.wandering;
  }

  update(target) {
    let d = dist(this.x, this.y, target.x, target.y);

    switch (this.state) {
      case STATES.wandering:
        this.wander();

        if (d < 100) {
          this.state = STATES.chasing;
        }

        // Idea 1: State.
        // Wandering creatures can randomly fall asleep.
        else if (random(1) < 0.005) {
          this.state = STATES.sleeping;
        }

        break;

      case STATES.chasing:
        this.personality.chase(this, target);

        if (d > 150) {
          this.state = STATES.wandering;
        }

        break;

      case STATES.fleeing:
        this.personality.flee(this, target);

        if (d > 200) {
          this.state = STATES.wandering;
        }

        break;

      // Idea 1: State.
      // Sleeping creatures stop moving and wake up
      // when the mouse gets close to them.

      case STATES.sleeping:
        if (d < 50) {
          this.state = STATES.wandering;
        }

        break;
    }

    // Stay on the canvas.

    this.x = constrain(this.x, 15, width - 15);
    this.y = constrain(this.y, 15, height - 15);
  }

  wander() {
    this.x += random(-2, 2);
    this.y += random(-2, 2);
  }

  show(target) {
    stroke(0);
    strokeWeight(1);

    // Idea 1: State.
    // Sleeping creatures turn purple.

    if (this.state === STATES.sleeping) {
      fill(190, 165, 230);
    } else if (this.state === STATES.fleeing) {
      fill(255, 90, 90);
    } else {
      fill(this.personality.color);
    }

    circle(this.x, this.y, 30);

    // Idea 1: State.
    // I added a closed eye and Zs to show
    // that the creature is sleeping.

    if (this.state === STATES.sleeping) {
      stroke(0);
      line(this.x - 5, this.y, this.x + 5, this.y);

      noStroke();
      fill(100, 70, 150);
      textSize(12);
      text("z", this.x + 12, this.y - 15);
      textSize(16);
      text("Z", this.x + 20, this.y - 25);

      return;
    }

    // The eye looks at the target.

    let angle = atan2(target.y - this.y, target.x - this.x);

    fill(255);
    circle(this.x + cos(angle) * 6, this.y + sin(angle) * 6, 12);

    fill(0);
    circle(this.x + cos(angle) * 8, this.y + sin(angle) * 8, 5);
  }
}

class Ball {
  constructor() {
    this.x = width / 2;
    this.y = height / 2;
  }

  move() {
    this.x += random(-5, 5);
    this.y += random(-5, 5);
    this.x = constrain(this.x, 0, width);
    this.y = constrain(this.y, 0, height);
  }

  show() {
    noStroke();
    fill("red");
    circle(this.x, this.y, 25);
  }
}
