const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}


/* Gentle scroll-parallax for the forest frame. */
let scrollTicking = false;

window.addEventListener("scroll", () => {
    if (!scrollTicking) {
        window.requestAnimationFrame(() => {
            document.body.style.setProperty("--scroll-y", `${window.scrollY}px`);
            scrollTicking = false;
        });
        scrollTicking = true;
    }
}, { passive: true });
