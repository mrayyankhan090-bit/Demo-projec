document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    const headerActions = document.querySelector('.header-actions');
    const navLinks = document.querySelectorAll('.main-nav .nav-list a');
    const headerContainer = document.querySelector('.main-header .container');

    // Mobile menu toggle
    menuToggle.addEventListener('click', () => {
        mainNav.classList.toggle('active');
        headerActions.classList.toggle('active');
        menuToggle.classList.toggle('active');
        headerContainer.classList.toggle('menu-open'); // To control header-actions display
    });

    // Close mobile menu when a nav link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mainNav.classList.remove('active');
            headerActions.classList.remove('active');
            menuToggle.classList.remove('active');
            headerContainer.classList.remove('menu-open');
        });
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Account for fixed header height
                const headerOffset = document.querySelector('.main-header').offsetHeight;
                const elementPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
                const offsetPosition = elementPosition - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Scroll Reveal Animation using Intersection Observer
    const animateOnScroll = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    };

    const observerOptions = {
        root: null, // viewport
        rootMargin: '0px',
        threshold: 0.1 // Trigger when 10% of the item is visible
    };

    // Select elements to animate
    const sectionsToAnimate = document.querySelectorAll('.hero-content, .feature-card, .step-card, .testimonial-card, .cta-section h2, .cta-section p, .cta-section .btn');

    const observer = new IntersectionObserver(animateOnScroll, observerOptions);

    sectionsToAnimate.forEach(section => {
        // The base class 'scroll-animate' is already added in HTML for these elements
        observer.observe(section);
    });
});
