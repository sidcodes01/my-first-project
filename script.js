// script.js - External JavaScript file

console.log("🎯 JavaScript loaded successfully!");

function showWelcome() {
  const output = document.getElementById("output");
  const userName = "Developer";
  const time = new Date().toLocaleTimeString();

  output.innerHTML = `
        <div class="code-display">
            <span class="success">✅ Welcome message generated!</span><br><br>
            <span class="highlight">Hello, ${userName}! 👋</span><br>
            Current time: ${time}<br><br>
            <em>This message was created with JavaScript!</em>
        </div>
    `;

  console.log(`Welcome message displayed at ${time}`);
}

function doMath() {
  const num1 = Math.floor(Math.random() * 100) + 1;
  const num2 = Math.floor(Math.random() * 100) + 1;
  const operations = [
    { op: "+", result: num1 + num2 },
    { op: "-", result: num1 - num2 },
    { op: "*", result: num1 * num2 },
    { op: "/", result: (num1 / num2).toFixed(2) },
  ];

  const output = document.getElementById("output");
  let mathHTML = `
        <div class="code-display">
            <span class="success">🧮 Math Operations:</span><br><br>
            Numbers: <span class="highlight">${num1}</span> and <span class="highlight">${num2}</span><br><br>
    `;

  operations.forEach((operation) => {
    mathHTML += `${num1} ${operation.op} ${num2} = <span class="highlight">${operation.result}</span><br>`;
  });

  mathHTML += `</div>`;
  output.innerHTML = mathHTML;

  console.log(`Math operations performed with ${num1} and ${num2}`);
}

function changeTheme() {
  const themes = [
    { bg: "linear-gradient(135deg, #ff6b6b, #ee5a52)", name: "Red Coral" },
    { bg: "linear-gradient(135deg, #4ecdc4, #44a08d)", name: "Green Blue" },
    { bg: "linear-gradient(135deg, #ffeaa7, #fab1a0)", name: "Sunset" },
    { bg: "linear-gradient(135deg, #a29bfe, #6c5ce7)", name: "Purple" },
  ];

  const randomTheme = themes[Math.floor(Math.random() * themes.length)];
  document.body.style.background = randomTheme.bg;

  const output = document.getElementById("output");
  output.innerHTML = `
        <div class="code-display">
            <span class="success">🎨 Theme Changed!</span><br><br>
            New theme: <span class="highlight">${randomTheme.name}</span><br>
            Background: ${randomTheme.bg}
        </div>
    `;

  console.log(`Theme changed to: ${randomTheme.name}`);
}

function addItem() {
  const items = [
    "🚀 Rocket",
    "⭐ Star",
    "💡 Idea",
    "🎯 Target",
    "✨ Sparkle",
    "🔮 Crystal",
  ];
  const randomItem = items[Math.floor(Math.random() * items.length)];

  const output = document.getElementById("output");
  const currentContent = output.innerHTML;

  output.innerHTML = `
        <div class="code-display">
            <span class="success">📝 New Item Added!</span><br><br>
            <span class="highlight">${randomItem}</span><br><br>
            <em>Item added at: ${new Date().toLocaleTimeString()}</em>
        </div>
    `;

  console.log(`Added item: ${randomItem}`);
}

// Initialization
document.addEventListener("DOMContentLoaded", function () {
  console.log("🌈 Page fully loaded and ready!");
});
