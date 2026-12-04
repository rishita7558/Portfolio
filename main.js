/* ===== PORTFOLIO MAIN JAVASCRIPT ===== */
document.addEventListener('DOMContentLoaded', () => {

    // ===== TYPED.JS INITIALIZATION =====
    new Typed('.typed-text', {
        strings: [
            'Problem Solver',
            'Machine Learning Enthusiast',
            'Full-Stack Developer',
            'AI Research Enthusiast'
        ],
        typeSpeed: 60,
        backSpeed: 35,
        backDelay: 1800,
        startDelay: 300,
        loop: true,
        showCursor: true,
        cursorChar: '|'
    });

    // ===== THEME TOGGLE =====
    const themeToggle = document.getElementById('themeToggle');
    const html = document.documentElement;
    const themeIcon = themeToggle ? themeToggle.querySelector('i') : null;

    function getSystemTheme() {
        return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    }

    function applyTheme(theme) {
        html.setAttribute('data-theme', theme);
        if (themeIcon) {
            themeIcon.className = theme === 'dark' ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
        }
        const metaTheme = document.querySelector('meta[name="theme-color"]');
        if (metaTheme) {
            metaTheme.setAttribute('content', theme === 'dark' ? '#171613' : '#F3EFE7');
        }
    }

    // Initialize based on saved preference or system preference
    const savedTheme = localStorage.getItem('portfolio-theme');
    const initialTheme = savedTheme || getSystemTheme();
    applyTheme(initialTheme);

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const current = html.getAttribute('data-theme') || 'dark';
            const next = current === 'dark' ? 'light' : 'dark';
            localStorage.setItem('portfolio-theme', next);
            applyTheme(next);
        });
    }

    // Listen to system preference changes if no manual preference is saved
    if (window.matchMedia) {
        window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', (e) => {
            if (!localStorage.getItem('portfolio-theme')) {
                applyTheme(e.matches ? 'light' : 'dark');
            }
        });
    }

    // ===== MOBILE NAVIGATION =====
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    const navOverlay = document.getElementById('navOverlay');
    const navAnchors = navLinks.querySelectorAll('a');

    function toggleNav() {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('open');
        navOverlay.classList.toggle('show');
        document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
    }

    hamburger.addEventListener('click', toggleNav);
    navOverlay.addEventListener('click', toggleNav);

    navAnchors.forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('open')) {
                toggleNav();
            }
        });
    });

    // ===== ACTIVE NAV LINK ON SCROLL =====
    const sections = document.querySelectorAll('section[id]');
    const waveScrollTrack = document.getElementById('waveScrollTrack');
    const waveStickyStage = document.getElementById('waveStickyStage');
    const waveRevealLayer = document.getElementById('waveRevealLayer');
    const waveSvg = document.getElementById('waveSvg');
    const waveFarPath = document.getElementById('waveFarPath');
    const waveBackPath = document.getElementById('waveBackPath');
    const wavePath = document.getElementById('wavePath');
    const waveCrest = document.getElementById('waveCrest');
    const heroSection = document.getElementById('home');
    const reducedMotionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };

    function activateNavOnScroll() {
        const scrollY = window.scrollY + 120;

        sections.forEach(section => {
            const sectionId = section.getAttribute('id');
            const navLink = navLinks.querySelector(`a[href="#${sectionId}"]`);
            if (!navLink) return;

            let sectionTop;
            let sectionHeight;

            if (sectionId === 'home' && waveScrollTrack && waveRevealLayer && !reducedMotionQuery.matches) {
                sectionTop = waveScrollTrack.getBoundingClientRect().top + window.scrollY;
                sectionHeight = waveRevealLayer.getBoundingClientRect().top + window.scrollY - sectionTop;
            } else {
                sectionTop = section.getBoundingClientRect().top + window.scrollY;
                sectionHeight = section.offsetHeight;
            }

            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                navAnchors.forEach(a => a.classList.remove('active'));
                navLink.classList.add('active');
            }
        });
    }

    // Ensure #home links always scroll cleanly to the top of the sticky track
    document.querySelectorAll('a[href="#home"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: reducedMotionQuery.matches ? 'auto' : 'smooth'
            });
        });
    });

    // ===== LIQUID WAVE SCROLL TRANSITION ("POUR GLASS" OCEAN REVEAL) =====
    let waveRafId = null;
    let ambientRunning = false;

    function buildOceanWaveCurve(ampScale, scrollPhase, timePhase, damp) {
        const baseY = 120;
        const segments = 8;
        const step = 1440 / segments;
        const dx = step / 3;
        const amp = 104 * ampScale * damp;
        const pts = [];

        for (let i = 0; i <= segments; i++) {
            const u = i / segments;
            // Trochoidal shaping: sharper peaked crests and broader, calmer troughs
            const primary = Math.pow(0.5 + 0.5 * Math.sin(u * Math.PI * 2.4 + scrollPhase + timePhase), 1.55);
            const crossSwell = Math.pow(0.5 + 0.5 * Math.sin(u * Math.PI * 4.3 - scrollPhase * 0.75 + timePhase * 1.35), 1.4);
            const ripple = 0.5 + 0.5 * Math.sin(u * Math.PI * 7.1 + scrollPhase * 1.3 - timePhase * 1.8);
            const combined = 0.58 * primary + 0.28 * crossSwell + 0.14 * ripple;

            const y = Math.max(4, Math.min(baseY, baseY - amp * combined));
            pts.push(y);
        }

        const slopes = pts.map((_, i) => {
            if (i === 0) return (pts[1] - pts[0]) * 0.32;
            if (i === segments) return (pts[segments] - pts[segments - 1]) * 0.32;
            return (pts[i + 1] - pts[i - 1]) * 0.18;
        });

        let d = `M 0 ${pts[0].toFixed(2)}`;
        for (let i = 0; i < segments; i++) {
            const x0 = i * step;
            const x1 = (i + 1) * step;
            const cp1y = pts[i] + slopes[i];
            const cp2y = pts[i + 1] - slopes[i + 1];
            d += ` C ${(x0 + dx).toFixed(1)} ${cp1y.toFixed(2)}, ${(x1 - dx).toFixed(1)} ${cp2y.toFixed(2)}, ${x1} ${pts[i + 1].toFixed(2)}`;
        }
        return d;
    }

    function updateWaveTransition(now) {
        waveRafId = null;

        if (!waveScrollTrack || !waveStickyStage || !waveRevealLayer || !waveSvg || !wavePath || !heroSection) {
            ambientRunning = false;
            return;
        }

        if (reducedMotionQuery.matches) {
            heroSection.style.transform = '';
            heroSection.style.opacity = '';
            ambientRunning = false;
            return;
        }

        const stageHeight = waveStickyStage.offsetHeight || window.innerHeight;
        const waveHeight = waveSvg.getBoundingClientRect().height || 150;
        const startTop = stageHeight + waveHeight;
        const revealTop = waveRevealLayer.getBoundingClientRect().top;
        const rawProgress = startTop > 0 ? (startTop - revealTop) / startTop : 1;
        const progress = Math.min(1, Math.max(0, rawProgress));

        // Hero subtle upward parallax & scale/opacity dampening
        const heroTranslateY = -(progress * 42);
        const heroScale = 1 - progress * 0.045;
        const heroOpacity = 1 - progress * 0.45;
        heroSection.style.transform = `translate3d(0, ${heroTranslateY.toFixed(2)}px, 0) scale(${heroScale.toFixed(4)})`;
        heroSection.style.opacity = heroOpacity.toFixed(3);

        // Ocean swells with (1 - progress^3) amplitude flattening
        const damp = 1 - Math.pow(progress, 3);
        const scrollPhase = progress * Math.PI * 2.8;
        const timePhase = (typeof now === 'number' ? now : performance.now()) * 0.0014;

        const frontCurve = buildOceanWaveCurve(0.92, scrollPhase, timePhase, damp);
        wavePath.setAttribute('d', `${frontCurve} L 1440 120 L 0 120 Z`);

        if (waveBackPath) {
            const backCurve = buildOceanWaveCurve(1.06, scrollPhase - 1.05, -timePhase * 0.85, damp);
            waveBackPath.setAttribute('d', `${backCurve} L 1440 120 L 0 120 Z`);
            waveBackPath.style.opacity = (0.85 * damp).toFixed(3);
        }

        if (waveFarPath) {
            const farCurve = buildOceanWaveCurve(1.18, scrollPhase + 1.4, timePhase * 0.6, damp);
            waveFarPath.setAttribute('d', `${farCurve} L 1440 120 L 0 120 Z`);
            waveFarPath.style.opacity = (0.45 * damp).toFixed(3);
        }

        if (waveCrest) {
            waveCrest.setAttribute('d', frontCurve);
            waveCrest.style.opacity = (0.5 * damp).toFixed(3);
        }

        // Gentle ambient ocean roll while mid-transition; stops at rest (0 or 1)
        if (progress > 0 && progress < 1) {
            ambientRunning = true;
            waveRafId = window.requestAnimationFrame(updateWaveTransition);
        } else {
            ambientRunning = false;
        }
    }

    function requestWaveUpdate() {
        if (!waveRafId && !ambientRunning) {
            waveRafId = window.requestAnimationFrame(updateWaveTransition);
        }
    }

    window.addEventListener('scroll', () => {
        activateNavOnScroll();
        requestWaveUpdate();
    }, { passive: true });

    window.addEventListener('resize', () => {
        activateNavOnScroll();
        requestWaveUpdate();
    }, { passive: true });

    if (reducedMotionQuery.addEventListener) {
        reducedMotionQuery.addEventListener('change', updateWaveTransition);
    }

    // Initial sync on load
    activateNavOnScroll();
    updateWaveTransition();

    // ===== SCROLL REVEAL (IntersectionObserver) =====
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // ===== HEADER SCROLL EFFECT =====
    const header = document.getElementById('header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 30) {
            header.style.boxShadow = '0 4px 16px var(--shadow-color)';
        } else {
            header.style.boxShadow = 'none';
        }
    });

    // ===== CONTACT FORM =====
    const contactForm = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';

        const formData = {
            access_key: "96b7c0d0-5475-40d1-985c-e97d308b209e", 
            name: document.getElementById('contactName').value,
            email: document.getElementById('contactEmail').value,
            subject: document.getElementById('contactSubject').value,
            message: document.getElementById('contactMessage').value
        };

        fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(formData)
        })
        .then(async (response) => {
            if (response.status === 200) {
                showToast('Message sent successfully! I\'ll get back to you soon. ✨');
                contactForm.reset();
            } else {
                showToast('Failed to send message. Please try again later.');
            }
        })
        .catch(error => {
            showToast('Something went wrong. Please check your connection.');
        })
        .finally(() => {
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i> Send Message';
        });
    });

    // ===== TOAST NOTIFICATION =====
    function showToast(message) {
        const toast = document.getElementById('toast');
        const toastMessage = document.getElementById('toastMessage');
        toastMessage.textContent = message;
        toast.classList.add('show');

        setTimeout(() => {
            toast.classList.remove('show');
        }, 4000);
    }



});