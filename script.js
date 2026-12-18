
document.addEventListener('DOMContentLoaded', function () {

    // =========================================
    // CUSTOM CURSOR
    // =========================================

    const customCursor = document.createElement('div');
    customCursor.className = 'custom-cursor is-hidden';
    document.body.appendChild(customCursor);

    let scrollTimer;
    let lastMouseX = 0;
    let lastMouseY = 0;
    let isScrolling = false;

    const pointerSelector =
        'a, button, .btn, .contact-link, .nav-links a, .contact-card';

    function updatePointerState(target) {
        const pointerTarget = target && target.closest(pointerSelector);

        customCursor.classList.toggle(
            'is-pointer',
            Boolean(pointerTarget) && !isScrolling
        );
    }

    document.addEventListener('mousemove', function (e) {

        lastMouseX = e.clientX;
        lastMouseY = e.clientY;

        customCursor.style.left = e.clientX + 'px';
        customCursor.style.top = e.clientY + 'px';

        customCursor.classList.remove('is-hidden');

        updatePointerState(e.target);

    });

    document.addEventListener('mouseleave', function () {
        customCursor.classList.add('is-hidden');
        customCursor.classList.remove('is-pointer');
    });

    document.addEventListener('mouseenter', function () {
        customCursor.classList.remove('is-hidden');
    });


    // =========================================
    // SCROLL EFFECT
    // =========================================

    window.addEventListener('scroll', function () {

        isScrolling = true;

        customCursor.classList.add('is-scrolling');
        customCursor.classList.remove('is-pointer');

        clearTimeout(scrollTimer);

        scrollTimer = setTimeout(function () {

            isScrolling = false;

            customCursor.classList.remove('is-scrolling');

            updatePointerState(
                document.elementFromPoint(lastMouseX, lastMouseY)
            );

        }, 180);

    }, { passive: true });


    // =========================================
    // SMOOTH ANCHOR SCROLLING
    // =========================================

    const nav = document.querySelector('nav');

    function headerOffset() {
        return nav ? nav.offsetHeight + 12 : 84;
    }

    document.querySelectorAll('a[href^="#"]').forEach(a => {

        a.addEventListener('click', function (e) {

            const href = this.getAttribute('href');

            if (!href || href === '#' || href === '#!') return;

            const target = document.querySelector(href);

            if (target) {

                e.preventDefault();

                const top =
                    target.getBoundingClientRect().top +
                    window.pageYOffset -
                    headerOffset();

                window.scrollTo({
                    top: top,
                    behavior: 'smooth'
                });

                history.replaceState(null, '', href);
            }

        });

    });


    // =========================================
    // MOBILE NAVIGATION
    // =========================================

    const navLinks = document.querySelector('.nav-links');

    if (window.innerWidth <= 768 && navLinks) {

        const allLinks = navLinks.querySelectorAll('a');

        allLinks.forEach(link => {

            link.addEventListener('click', function () {

                setTimeout(() => {
                    // Smooth scrolling handled separately.
                }, 100);

            });

        });

    }


    // =========================================
    // CLICK POPUP ANIMATION
    // =========================================

    const interactiveSelector =
        '.btn, .contact-link, .nav-links a, .contact-card';

    function applyPop(el) {

        if (!el) return;

        el.classList.remove('pop');
        el.classList.remove('pop-glow');

        void el.offsetWidth;

        el.classList.add('pop');
        el.classList.add('pop-glow');

        const tidy = () => {

            el.classList.remove('pop');
            el.classList.remove('pop-glow');

            el.removeEventListener('animationend', tidy);

        };

        el.addEventListener('animationend', tidy);

    }

    document.addEventListener('click', function (e) {

        const btn = e.target.closest(interactiveSelector);

        if (btn) applyPop(btn);

    });


    // =========================================
    // EMAILJS INITIALIZATION
    // =========================================

    if (typeof emailjs !== 'undefined') {

        emailjs.init({
            publicKey: 'YHx2zVVVy25AO_10u'
        });

    } else {

        console.error('EmailJS library not loaded.');

    }


    // =========================================
    // CONTACT MESSAGE FORM
    // =========================================

    const contactForm = document.getElementById('contactForm');

    if (contactForm) {

        contactForm.addEventListener('submit', function (e) {

            e.preventDefault();

            const sendBtn = document.getElementById('sendBtn');
            const formStatus = document.getElementById('formStatus');

            if (typeof emailjs === 'undefined') {

                formStatus.style.color = '#ef4444';

                formStatus.textContent =
                    'Email service unavailable. Please try again later.';

                return;
            }

            sendBtn.disabled = true;

            sendBtn.innerHTML =
                '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';

            formStatus.textContent = '';

            emailjs.sendForm(
    'service_c8qxjqr',
    'template_hjh6k5f',
    contactForm
)

            .then(function () {

                formStatus.style.color = '#22c55e';

                formStatus.textContent =
                    'Message sent successfully! Thank you for contacting me.';

                contactForm.reset();

            })

            .catch(function (error) {

                console.error('EmailJS Error:', error);

                formStatus.style.color = '#ef4444';

                formStatus.textContent =
                    'Failed to send message. Please try again.';

            })

            .finally(function () {

                sendBtn.disabled = false;

                sendBtn.innerHTML =
                    '<i class="fa-solid fa-paper-plane"></i> Send Message';

            });

        });

    }

});
