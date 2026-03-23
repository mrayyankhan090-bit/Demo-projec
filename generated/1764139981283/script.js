document.addEventListener('DOMContentLoaded', () => {
    // --- Mobile Navigation Toggle ---
    const navToggle = document.querySelector('.nav-toggle');
    const mainNav = document.querySelector('.main-nav');
    const navLinks = document.querySelectorAll('.main-nav .nav-link');

    navToggle.addEventListener('click', () => {
        mainNav.classList.toggle('active');
        navToggle.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mainNav.classList.contains('active')) {
                mainNav.classList.remove('active');
                navToggle.classList.remove('active');
            }
        });
    });

    // --- Smooth Scrolling for Navigation Links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            const headerOffset = document.querySelector('.main-header').offsetHeight;
            const elementPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
            const offsetPosition = elementPosition - headerOffset - 20; // Added extra padding

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        });
    });

    // --- Active Navigation Link Highlighting ---
    const sections = document.querySelectorAll('section');
    const header = document.querySelector('.main-header');
    const navHeight = header.offsetHeight;

    const activateNavLink = (id) => {
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${id}`) {
                link.classList.add('active');
            }
        });
    };

    const observerOptions = {
        root: null,
        rootMargin: `-${navHeight}px 0px -${window.innerHeight - navHeight - 100}px 0px`,
        threshold: 0
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                activateNavLink(entry.target.id);
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });

    // Ensure Home is active on page load if at top
    if (window.scrollY === 0) {
        activateNavLink('hero');
    }

    // --- Typing Effect for Hero Section ---
    const professionElement = document.querySelector('.hero-profession');
    const professions = ["Web Developer", "UI/UX Designer", "Front-End Enthusiast", "Back-End Developer"];
    let professionIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100; // milliseconds

    function type() {
        const currentProfession = professions[professionIndex];
        if (isDeleting) {
            professionElement.textContent = currentProfession.substring(0, charIndex--);
        } else {
            professionElement.textContent = currentProfession.substring(0, charIndex++);
        }

        let typeDelay = typingSpeed;

        if (!isDeleting && charIndex === currentProfession.length + 1) {
            typeDelay = 2000; // Pause at end of word
            isDeleting = true;
        } else if (isDeleting && charIndex === -1) {
            isDeleting = false;
            professionIndex = (professionIndex + 1) % professions.length;
            typeDelay = 500; // Pause before typing next word
        }

        setTimeout(type, typeDelay);
    }
    type(); // Start the typing effect

    // --- Scroll To Top Button ---
    const scrollToTopBtn = document.getElementById('scrollToTopBtn');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) { // Show button after scrolling 300px
            scrollToTopBtn.style.display = 'block';
        } else {
            scrollToTopBtn.style.display = 'none';
        }
    });

    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // --- Contact Form Submission (Example) ---
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('form-status');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        // In a real application, you would send this data to a backend server
        console.log('Form Submitted:', { name, email, message });

        formStatus.textContent = 'Thank you for your message! I will get back to you soon.';
        formStatus.style.color = 'var(--accent-color)';
        contactForm.reset();

        // Optionally clear status message after a few seconds
        setTimeout(() => {
            formStatus.textContent = '';
        }, 5000);
    });
});