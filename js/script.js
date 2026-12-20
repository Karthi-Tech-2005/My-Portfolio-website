"use strict";

// =====================================
// SELECT ELEMENTS
// =====================================

const root = document.documentElement;

const themeToggle =
    document.getElementById("themeToggle");

const menuToggle =
    document.getElementById("menuToggle");

const navLinks =
    document.getElementById("navLinks");

const backToTop =
    document.getElementById("backToTop");

const currentYear =
    document.getElementById("currentYear");


// =====================================
// DARK / LIGHT MODE
// =====================================

function updateThemeButton() {

    const isDark = root.dataset.theme !== "light";

    themeToggle.innerHTML = isDark
        ? '<i class="fa-solid fa-sun"></i><span class="theme-label">Light</span>'
        : '<i class="fa-solid fa-moon"></i><span class="theme-label">Dark</span>';

    themeToggle.setAttribute(
        "aria-label",
        isDark
            ? "Switch to light theme"
            : "Switch to dark theme"
    );

    document
        .querySelector('meta[name="theme-color"]')
        ?.setAttribute(
            "content",
            isDark ? "#0b1020" : "#f7f8fc"
        );
}


// Initial theme setup
updateThemeButton();


// Theme toggle click
themeToggle.addEventListener("click", () => {

    const nextTheme =
        root.dataset.theme === "light"
            ? "dark"
            : "light";

    root.dataset.theme = nextTheme;

    try {

        localStorage.setItem(
            "portfolio-theme",
            nextTheme
        );

    } catch (error) {

        console.log("Theme preference could not be saved.");

    }

    updateThemeButton();

});


// =====================================
// MOBILE NAVIGATION
// =====================================

menuToggle.addEventListener("click", () => {

    const isOpen =
        navLinks.classList.toggle("open");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

    menuToggle.setAttribute(
        "aria-label",
        isOpen
            ? "Close navigation"
            : "Open navigation"
    );

    menuToggle.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';

});


// Close menu after clicking a navigation link
navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation"
        );

        menuToggle.innerHTML =
            '<i class="fa-solid fa-bars"></i>';

    });

});


// =====================================
// ACTIVE NAVIGATION
// =====================================

const sections =
    document.querySelectorAll("main section[id]");

const navigationItems =
    navLinks.querySelectorAll("a");


function updateActiveNavigation() {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 140;

        if (window.scrollY >= sectionTop) {

            currentSection = section.id;

        }

    });

    navigationItems.forEach(link => {

        const isActive =
            link.getAttribute("href") ===
            "#" + currentSection;

        link.classList.toggle(
            "active",
            isActive
        );

        if (isActive) {

            link.setAttribute(
                "aria-current",
                "location"
            );

        } else {

            link.removeAttribute("aria-current");

        }

    });

}


// =====================================
// BACK TO TOP BUTTON
// =====================================

function updateBackToTop() {

    if (window.scrollY > 450) {

        backToTop.classList.add("visible");

    } else {

        backToTop.classList.remove("visible");

    }

}


// Back to top click
backToTop.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


// =====================================
// SCROLL EVENT
// =====================================

window.addEventListener("scroll", () => {

    updateActiveNavigation();

    updateBackToTop();

}, { passive: true });


// Initial update
updateActiveNavigation();
updateBackToTop();


// =====================================
// SCROLL REVEAL ANIMATION
// =====================================

const revealItems =
    document.querySelectorAll(".reveal");


if ("IntersectionObserver" in window) {

    const observer =
        new IntersectionObserver(
            (entries, currentObserver) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "is-visible"
                        );

                        currentObserver.unobserve(
                            entry.target
                        );

                    }

                });

            },
            {
                threshold: 0.12
            }
        );


    revealItems.forEach(item => {

        observer.observe(item);

    });

} else {

    revealItems.forEach(item => {

        item.classList.add("is-visible");

    });

}


// =====================================
// CURRENT YEAR
// =====================================

if (currentYear) {

    currentYear.textContent =
        new Date().getFullYear();

}


// =====================================
// WELCOME MESSAGE
// =====================================

window.addEventListener("load", () => {

    console.log(
        "Welcome to Karthikeyan G Portfolio!"
    );

});
