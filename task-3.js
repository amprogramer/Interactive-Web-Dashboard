const transactions = [
  { id: "t1", type: "debit", amount: 150 },
  { id: "t2", type: "credit", amount: 200 },
  { id: "t3", type: "debit", amount: 50 },
  { id: "t4", type: "credit", amount: 300 },
];

document.addEventListener("DOMContentLoaded", function () {
  const credits = transactions.filter((t) => t.type === "credit");
  const amounts = transactions.map((t) => t.amount);
  const totalDebit = transactions
    .filter((t) => t.type === "debit")
    .reduce((sum, t) => sum + t.amount, 0);

  console.log("Credit transactions:", credits);
  console.log("All amounts:", amounts);
  console.log("Total debit amount:", totalDebit);
});

document.addEventListener("DOMContentLoaded", function () {
  setTimeout(function () {
    alert("Welcome to your dashboard!");
  }, 3000);
});

let countdownInterval = null;

function startCountdown() {
  const display = document.getElementById("timer-display");
  let value = parseInt(display.textContent, 10);
  if (isNaN(value)) value = 10;

  if (countdownInterval) {
    clearInterval(countdownInterval);
    countdownInterval = null;
  }

  countdownInterval = setInterval(function () {
    value -= 1;
    if (value <= 0) {
      display.textContent = "Done!";
      clearInterval(countdownInterval);
      countdownInterval = null;
      return;
    }
    display.textContent = String(value);
  }, 1000);
}

document.addEventListener("DOMContentLoaded", function () {
  const startBtn = document.getElementById("start-timer-btn");
  startBtn.addEventListener("click", startCountdown);
});

function setTheme(themeName) {
  if (themeName === "dark") {
    document.body.style.backgroundColor = "#333";
    document.body.style.color = "#313131ff";
  } else {
    document.body.style.backgroundColor = "#FFF";
    document.body.style.color = "#111";
  }
}

function saveThemePreference(themeName) {
  const maxAge = 60 * 60 * 24 * 365;
  document.cookie = `theme=${encodeURIComponent(
    themeName
  )}; max-age=${maxAge}; path=/`;
}

function loadThemePreference() {
  const cookieStr = document.cookie || "";
  const parts = cookieStr.split(";").map((s) => s.trim());
  for (const part of parts) {
    if (part.startsWith("theme=")) {
      return decodeURIComponent(part.substring("theme=".length));
    }
  }
  return null;
}

document.addEventListener("DOMContentLoaded", function () {
  const saved = loadThemePreference();
  if (saved) setTheme(saved);

  const darkBtn = document.getElementById("dark-mode-btn");
  const lightBtn = document.getElementById("light-mode-btn");

  if (darkBtn) {
    darkBtn.addEventListener("click", function () {
      setTheme("dark");
      saveThemePreference("dark");
    });
  }
  if (lightBtn) {
    lightBtn.addEventListener("click", function () {
      setTheme("light");
      saveThemePreference("light");
    });
  }
});
