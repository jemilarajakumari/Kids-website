// 🌟 WELCOME POPUP
window.onload = () => {
  const sound = document.getElementById("welcomeSound");
  sound?.play().catch(() => {});
};

function closeWelcome() {
  document.getElementById("welcomePopup").style.display = "none";
}

// ---------------- PAGE NAVIGATION ----------------
function showSection(id) {
  document.querySelectorAll("section").forEach((section) => {
    section.classList.remove("active");
  });
  document.getElementById(id).classList.add("active");
}

// ---------------- STORY NAVIGATION ----------------
function openStory(storyId) {
  window.location.href = "story.html?story=" + storyId;
}

function goBack() {
  window.location.href = "index.html";
}

// ---------------- LOAD STORY PAGE ----------------
document.addEventListener("DOMContentLoaded", function () {
  if (window.location.pathname.includes("story.html")) {
    loadStory();
  } else {
    // Load interactive content for new pages if they exist
    if (document.getElementById("shapesContainer")) loadShapesPage();
    if (document.getElementById("fruitsContainer")) loadFruitsPage();
    if (document.getElementById("numbersContainer")) loadNumbersPage();
    if (document.getElementById("animalsContainer")) loadAnimalsPage();
  }
});

function loadStory() {
  const params = new URLSearchParams(window.location.search);
  const story = params.get("story");

  const stories = {
    fox: {
      title: "🦊 The Kind Fox",
      text: `Once upon a time, in a green forest, there lived a fox named Finn.

Finn was not like other foxes. He was kind and loved helping everyone.

One hot day, Finn saw a thirsty crow sitting on a tree. The crow had no water to drink.

Finn ran to the river, filled a leaf with water, and brought it to the crow.

The crow drank the water and smiled happily. "Thank you, Finn! You are so kind!" said the crow.

Finn smiled and said, "Helping friends is always the right thing to do."

Later that week, a rabbit got stuck in a bush. Finn carefully pulled it out and made sure it was safe.

All the animals in the forest started trusting Finn and asking for his help when needed.

One day, Finn tripped and hurt his paw. All the animals he had helped before came to take care of him.

Finn realized that kindness always comes back to you.

From that day on, Finn continued to help everyone, and the forest was happier than ever.`,
      moral: "Kindness always comes back to you.",
    },
    elephant: {
      title: "🐘 The Brave Elephant",
      text: `In a big jungle lived an elephant named Eesha.

Eesha was very strong, but she was also very gentle.

One night, a small deer was trapped near a river. The water was rising fast.

All the animals were scared, but Eesha stepped forward bravely.

She used her strong trunk to lift the deer and carry it to safety.

"Thank you, Eesha! You are so brave!" said the little deer.

The next day, a baby tiger got stuck on a tree branch over a cliff.

Eesha carefully reached it with her trunk and guided it back to the ground safely.

Every animal, from the tiniest ant to the oldest tortoise, knew they could count on Eesha.

Eesha realized that being brave was not about being fearless, but about helping others even when scared.

From that day on, she became the hero of the jungle, and all the animals felt safe.`,
      moral: "True bravery is helping those in need.",
    },
    bird: {
      title: "🐦 The Singing Bird",
      text: `In a colorful garden lived a little bird named Lila.

Lila loved singing, but her voice was not very good at first.

Other birds laughed, "You will never sing well, Lila!"

But Lila did not give up. She practiced every day under the sun and the moon.

She tried different tunes, sang slowly, sang quickly, and even copied the sounds of the wind and river.

Slowly, her voice became sweet and beautiful.

One day, the wise old owl came to listen. "Lila, your hard work has paid off! You sing beautifully now!"

Lila was proud but kept practicing, wanting to get even better.

Soon, all the birds in the garden joined her for morning songs, making the garden the happiest place.

Lila realized that patience and persistence were the keys to success.

From that day on, every time she sang, all the animals paused to listen in awe.`,
      moral: "Practice and patience make you better.",
    },
  };

  if (!stories[story]) {
    document.getElementById("storyTitle").innerText = "Story not found 😢";
    return;
  }

  document.getElementById("storyTitle").innerText = stories[story].title;
  document.getElementById("storyText").innerText = stories[story].text;
  document.getElementById("storyMoral").innerText = stories[story].moral;
}

// ---------------- LEARNING ----------------
const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
// const emojis = ["😀", "🐶", "🌸", "⭐", "🍎", "🦋"];
const colors = [
  { name: "Red", code: "#FF4C4C" },
  { name: "Blue", code: "#4C6EFF" },
  { name: "Green", code: "#4CFF4C" },
  { name: "Yellow", code: "#FFF44C" },
  { name: "Orange", code: "#FFA64C" },
  { name: "Purple", code: "#B14CFF" },
];
// const fruits = [
//   { name: "Apple", img: "images/apple.webp" },
//   { name: "Banana", img: "images/banana.jpg" },
//   { name: "Strawberry", img: "images/strawberry.jpg" },
// ];
const vegetables = [
  { name: "Carrot", img: "images/carrot.png" },
  { name: "Broccoli", img: "images/broccoli.jpg" },
  { name: "Tomato", img: "images/tomato.png" },
];

function learnLetter() {
  const box = document.getElementById("learnBox");
  box.innerText = letters[Math.floor(Math.random() * letters.length)];
  box.style.background = "#ffffff";
}

function learnNumber() {
  const box = document.getElementById("learnBox");
  box.innerText = Math.floor(Math.random() * 20) + 1;
  box.style.background = "#ffffff";
}

function learnEmoji() {
  const box = document.getElementById("learnBox");
  box.innerText = emojis[Math.floor(Math.random() * emojis.length)];
  box.style.background = "#ffffff";
}

function learnColor() {
  const color = colors[Math.floor(Math.random() * colors.length)];
  const box = document.getElementById("learnBox");
  box.innerText = color.name;
  box.style.background = color.code;
}

function learnFruit() {
  const fruit = fruits[Math.floor(Math.random() * fruits.length)];
  const box = document.getElementById("learnBox");
  box.innerHTML = `<img src="${fruit.img}" alt="${fruit.name}" style="height:80px"><br>${fruit.name}`;
  box.style.background = "#ffffff";
}

function learnVeg() {
  const veg = vegetables[Math.floor(Math.random() * vegetables.length)];
  const box = document.getElementById("learnBox");
  box.innerHTML = `<img src="${veg.img}" alt="${veg.name}" style="height:80px"><br>${veg.name}`;
  box.style.background = "#ffffff";
}

// ---------------- COLORS ----------------
const shapeColors = [
  { color: "Red", code: "#FF4C4C" },
  { color: "Blue", code: "#4C6EFF" },
  { color: "Green", code: "#4CFF4C" },
  { color: "Yellow", code: "#FFF44C" },
  { color: "Purple", code: "#B14CFF" },
  { color: "Brown", code: "#A52A2A" },
  { color: "Pink", code: "#FFC0CB" },
  { color: "Orange", code: "#FFA500" },
  { color: "Black", code: "#000000" },
  { color: "Light Green", code: "#90EE90" },
  { color: "Dark Blue", code: "#00008B" },
  { color: "Lavender", code: "#E6E6FA" },
  { color: "Peach", code: "#FFDAB9" },
  { color: "Mint", code: "#98FF98" },
  { color: "Golden", code: "#FFD700" },
  { color: "Grey", code: "#BEBEBE" },
  { color: "Maroon", code: "#800000" },

  // 🍭 Super kid-friendly names
  { color: "Lime", code: "#32CD32" },
  { color: "Aqua", code: "#00FFFF" },
  { color: "Coral", code: "#FF7F50" },
  { color: "Chocolate", code: "#D2691E" },
  { color: "Bubblegum", code: "#FF69B4" },
  { color: "Ocean Blue", code: "#1E90FF" },
  { color: "Sunshine", code: "#FFE135" },
  { color: "Grape", code: "#6F2DA8" },
  { color: "Apple Green", code: "#8DB600" },
];

function loadShapesPage() {
  const container = document.getElementById("shapesContainer");
  if (!container) return;
  container.innerHTML = "";
  shapeColors.forEach((item) => {
    const shape = document.createElement("div");
    shape.className = "shape";
    shape.style.background = item.code;
    shape.innerText = item.color;
    shape.onclick = () => alert(`This color is ${item.color}!`);
    container.appendChild(shape);
  });
}

// ---------------- FRUITS ----------------
const fruits = [
  { name: "Apple", img: "images/apple.webp" },
  { name: "Banana", img: "images/banana.jpg" },
  { name: "Orange", img: "images/orange.jpg" },
  { name: "Mango", img: "images/mango.jpg" },
  { name: "Grapes", img: "images/grapes.jpg" },
  { name: "Strawberry", img: "images/strawberry.jpg" },
  { name: "Pineapple", img: "images/pineapple.jpg" },
  { name: "Watermelon", img: "images/watermelon.jpg" },
  { name: "Papaya", img: "images/papaya.jpg" },
  { name: "Guava", img: "images/guava.jpg" },
  { name: "Kiwi", img: "images/kiwi.jpg" },
  { name: "Cherry", img: "images/cherry.jpg" },
  { name: "Jackfruit", img: "images/jackfruit.jpg" },
  { name: "Sapota", img: "images/sapota.jpg" },
  { name: "Pomegranate", img: "images/pomegranat.jpg" },
  { name: "Custard Apple", img: "images/custardapple.jpg" },
];

function loadFruitsPage() {
  const container = document.getElementById("fruitsContainer");
  if (!container) return;
  container.innerHTML = "";

  fruits.forEach((fruit) => {
    const div = document.createElement("div");
    div.className = "fruitVegItem";
    div.innerHTML = `
      <img src="${fruit.img}" alt="${fruit.name}" style="height:80px"><br>
      ${fruit.name}
    `;
    div.onclick = () => alert(`This is a ${fruit.name}!`);
    container.appendChild(div);
  });
}

// ---------------- NUMBERS ----------------
function loadNumbersPage() {
  const container = document.getElementById("numbersContainer");
  if (!container) return;
  container.innerHTML = "";
  for (let i = 1; i <= 100; i++) {
    const numDiv = document.createElement("div");
    numDiv.className = "numberItem";
    numDiv.innerText = i;
    numDiv.onclick = () => alert(`This number is ${i}`);
    container.appendChild(numDiv);
  }
}

// ---------------- ANIMAL SOUNDS PAGE ----------------
const animals = [
  { name: "Cow", sound: "Moo", emoji: "🐮" },
  { name: "Dog", sound: "Woof", emoji: "🐶" },
  { name: "Cat", sound: "Meow", emoji: "🐱" },
];

function loadAnimalsPage() {
  const container = document.getElementById("animalsContainer");
  if (!container) return;
  container.innerHTML = "";
  animals.forEach((animal) => {
    const div = document.createElement("div");
    div.className = "animalItem";
    div.innerText = `${animal.emoji} ${animal.name}`;
    div.onclick = () => alert(`${animal.name} says "${animal.sound}"!`);
    container.appendChild(div);
  });
}

// ---------------- MINI GAMES PAGE ----------------
function loadMiniGamesPage() {
  const container = document.getElementById("gamesContainer");
  if (!container) return;
  container.innerHTML = `<p>🎯 Mini Games Coming Soon!</p>`;
}

// ---------------- ALPHABET CARDS ----------------
const alphabet = [
  { letter: "A", name: "Apple", img: "images/apple.webp" },
  { letter: "B", name: "Ball", img: "images/ball.jpg" },
  { letter: "C", name: "Cat", img: "images/cat.jpg" },
  { letter: "D", name: "Dog", img: "images/dog.jpg" },
  { letter: "E", name: "Elephant", img: "images/elephant.png" },
  { letter: "F", name: "Fish", img: "images/fish.png" },
  { letter: "G", name: "Grapes", img: "images/grapes.jpg" },
  { letter: "H", name: "Hat", img: "images/hat.jpg" },
  { letter: "I", name: "Ice cream", img: "images/icecream.png" },
  { letter: "J", name: "Juice", img: "images/jug.jpg" },
  { letter: "K", name: "Kite", img: "images/kite.png" },
  { letter: "L", name: "Lion", img: "images/lion.png" },
  { letter: "M", name: "Mango", img: "images/mango.jpg" },
  { letter: "N", name: "Nest", img: "images/nest.jpg" },
  { letter: "O", name: "Orange", img: "images/orange.jpg" },
  { letter: "P", name: "Parrot", img: "images/parrot.png" },
  { letter: "Q", name: "Queen", img: "images/queen.jpg" },
  { letter: "R", name: "Rabbit", img: "images/rabbit.png" },
  { letter: "S", name: "Sun", img: "images/sun.jpg" },
  { letter: "T", name: "Tiger", img: "images/tiger.jpg" },
  { letter: "U", name: "Umbrella", img: "images/umbrella.jpg" },
  { letter: "V", name: "Van", img: "images/van.webp" },
  { letter: "W", name: "Whale", img: "images/whale.jpg" },
  { letter: "X", name: "Xylophone", img: "images/xylophone.png" },
  { letter: "Y", name: "YoYo", img: "images/yoyo.jpg" },
  { letter: "Z", name: "Zebra", img: "images/zebra.jpg" },
];

function loadAlphabet() {
  const container = document.getElementById("alphabetContainer");
  container.innerHTML = ""; // clear previous

  alphabet.forEach((item) => {
    const card = document.createElement("div");
    card.className = "alphabet-card";
    card.innerHTML = `
      <img src="${item.img}" alt="${item.name}" style="height:80px; margin-bottom:10px;">
      <h3>${item.letter} - ${item.name}</h3>
    `;
    container.appendChild(card);
  });
}

// Call this function when user clicks Alphabet section
function showAlphabet() {
  showSection("alphabet");
  loadAlphabet();
}

// Birds Cards

const birds = [
  { name: "Parrot", img: "images/parrot.png" },
  { name: "Crow", img: "images/crow.jpg" },
  { name: "Peacock", img: "images/peacock.jpg" },
  { name: "Sparrow", img: "images/sparrow.jpg" },

  { name: "Eagle", img: "images/eagle.jpg" },
  { name: "Owl", img: "images/owl.jpg" },
  { name: "Pigeon", img: "images/pigeon.jpg" },
  { name: "Duck", img: "images/duck.jpg" },

  { name: "Hen", img: "images/hen.jpg" },
  { name: "Rooster", img: "images/rooster.jpg" },
  { name: "Swan", img: "images/swan.jpg" },
  { name: "Pelican", img: "images/pelican.jpg" },

  { name: "Kingfisher", img: "images/kingfisher.jpg" },
  { name: "Woodpecker", img: "images/woodpecker.jpg" },
  { name: "Penguin", img: "images/penguin.jpg" },
  { name: "Ostrich", img: "images/ostrich.jpg" },
];

function loadBirds() {
  const container = document.getElementById("birdsContainer");
  container.innerHTML = "";

  birds.forEach((bird) => {
    const card = document.createElement("div");
    card.className = "alphabet-card";
    card.innerHTML = `
      <img src="${bird.img}" style="height:80px">
      <h3>${bird.name}</h3>
    `;
    container.appendChild(card);
  });
}

function showBirds() {
  showSection("birds");
  loadBirds();
}

// Vegetables cards

const vegetablesPic = [
  { name: "Carrot", img: "images/carrot.png" },
  { name: "Potato", img: "images/potato.jpg" },
  { name: "Tomato", img: "images/tomato.png" },
  { name: "Broccoli", img: "images/broccoli.jpg" },

  { name: "Onion", img: "images/onion.jpg" },
  { name: "Cabbage", img: "images/cabbage.jpg" },
  { name: "Cauliflower", img: "images/cauliflower.jpg" },
  { name: "Spinach", img: "images/spinach.jpg" },

  { name: "Brinjal", img: "images/brinjal.jpg" },
  { name: "Pumpkin", img: "images/pumpkin.jpg" },
  { name: "Cucumber", img: "images/cucumber.jpg" },
  { name: "Lady Finger", img: "images/ladyfinger.jpg" },

  { name: "Beetroot", img: "images/beetroot.jpg" },
  { name: "Green Peas", img: "images/green peas.jpg" },
  { name: "Capsicum", img: "images/capsicum.jpg" },
  { name: "Sweet Corn", img: "images/corn.jpg" },
];

function loadVegetablesPics() {
  const container = document.getElementById("vegetablesContainer");
  container.innerHTML = "";

  vegetablesPic.forEach((veg) => {
    const card = document.createElement("div");
    card.className = "alphabet-card";
    card.innerHTML = `
      <img src="${veg.img}" style="height:80px">
      <h3>${veg.name}</h3>
    `;
    container.appendChild(card);
  });
}

function showVegetables() {
  showSection("vegetables");
  loadVegetablesPics();
}

// Animals Cards

const animalsPic = [
  { name: "Dog", img: "images/dog.jpg" },
  { name: "Cat", img: "images/cat.jpg" },
  { name: "Cow", img: "images/cow.jpg" },
  { name: "Lion", img: "images/lion.png" },

  { name: "Tiger", img: "images/tiger.jpg" },
  { name: "Elephant", img: "images/elephant.png" },
  { name: "Horse", img: "images/horse.jpg" },
  { name: "Monkey", img: "images/monkey.jpg" },

  { name: "Goat", img: "images/goat.jpg" },
  { name: "Sheep", img: "images/sheep.jpg" },
  { name: "Pig", img: "images/pig.jpg" },
  { name: "Rabbit", img: "images/rabbit.png" },

  { name: "Deer", img: "images/deer.jpg" },
  { name: "Bear", img: "images/bear.jpg" },
  { name: "Camel", img: "images/camel.jpg" },
  { name: "Giraffe", img: "images/giraffe.jpg" },
];

function loadAnimalsPics() {
  const container = document.getElementById("animalsPicContainer");
  container.innerHTML = "";

  animalsPic.forEach((animal) => {
    const card = document.createElement("div");
    card.className = "alphabet-card";
    card.innerHTML = `
      <img src="${animal.img}" style="height:80px">
      <h3>${animal.name}</h3>
    `;
    container.appendChild(card);
  });
}

function showAnimals() {
  showSection("animals");
  loadAnimalsPics();
}

// Shapes Cards

const shapesPic = [
  { name: "Circle", img: "images/circle.jpg" },
  { name: "Square", img: "images/square.jpg" },
  { name: "Triangle", img: "images/triangle.jpg" },
  { name: "Rectangle", img: "images/rectangle.jpg" },

  { name: "Oval", img: "images/oval.jpg" },
  { name: "Star", img: "images/star.jpg" },
  { name: "Heart", img: "images/heart.jpg" },
  { name: "Diamond", img: "images/diamond.jpg" },

  { name: "Pentagon", img: "images/pentagon.jpg" },
  { name: "Hexagon", img: "images/hexagon.jpg" },
  { name: "Octagon", img: "images/octagon.jpg" },
  { name: "Arrow", img: "images/arrow.jpg" },

  { name: "Crescent", img: "images/crescent.jpg" },
  { name: "Cross", img: "images/cross.jpg" },
  { name: "Cloud", img: "images/cloud.jpg" },
  { name: "Flower", img: "images/flower.jpg" },
];

function loadShapesPics() {
  const container = document.getElementById("shapesPicContainer");
  container.innerHTML = "";

  shapesPic.forEach((shape) => {
    const card = document.createElement("div");
    card.className = "alphabet-card";
    card.innerHTML = `
      <img src="${shape.img}" style="height:80px">
      <h3>${shape.name}</h3>
    `;
    container.appendChild(card);
  });
}

function showShapes() {
  showSection("shapes");
  loadShapesPics();
}

// Months Cards

const months = [
  { name: "January", img: "images/January.jpg", color: "#ff8a2a" },
  { name: "February", img: "images/february.jpg", color: "#b0bec5" },
  { name: "March", img: "images/sun.png", color: "#63c7a8" },
  { name: "April", img: "images/april.png", color: "#f48b8b" },
  { name: "May", img: "images/may.png", color: "#ffd54f" },
  { name: "June", img: "images/june.png", color: "#b3e5fc" },
  { name: "July", img: "images/july.png", color: "#ffca28" },
  { name: "August", img: "images/august.png", color: "#ff9800" },
  { name: "September", img: "images/september.png", color: "#bbdefb" },
  { name: "October", img: "images/april.png", color: "#cfd8dc" },
  { name: "November", img: "images/october.png", color: "#ff9800" },
  { name: "December", img: "images/may.png", color: "#ffd54f" },
];

const monthsContainer = document.getElementById("monthsContainer");
monthsContainer.innerHTML = "";

months.forEach((month) => {
  const box = document.createElement("div");
  box.className = "month-box";
  box.style.background = month.color;

  box.innerHTML = `
    <span>${month.name}</span>
    <img src="${month.img}">
  `;

  monthsContainer.appendChild(box);
});

// Weeks Cards

const weeks = [
  { name: "Monday", img: "images/monday.png", color: "#b0bec5" },
  { name: "Tuesday", img: "images/tuesday.png", color: "#bbdefb" },
  { name: "Wednesday", img: "images/wednesday.png", color: "#66cdaa" },
  { name: "Thursday", img: "images/thursday.png", color: "#f48fb1" },
  { name: "Friday", img: "images/friday.png", color: "#ff9800" },
  { name: "Saturday", img: "images/saturday.png", color: "#ffd54f" },
  { name: "Sunday", img: "images/sunday.png", color: "#9ccc65" },
];

const weeksContainer = document.getElementById("weeksContainer");
weeksContainer.innerHTML = "";

weeks.forEach((day) => {
  const box = document.createElement("div");
  box.className = "month-box";
  box.style.background = day.color;

  box.innerHTML = `
    <span>${day.name}</span>
    <img src="${day.img}">
  `;

  weeksContainer.appendChild(box);
});
