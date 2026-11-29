class ImageTile {
  constructor(x, y, size, img, country, category, explanation) {
    this.x = x;
    this.y = y;
    this.size = size;
    this.img = img;
    this.country = country;
    this.category = category;
    this.explanation = explanation;
    this.selected = false;
  }

  show() {
    push();

    // Display the image
    if (this.img) {
      image(this.img, this.x, this.y, this.size, this.size);
    } else {
      fill(220);
      noStroke();
      rect(this.x, this.y, this.size, this.size);

      fill(80);
      textAlign(CENTER, CENTER);
      textSize(16);
      text("Image placeholder", this.x + this.size / 2, this.y + this.size / 2);
    }

    // Highlight selected images
    if (this.selected) {
      noStroke();
      fill(60, 120, 220, 60);
      rect(this.x, this.y, this.size, this.size);

      noFill();
      stroke(60, 120, 220);
      strokeWeight(5);
      rect(this.x, this.y, this.size, this.size);

      // Selection indicator
      noStroke();
      fill(60, 120, 220);
      circle(this.x + 22, this.y + 22, 30);

      fill(255);
      textAlign(CENTER, CENTER);
      textSize(20);
      text("✓", this.x + 22, this.y + 22);
    }

    pop();
  }

  contains(px, py) {
    return (
      px >= this.x &&
      px <= this.x + this.size &&
      py >= this.y &&
      py <= this.y + this.size
    );
  }

  toggleSelection() {
    this.selected = !this.selected;
  }
}
