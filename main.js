// --- Sound Toggle: Unmute/mute the hero video ---
const video = document.getElementById('hero-video');
const soundBtn = document.getElementById('sound-toggle');

if (video && soundBtn) {
    const iconMuted = soundBtn.querySelector('.icon-muted');
    const iconUnmuted = soundBtn.querySelector('.icon-unmuted');

    // Start muted (required by browsers for autoplay)
    video.muted = true;

    soundBtn.addEventListener('click', () => {
        video.muted = !video.muted;

        if (video.muted) {
            iconMuted.style.display = 'block';
            iconUnmuted.style.display = 'none';
        } else {
            iconMuted.style.display = 'none';
            iconUnmuted.style.display = 'block';
        }
    });

    // Prevent body scroll on home page
    document.body.classList.add('home-page');
}

// --- Mission page: scroll reveal animations ---
function initScrollReveal() {
    const cards = document.querySelectorAll('.mission-card');
    const timelineItems = document.querySelectorAll('.timeline-item');

    if (cards.length === 0 && timelineItems.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Stagger the animation slightly
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 80);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    cards.forEach(card => observer.observe(card));
    timelineItems.forEach(item => observer.observe(item));
}

// --- Navbar background on scroll (mission page) ---
function initNavbarScroll() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }, { passive: true });
}

// --- Animated stat counters ---
function initStatCounters() {
    const statNumbers = document.querySelectorAll('.stat-number');
    if (statNumbers.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.getAttribute('data-target'));
                const suffix = el.getAttribute('data-suffix') || '';
                const duration = 2000;
                const start = performance.now();

                function animate(now) {
                    const elapsed = now - start;
                    const progress = Math.min(elapsed / duration, 1);
                    // Ease out cubic
                    const eased = 1 - Math.pow(1 - progress, 3);
                    const current = Math.round(eased * target);
                    el.textContent = current.toLocaleString() + suffix;

                    if (progress < 1) {
                        requestAnimationFrame(animate);
                    }
                }

                requestAnimationFrame(animate);
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(el => observer.observe(el));
}

// Init on DOM ready
document.addEventListener('DOMContentLoaded', () => {
    initScrollReveal();
    initNavbarScroll();
    initStatCounters();
});
