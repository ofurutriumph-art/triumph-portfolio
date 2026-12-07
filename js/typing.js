/* ==========================================================
   PREMIUM FRONT-END DEVELOPER PORTFOLIO
   TYPING ANIMATION
   ========================================================== */

'use strict';

/* ==========================================================
   CONFIGURATION
   ========================================================== */

const typingElement =
    document.querySelector('#typing-text') ||
    document.querySelector('.typing-text');

const typingWords = [
    'Front-End Developer',
    'JavaScript Developer',
    'Responsive Web Designer',
    'UI Implementation Specialist',
    'Problem Solver'
];

const typingConfig = {
    typingSpeed: 100,
    deletingSpeed: 60,
    delayAfterTyping: 1800,
    delayBeforeTyping: 400
};

/* ==========================================================
   STATE
   ========================================================== */

let wordIndex = 0;
let characterIndex = 0;
let isDeleting = false;

/* ==========================================================
   TYPE EFFECT
   ========================================================== */

function typeEffect() {

    if (!typingElement) return;

    const currentWord = typingWords[wordIndex];

    if (!isDeleting) {

        typingElement.textContent =
            currentWord.substring(0, characterIndex + 1);

        characterIndex++;

        if (characterIndex === currentWord.length) {

            isDeleting = true;

            setTimeout(
                typeEffect,
                typingConfig.delayAfterTyping
            );

            return;
        }

        setTimeout(
            typeEffect,
            typingConfig.typingSpeed
        );

    } else {

        typingElement.textContent =
            currentWord.substring(0, characterIndex - 1);

        characterIndex--;

        if (characterIndex === 0) {

            isDeleting = false;

            wordIndex++;

            if (wordIndex >= typingWords.length) {

                wordIndex = 0;

            }

            setTimeout(
                typeEffect,
                typingConfig.delayBeforeTyping
            );

            return;
        }

        setTimeout(
            typeEffect,
            typingConfig.deletingSpeed
        );

    }

}

/* ==========================================================
   INITIALIZE
   ========================================================== */

function initTyping() {

    if (!typingElement) return;

    typingElement.textContent = '';

    wordIndex = 0;
    characterIndex = 0;
    isDeleting = false;

    typeEffect();

}

/* ==========================================================
   END OF FILE
   ========================================================== */