// ===== Theme Toggle =====
const themeToggle = document.getElementById("theme-toggle");
const body = document.body;

// Default light theme
let darkMode = false;

themeToggle.addEventListener("click", () => {
  darkMode = !darkMode;
  body.classList.toggle("dark-theme");

  // Change icon based on theme
  themeToggle.textContent = darkMode ? "☀️" : "🌙";
});

// ===== Hamburger Menu =====
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

// Close menu when clicking a link
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("show");
  });
});

// ===== Fade-in on Scroll =====
const sections = document.querySelectorAll("section");

function revealSections() {
  const triggerBottom = window.innerHeight * 0.85;

  sections.forEach(section => {
    const sectionTop = section.getBoundingClientRect().top;

    if (sectionTop < triggerBottom) {
      section.classList.add("visible");
    }
  });
}

window.addEventListener("scroll", revealSections);

// Run once on load
revealSections();
// Animate skills when in view
// Animate skills when visible
function animateSkills() {
  document.querySelectorAll(".skill-level").forEach(bar => {
    const rect = bar.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom >= 0) {
      let skillValue = bar.getAttribute("data-skill");
      bar.style.width = skillValue + "%";
    }
  });
}

// Run on scroll and when page loads
window.addEventListener("scroll", animateSkills);
window.addEventListener("load", animateSkills);
