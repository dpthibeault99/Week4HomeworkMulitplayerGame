    // -----------------------------------------------
// Get the canvas and drawing context 
let canvas = document.getElementById("gameCanvas");
let pencil = canvas.getContext("2d");

//grab images
let background = document.getElementById("background");
let zombieBack = document.getElementById("zombie_back");
let zombieFront = document.getElementById("zombie_front");
let zombieRight = document.getElementById("zombie_right");
let zombieLeft = document.getElementById("zombie_left");
let itemSprite = document.getElementById("coin");

// NEW: add your bush sprite images
let bushBack = document.getElementById("bush_back");
let bushFront = document.getElementById("bush_front");
let bushLeft = document.getElementById("bush_left");
let bushRight = document.getElementById("bush_right");

// -----------------------------------------------
// Character object: zombie
let zombie = {
  x: 50,
  y: 50,
  width: 100,
  height: 100,
  speed: 5,
  upKey: "w",
  downKey: "s",
  leftKey: "a",
  rightKey: "d",
  sprite: zombieFront,

  // Draw the zombie
  draw: function() {
    pencil.drawImage(this.sprite, this.x, this.y, this.width, this.height);
  },

  // Move zombie based on pressed keys
  move: function(keysPressed) {
    if (keysPressed[this.upKey]) {
      this.y -= this.speed;
      this.sprite = zombieBack;
    }
    if (keysPressed[this.downKey]) {
      this.y += this.speed;
      this.sprite = zombieFront;
    }
    if (keysPressed[this.leftKey]) {
      this.x -= this.speed;
      this.sprite = zombieLeft;
    }
    if (keysPressed[this.rightKey]) {
      this.x += this.speed;
      this.sprite = zombieRight;
    }

    // Keep zombie inside the canvas
    this.x = Math.max(0, Math.min(canvas.width - this.width, this.x));
    this.y = Math.max(0, Math.min(canvas.height - this.height, this.y));
  }
};

// -----------------------------------------------
// NEW CHARACTER: bush
let bush = {
  x: 600,
  y: 300,
  width: 100,
  height: 100,
  speed: 5,
  upKey: "ArrowUp",
  downKey: "ArrowDown",
  leftKey: "ArrowLeft",
  rightKey: "ArrowRight",
  sprite: bushFront,

  // Draw the bush
  draw: function() {
    pencil.drawImage(this.sprite, this.x, this.y, this.width, this.height);
  },

  // Move bush based on pressed keys
  move: function(keysPressed) {
    if (keysPressed[this.upKey]) {
      this.y -= this.speed;
      this.sprite = bushBack;
    }
    if (keysPressed[this.downKey]) {
      this.y += this.speed;
      this.sprite = bushFront;
    }
    if (keysPressed[this.leftKey]) {
      this.x -= this.speed;
      this.sprite = bushLeft;
    }
    if (keysPressed[this.rightKey]) {
      this.x += this.speed;
      this.sprite = bushRight;
    }

    // Keep bush inside canvas
    this.x = Math.max(0, Math.min(canvas.width - this.width, this.x));
    this.y = Math.max(0, Math.min(canvas.height - this.height, this.y));
  }
};

// -----------------------------------------------
// Item object
let item = {
  x: Math.random() * (canvas.width - 50),
  y: Math.random() * (canvas.height - 50),
  width: 50,
  height: 50,

  // Draw the item
  draw: function() {
    pencil.drawImage(itemSprite, this.x, this.y, this.width, this.height);
  },

  // Move to a random new location
  randomize: function() {
    this.x = Math.random() * (canvas.width - this.width);
    this.y = Math.random() * (canvas.height - this.height);
  }
};

// -----------------------------------------------
// Track pressed keys
let keysPressed = {};
window.addEventListener("keydown", function(e) {
  keysPressed[e.key] = true;
});
window.addEventListener("keyup", function(e) {
  keysPressed[e.key] = false;
});

// -----------------------------------------------
// Utility function to check distance
function getDistance(a, b) {
  let dx = (a.x + a.width / 2) - (b.x + b.width / 2);
  let dy = (a.y + a.height / 2) - (b.y + b.height / 2);
  return Math.sqrt(dx * dx + dy * dy);
}

// -----------------------------------------------
// Game loop
function gameLoop() {
  // Clear canvas and redraw background
  pencil.clearRect(0, 0, canvas.width, canvas.height);
  pencil.drawImage(background, 0, 0, canvas.width, canvas.height);

  // Move and draw both characters
  zombie.move(keysPressed);
  bush.move(keysPressed);

  zombie.draw();
  bush.draw();

  // Draw the item
  item.draw();

  // Check if either character collects the item
  if (getDistance(zombie, item) < 50 || getDistance(bush, item) < 50) {
    item.randomize(); // move to new random spot
  }
}

// Run game loop every 50ms
setInterval(gameLoop, 50);
