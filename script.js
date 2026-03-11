// Initialize AOS
AOS.init({
    duration: 1000,
    once: true,
    offset: 50
});

// Navbar Scroll Effect
window.onscroll = function () {
    const navbar = document.querySelector('.navbar');
    const backToTop = document.getElementById('backToTop');

    if (window.scrollY > 50) {
        navbar.style.padding = '5px 0';
        navbar.classList.add('shadow-lg');
    } else {
        navbar.style.padding = '15px 0';
        navbar.classList.remove('shadow-lg');
    }

    // Show/Hide Back to Top button
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }
};

// Smooth Scroll for Internal Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        // Ignore data-bs-target attributes for modals/accordions
        if (targetId !== "#" && !targetId.includes('.html') && !this.hasAttribute('data-bs-toggle')) {
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Back to Top functionality
document.getElementById('backToTop').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Counter Animation Logic for Quick Stats
document.addEventListener('DOMContentLoaded', () => {
    const counters = document.querySelectorAll('.stat-counter');
    if (counters.length > 0) {
        const counterObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = entry.target;
                    const endValue = parseInt(target.getAttribute('data-target'));
                    const suffix = target.getAttribute('data-suffix') || '';
                    let startValue = 0;
                    const duration = 2000;
                    const increment = endValue / (duration / 16); // Rough calculation for 60fps

                    const updateCounter = () => {
                        startValue += increment;
                        if (startValue < endValue) {
                            target.innerText = Math.ceil(startValue) + suffix;
                            requestAnimationFrame(updateCounter);
                        } else {
                            target.innerText = endValue + suffix;
                        }
                    };
                    updateCounter();
                    observer.unobserve(target); // Run only once
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(counter => {
            counterObserver.observe(counter);
        });
    }

    // Typed.js Initialization (if element exists)
    if (document.getElementById('typed-headline') && typeof Typed !== 'undefined') {
        new Typed('#typed-headline', {
            strings: ["Explore the Mystical", "Discover the Hidden", "Experience Dinagat"],
            typeSpeed: 60,
            backSpeed: 40,
            backDelay: 2000,
            loop: true,
            showCursor: true,
            cursorChar: '|'
        });
    }
});