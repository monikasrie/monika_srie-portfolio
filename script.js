
// Scroll Animation Observer (Fade Up Effect)
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px" // Trigger slightly before the element is fully in view
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            if (entry.target.classList.contains('stat-number')) {
                animateValue(entry.target);
                observer.unobserve(entry.target); // Only animate stats once
            }
        }
    });
}, observerOptions);

// Observe elements
document.querySelectorAll('.animate-up').forEach(el => observer.observe(el));
document.querySelectorAll('.section-title').forEach(el => {
    el.classList.add('animate-up');
    observer.observe(el);
});
document.querySelectorAll('.stat-number').forEach(el => observer.observe(el));

// Number Counter Animation
function animateValue(obj) {
    const target = parseInt(obj.getAttribute('data-target'));
    const duration = 2000; // 2 seconds
    let startTime = null;

    function step(timestamp) {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        obj.innerHTML = Math.floor(progress * target);
        if (progress < 1) {
            window.requestAnimationFrame(step);
        } else {
            obj.innerHTML = target + '+'; // Append '+' sign
        }
    }
    window.requestAnimationFrame(step);
}

// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('toggle');
    });
}

// Add smooth scrolling for anchor links (if browser doesn't support scroll-behavior: smooth)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        // Close mobile menu if open
        if (navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            hamburger.classList.remove('toggle');
        }

        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80, // Adjust for fixed header
                behavior: 'smooth'
            });
        }
    });
});

// Custom Cursor Logic
const cursorDot = document.querySelector(".cursor-dot");
const cursorOutline = document.querySelector(".cursor-outline");
const cursorGlow = document.querySelector(".cursor-glow");

window.addEventListener("mousemove", (e) => {
    const posX = e.clientX;
    const posY = e.clientY;

    // Dot - Instant
    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    // Outline - Smooth
    cursorOutline.animate({
        left: `${posX}px`,
        top: `${posY}px`
    }, { duration: 500, fill: "forwards" });

    // Glow - Extra Smooth (Inertia)
    cursorGlow.animate({
        left: `${posX}px`,
        top: `${posY}px`
    }, { duration: 1200, fill: "forwards" });
});

// Hover effect for interactive elements
function setupInteractiveCursor() {
    const interactables = document.querySelectorAll('a, button, .btn-primary, .btn-secondary, .hamburger, .card, .project-card, .contact-btn');
    interactables.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorOutline.classList.add('hover');
        });
        el.addEventListener('mouseleave', () => {
            cursorOutline.classList.remove('hover');
        });
    });
}

setupInteractiveCursor();

