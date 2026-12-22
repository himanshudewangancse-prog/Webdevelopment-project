const helloButton = document.querySelector("#helloButton");
const helloMessage = document.querySelector("#helloMessage");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const sectionLinks = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("main section[id]");

helloButton.addEventListener("click", () => {
    helloMessage.textContent = "Thanks for visiting my portfolio! Let's create something great.";
});

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
});

sectionLinks.forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        sectionLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
    });
}, { rootMargin: "-40% 0px -55%", threshold: 0 });

sections.forEach((section) => observer.observe(section));
document.querySelector("#year").textContent = new Date().getFullYear();
