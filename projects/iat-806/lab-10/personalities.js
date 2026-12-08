// IAT 806 · Lab 10

class Personality {
  constructor(color, fleeSpeed) {
    this.color = color;
    this.fleeSpeed = fleeSpeed;
  }

  chase(creature, target) {}

  flee(creature, target) {
    let angle = atan2(creature.y - target.y, creature.x - target.x);
    creature.x += cos(angle) * this.fleeSpeed;
    creature.y += sin(angle) * this.fleeSpeed;
  }
}

class Brave extends Personality {
  constructor() {
    super([255, 200, 0], 2);
  }

  chase(creature, target) {
    creature.x = lerp(creature.x, target.x, 0.05);
    creature.y = lerp(creature.y, target.y, 0.05);
  }
}

class Timid extends Personality {
  constructor() {
    super([140, 190, 255], 5);
  }

  chase(creature, target) {
    creature.x = lerp(creature.x, target.x, 0.015);
    creature.y = lerp(creature.y, target.y, 0.015);
  }
}

// Idea 3: Personality.
// I added a pink creature that circles around the mouse
// instead of chasing it directly.

class Orbiter extends Personality {
  constructor() {
    super([255, 150, 200], 3);
  }

  chase(creature, target) {
    let angle = atan2(creature.y - target.y, creature.x - target.x);

    angle += 0.05;

    creature.x = target.x + cos(angle) * 60;
    creature.y = target.y + sin(angle) * 60;
  }
}

// Idea 3: I added Orbiter to the list of personalities.

function randomPersonality() {
  return random([new Brave(), new Timid(), new Orbiter()]);
}
