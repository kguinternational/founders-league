document.addEventListener("DOMContentLoaded", () => {
    
    // --- Navbar Scroll Effect ---
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(2, 5, 11, 0.9)';
            navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.5)';
        } else {
            navbar.style.background = 'var(--glass-bg)';
            navbar.style.boxShadow = 'none';
        }
    });

    // --- Mobile Menu Toggle ---
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            // Very simple toggle for mobile (could be enhanced, but works for the MVP)
            if (navLinks.style.display === 'flex') {
                navLinks.style.display = 'none';
            } else {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '100%';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.background = 'rgba(2, 5, 11, 0.95)';
                navLinks.style.padding = '20px';
                navLinks.style.borderBottom = '1px solid rgba(255, 255, 255, 0.1)';
            }
        });
    }

    // --- Scroll Reveal Animations ---
    const revealElements = document.querySelectorAll('.reveal, .reveal-group .card');
    
    const revealOptions = {
        threshold: 0.15, // 15% visible
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            
            entry.target.classList.add('active');
            
            // For group animations, just a slight tweak to ensure visibility
            if (entry.target.classList.contains('card')) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
            }
            
            observer.unobserve(entry.target);
        });
    }, revealOptions);

    revealElements.forEach(el => revealOnScroll.observe(el));


    // --- Form Submission Handling ---
    const joinForm = document.getElementById('joinForm');
    const formStatus = document.getElementById('formStatus');

    if (joinForm) {
        joinForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const btn = joinForm.querySelector('button[type="submit"]');
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
            btn.disabled = true;

            // Simulate backend request
            setTimeout(() => {
                btn.style.display = 'none';
                formStatus.innerHTML = '<span style="color: #00F4FF;"><i class="fas fa-check-circle"></i> Application received. You will be contacted via encrypted channels if selected.</span>';
            }, 1800);
        });
    }

});
