document.addEventListener("DOMContentLoaded", () => {
    // 1. Smooth Scrolling for Navigation Links
    const navLinks = document.querySelectorAll('nav a[href^="#"]');

    navLinks.forEach((link) => {
        link.addEventListener("click", (event) => {
            event.preventDefault();
            const targetId = link.getAttribute("href");
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });

    // 2. Highlight Active Section in Navigation on Scroll
    const sections = document.querySelectorAll("main section, main aside");
    const headerLinks = document.querySelectorAll("header nav a");

    window.addEventListener("scroll", () => {
        let currentSectionId = "";

        sections.forEach((section) => {
            const sectionTop = section.offsetTop - 120;
            if (window.scrollY >= sectionTop) {
                currentSectionId = section.getAttribute("id");
            }
        });

        headerLinks.forEach((link) => {
            link.style.backgroundColor = "";
            if (link.getAttribute("href") === `#${currentSectionId}`) {
                link.style.backgroundColor = "#2d6a4f";
            }
        });
    });

    // 3. Dynamic Offer Countdown / Status Check for Featured Section
    const offerTimeElement = document.querySelector("#featured time");

    if (offerTimeElement) {
        const expiryDate = new Date(offerTimeElement.getAttribute("datetime"));
        const today = new Date();
        const timeDifference = expiryDate - today;
        const daysRemaining = Math.ceil(timeDifference / (1000 * 60 * 60 * 24));

        if (daysRemaining > 0) {
            offerTimeElement.textContent += ` (${daysRemaining} days remaining)`;
        } else {
            offerTimeElement.textContent = "Seasonal offer has ended. Check back soon!";
            offerTimeElement.style.color = "#b00020";
        }
    }

    // 4. Interactive Product Selection Alert
    const productCards = document.querySelectorAll("#products article");

    productCards.forEach((card) => {
        card.style.cursor = "pointer";
        card.setAttribute("title", "Click to inquire about this product");

        card.addEventListener("click", () => {
            const productName = card.querySelector("h3").textContent;
            const contactSection = document.querySelector("#contact");

            alert(`Interested in ${productName}? Reach out to our team below to place an order.`);
            if (contactSection) {
                contactSection.scrollIntoView({ behavior: "smooth" });
            }
        });
    });
});
