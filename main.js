
// ==========================
// DARK / LIGHT MODE
// ==========================

const themeToggle = document.getElementById("theme-toggle");
const themeIcon = themeToggle.querySelector("i");

// Read the previously selected theme
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
}

// Update the theme icon
function updateThemeIcon() {
    const isDark = document.body.classList.contains("dark-mode");

    themeIcon.className = isDark
        ? "fa-solid fa-sun"
        : "fa-solid fa-moon";

    themeToggle.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
    );
}

updateThemeIcon();

// Toggle theme when the button is clicked
themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    const isDark = document.body.classList.contains("dark-mode");

    localStorage.setItem(
        "portfolio-theme",
        isDark ? "dark" : "light"
    );

    updateThemeIcon();
});


// ==========================
// MOBILE NAVIGATION
// ==========================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const menuIcon = menuToggle.querySelector("i");

function closeMenu() {
    navLinks.classList.remove("active");
    menuIcon.className = "fa-solid fa-bars";
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
}

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuIcon.className = isOpen
        ? "fa-solid fa-xmark"
        : "fa-solid fa-bars";

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );
});

// Close mobile menu after selecting a section
document.querySelectorAll(".nav-links a").forEach(function (link) {

    link.addEventListener("click", function () {
        closeMenu();
    });

});

// Close the menu with Escape
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closeMenu();
    }
});


// ==========================
// FOOTER YEAR
// ==========================

document.getElementById("current-year").textContent =
    new Date().getFullYear();
