/* ==========================================================
   PREMIUM FRONT-END DEVELOPER PORTFOLIO
   PORTFOLIO FILTER
   ========================================================== */

'use strict';

/* ==========================================================
   DOM ELEMENTS
   ========================================================== */

const filterButtons = document.querySelectorAll(
    '.portfolio__filter-btn'
);

const projectCards = document.querySelectorAll(
    '.project-card'
);

/* ==========================================================
   FILTER PROJECTS
   ========================================================== */

function filterProjects(category) {

    projectCards.forEach(card => {

        const categories =
            card.dataset.category || '';

        const shouldShow =
            category === 'all' ||
            categories
                .toLowerCase()
                .split(' ')
                .includes(category);

        if (shouldShow) {

            showProject(card);

        } else {

            hideProject(card);

        }

    });

}

/* ==========================================================
   SHOW PROJECT
   ========================================================== */

function showProject(card) {

    card.style.display = '';

    requestAnimationFrame(() => {

        card.style.opacity = '1';
        card.style.transform = 'scale(1)';

    });

}

/* ==========================================================
   HIDE PROJECT
   ========================================================== */

function hideProject(card) {

    card.style.opacity = '0';
    card.style.transform = 'scale(.95)';

    setTimeout(() => {

        card.style.display = 'none';

    }, 250);

}

/* ==========================================================
   ACTIVE BUTTON
   ========================================================== */

function updateActiveButton(activeButton) {

    filterButtons.forEach(button => {

        button.classList.remove('active');
        button.setAttribute(
            'aria-pressed',
            'false'
        );

    });

    activeButton.classList.add('active');
    activeButton.setAttribute(
        'aria-pressed',
        'true'
    );

}

/* ==========================================================
   CLICK EVENTS
   ========================================================== */

function bindFilterEvents() {

    filterButtons.forEach(button => {

        button.addEventListener('click', () => {

            const category =
                button.dataset.filter || 'all';

            updateActiveButton(button);

            filterProjects(category);

        });

    });

}

/* ==========================================================
   KEYBOARD SUPPORT
   ========================================================== */

function bindKeyboardEvents() {

    filterButtons.forEach(button => {

        button.addEventListener('keydown', event => {

            if (
                event.key === 'Enter' ||
                event.key === ' '
            ) {

                event.preventDefault();

                button.click();

            }

        });

    });

}

/* ==========================================================
   INITIALIZE
   ========================================================== */

function initPortfolioFilter() {

    if (
        !filterButtons.length ||
        !projectCards.length
    ) {

        return;

    }

    /* Smooth transitions */

    projectCards.forEach(card => {

        card.style.transition =
            'opacity .25s ease, transform .25s ease';

    });

    bindFilterEvents();

    bindKeyboardEvents();

    const defaultButton =
        document.querySelector(
            '.portfolio__filter-btn.active'
        ) || filterButtons[0];

    if (defaultButton) {

        updateActiveButton(defaultButton);

        filterProjects(
            defaultButton.dataset.filter || 'all'
        );

    }

}

/* ==========================================================
   END OF FILE
   ========================================================== */