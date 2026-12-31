// Real Data from digital profile.zip ONLY
    const SKILLS = [
      { name: 'Python', icon: 'code-2' },
      { name: 'MySQL', icon: 'database' },
      { name: 'HTML5', icon: 'file-code' },
      { name: 'CSS3', icon: 'palette' },
      { name: 'Bootstrap', icon: 'layout-grid' },
      { name: 'JavaScript', icon: 'braces' },
      { name: 'Flask', icon: 'server' },
      { name: 'Git & GitHub', icon: 'git-branch' },
      { name: 'OOP Concepts', icon: 'boxes' },
      { name: 'Problem Solving', icon: 'lightbulb' },
      { name: 'LangChain', icon: 'cpu' },
      { name: 'CRUD Operations', icon: 'database-zap' }
    ];

    const PROJECTS = [
      {
        index: '01',
        title: 'AI Chatbot',
        icon: 'bot',
        description: 'Developed an AI chatbot using Python, Flask and LangChain for conversational interaction.',
        tags: ['Python', 'Flask', 'AI']
      },
      {
        index: '02',
        title: 'Fishmart Management System',
        icon: 'store',
        description: 'A management system for inventory, customer records and online orders.',
        tags: ['PHP', 'MySQL']
      },
      {
        index: '03',
        title: 'Kolhapur Explorer',
        icon: 'map-pin',
        description: 'A web project that provides useful information about tourist attractions and places in Kolhapur.',
        tags: ['Web Development']
      }
    ];

    // Toast & Clipboard
    let toastTimer = null;
    function showToast(msg) {
      const t = document.getElementById('toast');
      t.textContent = msg;
      t.classList.remove('opacity-0');
      t.classList.add('opacity-100');
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        t.classList.add('opacity-0');
        t.classList.remove('opacity-100');
      }, 2400);
    }

    function copyText(text, msg) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast(msg)).catch(() => fallbackCopy(text, msg));
      } else {
        fallbackCopy(text, msg);
      }
    }
    function fallbackCopy(text, msg) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); showToast(msg); } catch (e) {}
      document.body.removeChild(ta);
    }

    // Live IST Clock
    const clockEl = document.getElementById('live-clock');
    function updateClock() {
      const now = new Date();
      try {
        clockEl.textContent = 'IST ' + now.toLocaleTimeString('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false
        });
      } catch (e) {
        clockEl.textContent = now.toTimeString().slice(0, 8);
      }
    }
    updateClock();
    setInterval(updateClock, 1000);

    // Dark / Paper Theme Toggle
    const themeSwitch = document.getElementById('theme-switch');
    function setTheme(mode) {
      if (mode === 'paper') {
        document.documentElement.classList.add('paper');
        themeSwitch.textContent = 'dark';
      } else {
        document.documentElement.classList.remove('paper');
        themeSwitch.textContent = 'paper';
      }
      try { localStorage.setItem('aditya_theme', mode); } catch (e) {}
    }
    try { setTheme(localStorage.getItem('aditya_theme') || 'dark'); } catch (e) { setTheme('dark'); }
    themeSwitch.addEventListener('click', () => {
      setTheme(document.documentElement.classList.contains('paper') ? 'dark' : 'paper');
    });

    // Mobile Menu
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    mobileMenuBtn.addEventListener('click', () => mobileMenu.classList.toggle('hidden'));
    document.querySelectorAll('.mob-link').forEach(a => a.addEventListener('click', () => mobileMenu.classList.add('hidden')));

    // Populate Marquee
    const marqueeEl = document.getElementById('skills-marquee');
    const marqueeItems = SKILLS.map(s => `<span class="px-5">${s.name}</span><span class="text-accent">•</span>`).join('');
    marqueeEl.innerHTML = marqueeItems + marqueeItems;

    // Populate Technical Skills Grid
    const skillsGrid = document.getElementById('skills-grid');
    skillsGrid.innerHTML = SKILLS.map(s => `
      <div class="skill-tile interactive-target p-5 flex items-center gap-3.5">
        <i data-lucide="${s.icon}" class="w-4 h-4 text-accent shrink-0"></i>
        <span class="text-sm font-medium">${s.name}</span>
      </div>
    `).join('');

    // Populate Projects Ledger
    const ledger = document.getElementById('projects-ledger');
    ledger.innerHTML = PROJECTS.map(p => `
      <button type="button" data-project-index="${p.index}"
        class="project-row interactive-target w-full text-left py-7 sm:py-9 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer">
        <div class="flex items-baseline gap-4 sm:gap-8">
          <span class="font-mono-meta text-xs text-muted">${p.index}</span>
          <div>
            <h3 class="project-title-shift text-2xl sm:text-4xl font-bold tracking-tight">${p.title}</h3>
            <p class="text-xs sm:text-sm text-muted mt-1.5 max-w-xl">${p.description}</p>
          </div>
        </div>
        <div class="flex items-center gap-3 sm:gap-6 shrink-0 pl-8 sm:pl-0">
          <div class="flex flex-wrap gap-1.5">
            ${p.tags.map(t => `<span class="px-2 py-0.5 font-mono-meta text-[10px] uppercase tracking-wider border border-hairline text-muted">${t}</span>`).join('')}
          </div>
          <i data-lucide="arrow-up-right" class="project-arrow w-4 h-4 text-muted shrink-0"></i>
        </div>
      </button>
    `).join('');

    // Project Drawer
    const drawer = document.getElementById('project-drawer');
    const drawerIndex = document.getElementById('drawer-index');
    const drawerBody = document.getElementById('drawer-body');
    function openDrawer(idx) {
      const p = PROJECTS.find(x => x.index === idx);
      if (!p) return;
      drawerIndex.textContent = `PROJECT ${p.index}`;
      drawerBody.innerHTML = `
        <div class="w-12 h-12 border border-hairline bg-surface flex items-center justify-center text-accent">
          <i data-lucide="${p.icon}" class="w-6 h-6"></i>
        </div>
        <h2 class="text-3xl sm:text-4xl font-bold tracking-tight">${p.title}</h2>
        <p class="text-sm sm:text-base text-muted leading-relaxed">${p.description}</p>
        <div class="flex flex-wrap gap-2 pt-2">
          ${p.tags.map(t => `<span class="px-3 py-1 font-mono-meta text-xs uppercase tracking-wider border border-[#C3073F]/60 text-accent">${t}</span>`).join('')}
        </div>
      `;
      if (window.lucide) lucide.createIcons();
      drawer.classList.remove('hidden');
      requestAnimationFrame(() => drawer.classList.add('drawer-open'));
    }
    function closeDrawer() {
      drawer.classList.remove('drawer-open');
      setTimeout(() => drawer.classList.add('hidden'), 380);
    }
    ledger.querySelectorAll('.project-row').forEach(btn => {
      btn.addEventListener('click', () => openDrawer(btn.dataset.projectIndex));
    });
    document.getElementById('close-drawer').addEventListener('click', closeDrawer);
    document.getElementById('drawer-backdrop').addEventListener('click', closeDrawer);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeDrawer();
    });

    // Copy Email
    document.getElementById('copy-email-btn').addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      copyText('addityadahotre@gmail.com', 'Email copied!');
    });

    // Digital Card QR Code & vCard Download
    const profileURL = 'https://yourdomain.com/aditya/';
    document.getElementById('qrCode').src =
      'https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=' + encodeURIComponent(profileURL);

    document.getElementById('save-vcard-btn').addEventListener('click', () => {
      const vcard = [
        'BEGIN:VCARD',
        'VERSION:3.0',
        'FN:Aditya Dahotre',
        'TITLE:Full Stack Developer',
        'TEL;TYPE=CELL:+917020902276',
        'EMAIL:addityadahotre@gmail.com',
        'ADR;TYPE=HOME:;;Maharashtra;;India',
        `URL:${profileURL}`,
        'END:VCARD'
      ].join('\n');
      const blob = new Blob([vcard], { type: 'text/vcard' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Aditya-Dahotre.vcf';
      a.click();
      URL.revokeObjectURL(url);
      showToast('Contact card (Aditya-Dahotre.vcf) saved!');
    });

    // Custom Magnetic Cursor
    const cursorRing = document.getElementById('cursor-ring');
    window.addEventListener('mousemove', (e) => {
      cursorRing.style.left = `${e.clientX}px`;
      cursorRing.style.top = `${e.clientY}px`;
      cursorRing.classList.add('active');
    });
    document.querySelectorAll('.interactive-target').forEach(el => {
      el.addEventListener('mouseenter', () => cursorRing.classList.add('hovering'));
      el.addEventListener('mouseleave', () => cursorRing.classList.remove('hovering'));
    });

    // Scroll Progress Hairline & Nav Highlight
    const scrollLine = document.getElementById('scroll-line');
    window.addEventListener('scroll', () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      scrollLine.style.width = `${h > 0 ? (window.scrollY / h) * 100 : 0}%`;
    });

    // Scroll Reveal
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('in-view');
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    if (window.lucide) lucide.createIcons();
