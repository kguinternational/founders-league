document.addEventListener("DOMContentLoaded", () => {

    // ─── LIVE CLOCK ───
    const clock = document.getElementById('clock');
    function updateClock() {
        if (!clock) return;
        const now = new Date();
        let h = now.getHours(), m = now.getMinutes(), s = now.getSeconds();
        const ampm = h >= 12 ? 'PM' : 'AM';
        h = h % 12 || 12;
        clock.textContent = `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')} ${ampm}`;
    }
    updateClock();
    setInterval(updateClock, 1000);

    // ─── NAVBAR SCROLL ───
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        navbar?.classList.toggle('scrolled', window.scrollY > 60);
    });

    // ─── MOBILE MENU ───
    const hamburger = document.getElementById('hamburger');
    const navLinks  = document.getElementById('navLinks');
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('open');
            hamburger.querySelector('i').className = navLinks.classList.contains('open')
                ? 'fas fa-times' : 'fas fa-bars';
        });
        navLinks.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('open');
                hamburger.querySelector('i').className = 'fas fa-bars';
            });
        });
    }

    // ─── SCROLL REVEAL ───
    const revealEls = document.querySelectorAll(
        '.reveal, .reveal-group .mission-card, .reveal-group .stat-card, ' +
        '.reveal-group .principle-card, .reveal-group .host-card'
    );
    const revealObs = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('active');
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            obs.unobserve(entry.target);
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => revealObs.observe(el));

    // ─── RADIO CONSOLE PLAY/PAUSE ───
    const playBtn     = document.getElementById('playBtn');
    const playIcon    = document.getElementById('playIcon');
    const radioConsole = document.querySelector('.radio-console');
    const progressFill = document.getElementById('progressFill');
    const radioTime   = document.getElementById('radioTime');

    let playing = false;
    let progress = 0;
    let progressTimer = null;
    const FAKE_DURATION = 3480; // 58:00 in seconds

    function formatTime(secs) {
        const m = Math.floor(secs / 60);
        const s = secs % 60;
        return `${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
    }

    if (playBtn) {
        playBtn.addEventListener('click', () => {
            playing = !playing;
            playIcon.className = playing ? 'fas fa-pause' : 'fas fa-play';
            radioConsole?.classList.toggle('playing', playing);

            if (playing) {
                progressTimer = setInterval(() => {
                    progress = Math.min(progress + 1, FAKE_DURATION);
                    const pct = (progress / FAKE_DURATION) * 100;
                    if (progressFill) progressFill.style.width = pct + '%';
                    if (radioTime) radioTime.textContent = formatTime(progress);
                    if (progress >= FAKE_DURATION) {
                        clearInterval(progressTimer);
                        playing = false;
                        playIcon.className = 'fas fa-play';
                        radioConsole?.classList.remove('playing');
                    }
                }, 1000);
            } else {
                clearInterval(progressTimer);
            }
        });
    }

    // Prev/next reset or skip
    document.getElementById('prevBtn')?.addEventListener('click', () => {
        progress = 0;
        if (progressFill) progressFill.style.width = '0%';
        if (radioTime) radioTime.textContent = '00:00';
    });
    document.getElementById('nextBtn')?.addEventListener('click', () => {
        // Tease — coming soon
        if (radioTime) radioTime.textContent = 'EP 002 — Soon';
    });

    // ─── WAITLIST FORM ───
    const joinForm  = document.getElementById('joinForm');
    const formStatus = document.getElementById('formStatus');
    const submitBtn = document.getElementById('submitBtn');

    if (joinForm) {
        joinForm.addEventListener('submit', e => {
            e.preventDefault();
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
            submitBtn.disabled = true;
            setTimeout(() => {
                submitBtn.style.display = 'none';
                formStatus.innerHTML = `<span style="color:var(--gold);">
                    <i class="fas fa-check-circle"></i>&nbsp;
                    You're on the list. We'll be in touch soon.
                </span>`;
            }, 1800);
        });
    }

    // ─── CHIP INTERACTIVITY ───
    document.querySelectorAll('.chip').forEach(chip => {
        chip.addEventListener('click', () => {
            document.querySelectorAll('.chip').forEach(c => c.classList.remove('c-gold'));
            chip.classList.add('c-gold');
        });
    });

});
