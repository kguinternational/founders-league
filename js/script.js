document.addEventListener("DOMContentLoaded", () => {

    // --- Navbar Scroll Effect ---
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- Mobile Menu Toggle ---
    const hamburger = document.getElementById('hamburger');
    const navLinks  = document.getElementById('navLinks');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('open');
            const icon = hamburger.querySelector('i');
            icon.className = navLinks.classList.contains('open')
                ? 'fas fa-times'
                : 'fas fa-bars';
        });

        // Close menu when a link is clicked
        navLinks.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('open');
                hamburger.querySelector('i').className = 'fas fa-bars';
            });
        });
    }

    // --- Scroll Reveal ---
    const revealEls = document.querySelectorAll(
        '.reveal, .reveal-group .card, .reveal-group .principle-card'
    );

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('active');
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0) translateX(0)';
            obs.unobserve(entry.target);
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach(el => observer.observe(el));

    // --- Form Submission ---
    const joinForm   = document.getElementById('joinForm');
    const formStatus = document.getElementById('formStatus');
    const submitBtn  = document.getElementById('submitBtn');

    if (joinForm) {
        joinForm.addEventListener('submit', (e) => {
            e.preventDefault();

            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
            submitBtn.disabled = true;

            setTimeout(() => {
                submitBtn.style.display = 'none';
                formStatus.innerHTML = `
                    <span style="color: var(--gold);">
                        <i class="fas fa-check-circle"></i>&nbsp;
                        You're on the list. We'll be in touch soon.
                    </span>`;
            }, 1800);
        });
    }

    // --- Pill tag hover interactivity ---
    const pills = document.querySelectorAll('.pill');
    pills.forEach(pill => {
        pill.addEventListener('click', () => {
            pills.forEach(p => p.classList.remove('pill-active'));
            pill.classList.add('pill-active');
        });
    });

});
