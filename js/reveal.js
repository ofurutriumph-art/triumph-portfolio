/* ==========================================================
   PREMIUM FRONT-END DEVELOPER PORTFOLIO
   SCROLL REVEAL
   ========================================================== */

'use strict';

/* ==========================================================
   REVEAL SELECTORS
   ========================================================== */

const revealSelectors = [
    '.reveal',
    '.reveal-left',
    '.reveal-right',
    '.reveal-scale'
];

/* ==========================================================
   GET REVEAL ELEMENTS
   ========================================================== */

function getRevealElements() {

    return revealSelectors.flatMap(selector =>
        [...document.querySelectorAll(selector)]
    );

}

/* ==========================================================
   CREATE OBSERVER
   ========================================================== */

function createRevealObserver() {

    return new IntersectionObserver(

        (entries, observer) => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                entry.target.classList.add('active');

                observer.unobserve(entry.target);

            });

        },

        {
            root: null,
            threshold: 0.15,
            rootMargin: '0px 0px -60px 0px'
        }

    );

}

/* ==========================================================
   APPLY STAGGER DELAY
   ========================================================== */

function applyStagger(elements) {

    elements.forEach((element, index) => {

        if (element.dataset.delay) {

            element.style.transitionDelay =
                element.dataset.delay;

            return;

        }

        element.style.transitionDelay =
            `${index * 120}ms`;

    });

}

/* ==========================================================
   INITIALIZE
   ========================================================== */

function initReveal() {

    const elements = getRevealElements();

    if (!elements.length) return;

    applyStagger(elements);

    const observer = createRevealObserver();

    elements.forEach(element => {

        observer.observe(element);

    });

}

/* ==========================================================
   REVEAL NEW ELEMENTS
   ========================================================== */

function revealNewElements(selector) {

    const observer = createRevealObserver();

    document.querySelectorAll(selector).forEach(element => {

        if (!element.classList.contains('active')) {

            observer.observe(element);

        }

    });

}

/* ==========================================================
   RESET REVEALS (OPTIONAL)
   ========================================================== */

function resetReveals() {

    getRevealElements().forEach(element => {

        element.classList.remove('active');

        element.style.transitionDelay = '';

    });

}





/* ==========================================================
   SKILL PROGRESS ANIMATION
   ========================================================== */

const skillBars = document.querySelectorAll(
    '.skill-card__progress-fill'
);

const skillObserver = new IntersectionObserver(
    entries => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) {
                return;
            }

            const bar = entry.target;

            const progress =
                bar.dataset.progress;

            bar.style.setProperty(
                '--progress-width',
                `${progress}%`
            );

            requestAnimationFrame(() => {

                bar.classList.add(
                    'is-animated'
                );

            });

            skillObserver.unobserve(bar);

        });

    },
    {
        threshold: 0.5
    }
);

skillBars.forEach(bar => {

    skillObserver.observe(bar);

});
/* ==========================================================
   END OF FILE
   ========================================================== */