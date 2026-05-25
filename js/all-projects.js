/* ============================================
   PREMIUM DEDICATED CATALOG LOGIC - JS
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    let allProjects = [];
    let filteredProjects = [];
    let currentCategory = 'all';
    let searchQuery = '';

    const grid = document.getElementById('catalog-grid');
    const searchInput = document.getElementById('catalog-search');
    const filterTabs = document.getElementById('catalog-filters');
    const activeCountText = document.getElementById('stat-active-count');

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
            osc.frequency.setValueAtTime(1000, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(1400, ctx.currentTime + 0.06);
            gain.gain.setValueAtTime(0, ctx.currentTime);
            gain.gain.linearRampToValueAtTime(0.015, ctx.currentTime + 0.01);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.06);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start();
            osc.stop(ctx.currentTime + 0.07);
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
            osc.frequency.setValueAtTime(450, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(200, ctx.currentTime + 0.1);
            gain.gain.setValueAtTime(0, ctx.currentTime);
            gain.gain.linearRampToValueAtTime(0.03, ctx.currentTime + 0.01);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start();
            osc.stop(ctx.currentTime + 0.11);
        } catch (e) {}
    }

    // ─── PARSE PARAMS FROM URL ──────────────────────────────────────────────
    function parseUrlParameters() {
        const urlParams = new URLSearchParams(window.location.search);
        
        // Parse Category
        const catParam = urlParams.get('category');
        if (catParam) {
            currentCategory = catParam;
            
            // Set active category tab
            filterTabs.querySelectorAll('.filter-btn').forEach(btn => {
                if (btn.dataset.category === currentCategory) {
                    btn.classList.add('active');
                } else {
                    btn.classList.remove('active');
                }
            });
        }
        
        // Parse Search Query
        const searchParam = urlParams.get('search');
        if (searchParam) {
            searchQuery = searchParam.trim().toLowerCase();
            searchInput.value = searchParam;
        }
    }

    // ─── INITIALIZATION ────────────────────────────────────────────────────
    if (window.PORTFOLIO_SITES) {
        allProjects = window.PORTFOLIO_SITES;
        parseUrlParameters();
        updateFilterCounts();
        applyFilters();
    } else {
        grid.innerHTML = `<div class="error-message" style="grid-column: 1/-1; text-align: center; color: var(--text-secondary); padding: 5rem;">
            <p>Could not load portfolio catalog. Please try refreshing.</p>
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
        activeCountText.textContent = filteredProjects.length;

        if (filteredProjects.length === 0) {
            grid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; color: var(--text-secondary); padding: 5rem 2rem;">
                <p style="font-size: 1.15rem; margin-bottom: 0.5rem; color: #fff;">No matching sites in catalog</p>
                <p style="font-size: 0.9rem; opacity: 0.6;">Try resetting your category filter or modifying search keywords.</p>
            </div>`;
            return;
        }

        // Render all matching projects instantly (using microtask batches if helpful,
        // but 245 simple items render in <10ms anyway, so clean synchronous load is perfect)
        filteredProjects.forEach(project => {
            const card = createCompactCard(project);
            grid.appendChild(card);
            
            // Trigger entry animation
            requestAnimationFrame(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            });
        });
    }

    // ─── CREATE COMPACT CARD ELEMENT ────────────────────────────────────────
    function createCompactCard(project) {
        const card = document.createElement('a');
        card.href = project.url;
        card.target = '_blank';
        card.className = 'compact-card';
        card.style.opacity = '0';
        card.style.transform = 'translateY(15px)';
        card.style.transition = 'opacity 0.4s ease, transform 0.4s cubic-bezier(0.25, 1, 0.5, 1)';

        // Color maps
        let initialsBg = 'rgba(79, 142, 247, 0.2)';
        let initialsBorder = '1px solid rgba(79, 142, 247, 0.4)';
        let pillStyles = 'color: var(--accent-main); background: rgba(79, 142, 247, 0.06); border: 1px solid rgba(79, 142, 247, 0.15);';
        let categoryShort = project.category.split(',')[0].split('&')[0].trim();
        let glowColor = 'rgba(79, 142, 247, 0.4)';

        switch (project.category) {
            case 'Corporate, Tech & Finance':
                initialsBg = 'rgba(6, 182, 212, 0.2)';
                initialsBorder = '1px solid rgba(6, 182, 212, 0.4)';
                pillStyles = 'color: var(--accent-cyan); background: rgba(6, 182, 212, 0.06); border: 1px solid rgba(6, 182, 212, 0.15);';
                glowColor = 'rgba(6, 182, 212, 0.4)';
                break;
            case 'Health, Wellness & Medical':
                initialsBg = 'rgba(147, 51, 234, 0.2)';
                initialsBorder = '1px solid rgba(147, 51, 234, 0.4)';
                pillStyles = 'color: #c084fc; background: rgba(147, 51, 234, 0.06); border: 1px solid rgba(147, 51, 234, 0.15);';
                glowColor = 'rgba(147, 51, 234, 0.4)';
                break;
            case 'Real Estate & Local Services':
                initialsBg = 'rgba(16, 185, 129, 0.2)';
                initialsBorder = '1px solid rgba(16, 185, 129, 0.4)';
                pillStyles = 'color: var(--accent-green); background: rgba(16, 185, 129, 0.06); border: 1px solid rgba(16, 185, 129, 0.15);';
                glowColor = 'rgba(16, 185, 129, 0.4)';
                break;
            case 'Travel, Hospitality & Leisure':
                initialsBg = 'rgba(245, 158, 11, 0.2)';
                initialsBorder = '1px solid rgba(245, 158, 11, 0.4)';
                pillStyles = 'color: #fbbf24; background: rgba(245, 158, 11, 0.06); border: 1px solid rgba(245, 158, 11, 0.15);';
                glowColor = 'rgba(245, 158, 11, 0.4)';
                break;
            case 'E-Commerce & Retail':
                initialsBg = 'rgba(236, 72, 153, 0.2)';
                initialsBorder = '1px solid rgba(236, 72, 153, 0.4)';
                pillStyles = 'color: #f472b6; background: rgba(236, 72, 153, 0.06); border: 1px solid rgba(236, 72, 153, 0.15);';
                glowColor = 'rgba(236, 72, 153, 0.4)';
                break;
            case 'Education, NGO & Community':
                initialsBg = 'rgba(59, 130, 246, 0.2)';
                initialsBorder = '1px solid rgba(59, 130, 246, 0.4)';
                pillStyles = 'color: #60a5fa; background: rgba(59, 130, 246, 0.06); border: 1px solid rgba(59, 130, 246, 0.15);';
                glowColor = 'rgba(59, 130, 246, 0.4)';
                break;
        }

        // Get initials
        let initials = project.title.slice(0, 2).toUpperCase();
        if (project.title.includes(' ')) {
            const parts = project.title.split(' ');
            initials = (parts[0].slice(0, 1) + parts[1].slice(0, 1)).toUpperCase();
        }

        // Clean url for display
        const cleanDomain = project.url
            .replace(/^(https?:\/\/)?(www\.)?/, '')
            .replace(/\/$/, '');

        card.innerHTML = `
            <div class="compact-card-header">
                <div class="compact-badge-circle" style="background: ${initialsBg}; border: ${initialsBorder}; text-shadow: 0 0 8px ${glowColor};">${initials}</div>
                <span class="compact-category-badge" style="${pillStyles}">${categoryShort}</span>
            </div>
            <h4>${project.title}</h4>
            <div class="compact-domain">
                <span>${cleanDomain}</span>
                <svg viewBox="0 0 24 24">
                    <path d="M5 3h6v2H5v14h14v-6h2v8H3V3h2zm18 0v8h-2V6.414l-9.293 9.293-1.414-1.414L19.586 5H13V3h10z"/>
                </svg>
            </div>
        `;

        // ─── 3D TILT EFFECT ────────────────────────────────────────────────
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const cx = rect.width / 2;
            const cy = rect.height / 2;
            const rx = ((y - cy) / cy) * -8;
            const ry = ((x - cx) / cx) * 8;
            card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.025, 1.025, 1.025)`;
            card.style.setProperty('--mx', (x / rect.width * 100) + '%');
            card.style.setProperty('--my', (y / rect.height * 100) + '%');
        });

        card.addEventListener('mouseleave', () => {
            card.style.transition = 'transform 0.4s cubic-bezier(0.25, 1, 0.5, 1), opacity 0.4s ease';
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
        });

        // ─── AUDIO ATTACHMENT ──────────────────────────────────────────────
        card.addEventListener('mouseenter', playHoverSound);
        card.addEventListener('click', playClickSound);

        return card;
    }

    // ─── APPLY FILTERS & SEARCH ────────────────────────────────────────────
    function applyFilters() {
        filteredProjects = allProjects.filter(project => {
            const matchesCategory = currentCategory === 'all' || project.category === currentCategory;
            const matchesSearch = project.title.toLowerCase().includes(searchQuery) || 
                                  project.url.toLowerCase().includes(searchQuery) ||
                                  project.category.toLowerCase().includes(searchQuery);
            return matchesCategory && matchesSearch;
        });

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

        playClickSound();

        // Update active class
        filterTabs.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Apply filtering
        currentCategory = btn.dataset.category;
        applyFilters();
    });
});
