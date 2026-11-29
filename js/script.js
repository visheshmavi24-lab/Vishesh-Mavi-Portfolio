"use strict";

document.addEventListener("DOMContentLoaded", () => {
    const mobileButton = document.getElementById("mobileMenuButton");
    const navMenu = document.getElementById("navMenu");
    const moreButton = document.getElementById("moreButton");
    const moreDropdown = document.getElementById("moreDropdown");
    const themeToggle = document.getElementById("themeToggle");

    if (mobileButton && navMenu) {
        mobileButton.addEventListener("click", () => {
            const open = navMenu.classList.toggle("open");
            mobileButton.setAttribute("aria-expanded", String(open));
            mobileButton.textContent = open ? "Close" : "Menu";
        });

        navMenu.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navMenu.classList.remove("open");
                mobileButton.setAttribute("aria-expanded", "false");
                mobileButton.textContent = "Menu";
            });
        });
    }

    if (moreButton && moreDropdown) {
        moreButton.addEventListener("click", event => {
            event.stopPropagation();
            const open = moreDropdown.classList.toggle("show");
            moreButton.setAttribute("aria-expanded", String(open));
        });

        document.addEventListener("click", event => {
            if (!event.target.closest(".more-menu-container")) {
                moreDropdown.classList.remove("show");
                moreButton.setAttribute("aria-expanded", "false");
            }
        });

        moreDropdown.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                moreDropdown.classList.remove("show");
                moreButton.setAttribute("aria-expanded", "false");
            });
        });
    }

    if (themeToggle) {
        const savedTheme = localStorage.getItem("portfolio-theme");
        if (savedTheme === "light") document.body.classList.add("light-theme");

        const updateThemeLabel = () => {
            const isLight = document.body.classList.contains("light-theme");
            themeToggle.textContent = isLight ? "\u263E" : "\u2600";
            themeToggle.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
            themeToggle.title = isLight ? "Switch to dark mode" : "Switch to light mode";
        };

        updateThemeLabel();

        themeToggle.addEventListener("click", () => {
            document.body.classList.toggle("light-theme");
            localStorage.setItem(
                "portfolio-theme",
                document.body.classList.contains("light-theme") ? "light" : "dark"
            );
            updateThemeLabel();
        });
    }

    const roleElement = document.getElementById("roleText");
    if (roleElement) {
        const roles = [
            "AI & ML Enthusiast",
            "Python Developer",
            "Data Analyst",
            "Software Developer",
            "Data Science Enthusiast",
            "Problem Solver"
        ];

        let roleIndex = 0;
        let charIndex = roles[0].length;
        let deleting = true;

        function typeRole() {
            const role = roles[roleIndex];

            charIndex += deleting ? -1 : 1;
            roleElement.textContent = role.substring(0, charIndex);

            let delay = deleting ? 45 : 90;

            if (deleting && charIndex === 0) {
                deleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                delay = 400;
            } else if (!deleting && charIndex === roles[roleIndex].length) {
                deleting = true;
                delay = 1500;
            }

            setTimeout(typeRole, delay);
        }

        setTimeout(typeRole, 1500);
    }
});

/* CERTIFICATE SHOW ALL / SHOW LESS */
document.addEventListener("DOMContentLoaded", function () {
    const grid = document.querySelector("#certifications .certificate-grid");

    if (!grid || grid.dataset.toggleReady === "true") return;

    grid.dataset.toggleReady = "true";

    const button = document.createElement("button");
    button.type = "button";
    button.className = "certificate-toggle";
    button.textContent = "View All Certificates";

    button.addEventListener("click", function () {
        const expanded = grid.classList.toggle("show-all");
        button.textContent = expanded
            ? "Show Less"
            : "View All Certificates";
    });

    grid.insertAdjacentElement("afterend", button);
});



