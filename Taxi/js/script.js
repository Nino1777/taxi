const burger = document.querySelector("#burger");
const navbar = document.querySelector("#navbar");
const navLinks = document.querySelectorAll(".nav-list a");
burger.addEventListener("click", () => {
    const isOpen = navbar.classList.toggle("active");

    burger.classList.toggle("active", isOpen);

    burger.setAttribute("aria-expanded", isOpen);

    burger.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );
});
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("active");
        burger.classList.remove("active");

        burger.setAttribute("aria-expanded", "false");
        burger.setAttribute("aria-label", "Open navigation menu");
    });
});
document.addEventListener("click", (event) => {
    if (
        !navbar.contains(event.target) &&
        !burger.contains(event.target)
    ) {
        navbar.classList.remove("active");
        burger.classList.remove("active");

        burger.setAttribute("aria-expanded", "false");
        burger.setAttribute("aria-label", "Open navigation menu");
    }
});

window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
        navbar.classList.remove("active");
        burger.classList.remove("active");

        burger.setAttribute("aria-expanded", "false");
        burger.setAttribute("aria-label", "Open navigation menu");
    }
});
