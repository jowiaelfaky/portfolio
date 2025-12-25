document.addEventListener('DOMContentLoaded', () => {
    const htmlTag = document.documentElement;
    const bodyTag = document.body;
    const settingsSidebar = document.getElementById('settings-sidebar');
    const settingsToggle = document.getElementById('settings-toggle');
    const closeSettings = document.getElementById('close-settings');

    document.getElementById('theme-toggle-button')?.addEventListener('click', () => {
        htmlTag.classList.toggle('dark');
        localStorage.setItem('theme', htmlTag.classList.contains('dark') ? 'dark' : 'light');
    });

    settingsToggle?.addEventListener('click', () => {
        settingsSidebar?.classList.remove('translate-x-full');
        settingsToggle.setAttribute('aria-expanded', 'true');
    });

    closeSettings?.addEventListener('click', () => {
        settingsSidebar?.classList.add('translate-x-full');
        settingsToggle.setAttribute('aria-expanded', 'false');
    });

    document.addEventListener('click', (e) => {
        if (!settingsSidebar?.contains(e.target) && !settingsToggle?.contains(e.target)) {
            settingsSidebar?.classList.add('translate-x-full');
            settingsToggle?.setAttribute('aria-expanded', 'false');
        }
    });

    const colors = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#ec4899', '#3b82f6'];
    const colorGrid = document.getElementById('theme-colors-grid');
    if (colorGrid) {
        colorGrid.innerHTML = '';
        colors.forEach(color => {
            const btn = document.createElement('button');
            btn.className = 'w-10 h-10 rounded-full border-2 border-slate-200 dark:border-slate-700 hover:scale-110 transition-all';
            btn.style.backgroundColor = color;
            btn.onclick = () => {
                htmlTag.style.setProperty('--primary', color);
                localStorage.setItem('primaryColor', color);
            };
            colorGrid.appendChild(btn);
        });
    }

    document.querySelectorAll('.font-option').forEach(opt => {
        opt.addEventListener('click', () => {
            const font = opt.getAttribute('data-font');
            bodyTag.classList.remove('font-tajawal', 'font-alexandria', 'font-cairo');
            bodyTag.classList.add(`font-${font}`);
            localStorage.setItem('selectedFont', font);
            document.querySelectorAll('.font-option').forEach(o => o.classList.remove('border-primary', 'active'));
            opt.classList.add('border-primary', 'active');
        });
    });

    document.querySelectorAll('.portfolio-filter').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelector('.portfolio-filter.active')?.classList.remove('active', 'bg-linear-to-r', 'from-primary', 'to-secondary', 'text-white');
            btn.classList.add('active', 'bg-linear-to-r', 'from-primary', 'to-secondary', 'text-white');
            const filter = btn.getAttribute('data-filter');
            document.querySelectorAll('.portfolio-item').forEach(item => {
                const cat = item.getAttribute('data-category');
                item.style.display = (filter === 'all' || cat === filter) ? 'block' : 'none';
            });
        });
    });

    const carousel = document.getElementById('testimonials-carousel');
    const cards = document.querySelectorAll('.testimonial-card');
    const indicators = document.querySelectorAll('.carousel-indicator');
    let currentIndex = 0;

    const moveCarousel = (index) => {
        if (!carousel || cards.length === 0) return;
        const cardWidth = cards[0].offsetWidth;
        const gap = 32;
        const move = index * (cardWidth + gap);
        carousel.style.transform = `translateX(${move}px)`;
        indicators.forEach((dot, i) => {
            dot.classList.toggle('bg-accent', i === index);
            dot.classList.toggle('bg-slate-400', i !== index);
        });
        currentIndex = index;
    };

    document.getElementById('next-testimonial')?.addEventListener('click', () => {
        if (currentIndex < indicators.length - 1) moveCarousel(currentIndex + 1);
        else moveCarousel(0);
    });

    document.getElementById('prev-testimonial')?.addEventListener('click', () => {
        if (currentIndex > 0) moveCarousel(currentIndex - 1);
    });

    indicators.forEach((dot, i) => dot.onclick = () => moveCarousel(i));

    const scrollBtn = document.getElementById('scroll-to-top');
    if (scrollBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 500) scrollBtn.classList.replace('opacity-0','opacity-100'), scrollBtn.classList.replace('invisible','visible');
            else scrollBtn.classList.replace('opacity-100','opacity-0'), scrollBtn.classList.replace('visible','invisible');
        });
        scrollBtn.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));
    }

    document.getElementById('reset-settings')?.addEventListener('click', () => {
        localStorage.clear();
        window.location.reload();
    });
});
