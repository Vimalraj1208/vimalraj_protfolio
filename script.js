/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", () => {

        navLinks.classList.toggle("open");

        const icon = menuBtn.querySelector("i");

        if (navLinks.classList.contains("open")) {

            icon.classList.remove("fa-bars");
            icon.classList.add("fa-xmark");

        } else {

            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");

        }

    });

}


/* =========================================
   CLOSE MOBILE MENU
========================================= */

document.querySelectorAll(".nav-link").forEach(link => {

    link.addEventListener("click", () => {

        if (navLinks) {
            navLinks.classList.remove("open");
        }

        if (menuBtn) {

            const icon = menuBtn.querySelector("i");

            if (icon) {

                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");

            }

        }

    });

});


/* =========================================
   NAVBAR SCROLL EFFECT
========================================= */

const navbar = document.getElementById("navbar");

function updateNavbar() {

    if (!navbar) return;

    if (window.scrollY > 50) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }

}

window.addEventListener("scroll", updateNavbar);

updateNavbar();


/* =========================================
   ACTIVE NAVIGATION
========================================= */

const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-link");

function updateActiveNav() {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 180;

        const sectionHeight =
            section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {

            currentSection =
                section.getAttribute("id");

        }

    });


    navItems.forEach(link => {

        link.classList.remove("active");

        const href =
            link.getAttribute("href");

        if (href === `#${currentSection}`) {

            link.classList.add("active");

        }

    });

}

window.addEventListener(
    "scroll",
    updateActiveNav
);

updateActiveNav();


/* =========================================
   BACK TO TOP
========================================= */

const backTop =
    document.getElementById("backTop");

function updateBackTop() {

    if (!backTop) return;

    if (window.scrollY > 500) {

        backTop.classList.add("show");

    } else {

        backTop.classList.remove("show");

    }

}

window.addEventListener(
    "scroll",
    updateBackTop
);


if (backTop) {

    backTop.addEventListener(
        "click",
        () => {

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        }
    );

}


/* =========================================
   SCROLL REVEAL
========================================= */

const revealElements =
    document.querySelectorAll(".reveal");


const observer =
    new IntersectionObserver(

        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "show"
                    );

                    observer.unobserve(
                        entry.target
                    );

                }

            });

        },

        {
            threshold: 0.12
        }

    );


revealElements.forEach(element => {

    observer.observe(element);

});


/* =========================================
   PROJECT CARD STAGGER
========================================= */

const projectCards =
    document.querySelectorAll(
        ".project-card"
    );


projectCards.forEach(
    (card, index) => {

        card.style.transitionDelay =
            `${index * 0.08}s`;

    }
);


/* =========================================
   SKILL CARD STAGGER
========================================= */

const skillCards =
    document.querySelectorAll(
        ".skill-card"
    );


skillCards.forEach(
    (card, index) => {

        card.style.transitionDelay =
            `${index * 0.08}s`;

    }
);


/* =========================================
   CERTIFICATE CARD STAGGER
========================================= */

const certificateCards =
    document.querySelectorAll(
        ".certificate-card"
    );


certificateCards.forEach(
    (card, index) => {

        card.style.transitionDelay =
            `${index * 0.1}s`;

    }
);


/* =========================================
   CURRENT YEAR
========================================= */

const year =
    document.getElementById("year");

if (year) {

    year.textContent =
        new Date().getFullYear();

}


/* =========================================
   SMOOTH INTERNAL LINKS
========================================= */

document
    .querySelectorAll('a[href^="#"]')
    .forEach(link => {

        link.addEventListener(
            "click",
            function(event) {

                const targetId =
                    this.getAttribute("href");

                if (
                    targetId === "#" ||
                    !targetId
                ) {

                    event.preventDefault();
                    return;

                }

                const target =
                    document.querySelector(
                        targetId
                    );

                if (target) {

                    event.preventDefault();

                    const offset = 80;

                    const position =
                        target.offsetTop - offset;

                    window.scrollTo({

                        top: position,

                        behavior: "smooth"

                    });

                }

            }
        );

    });


/* =========================================
   IMAGE FALLBACK
========================================= */

const profileImage =
    document.querySelector(
        ".hero-image img"
    );


if (profileImage) {

    profileImage.addEventListener(
        "error",
        () => {

            console.warn(
                "Profile image not found. " +
                "Make sure assets/me.jpeg exists."
            );

        }
    );

}


/* =========================================
   EXTERNAL LINKS
========================================= */

document
    .querySelectorAll('a[target="_blank"]')
    .forEach(link => {

        link.setAttribute(
            "rel",
            "noopener noreferrer"
        );

    });


/* =========================================
   CONSOLE MESSAGE
========================================= */

console.log(
    "%cVimal Raj | Data Analyst Portfolio",
    "color:#12b8a6;font-size:18px;font-weight:bold;"
);

console.log(
    "Excel | SQL | Power BI | Python"
);