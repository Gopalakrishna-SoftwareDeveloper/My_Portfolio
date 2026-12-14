
// MOBILE NAVIGATION

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuBtn.setAttribute("aria-expanded", isOpen);

    menuBtn.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';

});


// CLOSE MOBILE MENU AFTER CLICK

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");

        menuBtn.setAttribute("aria-expanded", "false");

        menuBtn.innerHTML =
            '<i class="fa-solid fa-bars"></i>';

    });

});


// TYPING ANIMATION

const typingElement = document.getElementById("typing");

const roles = [
    "Frontend Developer",
    "Web Developer",
    "React.js Learner",
    "Full Stack Developer"
];

let roleIndex = 0;
let characterIndex = 0;
let deleting = false;

function typingAnimation() {

    const currentRole = roles[roleIndex];

    if (deleting) {
        characterIndex--;
    } else {
        characterIndex++;
    }

    typingElement.textContent =
        currentRole.substring(0, characterIndex);

    let delay = deleting ? 60 : 100;

    if (!deleting &&
        characterIndex === currentRole.length) {

        deleting = true;
        delay = 1200;

    } else if (deleting &&
        characterIndex === 0) {

        deleting = false;

        roleIndex = (roleIndex + 1) % roles.length;

        delay = 400;

    }

    setTimeout(typingAnimation, delay);

}

typingAnimation();


// SCROLL REVEAL ANIMATION

const revealElements =
    document.querySelectorAll(".reveal");

const revealObserver =
    new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("active");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });


revealElements.forEach(element => {

    revealObserver.observe(element);

});


// BACK TO TOP BUTTON

const backToTop =
    document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    backToTop.classList.toggle(
        "show",
        window.scrollY > 350
    );

}, { passive: true });


backToTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// ACTIVE NAVIGATION LINK

const sections =
    document.querySelectorAll("main section");

const navItems =
    document.querySelectorAll(".nav-links a");

const sectionObserver =
    new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                navItems.forEach(link => {

                    link.classList.remove("active");

                    if (
                        link.getAttribute("href") ===
                        `#${entry.target.id}`
                    ) {

                        link.classList.add("active");

                    }

                });

            }

        });

    }, {
        rootMargin: "-30% 0px -60% 0px"
    });


sections.forEach(section => {

    sectionObserver.observe(section);

});


// CLOSE MENU WHEN CLICKING OUTSIDE

document.addEventListener("click", event => {

    const clickedInsideMenu =
        navLinks.contains(event.target);

    const clickedMenuButton =
        menuBtn.contains(event.target);

    if (
        navLinks.classList.contains("open") &&
        !clickedInsideMenu &&
        !clickedMenuButton
    ) {

        navLinks.classList.remove("open");

        menuBtn.setAttribute("aria-expanded", "false");

        menuBtn.innerHTML =
            '<i class="fa-solid fa-bars"></i>';

    }

});
