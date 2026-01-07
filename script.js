document.addEventListener('DOMContentLoaded', () => {
    // Header Scroll Effect
    const header = document.querySelector('.header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Custom Cursor Effect (Simple glow follower)
    const cursor = document.querySelector('.cursor-glow');

    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
        cursor.style.opacity = '1';
    });

    document.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
    });

    // Smooth Scrolling for Anchors
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Intersection Observer for Fade-in Animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply animation classes to elements
    const fadeElements = document.querySelectorAll('.feature-card, .showcase-item, .section-title, .join-content');

    fadeElements.forEach((el, index) => {
        el.style.opacity = "0";
        el.style.transform = "translateY(30px)";
        el.style.transition = "all 0.6s cubic-bezier(0.16, 1, 0.3, 1)";
        // Stagger delay for grids
        if (el.classList.contains('feature-card') || el.classList.contains('showcase-item')) {
            el.style.transitionDelay = `${index % 3 * 0.1}s`;
        }
        observer.observe(el);
    });

    // Mobile Menu Toggle (Basic Implementation)
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('.nav');

    menuBtn.addEventListener('click', () => {
        const isMenuOpen = nav.style.display === 'flex';

        if (!isMenuOpen) {
            nav.style.display = 'flex';
            nav.style.position = 'fixed';
            nav.style.top = '70px';
            nav.style.left = '0';
            nav.style.width = '100%';
            nav.style.flexDirection = 'column';
            nav.style.backgroundColor = 'rgba(5, 5, 16, 0.95)';
            nav.style.padding = '20px 0';
            nav.style.backdropFilter = 'blur(10px)';
        } else {
            nav.style.display = ''; // Reset to css default
            nav.style.position = '';
            nav.style.flexDirection = '';
            nav.style.backgroundColor = '';
            nav.style.padding = '';
        }
    });

    // Contact Form Handling
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Simulation of form submission
            const btn = contactForm.querySelector('.submit-btn');
            const originalText = btn.querySelector('.btn-text').textContent;

            btn.querySelector('.btn-text').textContent = 'SENDING...';
            btn.style.opacity = '0.7';

            setTimeout(() => {
                btn.querySelector('.btn-text').textContent = 'MESSAGE SENT!';
                btn.style.opacity = '1';
                btn.style.backgroundColor = '#00f2ff';
                btn.style.color = '#000';

                contactForm.reset();

                setTimeout(() => {
                    btn.querySelector('.btn-text').textContent = originalText;
                    btn.style.backgroundColor = ''; // Reset to CSS default
                    btn.style.color = '';
                }, 3000);
            }, 1500);
        });
    }
});
