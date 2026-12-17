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

    // ===== PROJECTS DATA & SHOW MORE / SHOW LESS =====
    const INITIAL_VISIBLE_PROJECTS = 6;
    const DEFAULT_GITHUB_URL = 'https://github.com/rishita7558';

    const projectsData = [
        {
            title: 'Meterline – LLM Cost Optimizer',
            description: 'A no-login LLM API cost auditing platform that analyzes production workloads and identifies potential savings across multiple model providers. Features deterministic cost calculations, model downgrade recommendations, prompt caching, batch pricing analysis, complexity-based routing, and shareable cost reports.',
            tags: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Groq', 'Zod', 'Vercel'],
            githubUrl: 'https://github.com/rishita7558/LLM-Cost-Optimizer',
            demoUrl: 'https://llm-cost-optimizer-wine.vercel.app/'
        },
        {
            title: 'Agentic Virtual Classroom',
            description: 'An AI-driven academic platform built on a three-server microservices architecture, featuring RAG-powered course assistance, conversational memory, adaptive teaching, and hybrid LLM inference with cloud and local AI models.',
            tags: ['React.js', 'Node.js', 'MongoDB', 'FAISS', 'Groq', 'HuggingFace', 'Ollama'],
            githubUrl: 'https://github.com/rishita7558/Project-Eval-Tool'
        },
        {
            title: 'FinSense - Financial Conversation Intelligence',
            description: 'An AI-powered financial conversation analysis platform supporting batch audio processing and real-time speech streaming. Leverages Whisper-based transcription, NLP-driven insight extraction, and WebSocket-powered updates to identify topics, intent, sentiment, risks, and financial entities, with persistent conversation history.',
            tags: ['Python', 'FastAPI', 'Streamlit', 'WebSockets', 'MongoDB', 'Redis', 'Docker', 'OpenAI Whisper Large V3'],
            githubUrl: 'https://github.com/rishita7558',
            demoUrl: 'https://finsense-frontend.onrender.com'
        },
        {
            title: 'StudySync',
            description: 'A gamified, AI-powered student productivity platform featuring intelligent study planning, syllabus extraction using Google Gemini, personalized learning analytics, RPG-style progression, and real-time collaborative study rooms. Includes burnout prediction, subject mastery visualizations, and social accountability features.',
            tags: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'Gemini', 'Socket.io', 'Recharts'],
            githubUrl: 'https://github.com/rishita7558/StudySync'
        },
        {
            title: 'Multilingual Polarization Detection',
            description: 'A multilingual framework for online polarization detection using transformer embeddings with multi-label classification and threshold calibration.',
            tags: ['XLM-RoBERTa', 'MiniLM', 'Scikit-learn', 'HuggingFace'],
            githubUrl: 'https://github.com/rishita7558/multilingual-polarization-detection'
        },
        {
            title: 'BugBounty Arena',
            description: 'An interactive coding security and debugging sandbox where users identify and fix vulnerabilities, concurrency issues, and DSA edge cases across 9 programming languages. Features AI-generated challenges, isolated code execution, automated evaluation, and privacy-focused browser-side persistence.',
            tags: ['HTML', 'CSS', 'JavaScript', 'React', 'Vite', 'TypeScript', 'Node.js', 'Express', 'Dexie.js', 'IndexedDB'],
            githubUrl: 'https://github.com/rishita7558/BugBounty',
            demoUrl: 'https://bugbounty-arena-ks8v.onrender.com'
        },
        {
            title: 'Project AetherHUD',
            description: 'A real-time hand gesture recognition system that enables system-wide Windows desktop control through computer vision. Combines MediaPipe hand tracking, adaptive cursor smoothing, finite-state gesture recognition, and native OS controls with an interactive sci-fi HUD overlay for mouse navigation, scrolling, media control, and system interactions.',
            tags: ['Python', 'MediaPipe', 'PyQt6', 'PyAutoGUI', 'Pycaw', 'Win32 API', 'NumPy'],
            githubUrl: 'https://github.com/rishita7558/aetherHUD'
        },
        {
            title: 'US Macro & CBSI Time Series Forecasting',
            description: 'An end-to-end time-series forecasting pipeline combining US macroeconomic indicators with a Google Trends-derived sentiment index (CBSI). Implements data preprocessing, cubic-spline interpolation, stationarity analysis, and comparative forecasting using statistical, machine learning, and deep learning models to predict short-term interest rates.',
            tags: ['Python', 'Pandas', 'NumPy', 'SciPy', 'Statsmodels', 'XGBoost', 'Scikit-learn', 'PyTorch', 'Jupyter'],
            githubUrl: 'https://github.com/rishita7558/Central-Bank-Interest-Rate-Policy-Prediction'
        },
        {
            title: 'SecureVault',
            description: 'A terminal-based credential management system built in modern C++14, featuring master-password authentication, encrypted local vault storage, password generation, credential search, and backup and restore functionality. Implements modular architecture, RAII, atomic file persistence, and automatic session lockout.',
            tags: ['C++14', 'STL', 'CMake', 'OOP', 'File I/O', 'Unit Testing'],
            githubUrl: 'https://github.com/rishita7558/SecureVault'
        },
        {
            title: 'US Macro & Sentiment Forecasting',
            description: 'An end-to-end time-series forecasting pipeline combining US macroeconomic indicators with a Google Trends-derived Central Bank Sentiment Index (CBSI), comparing statistical, machine learning, and deep learning models to forecast short-term interest rates.',
            tags: ['Python', 'PyTorch', 'SciPy', 'Pandas'],
            githubUrl: 'https://github.com/rishita7558/Central-Bank-Interest-Rate-Policy-Prediction'
        },
        {
            title: 'Exam Seating Arrangement',
            description: 'A full-stack seating allocation system with constraint-based seat allocation, CSV preprocessing, and automated Excel seating plans with room layouts.',
            tags: ['React.js', 'FastAPI', 'Python', 'Tailwind'],
            githubUrl: 'https://github.com/rishita7558/Seating-Arrangement',
            demoUrl: 'https://seating-arrangement-3415.onrender.com'
        },
        {
            title: 'Automated Timetable Generator',
            description: 'A CSV-driven academic timetable generation system with intelligent course scheduling, classroom allocation, and Flask-based visualization with Excel export.',
            tags: ['Python', 'Flask', 'JavaScript', 'HTML/CSS'],
            githubUrl: 'https://github.com/rishita7558/timetable-generator-Logic-Beyond'
        }
    ];

    const projectsGrid = document.getElementById('projectsGrid');
    const projectsToggleWrapper = document.getElementById('projectsToggleWrapper');
    const projectsToggleBtn = document.getElementById('projectsToggleBtn');
    let showAllProjects = false;

    function createProjectCard(project) {
        const card = document.createElement('div');
        card.className = 'project-card reveal';

        const header = document.createElement('div');
        header.className = 'project-card-header';

        const folderIcon = document.createElement('i');
        folderIcon.className = 'fa-solid fa-folder-open folder-icon';

        const links = document.createElement('div');
        links.className = 'project-card-links';

        const githubLink = document.createElement('a');
        githubLink.href = project.githubUrl || DEFAULT_GITHUB_URL;
        githubLink.target = '_blank';
        githubLink.rel = 'noopener noreferrer';
        githubLink.setAttribute('aria-label', `${project.title} GitHub repository`);
        githubLink.title = project.githubUrl ? 'View Repository' : 'GitHub Profile';
        githubLink.innerHTML = '<i class="fa-brands fa-github"></i>';
        links.appendChild(githubLink);

        if (project.demoUrl) {
            const demoLink = document.createElement('a');
            demoLink.href = project.demoUrl;
            demoLink.target = '_blank';
            demoLink.rel = 'noopener noreferrer';
            demoLink.setAttribute('aria-label', `${project.title} live demo`);
            demoLink.title = 'Live Demo';
            demoLink.innerHTML = '<i class="fa-solid fa-arrow-up-right-from-square"></i>';
            links.appendChild(demoLink);
        }

        header.appendChild(folderIcon);
        header.appendChild(links);

        const body = document.createElement('div');
        body.className = 'project-card-body';

        const title = document.createElement('h3');
        title.textContent = project.title;

        const description = document.createElement('p');
        description.textContent = project.description;

        const tags = document.createElement('div');
        tags.className = 'project-card-tags';
        project.tags.forEach(tagText => {
            const tag = document.createElement('span');
            tag.textContent = tagText;
            tags.appendChild(tag);
        });

        body.appendChild(title);
        body.appendChild(description);
        body.appendChild(tags);

        card.appendChild(header);
        card.appendChild(body);
        return card;
    }

    function updateToggleButton() {
        if (!projectsToggleWrapper || !projectsToggleBtn) return;

        if (projectsData.length <= INITIAL_VISIBLE_PROJECTS) {
            projectsToggleWrapper.hidden = true;
            return;
        }

        projectsToggleWrapper.hidden = false;
        projectsToggleBtn.setAttribute('aria-expanded', String(showAllProjects));
        const label = projectsToggleBtn.querySelector('.toggle-label');
        if (label) {
            label.textContent = showAllProjects ? 'Show Less' : 'Show More';
        }
    }

    function renderInitialProjects() {
        if (!projectsGrid) return;
        projectsGrid.innerHTML = '';
        const initialProjects = projectsData.slice(0, INITIAL_VISIBLE_PROJECTS);
        initialProjects.forEach(project => {
            const card = createProjectCard(project);
            projectsGrid.appendChild(card);
            revealObserver.observe(card);
        });
        updateToggleButton();
    }

    if (projectsGrid) {
        renderInitialProjects();
    }

    if (projectsToggleBtn && projectsGrid) {
        projectsToggleBtn.addEventListener('click', () => {
            showAllProjects = !showAllProjects;

            if (showAllProjects) {
                const extraProjects = projectsData.slice(INITIAL_VISIBLE_PROJECTS);
                extraProjects.forEach(project => {
                    const card = createProjectCard(project);
                    projectsGrid.appendChild(card);
                    window.requestAnimationFrame(() => {
                        card.classList.add('active');
                    });
                });
            } else {
                while (projectsGrid.children.length > INITIAL_VISIBLE_PROJECTS) {
                    projectsGrid.removeChild(projectsGrid.lastElementChild);
                }
                projectsToggleBtn.scrollIntoView({
                    behavior: reducedMotionQuery.matches ? 'auto' : 'smooth',
                    block: 'nearest'
                });
            }

            updateToggleButton();
        });
    }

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