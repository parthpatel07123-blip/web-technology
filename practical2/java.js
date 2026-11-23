
/* =================================
   1. MOBILE NAVIGATION MENU
================================= */

const menuBtn = document.getElementById("menu-btn");
const navMenu = document.getElementById("nav-menu");

if (menuBtn && navMenu) {
    menuBtn.addEventListener("click", function () {
        navMenu.classList.toggle("active");

        menuBtn.textContent =
            navMenu.classList.contains("active") ? "✕" : "☰";
    });
}

/* =================================
   2. CLOSE MENU AFTER CLICKING LINK
================================= */

const navLinks = document.querySelectorAll("#nav-menu a");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navMenu.classList.remove("active");

        if (menuBtn) {
            menuBtn.textContent = "☰";
        }
    });
});

/* =================================
   3. SMOOTH SCROLLING
================================= */

document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
        const target = document.querySelector(
            link.getAttribute("href")
        );

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

/* =================================
   4. WELCOME MESSAGE
================================= */

window.addEventListener("load", function () {
    console.log(
        "Welcome to CHARUSAT Department of Computer Engineering!"
    );
});

/* =================================
   5. BACK TO TOP BUTTON
================================= */

const topButton = document.getElementById("topBtn");

if (topButton) {
    window.addEventListener("scroll", function () {
        if (window.scrollY > 300) {
            topButton.style.display = "block";
        } else {
            topButton.style.display = "none";
        }
    });

    topButton.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

/* =================================
   6. CURRENT YEAR IN FOOTER
================================= */

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}
