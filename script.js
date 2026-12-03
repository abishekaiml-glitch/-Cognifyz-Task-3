// Portfolio Website JavaScript

document.addEventListener("DOMContentLoaded", function () {

    // Display welcome message
    console.log("Welcome to Abishek's Portfolio!");

    // Smooth navigation
    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {

            // Close mobile navigation after clicking
            const navbar = document.querySelector(".navbar-collapse");

            if (navbar.classList.contains("show")) {
                bootstrap.Collapse.getOrCreateInstance(navbar).hide();
            }
        });
    });

    // Dynamic footer year
    const footer = document.querySelector("footer p");

    if (footer) {
        footer.textContent =
            "© " + new Date().getFullYear() +
            " Abishek S | Personal Portfolio";
    }

});