document.addEventListener('DOMContentLoaded', () => {
    const mobileMenu = document.getElementById('mobile-menu');
    const navList = document.getElementById('navList');
    const navLinks = navList.querySelectorAll('a');

    // Toggle mobile menu visibility and animation
    mobileMenu.addEventListener('click', () => {
        navList.classList.toggle('active');
        mobileMenu.classList.toggle('active');
    });

    // Close mobile menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navList.classList.remove('active');
            mobileMenu.classList.remove('active');
        });
    });

    // Smooth scrolling for anchor links (if not using CSS scroll-behavior: smooth)
    // This JavaScript approach offers more control and fallback for older browsers.
    // Since scroll-behavior: smooth is in CSS, this JS block is commented out for simplicity
    // and to avoid potential conflicts, but demonstrates how it could be done.

    // document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    //     anchor.addEventListener('click', function (e) {
    //         e.preventDefault();

    //         document.querySelector(this.getAttribute('href')).scrollIntoView({
    //             behavior: 'smooth'
    //         });
    //     });
    // });

    // Optional: Add 'active' class to current nav link on scroll
    const sections = document.querySelectorAll('section');
    const headerHeight = document.querySelector('.header').offsetHeight;

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - headerHeight - 20; // Adjust offset for fixed header
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // Initialize active class for home section on load
    const homeLink = document.querySelector('.nav-list a[href="#home"]');
    if (homeLink) {
        homeLink.classList.add('active');
    }
});
