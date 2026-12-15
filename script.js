
// =====================================
// KEERTHI SHRI PORTFOLIO - JAVASCRIPT
// =====================================

// Typing Animation

// Typing Animation
const roles = [
    "CSBS Student",
    "Aspiring Developer",
    "Data Analytics Enthusiast",
    "Tech Enthusiast",
    "Creative Thinker"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

const roleElement = document.querySelector(".home-content h2");

function typeEffect() {

    if (!roleElement) return;

    const currentRole = roles[roleIndex];

    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    roleElement.textContent = currentRole.substring(0, charIndex);

    let speed = deleting ? 50 : 100;

    if (!deleting && charIndex === currentRole.length) {
        deleting = true;
        speed = 1200;
    } 
    else if (deleting && charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 400;
    }

    setTimeout(typeEffect, speed);
}

typeEffect();


// Scroll Reveal Animation
const revealElements = document.querySelectorAll(
    "section, .education-card, .project-card, .certificate-card"
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach((element) => {
    element.classList.add("reveal");
    observer.observe(element);
});


// Active Navbar Link
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach((section) => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach((link) => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});


// Current Year
const footerText = document.querySelector("footer p");

if (footerText) {
    footerText.textContent =
        `© ${new Date().getFullYear()} Keerthi Shri | All Rights Reserved.`;
}

console.log("Keerthi Shri Portfolio Loaded Successfully!");


// Dashboard sidebar active state
const dashboardLinks = document.querySelectorAll('.sidebar-nav a');
window.addEventListener('scroll', () => {
    let activeSection = '';
    document.querySelectorAll('body > section[id]').forEach(section => {
        if (window.scrollY >= section.offsetTop - 220) activeSection = section.id;
    });
    dashboardLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + activeSection);
    });
});


// Mobile three-dot navigation menu
(() => {
    const menuButton = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileNavMenu');
    if (!menuButton || !mobileMenu) return;

    menuButton.addEventListener('click', () => {
        const isOpen = mobileMenu.classList.toggle('is-open');
        menuButton.setAttribute('aria-expanded', String(isOpen));
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('is-open');
            menuButton.setAttribute('aria-expanded', 'false');
        });
    });

    document.addEventListener('click', (event) => {
        if (!mobileMenu.contains(event.target) && !menuButton.contains(event.target)) {
            mobileMenu.classList.remove('is-open');
            menuButton.setAttribute('aria-expanded', 'false');
        }
    });
})();
