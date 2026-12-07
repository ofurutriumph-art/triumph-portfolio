/* ==========================================================
   PREMIUM FRONT-END DEVELOPER PORTFOLIO
   MAIN JAVASCRIPT
   ========================================================== */

'use strict';

/* ==========================================================
   DOM ELEMENTS
   ========================================================== */

const header = document.querySelector('.header');
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.navbar__menu');
const navLinks = document.querySelectorAll('.navbar__link');
const preloader = document.querySelector('.preloader');

/* ==========================================================
   MOBILE MENU
   ========================================================== */

function openMenu() {

    menuToggle.classList.add('active');
    navMenu.classList.add('active');

    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';

}

function closeMenu() {

    menuToggle.classList.remove('active');
    navMenu.classList.remove('active');

    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';

}

if (menuToggle && navMenu) {

    menuToggle.addEventListener('click', () => {

        if (navMenu.classList.contains('active')) {

            closeMenu();

        } else {

            openMenu();

        }

    });

}

/* Close menu after clicking a navigation link */

navLinks.forEach(link => {

    link.addEventListener('click', closeMenu);

});

/* Close menu with Escape key */

document.addEventListener('keydown', (event) => {

    if (
        event.key === 'Escape' &&
        navMenu &&
        navMenu.classList.contains('active')
    ) {

        closeMenu();

    }

});

/* ==========================================================
   STICKY HEADER
   ========================================================== */

function updateHeader() {

    if (!header) return;

    if (window.scrollY > 40) {

        header.classList.add('scrolled');

    } else {

        header.classList.remove('scrolled');

    }

}

window.addEventListener('scroll', updateHeader);

/* ==========================================================
   ACTIVE NAVIGATION LINK
   ========================================================== */

const sections = document.querySelectorAll('section[id]');

function updateActiveNav() {

    const scrollPosition = window.scrollY + 140;

    sections.forEach(section => {

        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');

        const navLink = document.querySelector(
            `.navbar__link[href="#${id}"]`
        );

        if (!navLink) return;

        if (
            scrollPosition >= top &&
            scrollPosition < top + height
        ) {

            navLink.classList.add('active');

        } else {

            navLink.classList.remove('active');

        }

    });

}

window.addEventListener('scroll', updateActiveNav);

/* ==========================================================
   PRELOADER
   ========================================================== */

window.addEventListener('load', () => {

    if (!preloader) return;

    preloader.style.opacity = '0';

    setTimeout(() => {

        preloader.style.display = 'none';

    }, 400);

});

/* ==========================================================
   INITIALIZE OPTIONAL MODULES
   ========================================================== */

window.addEventListener('DOMContentLoaded', () => {

    updateHeader();
    updateActiveNav();

    /* Theme */

    if (typeof initTheme === 'function') {

        initTheme();

    }

    /* Typing */

    if (typeof initTyping === 'function') {

        initTyping();

    }

    /* Portfolio Filter */

    if (typeof initPortfolioFilter === 'function') {

        initPortfolioFilter();

    }

    /* Contact Form */

    if (typeof initContactForm === 'function') {

        initContactForm();

    }

    /* Scroll Utilities */

    if (typeof initScrollFeatures === 'function') {

        initScrollFeatures();

    }

    /* Scroll Reveal */

    if (typeof initReveal === 'function') {

        initReveal();

    }

});

/* ==========================================================
   WINDOW RESIZE
   ========================================================== */

window.addEventListener('resize', () => {

    if (
        window.innerWidth > 768 &&
        navMenu &&
        navMenu.classList.contains('active')
    ) {

        closeMenu();

    }

});

/* ==========================================================
   END OF FILE
   ========================================================== */




   