const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");

navToggle.addEventListener("click", () => {
  if (navMenu.style.display === "flex") {
    navMenu.style.display = "none";
  } else {
    navMenu.style.display = "flex";
    navMenu.style.flexDirection = "column";
    navMenu.style.gap = "1rem";
    navMenu.style.marginTop = "1rem";
  }
});

// ====== Smooth Scroll for Anchor Links ======
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
    if (window.innerWidth < 900) {
      navMenu.style.display = "none"; // close menu on mobile
    }
  });
});

const features = document.querySelectorAll(".feature");

window.addEventListener("scroll", () => {
  features.forEach(feature => {
    const rect = feature.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      feature.classList.add("visible");
    }
  });
});
