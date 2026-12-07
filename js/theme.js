/* ==========================================================
   PREMIUM FRONT-END DEVELOPER PORTFOLIO
   THEME
   ========================================================== */

'use strict';

/* ==========================================================
   CONSTANTS
   ========================================================== */

const THEME_KEY = 'portfolio-theme';

const themeToggle = document.querySelector('.theme-toggle');
const themeIcon = themeToggle?.querySelector('i');

/* ==========================================================
   APPLY THEME
   ========================================================== */

function applyTheme(theme) {

    const isDark = theme === 'dark';

    document.body.classList.toggle('dark-theme', isDark);

    updateThemeIcon(isDark);

}

/* ==========================================================
   UPDATE ICON
   ========================================================== */

function updateThemeIcon(isDark) {

    if (!themeIcon) return;

    themeIcon.classList.remove(
        'fa-sun',
        'fa-moon'
    );

    themeIcon.classList.add(
        isDark ? 'fa-sun' : 'fa-moon'
    );

    themeToggle?.setAttribute(
        'aria-label',
        isDark
            ? 'Switch to light mode'
            : 'Switch to dark mode'
    );

}

/* ==========================================================
   SAVE THEME
   ========================================================== */

function saveTheme(theme) {

    localStorage.setItem(THEME_KEY, theme);

}

/* ==========================================================
   GET SAVED THEME
   ========================================================== */

function getSavedTheme() {

    return localStorage.getItem(THEME_KEY);

}

/* ==========================================================
   SYSTEM PREFERENCE
   ========================================================== */

function getSystemTheme() {

    return window.matchMedia(
        '(prefers-color-scheme: dark)'
    ).matches
        ? 'dark'
        : 'light';

}

/* ==========================================================
   CURRENT THEME
   ========================================================== */

function getCurrentTheme() {

    return document.body.classList.contains('dark-theme')
        ? 'dark'
        : 'light';

}

/* ==========================================================
   TOGGLE THEME
   ========================================================== */

function toggleTheme() {

    const nextTheme =
        getCurrentTheme() === 'dark'
            ? 'light'
            : 'dark';

    applyTheme(nextTheme);

    saveTheme(nextTheme);

}

/* ==========================================================
   WATCH SYSTEM CHANGES
   ========================================================== */

function watchSystemTheme() {

    const media = window.matchMedia(
        '(prefers-color-scheme: dark)'
    );

    media.addEventListener('change', (event) => {

        if (getSavedTheme()) return;

        applyTheme(
            event.matches
                ? 'dark'
                : 'light'
        );

    });

}

/* ==========================================================
   INITIALIZE
   ========================================================== */

function initTheme() {

    if (!themeToggle) return;

    const savedTheme = getSavedTheme();

    applyTheme(
        savedTheme || getSystemTheme()
    );

    themeToggle.addEventListener(
        'click',
        toggleTheme
    );

    watchSystemTheme();

}

/* ==========================================================
   END OF FILE
   ========================================================== */