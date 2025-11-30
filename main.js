// Initialize AOS
AOS.init({ duration: 1000, once: true });

// Initialize Typed.js
document.addEventListener("DOMContentLoaded", function () {
  new Typed(".typed-text", {
    strings: ["Full Stack Developer", "UI/UX Designer", "Problem Solver"],
    typeSpeed: 50,
    backSpeed: 30,
    loop: true,
    backDelay: 2000,
    showCursor: true,
    cursorChar: "|",
  });
});

// Particles.js
particlesJS("particles-js", {
  particles: {
    number: { value: 80, density: { enable: true, value_area: 800 } },
    color: { value: "#9333ea" },
    shape: { type: "circle" },
    opacity: { value: 0.5, random: false },
    size: { value: 3, random: true },
    line_linked: {
      enable: true,
      distance: 150,
      color: "#9333ea",
      opacity: 0.4,
      width: 1,
    },
    move: {
      enable: true,
      speed: 2,
      direction: "none",
      random: false,
      straight: false,
      out_mode: "out",
      bounce: false,
    },
  },
  interactivity: {
    detect_on: "canvas",
    events: {
      onhover: { enable: true, mode: "repulse" },
      onclick: { enable: true, mode: "push" },
      resize: true,
    },
    modes: {
      grab: { distance: 400, line_linked: { opacity: 1 } },
      bubble: { distance: 400, size: 40, duration: 2, opacity: 8, speed: 3 },
      repulse: { distance: 200 },
      push: { particles_nb: 4 },
      remove: { particles_nb: 2 },
    },
  },
  retina_detect: true,
});

// Swiper Testimonial
var swiper = new Swiper(".mySwiper", {
  pagination: { el: ".swiper-pagination", clickable: true },
  loop: true,
  autoplay: { delay: 5000 },
});

// Navbar & Scroll Effects
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 50) navbar.classList.add("scrolled");
  else navbar.classList.remove("scrolled");

  let current = "";
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".nav-link");
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 100;
    if (scrollY >= sectionTop) current = section.getAttribute("id");
  });
  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href").slice(1) === current)
      link.classList.add("active");
  });
});

// Mobile Menu Toggle
const navbarToggler = document.getElementById("navbar-toggler");
const navbarNav = document.getElementById("navbar-nav");
navbarToggler.addEventListener("click", () =>
  navbarNav.classList.toggle("active")
);

// Fun Facts Counter
const counters = document.querySelectorAll(".counter");
const speed = 200;
const countUp = (counter) => {
  const target = +counter.getAttribute("data-target");
  const count = +counter.innerText;
  const increment = target / speed;
  if (count < target) {
    counter.innerText = Math.ceil(count + increment);
    setTimeout(() => countUp(counter), 10);
  } else {
    counter.innerText = target;
  }
};
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        countUp(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);
counters.forEach((counter) => counterObserver.observe(counter));

// Circular Skill Chart Animation
const skillCircles = document.querySelectorAll(".skill-circle .progress");
const animateSkills = () => {
  skillCircles.forEach((circle) => {
    const percent = circle.getAttribute("data-percent");
    const offset = 440 - (440 * percent) / 100;
    circle.style.strokeDashoffset = offset;
  });
};
const skillsSection = document.getElementById("skills");
const skillsObserver = new IntersectionObserver(
  (entries) => {
    if (entries[0].isIntersecting) {
      animateSkills();
      skillsObserver.unobserve(skillsSection);
    }
  },
  { threshold: 0.5 }
);
skillsObserver.observe(skillsSection);

// Scroll to Top
const scrollTopBtn = document.getElementById("scroll-top");
window.addEventListener("scroll", () => {
  if (window.scrollY > 500) scrollTopBtn.classList.add("show");
  else scrollTopBtn.classList.remove("show");
});
scrollTopBtn.addEventListener("click", () =>
  window.scrollTo({ top: 0, behavior: "smooth" })
);

// Form submission (placeholder)
document
  .getElementById("contact-form")
  .addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Terima kasih! Pesan Anda telah terkirim. (Ini adalah placeholder)");
    this.reset();
  });
