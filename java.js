// 🔹 Smooth scroll (clean + fast)
document.querySelectorAll("nav a[href^='#']").forEach(link => {
  link.addEventListener("click", function (e) {
    e.preventDefault();

    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});


// 🔹 Navbar shadow on scroll (professional touch)
const nav = document.querySelector("nav");

window.addEventListener("scroll", () => {
  if (window.scrollY > 20) {
    nav.style.boxShadow = "0 2px 10px rgba(0,0,0,0.2)";
    nav.style.background = "#111";
  } else {
    nav.style.boxShadow = "none";
    nav.style.background = "transparent";
  }
});


// 🔹 Reveal animation using Intersection Observer (modern way)
const reveals = document.querySelectorAll(".fade-in");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, { threshold: 0.2 });

reveals.forEach(el => observer.observe(el));


// 🔹 Typing effect (clean + loop)
const roles = ["Web Designer", "IT Undergraduate", "Creative Thinker"];
let roleIndex = 0;
let charIndex = 0;
const typingElement = document.querySelector(".hero p");

function typeEffect() {
  if (charIndex < roles[roleIndex].length) {
    typingElement.textContent += roles[roleIndex].charAt(charIndex);
    charIndex++;
    setTimeout(typeEffect, 60);
  } else {
    setTimeout(() => {
      typingElement.textContent = "";
      charIndex = 0;
      roleIndex = (roleIndex + 1) % roles.length;
      typeEffect();
    }, 1500);
  }
}

typingElement.textContent = "";
typeEffect();


// 🔹 Contact form UX improvement
document.querySelector(".contact-form").addEventListener("submit", function(e) {
  e.preventDefault();

  const button = this.querySelector("button");
  button.textContent = "Sending...";
  button.disabled = true;

  setTimeout(() => {
    button.textContent = "Message Sent ✓";
  }, 1200);
});


// 🔹 Active section highlight in navbar
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});