/* ==========================================================
   PREMIUM FRONT-END DEVELOPER PORTFOLIO
   SCROLL FEATURES
   ========================================================== */

'use strict';

/* ==========================================================
   DOM ELEMENTS
   ========================================================== */

const scrollTopButton = document.querySelector('.scroll-top');
const scrollProgress = document.querySelector('.scroll-progress');
const smoothLinks = document.querySelectorAll('a[href^="#"]');

/* ==========================================================
   SMOOTH SCROLL
   ========================================================== */

function initSmoothScroll() {

    smoothLinks.forEach(link => {

        link.addEventListener('click', event => {

            const targetId = link.getAttribute('href');

            if (!targetId || targetId === '#') return;

            const target = document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            const header = document.querySelector('.header');

            const headerHeight = header
                ? header.offsetHeight
                : 0;

            const position =
                target.getBoundingClientRect().top +
                window.pageYOffset -
                headerHeight;

            window.scrollTo({

                top: position,

                behavior: 'smooth'

            });

        });

    });

}

/* ==========================================================
   SCROLL TO TOP
   ========================================================== */

function scrollToTop() {

    window.scrollTo({

        top: 0,

        behavior: 'smooth'

    });

}

function toggleScrollButton() {

    if (!scrollTopButton) return;

    scrollTopButton.classList.toggle(

        'show',

        window.scrollY > 500

    );

}

if (scrollTopButton) {

    scrollTopButton.addEventListener(

        'click',

        scrollToTop

    );

}

/* ==========================================================
   SCROLL PROGRESS
   ========================================================== */

function updateProgressBar() {

    if (!scrollProgress) return;

    const scrollTop = window.scrollY;

    const documentHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const progress =
        documentHeight > 0
            ? (scrollTop / documentHeight) * 100
            : 0;

    scrollProgress.style.width = `${progress}%`;

}

/* ==========================================================
   RAF SCROLL LOOP
   ========================================================== */

let ticking = false;

function handleScroll() {

    if (ticking) return;

    ticking = true;

    requestAnimationFrame(() => {

        toggleScrollButton();

        updateProgressBar();

        ticking = false;

    });

}

/* ==========================================================
   INITIALIZE
   ========================================================== */

function initScrollFeatures() {

    initSmoothScroll();

    toggleScrollButton();

    updateProgressBar();

    window.addEventListener(

        'scroll',

        handleScroll,

        { passive: true }

    );

}

/* ==========================================================
   END OF FILE
   ========================================================== */