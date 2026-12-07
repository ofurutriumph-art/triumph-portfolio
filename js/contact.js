/* ==========================================================
   PREMIUM FRONT-END DEVELOPER PORTFOLIO
   CONTACT FORM
   ========================================================== */

'use strict';

/* ==========================================================
   DOM ELEMENTS
   ========================================================== */

const contactForm = document.querySelector('.contact-form');

/* ==========================================================
   INITIALIZE CONTACT FORM
   ========================================================== */

function initContactForm() {

    if (!contactForm) return;

    const nameInput = contactForm.querySelector('#name');
    const emailInput = contactForm.querySelector('#email');
    const subjectInput = contactForm.querySelector('#subject');
    const messageInput = contactForm.querySelector('#message');

    const submitButton = contactForm.querySelector(
        'button[type="submit"]'
    );

    const formStatus = contactForm.querySelector('#form-status');

    /* ======================================================
       HELPERS
       ====================================================== */

    function getErrorElement(input) {

        let error = input.parentElement.querySelector(
            '.form-error'
        );

        if (!error) {

            error = document.createElement('small');

            error.className = 'form-error';

            error.setAttribute(
                'aria-live',
                'polite'
            );

            input.parentElement.appendChild(error);

        }

        return error;
    }

    function showError(input, message) {

        const error = getErrorElement(input);

        input.classList.add('is-invalid');
        input.classList.remove('is-valid');

        error.textContent = message;
    }

    function clearError(input) {

        const error = getErrorElement(input);

        input.classList.remove('is-invalid');
        input.classList.add('is-valid');

        error.textContent = '';
    }

    function validateRequired(input, message) {

        if (input.value.trim() === '') {

            showError(input, message);

            return false;
        }

        clearError(input);

        return true;
    }

    function validateEmail(input) {

        const email = input.value.trim();

        const pattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (email === '') {

            showError(
                input,
                'Email address is required.'
            );

            return false;
        }

        if (!pattern.test(email)) {

            showError(
                input,
                'Please enter a valid email address.'
            );

            return false;
        }

        clearError(input);

        return true;
    }

    function validateMessage(input) {

        const value = input.value.trim();

        if (value === '') {

            showError(
                input,
                'Please enter a message.'
            );

            return false;
        }

        if (value.length < 20) {

            showError(
                input,
                'Message should be at least 20 characters.'
            );

            return false;
        }

        clearError(input);

        return true;
    }

    /* ======================================================
       LIVE VALIDATION
       ====================================================== */

    nameInput?.addEventListener('input', () => {

        validateRequired(
            nameInput,
            'Please enter your name.'
        );

    });

    emailInput?.addEventListener('input', () => {

        validateEmail(emailInput);

    });

    subjectInput?.addEventListener('input', () => {

        validateRequired(
            subjectInput,
            'Please enter a subject.'
        );

    });

    messageInput?.addEventListener('input', () => {

        validateMessage(messageInput);

    });

    /* ======================================================
       FORM SUBMISSION
       ====================================================== */

    contactForm.addEventListener('submit', event => {

        event.preventDefault();

        const validName = validateRequired(
            nameInput,
            'Please enter your name.'
        );

        const validEmail = validateEmail(
            emailInput
        );

        const validSubject = validateRequired(
            subjectInput,
            'Please enter a subject.'
        );

        const validMessage = validateMessage(
            messageInput
        );

        if (
            !validName ||
            !validEmail ||
            !validSubject ||
            !validMessage
        ) {

            if (formStatus) {

                formStatus.textContent =
                    'Please correct the errors above and try again.';

                formStatus.classList.remove('success');
                formStatus.classList.add('error');

            }

            return;
        }

        /* ==================================================
           LOADING STATE
           ================================================== */

        const originalText =
            submitButton.textContent;

        submitButton.disabled = true;

        submitButton.textContent =
            'Sending...';

        if (formStatus) {

            formStatus.textContent =
                'Sending your message...';

            formStatus.classList.remove(
                'success',
                'error'
            );
        }

        /* ==================================================
           TEMPORARY SIMULATION

           Replace this later with a real form service
           such as Formspree, EmailJS, or your backend.
           ================================================== */

        setTimeout(() => {

            submitButton.disabled = false;

            submitButton.textContent =
                originalText;

            if (formStatus) {

                formStatus.textContent =
                    'Thank you! Your message has been sent successfully.';

                formStatus.classList.remove('error');
                formStatus.classList.add('success');

            }

            contactForm.reset();

            contactForm
                .querySelectorAll('.is-valid')
                .forEach(input => {

                    input.classList.remove(
                        'is-valid'
                    );

                });

        }, 1500);

    });

}

/* ==========================================================
   START CONTACT FORM
   ========================================================== */

initContactForm();

/* ==========================================================
   END OF FILE
   ========================================================== */