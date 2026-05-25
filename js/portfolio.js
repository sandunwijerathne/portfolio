/* ============================================
   PREMIUM PORTFOLIO SHOWCASE LOGIC - JS
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    let allProjects = [];
    let filteredProjects = [];
    let displayedCount = 12;
    const itemsPerPage = 12;
    let currentCategory = 'all';
    let searchQuery = '';

    const grid = document.getElementById('portfolio-grid');
    const searchInput = document.getElementById('portfolio-search');
    const filterTabs = document.getElementById('portfolio-filters');
    const loadMoreBtn = document.getElementById('btn-load-more');
    const loadMoreContainer = document.getElementById('load-more-container');

    if (!grid) return;

    // ─── AUDIO FEEDBACK SYSTEM ─────────────────────────────────────────────
    function playHoverSound() {
        try {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (!AudioContext) return;
            const ctx = new AudioContext();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(900, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(1300, ctx.currentTime + 0.07);
            gain.gain.setValueAtTime(0, ctx.currentTime);
            gain.gain.linearRampToValueAtTime(0.02, ctx.currentTime + 0.01);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.07);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start();
            osc.stop(ctx.currentTime + 0.08);
        } catch (e) {}
    }

    function playClickSound() {
        try {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (!AudioContext) return;
            const ctx = new AudioContext();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'square';
            osc.frequency.setValueAtTime(400, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(180, ctx.currentTime + 0.12);
            gain.gain.setValueAtTime(0, ctx.currentTime);
            gain.gain.linearRampToValueAtTime(0.04, ctx.currentTime + 0.01);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start();
            osc.stop(ctx.currentTime + 0.13);
        } catch (e) {}
    }

    // ─── LOAD DATA ─────────────────────────────────────────────────────────
    if (window.PORTFOLIO_SITES) {
        allProjects = window.PORTFOLIO_SITES;
        filteredProjects = [...allProjects];
        updateFilterCounts();
        renderProjects();
    } else {
        console.error('Error loading portfolio: window.PORTFOLIO_SITES not found.');
        grid.innerHTML = `<div class="error-message" style="grid-column: 1/-1; text-align: center; color: var(--text-secondary); padding: 3rem;">
            <p>Could not load portfolio projects. Please try refreshing.</p>
        </div>`;
    }

    // ─── FILTER COUNTS ─────────────────────────────────────────────────────
    function updateFilterCounts() {
        const counts = {
            'all': allProjects.length
        };
        allProjects.forEach(p => {
            counts[p.category] = (counts[p.category] || 0) + 1;
        });

        // Update counts in badges
        const buttons = filterTabs.querySelectorAll('.filter-btn');
        buttons.forEach(btn => {
            const cat = btn.dataset.category;
            const countSpan = btn.querySelector('.count-badge');
            if (countSpan && counts[cat] !== undefined) {
                countSpan.textContent = counts[cat];
            }
        });
    }

    // ─── RENDER PROJECTS ───────────────────────────────────────────────────
    function renderProjects() {
        grid.innerHTML = '';

        // Load 12 by default on the landing page
        const endIdx = Math.min(12, filteredProjects.length);
        const projectsToShow = filteredProjects.slice(0, endIdx);

        if (projectsToShow.length === 0) {
            grid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; color: var(--text-secondary); padding: 4rem 2rem;">
                <p style="font-size: 1.1rem; margin-bottom: 0.5rem;">No matching projects found</p>
                <p style="font-size: 0.9rem; opacity: 0.6;">Try adjusting your keyword search or category filters.</p>
            </div>`;
            loadMoreBtn.textContent = 'View All 245 Projects';
            loadMoreContainer.classList.remove('hidden');
            return;
        }

        projectsToShow.forEach(project => {
            const card = createProjectCard(project);
            grid.appendChild(card);
            
            // Trigger animation on next frame
            requestAnimationFrame(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            });
        });

        // Update button text and ensure it redirects to the dedicated catalog
        if (filteredProjects.length > 12) {
            let catLabel = currentCategory === 'all' ? '' : currentCategory.split(',')[0].split('&')[0].trim();
            loadMoreBtn.textContent = `View All ${filteredProjects.length} ${catLabel ? catLabel + ' ' : ''}Projects`;
        } else {
            loadMoreBtn.textContent = 'View All 245 Projects';
        }
        loadMoreContainer.classList.remove('hidden');
    }

    // ─── CREATE CARD ELEMENT ───────────────────────────────────────────────
    function createProjectCard(project) {
        const card = document.createElement('div');
        card.className = 'project-card';
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s cubic-bezier(0.25, 1, 0.5, 1)';

        // Setup category customization
        let glowColor = 'rgba(79, 142, 247, 0.6)'; // default blue
        let pillStyles = 'color: var(--accent-main); background: rgba(79, 142, 247, 0.08); border: 1px solid rgba(79, 142, 247, 0.2);';
        let desc = 'Robust digital presence engineered for high performance, accessibility, and search engine optimization.';
        let icon = '🌐';

        switch (project.category) {
            case 'Corporate, Tech & Finance':
                glowColor = 'rgba(6, 182, 212, 0.6)'; // cyan
                pillStyles = 'color: var(--accent-cyan); background: rgba(6, 182, 212, 0.08); border: 1px solid rgba(6, 182, 212, 0.2);';
                desc = 'Scalable cloud infrastructure, secure web interfaces, and optimized database architectures engineered for operations.';
                icon = '⚙️';
                break;
            case 'Health, Wellness & Medical':
                glowColor = 'rgba(147, 51, 234, 0.6)'; // purple
                pillStyles = 'color: #c084fc; background: rgba(147, 51, 234, 0.08); border: 1px solid rgba(147, 51, 234, 0.2);';
                desc = 'High-performance medical portal built with user-centric access, secure configurations, and responsive local profiles.';
                icon = '⚕️';
                break;
            case 'Real Estate & Local Services':
                glowColor = 'rgba(16, 185, 129, 0.6)'; // green
                pillStyles = 'color: var(--accent-green); background: rgba(16, 185, 129, 0.08); border: 1px solid rgba(16, 185, 129, 0.2);';
                desc = 'Dynamic local service architecture built for speed, lead captures, and high-converting structural layouts.';
                icon = '🏠';
                break;
            case 'Travel, Hospitality & Leisure':
                glowColor = 'rgba(245, 158, 11, 0.6)'; // amber
                pillStyles = 'color: #fbbf24; background: rgba(245, 158, 11, 0.08); border: 1px solid rgba(245, 158, 11, 0.2);';
                desc = 'Rich visual web presence with booking arrays, custom elements, and SEO structures targeting target regions.';
                icon = '✈️';
                break;
            case 'E-Commerce & Retail':
                glowColor = 'rgba(236, 72, 153, 0.6)'; // pink
                pillStyles = 'color: #f472b6; background: rgba(236, 72, 153, 0.08); border: 1px solid rgba(236, 72, 153, 0.2);';
                desc = 'Converting e-commerce systems with robust product directories, optimized load times, and custom user journeys.';
                icon = '🛒';
                break;
            case 'Education, NGO & Community':
                glowColor = 'rgba(59, 130, 246, 0.6)'; // blue-indigo
                pillStyles = 'color: #60a5fa; background: rgba(59, 130, 246, 0.08); border: 1px solid rgba(59, 130, 246, 0.2);';
                desc = 'Accessible educational environments and resource hubs with semantic HTML layouts and high-speed data flow.';
                icon = '🎓';
                break;
        }

        // Get initials for letters
        let initials = project.title.slice(0, 2).toUpperCase();
        if (project.title.includes(' ')) {
            const parts = project.title.split(' ');
            initials = (parts[0].slice(0, 1) + parts[1].slice(0, 1)).toUpperCase();
        }

        card.innerHTML = `
            <div class="card-visual-header">
                <div class="visual-glow" style="background: radial-gradient(circle, ${glowColor} 0%, transparent 70%);"></div>
                <div class="visual-letter">${initials}</div>
            </div>
            <div class="card-category-wrapper">
                <span class="card-category" style="${pillStyles}">${icon} ${project.category.split(',')[0].split('&')[0].trim()}</span>
            </div>
            <h3>${project.title}</h3>
            <p>${desc}</p>
            <a href="${project.url}" target="_blank" class="card-link">
                Visit Website
                <svg viewBox="0 0 24 24">
                    <path d="M5 3h6v2H5v14h14v-6h2v8H3V3h2zm18 0v8h-2V6.414l-9.293 9.293-1.414-1.414L19.586 5H13V3h10z"/>
                </svg>
            </a>
        `;

        // ─── 3D TILT EFFECT ────────────────────────────────────────────────
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const cx = rect.width / 2;
            const cy = rect.height / 2;
            const rx = ((y - cy) / cy) * -10;
            const ry = ((x - cx) / cx) * 10;
            card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.02,1.02,1.02)`;
            card.style.setProperty('--mx', (x / rect.width * 100) + '%');
            card.style.setProperty('--my', (y / rect.height * 100) + '%');
        });

        card.addEventListener('mouseleave', () => {
            card.style.transition = 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1), opacity 0.6s ease';
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)';
        });

        // ─── AUDIO ATTACHMENT ──────────────────────────────────────────────
        card.addEventListener('mouseenter', playHoverSound);
        const link = card.querySelector('.card-link');
        if (link) {
            link.addEventListener('mouseenter', e => e.stopPropagation()); // prevent bubbling double hover
            link.addEventListener('click', playClickSound);
        }

        return card;
    }

    // ─── APPLY FILTERS & SEARCH ────────────────────────────────────────────
    function applyFilters() {
        filteredProjects = allProjects.filter(project => {
            const matchesCategory = currentCategory === 'all' || project.category === currentCategory;
            const matchesSearch = project.title.toLowerCase().includes(searchQuery) || 
                                  project.url.toLowerCase().includes(searchQuery);
            return matchesCategory && matchesSearch;
        });

        displayedCount = itemsPerPage;
        renderProjects();
    }

    // Search Input Listener
    searchInput.addEventListener('input', e => {
        searchQuery = e.target.value.toLowerCase().trim();
        applyFilters();
    });

    // Filter Buttons Listeners
    filterTabs.addEventListener('click', e => {
        const btn = e.target.closest('.filter-btn');
        if (!btn) return;

        // Play click sound
        playClickSound();

        // Update active class
        filterTabs.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Apply filtering
        currentCategory = btn.dataset.category;
        applyFilters();
        
        // Scroll slightly if header gets cut off
        const portfolioSection = document.getElementById('portfolio');
        const offset = document.getElementById('navbar').offsetHeight + 20;
        const sectionTop = portfolioSection.getBoundingClientRect().top + window.pageYOffset - offset;
        if (window.scrollY > sectionTop) {
            window.scrollTo({ top: sectionTop, behavior: 'smooth' });
        }
    });

    // Redirect to All Projects catalog
    loadMoreBtn.addEventListener('click', () => {
        playClickSound();
        let targetUrl = 'all-projects.html';
        const params = [];
        // Only pass search/category params if they are filtering a subset
        if (currentCategory && currentCategory !== 'all') {
            params.push(`category=${encodeURIComponent(currentCategory)}`);
        }
        if (searchQuery) {
            params.push(`search=${encodeURIComponent(searchQuery)}`);
        }
        if (params.length > 0) {
            targetUrl += '?' + params.join('&');
        }
        
        // Wait briefly for sound to play, then redirect
        setTimeout(() => {
            window.location.href = targetUrl;
        }, 150);
    });
});
