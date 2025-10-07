const toggleBtn = document.getElementById("darkToggle");
const body = document.body;

toggleBtn.addEventListener("click", () => {
  body.classList.toggle("dark-mode");

  // Change button icon
  if (body.classList.contains("dark-mode")) {
    toggleBtn.textContent = "☀️"; // Light mode icon
  } else {
    toggleBtn.textContent = "🌙"; // Dark mode icon
  }
});

const toggle = document.getElementById("dark-mode-toggle");
toggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

