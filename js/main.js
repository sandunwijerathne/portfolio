/* ============================================
   PREMIUM PROFESSIONAL PORTFOLIO - JS
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ─── LOADER ────────────────────────────────────────────────────────────
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.classList.add('hidden');
        triggerFadeUp();
        animateStats();
    }, 900);

    // ─── AUDIO SYSTEM (JARVIS UI SOUNDS) ───────────────────────────────────
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    let audioCtx = null;

    function getAudioCtx() {
        if (!audioCtx) audioCtx = new AudioContext();
        if (audioCtx.state === 'suspended') audioCtx.resume();
        return audioCtx;
    }

    function playTone(freq1, freq2, duration, type = 'sine', gainPeak = 0.04) {
        const ctx = getAudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq1, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(freq2, ctx.currentTime + duration);
        gain.gain.setValueAtTime(0, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(gainPeak, ctx.currentTime + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + duration + 0.01);
    }

    function playHoverSound()     { playTone(900, 1300, 0.07, 'sine', 0.03); }
    function playClickSound()     { playTone(400, 180, 0.12, 'square', 0.06); }
    function playRevealSound()    { playTone(300, 600, 0.2, 'sine', 0.025); }
    function playSuccessChime()   {
        const ctx = getAudioCtx();
        [523, 659, 784].forEach((f, i) => {
            setTimeout(() => playTone(f, f * 1.02, 0.25, 'sine', 0.035), i * 120);
        });
    }

    // Attach audio to interactive elements
    document.querySelectorAll('a, .btn').forEach(el => {
        el.addEventListener('mouseenter', playHoverSound);
        el.addEventListener('click', playClickSound);
    });

    // ─── NAVBAR SCROLL ─────────────────────────────────────────────────────
    const navbar = document.getElementById('navbar');
    let lastScrollY = 0;
    window.addEventListener('scroll', () => {
        const sy = window.scrollY;
        navbar.classList.toggle('scrolled', sy > 50);
        navbar.style.transform = sy > lastScrollY && sy > 200
            ? 'translateY(-100%)'
            : 'translateY(0)';
        lastScrollY = sy;
        updateScrollProgress();
        updateParallax(sy);
        updateActiveNav(sy);
    });

    function updateActiveNav(scrollY) {
        const sections = document.querySelectorAll('section[id], footer[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        let current = '';
        sections.forEach(sec => {
            if (scrollY >= sec.offsetTop - 120) current = sec.getAttribute('id');
        });
        navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === '#' + current);
        });
    }

    // ─── SCROLL PROGRESS BAR ───────────────────────────────────────────────
    const scrollProgress = document.getElementById('scroll-progress');
    function updateScrollProgress() {
        const scrolled = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
        scrollProgress.style.width = (scrolled * 100) + '%';
        if (Math.round(scrolled * 100) === 50 || Math.round(scrolled * 100) === 100) {
            playSuccessChime();
        }
    }

    // ─── MOUSE GLOW ────────────────────────────────────────────────────────
    const cursorGlow = document.getElementById('cursor-glow');
    let mouseX = 0, mouseY = 0, glowX = 0, glowY = 0;

    document.addEventListener('mousemove', e => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursorGlow.style.opacity = '1';
    });
    document.addEventListener('mouseleave', () => {
        cursorGlow.style.opacity = '0';
    });

    (function animateGlow() {
        glowX += (mouseX - glowX) * 0.07;
        glowY += (mouseY - glowY) * 0.07;
        cursorGlow.style.left = glowX + 'px';
        cursorGlow.style.top  = glowY + 'px';
        requestAnimationFrame(animateGlow);
    })();

    // ─── RIPPLE ON BUTTONS ─────────────────────────────────────────────────
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('click', e => {
            const rect = btn.getBoundingClientRect();
            const ripple = document.createElement('span');
            ripple.className = 'ripple';
            const size = Math.max(rect.width, rect.height) * 2;
            ripple.style.width  = size + 'px';
            ripple.style.height = size + 'px';
            ripple.style.left   = (e.clientX - rect.left - size / 2) + 'px';
            ripple.style.top    = (e.clientY - rect.top  - size / 2) + 'px';
            btn.appendChild(ripple);
            setTimeout(() => ripple.remove(), 700);
        });
    });

    // ─── SCROLL REVEAL ─────────────────────────────────────────────────────
    const fadeElements = document.querySelectorAll('.fade-up');
    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                playRevealSound();
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    function triggerFadeUp() {
        fadeElements.forEach(el => revealObserver.observe(el));
    }

    // ─── ANIMATED STAT COUNTERS ────────────────────────────────────────────
    function animateStats() {
        document.querySelectorAll('.stat-value[data-count]').forEach(el => {
            const target = parseInt(el.dataset.count, 10);
            const suffix = el.dataset.suffix || '+';
            let start = 0;
            const duration = 1800;
            const step = (timestamp) => {
                if (!start) start = timestamp;
                const progress = Math.min((timestamp - start) / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                el.textContent = Math.round(eased * target) + suffix;
                if (progress < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
        });
    }

    // ─── SMOOTH SCROLLING ──────────────────────────────────────────────────
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', e => {
            e.preventDefault();
            const id = anchor.getAttribute('href');
            if (id === '#') return;
            const target = document.querySelector(id);
            if (target) {
                const offset = navbar.offsetHeight + 20;
                window.scrollTo({ top: target.getBoundingClientRect().top + window.pageYOffset - offset, behavior: 'smooth' });
            }
        });
    });

    // ─── 3D TILT CARDS ─────────────────────────────────────────────────────
    document.querySelectorAll('.expertise-card, .edu-card').forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const cx = rect.width  / 2;
            const cy = rect.height / 2;
            const rx = ((y - cy) / cy) * -12;
            const ry = ((x - cx) / cx) *  12;
            card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.03,1.03,1.03)`;
            // Inner glow follows cursor
            card.style.setProperty('--mx', (x / rect.width  * 100) + '%');
            card.style.setProperty('--my', (y / rect.height * 100) + '%');
        });
        card.addEventListener('mouseleave', () => {
            card.style.transition = 'transform 0.6s cubic-bezier(0.25,1,0.5,1)';
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)';
        });
        card.addEventListener('mouseenter', () => {
            card.style.transition = 'none';
        });
    });

    // ─── MAGNETIC BUTTONS ──────────────────────────────────────────────────
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('mousemove', e => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width  / 2;
            const y = e.clientY - rect.top  - rect.height / 2;
            btn.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.transition = 'transform 0.6s cubic-bezier(0.25,1,0.5,1)';
            btn.style.transform  = 'translate(0,0)';
        });
        btn.addEventListener('mouseenter', () => {
            btn.style.transition = 'none';
        });
    });

    // ─── PARALLAX AMBIENT ──────────────────────────────────────────────────
    const bg1 = document.querySelector('.ambient-bg.bg-1');
    const bg2 = document.querySelector('.ambient-bg.bg-2');
    function updateParallax(scrolled) {
        if (bg1) bg1.style.transform = `translateY(${scrolled * 0.25}px)`;
        if (bg2) bg2.style.transform = `translateY(${scrolled * -0.18}px)`;
    }

    // ─── PARTICLE BACKGROUND (with connection lines) ────────────────────────
    const canvas = document.getElementById('particles-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        const COUNT = 90;
        const MAX_DIST = 140;

        function resize() {
            canvas.width  = window.innerWidth;
            canvas.height = window.innerHeight;
        }

        function initParticles() {
            particles = Array.from({ length: COUNT }, () => ({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                r: Math.random() * 1.6 + 0.4,
                vx: (Math.random() - 0.5) * 0.4,
                vy: (Math.random() - 0.5) * 0.4,
                alpha: Math.random() * 0.5 + 0.2,
                hue: Math.random() < 0.6 ? 220 : 270   // blue or purple
            }));
        }

        function drawParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Connection lines
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist < MAX_DIST) {
                        const opacity = (1 - dist / MAX_DIST) * 0.15;
                        ctx.strokeStyle = `rgba(100,150,255,${opacity})`;
                        ctx.lineWidth = 0.8;
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }

            // Particles
            particles.forEach(p => {
                ctx.globalAlpha = p.alpha;
                ctx.fillStyle = `hsl(${p.hue}, 80%, 70%)`;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fill();

                p.x += p.vx;
                p.y += p.vy;
                if (p.x < 0 || p.x > canvas.width)  p.vx *= -1;
                if (p.y < 0 || p.y > canvas.height)  p.vy *= -1;
            });

            ctx.globalAlpha = 1;
            requestAnimationFrame(drawParticles);
        }

        window.addEventListener('resize', () => { resize(); initParticles(); });
        resize();
        initParticles();
        drawParticles();

        // Mouse-repel particles
        document.addEventListener('mousemove', e => {
            particles.forEach(p => {
                const dx = p.x - e.clientX;
                const dy = p.y - e.clientY;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 100) {
                    const force = (100 - dist) / 100;
                    p.vx += (dx / dist) * force * 0.5;
                    p.vy += (dy / dist) * force * 0.5;
                    // clamp speed
                    const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
                    if (speed > 2) { p.vx = (p.vx / speed) * 2; p.vy = (p.vy / speed) * 2; }
                }
            });
        });
    }

    // ─── TYPEWRITER EFFECT ON HERO SUBTITLE ────────────────────────────────
    const subtitle = document.querySelector('.hero-subtitle');
    if (subtitle) {
        const originalHTML = subtitle.innerHTML;
        subtitle.style.opacity = '0';
        setTimeout(() => {
            subtitle.style.opacity = '1';
            subtitle.style.transition = 'opacity 0.3s';
        }, 1400);
    }

    // ─── SECTION SCROLL-BASED GLOW INTENSITY ───────────────────────────────
    const glows = document.querySelectorAll('.section-glow');
    window.addEventListener('scroll', () => {
        glows.forEach(glow => {
            const rect = glow.parentElement.getBoundingClientRect();
            const visible = Math.max(0, Math.min(1, 1 - Math.abs(rect.top) / window.innerHeight));
            glow.style.opacity = visible;
        });
    });

    // ─── TIMELINE ITEM: STAGGERED ENTRANCE SOUND ───────────────────────────
    const timelineObserver = new IntersectionObserver(entries => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0)';
                }, i * 80);
                timelineObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.timeline-item').forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-30px)';
        item.style.transition = 'opacity 0.7s ease, transform 0.7s cubic-bezier(0.4,0,0.2,1)';
        timelineObserver.observe(item);
    });

    // ─── HERO TITLE WORD-BY-WORD REVEAL ────────────────────────────────────
    setTimeout(() => {
        const heroTitle = document.querySelector('.hero-title');
        if (!heroTitle) return;
        const words = heroTitle.querySelectorAll('.grad-text');
        words.forEach((span, i) => {
            span.style.opacity = '0';
            span.style.transform = 'translateY(20px)';
            span.style.display = 'inline-block';
            span.style.transition = `opacity 0.6s ease ${0.3 + i * 0.25}s, transform 0.6s ease ${0.3 + i * 0.25}s`;
            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    span.style.opacity = '1';
                    span.style.transform = 'translateY(0)';
                });
            });
        });
    }, 200);

});
