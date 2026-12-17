(function () {
  const MODULES = [
    {
      id: 'about',
      code: 'BIO-01',
      title: 'About Me',
      desc: 'Developer profile, background, and core expertise',
      icon: 'bio'
    },
    {
      id: 'experience',
      code: 'EXP-02',
      title: 'Experience',
      desc: 'Professional experience and engineering career journey',
      icon: 'exp'
    },
    {
      id: 'projects',
      code: 'PRJ-03',
      title: 'Projects',
      desc: 'Selected work in web, interactive design, and digital products',
      icon: 'prj'
    },
    {
      id: 'skills',
      code: 'SKL-04',
      title: 'Skills',
      desc: 'Technical capabilities across development, motion, and workflow',
      icon: 'skl'
    },
    {
      id: 'socials',
      code: 'NET-05',
      title: 'Contact',
      desc: 'Connect via GitHub, LinkedIn, LeetCode, or email',
      icon: 'net'
    },
  ];

  const ABOUT_ITEMS = [
    {
      title: 'Introduction',
      
      detail:
        `Software Engineer with hands-on experience in full-stack development, primarily using React, Node.js, and PostgreSQL.
          Experienced in developing and maintaining web applications across various domains, including event management
          platforms, e-grocery applications, and analytics dashboards. Skilled in building RESTful APIs, integrating third-party
          services, and implementing features across frontend and backend systems to deliver reliable and maintainable software
          solutions.`
    }
  ];

  const EXPERIENCES = [
    {
      role: 'Software Engineer Intern',
      company: 'Rivolta Solusi Teknologi • Nov 2025 - Jan 2025',
      logo: './assets/logos/rivolta.png',
      details:
        `• Contributed to the development of a e-grocery app application. Helped in building backend services using Go and admin panel using React\n• Applied Agile methodology within the team to manage tasks, track progress, and deliver features iteratively across development sprints`
    },
    {
      role: 'Fullstack Developer Intern',
      company: 'LLDIKTI Wilayah V • Sep 2024 - Dec 2024',
      logo: './assets/logos/lldikti.png',
      details:
        `• Collaborated with stakeholder, clarify, and translate business requirements into technical specifications for a web-based Cooperation Report Dashboard\n• Built responsive and reusable UI components using ReactJS and TailwindCSS and Built and RESTful APIs using
Node.js (Express.js)\n• Collaborated with a cross-functional development team utilizing Git for version control `
    },
    {
      role: 'Laboratory Assistant',
      company: 'Universitas AMIKOM Yogyakarta • Sep 2022 - Jan 2023',
      logo: './assets/logos/amikom.png',
      details:
        ` • Guided 3 project groups through development and completion of final projects in Introduction to Information Technology \n• Assisted 60+ students in Algorithm and Programming practicum, providing technical guidance on fundamentals
          of programming using C++\n• Evaluated and graded student assignments and projects based on learning objectives and criteria
        `
    },
  ];

  const PROJECTS = [
    {
      title: 'Ornaml',
      category: 'Web App',
      bg: 'linear-gradient(135deg, #00b4d8, #7209b7)',
      tech: ['Next.js', 'SQLite', 'TailwindCSS', 'JavaScipt'],
      desc: 'Chat with your research papers locally: answers with citations highlighted in the PDF, plus multi-paper comparison',
      url: 'https://github.com/dnngw/ornaml',
      image: './assets/images/ornaml.png'
    },
    
  ];

  const SKILL_ICONS = {
    'JavaScript': './assets/skill-icons/javascript.svg',
    'JavaScript (ES6+)': './assets/skill-icons/javascript.svg',
    'TypeScript': './assets/skill-icons/typescript.svg',
    'Go': './assets/skill-icons/go.svg',
    'SQL': './assets/skill-icons/mysql.svg',
    'Python': './assets/skill-icons/python.svg',
    'C++': './assets/skill-icons/cplusplus.svg',
    'React.js': './assets/skill-icons/react.svg',
    'Tailwind CSS': './assets/skill-icons/tailwindcss.svg',
    'ShadcnUI': './assets/skill-icons/shadcnui.svg',
    'HTML5': './assets/skill-icons/html5.svg',
    'CSS3': './assets/skill-icons/css3.svg',
    'Responsive UI': './assets/skill-icons/responsive-ui.svg',
    'Next.js': './assets/skill-icons/nextjs.svg',
    'Node.js': './assets/skill-icons/nodejs.svg',
    'Express.js': './assets/skill-icons/express.svg',
    'REST API': './assets/skill-icons/swagger.svg',
    'Linux': './assets/skill-icons/linux.svg',
    'Docker': './assets/skill-icons/docker.svg',
    'PostgreSQL': './assets/skill-icons/postgresql.svg',
    'Serverless Deploy': './assets/skill-icons/serverless.svg',
    'CI/CD': './assets/skill-icons/githubactions.svg',
    'Performance Optimization': './assets/skill-icons/lighthouse.svg',
    'Git': './assets/skill-icons/git.svg',
    'GitHub': './assets/skill-icons/github.svg',
    'Gitlab': './assets/skill-icons/gitlab.svg',
    'VS Code': './assets/skill-icons/vscode.svg',
    'OpenCode': './assets/skill-icons/opencode.svg',
    'DeepSeek': './assets/skill-icons/deepseek.svg',
    'Gemini': './assets/skill-icons/gemini.svg',
    'Claude': './assets/skill-icons/claude.svg',
    'Vite': './assets/skill-icons/vite.svg',
    'Figma': './assets/skill-icons/figma.svg',
    'Postman': './assets/skill-icons/postman.svg',
    'npm': './assets/skill-icons/npm.svg',
    'Indonesian (Native)': './assets/skill-icons/indonesian.svg',
    'English (intermediate)': './assets/skill-icons/english.svg',
    'English (Professional)': './assets/skill-icons/english.svg'
  };

  const SKILL_CATEGORIES = [
    {
      tab: 'Programming Languages',
      items: [
        'JavaScript',
        'TypeScript',
        'SQL',
      ]
    },
    {
      tab: 'Web Development',
      items: [
        'React.js',
        'Tailwind CSS',
        'HTML5',
        'CSS3',
        'ShadcnUI',
        'Next.js',
        'Node.js',
        'Express.js',
        'PostgreSQL'
      ]
    },
    {
      tab: 'Infrastructure & DevOps',
      items: [
        'Docker',
        
      ]
    },
    {
      tab: 'Developer Tools',
      items: [
        'Git',
        'GitHub',
        'Gitlab',
        'VS Code',
        'Figma',
        'Postman',
        'OpenCode',
        'DeepSeek',
        'Gemini',
        'Claude'
      ]
    },
    {
      tab: 'Human Languages',
      items: [
        'Indonesian (Native)',
        'English (intermediate)'
      ]
    }
  ];

  const SERVICES = [
    {
      icon: '💠',
      title: 'Interactive Sci-Fi / 3D Animated Landing Page',
      price: 'Signature Package • Custom Concept',
      desc: 'Website ikonik dengan animasi 3D/Canvas penuh karakter, kontrol interaktif yang membuat pengunjung betah, dan performa super ringan.'
    },
    {
      icon: '⚛️',
      title: 'Modern React Web App & Digital Product',
      price: 'Scalable & High-Speed',
      desc: 'Pengembangan aplikasi web modern, company profile interaktif, atau dashboard visual yang responsif di semua ukuran layar.'
    },
    {
      icon: '✨',
      title: 'UI Motion Upgrade & Interactive Revamp',
      price: 'Visual Transformation',
      desc: 'Menghidupkan website statis menjadi pengalaman digital kelas atas dengan transisi halus, efek hologram/glass, dan optimasi kecepatan.'
    }
  ];


  const SOCIAL_ICONS = {
    github: `
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path fill="currentColor" d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
      </svg>`,
    linkedin: `
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path fill="currentColor" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>`,
    leetcode: `
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path fill="currentColor" d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z"/>
      </svg>`,
    email: `
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path fill="currentColor" d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/>
      </svg>`
  };

  const SOCIAL_LINKS = [
    {
      icon: 'github',
      platform: 'GitHub Repository',
      handle: '@dnngw',
      copy: 'github.com/dnngw',
      url: 'https://github.com/dnngw'
    },
    {
      icon: 'linkedin',
      platform: 'LinkedIn',
      handle: 'in/dnngw',
      copy: 'linkedin.com/in/dnngw',
      url: 'https://www.linkedin.com/in/dnngw'
    },
    {
      icon: 'leetcode',
      platform: 'LeetCode',
      handle: '@dnngw',
      copy: 'leetcode.com/u/dnngw',
      url: 'https://leetcode.com/u/dnngw/'
    },
    {
      icon: 'email',
      platform: 'Email',
      handle: 'danangwijayanto953@gmail.com',
      copy: 'danangwijayanto953@gmail.com',
      url: 'mailto:danangwijayanto953@gmail.com'
    }
  ];

  const SECTION_ICONS = {
    bio: `
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
        <circle cx="32" cy="21" r="10.5" fill="currentColor"/>
        <path d="M9 58C9 46 18.6 39 32 39C45.4 39 55 46 55 58H9Z" fill="currentColor"/>
        <path d="M32 39C45.4 39 55 46 55 58H32V39Z" fill="#94a3b8"/>
      </svg>`,
    exp: `
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
        <path d="M23 21V16C23 13 25.4 11 28.4 11H35.6C38.6 11 41 13 41 16V21" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M11 21H53C56.9 21 60 24.1 60 28V51C60 55 56.9 58 53 58H11C7.1 58 4 55 4 51V28C4 24.1 7.1 21 11 21Z" fill="currentColor"/>
        <path d="M8 45L56 27V34L8 52V45Z" fill="#94a3b8"/>
        <rect x="28.5" y="31" width="7" height="7" rx="2" fill="#0e1420"/>
      </svg>`,
    prj: `
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
        <path d="M7 18C7 14.1 10.1 11 14 11H25.2C27.3 11 29.3 12 30.5 13.8L33.1 17.5H50C53.9 17.5 57 20.6 57 24.5V48C57 51.3 54.3 54 51 54H13C9.7 54 7 51.3 7 48V18Z" fill="currentColor"/>
        <path d="M7 26C7 23.2 9.2 21 12 21H52C54.8 21 57 23.2 57 26V48C57 51.3 54.3 54 51 54H13C9.7 54 7 51.3 7 48V26Z" fill="#cbd5e1"/>
      </svg>`,
    skl: `
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
        <g transform="rotate(45 32 32)">
          <path d="M32 4L42 15V42H22V15L32 4Z" fill="currentColor"/>
          <path d="M32 13V35" stroke="#94a3b8" stroke-width="2.6" stroke-linecap="round"/>
          <rect x="14" y="42" width="36" height="7.5" rx="3.75" fill="#cbd5e1"/>
          <rect x="28.5" y="49" width="7" height="11" rx="3.5" fill="#94a3b8"/>
          <circle cx="32" cy="61" r="3.5" fill="currentColor"/>
        </g>
      </svg>`,
    net: `
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
        <rect x="7" y="14" width="50" height="36" rx="6" fill="currentColor"/>
        <path d="M12 21L32 36L52 21" stroke="#94a3b8" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`
  };

  const WORLD_THEMES = [
    {
      id: 'cyber',
      icon: '🌧️',
      shortLabel: 'Cyber Rain',
      name: 'Cyber Neon Rain',
      sub: 'Kota neon futuristik & hujan',
      desc: 'Kota metropolitan neon futuristik dengan hujan cahaya & jalanan siber'
    },
    {
      id: 'christmas',
      icon: '🎄',
      shortLabel: 'Christmas',
      name: 'Christmas Winter',
      sub: 'Desa salju, pohon Natal & aurora',
      desc: 'Desa musim dingin bersalju, lampu pohon Natal berkelip, kabin hangat & salju turun'
    },
    {
      id: 'sakura',
      icon: '🌸',
      shortLabel: 'Sakura',
      name: 'Sakura Moonlight',
      sub: 'Gunung Fuji, lentera & bunga sakura',
      desc: 'Danau malam Gunung Fuji dengan gerbang Torii, lentera terapung & kelopak sakura'
    },
    {
      id: 'cosmos',
      icon: '🪐',
      shortLabel: 'Deep Space',
      name: 'Deep Space Nebula',
      sub: 'Planet bercincin, nebula & meteor',
      desc: 'Planet bercincin raksasa, awan nebula kosmik, asteroid melayang & hujan meteor'
    },
    {
      id: 'sunset',
      icon: '🌴',
      shortLabel: 'Sunset Beach',
      name: 'Tropical Sunset',
      sub: 'Pantai senja retro & pohon kelapa',
      desc: 'Matahari senja retro di atas ombak laut berkilau dengan siluet pulau & pohon kelapa'
    }
  ];

  // --------------------------------------------------------------------------
  // DOM ELEMENT FACTORY HELPER
  // --------------------------------------------------------------------------
  function el(tag, props, ...children) {
    const node = document.createElement(tag);
    if (props) {
      for (const [k, v] of Object.entries(props)) {
        if (v === null || v === undefined || v === false) continue;
        if (k === 'className') {
          node.className = v;
        } else if (k === 'style' && typeof v === 'object') {
          for (const [sk, sv] of Object.entries(v)) {
            node.style[sk] = typeof sv === 'number' && sk !== 'fontWeight' && sk !== 'opacity' && sk !== 'zIndex' && sk !== 'flex'
              ? `${sv}px`
              : sv;
          }
        } else if (k.startsWith('on') && typeof v === 'function') {
          node.addEventListener(k.slice(2).toLowerCase(), v);
        } else {
          node.setAttribute(k, v);
        }
      }
    }
    const appendChild = (child) => {
      if (child === null || child === undefined || child === false) return;
      if (Array.isArray(child)) {
        child.forEach(appendChild);
      } else if (child instanceof Node) {
        node.appendChild(child);
      } else {
        node.appendChild(document.createTextNode(String(child)));
      }
    };
    children.forEach(appendChild);
    return node;
  }

  function createSocialIcon(iconName) {
    const iconEl = el('span', {
      className: `social-icon social-icon-${iconName}`,
      'aria-hidden': 'true'
    });
    iconEl.innerHTML = SOCIAL_ICONS[iconName] || '';
    return iconEl;
  }

  function createSectionIcon(iconKey) {
    const glyphEl = el('span', {
      className: `section-glyph section-glyph-${iconKey || 'default'}`,
      'aria-hidden': 'true'
    });
    const svgMarkup = SECTION_ICONS[iconKey];
    if (svgMarkup) {
      glyphEl.innerHTML = svgMarkup;
    } else {
      glyphEl.classList.add('section-glyph-emoji');
      glyphEl.textContent = iconKey || '💠';
    }
    return glyphEl;
  }

  function openProject(proj) {
    if (!proj) return;
    if (window.holoSFX) window.holoSFX.playLock();
    const url = proj.url || proj.href || proj.link;
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      render();
    }
  }

  function getCompanyInitials(company = '') {
    const name = company.split('•')[0].trim();
    const words = name.split(/\s+/).filter(Boolean);
    if (words.length === 0) return 'CO';
    if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
    return `${words[0][0]}${words[1][0]}`.toUpperCase();
  }

  function createExperienceLogo(exp) {
    const hasLogo = Boolean(exp.logo);
    const wrapEl = el('span', {
      className: `experience-logo${hasLogo ? ' has-logo' : ''}`,
      'aria-hidden': 'true'
    });

    if (hasLogo) {
      const imgEl = el('img', {
        src: exp.logo,
        alt: '',
        loading: 'lazy',
        decoding: 'async'
      });
      imgEl.addEventListener('error', () => {
        imgEl.remove();
        wrapEl.classList.remove('has-logo');
      });
      wrapEl.appendChild(imgEl);
    }

    wrapEl.appendChild(
      el('span', { className: 'experience-logo-fallback' }, getCompanyInitials(exp.company))
    );
    return wrapEl;
  }

  // --------------------------------------------------------------------------
  // APPLICATION STATE & NORMALIZED MODULE METADATA
  // --------------------------------------------------------------------------
  MODULES.forEach((mod, idx) => {
    if (!mod.code || /^MOD-\d+$/i.test(mod.code)) {
      const prefix = String(mod.id || mod.title || 'SEC')
        .replace(/[^a-z0-9]/gi, '')
        .slice(0, 3)
        .toUpperCase()
        .padEnd(3, 'X');
      mod.code = `${prefix}-${String(idx + 1).padStart(2, '0')}`;
    }
  });

  const totalModules = MODULES.length;

  const state = {
    ringStep: 0,
    activeModule: null, // null = 3D Orbit Ring Mode
    innerIdx: 0,
    skillTabIdx: 0,
    skillZone: 'tabs',
    visorStandby: true,
    worldTheme: 'cyber',
    themeMenuOpen: false,
    soundOn: true,
    reticleLocking: false,
    pressedKey: '',
    parallax: { pitch: -4, yawOffset: 0 },
    toast: null,
    messages: [
      {
        from: 'incoming',
        text: 'Transmisi Hologram terhubung! 👋 Gunakan tombol ▲ / ▼ untuk memilih pesan di bawah, lalu tekan ENTER.'
      }
    ],
    isTyping: false
  };

  let world = null;
  let pixelWorld = null;
  let toastTimer = null;
  let keyTimer = null;
  let touchStartX = null;
  let orbitDirty = true;

  // Previous state snapshots for reactive effects (auto-scroll, theme/body sync)
  let prevWorldTheme = null;
  let prevVisorStandby = null;
  let prevActiveModule = undefined;
  let prevInnerIdx = -1;
  let prevMsgLen = -1;
  let prevIsTyping = null;
  let prevSelectedIdx = -1;
  let prevRingStep = null;

  // --------------------------------------------------------------------------
  // STATIC DOM REFERENCES
  // --------------------------------------------------------------------------
  const rootEl = document.getElementById('root');
  const visorToggleBtn = document.getElementById('visor-toggle-btn');
  const visorToggleIcon = document.getElementById('visor-toggle-icon');
  const visorToggleLabel = document.getElementById('visor-toggle-label');
  const sfxToggleBtn = document.getElementById('sfx-toggle-btn');
  const sfxToggleIcon = document.getElementById('sfx-toggle-icon');
  const sfxToggleLabel = document.getElementById('sfx-toggle-label');
  const themeDropdownEl = document.getElementById('hud-theme-dropdown');
  const themePickerBtn = document.getElementById('theme-picker-btn');
  const themePickerIcon = document.getElementById('theme-picker-icon');
  const themePickerLabel = document.getElementById('theme-picker-label');
  const themeMenuEl = document.getElementById('hud-theme-menu');
  const telemetryLeftEl = document.getElementById('visor-telemetry-left');
  const telemetryRightEl = document.getElementById('visor-telemetry-right');
  const telemetryLockedValEl = document.getElementById('telemetry-locked-val');
  const orbitNodeDotsEl = document.getElementById('orbit-node-dots');
  const mainStageEl = document.getElementById('visor-main-stage');
  const heroHeaderEl = document.getElementById('visor-hero-header');
  const holo3dSceneEl = document.getElementById('holo-3d-scene');
  const ringPivotEl = document.getElementById('holo-ring-pivot');
  const controlDockEl = document.getElementById('holo-control-dock');
  const dockModeTagEl = document.getElementById('dock-mode-tag');
  const dockEnterBtn = document.getElementById('dock-enter-btn');
  const dockBackBtn = document.getElementById('dock-back-btn');
  const arrowBtns = Array.from(document.querySelectorAll('[data-arrow-btn]'));

  let toastEl = null;
  let wakePromptEl = null;
  let deckSession = null;

  function getSelectedIdx() {
    if (totalModules <= 0) return 0;
    return ((state.ringStep % totalModules) + totalModules) % totalModules;
  }

  function formatSectionIndex(idx) {
    const total = Math.max(1, totalModules);
    const safeIdx = Math.max(0, Math.min(total - 1, idx));
    return `${String(safeIdx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
  }

  // --------------------------------------------------------------------------
  // DYNAMIC 3D COVERFLOW GEOMETRY ENGINE (SCALES FOR 1, 2, 3..N SECTIONS)
  // --------------------------------------------------------------------------
  function computeOrbitMetrics() {
    const vw = window.innerWidth || 1280;
    const count = Math.max(1, totalModules);

    let baseW = 244;
    let baseH = 306;
    let spacingFactor = 0.72;
    let sideZ = 140;
    if (vw <= 760) {
      baseW = 184;
      baseH = 242;
      spacingFactor = 0.64;
      sideZ = 96;
    } else if (vw <= 1100) {
      baseW = 220;
      baseH = 280;
      spacingFactor = 0.69;
      sideZ = 118;
    }

    // Gently compact card size only when > 6 sections are added
    const densityScale = count > 6 ? Math.max(0.78, Math.sqrt(6 / count)) : 1;
    const cardW = Math.round(baseW * densityScale);
    const cardH = Math.round(baseH * densityScale);
    const sideSpacing = Math.round(cardW * spacingFactor);
    const emitterSize = Math.round(Math.min(vw * 0.94, Math.max(cardW * 3.3, 760)));

    document.documentElement.style.setProperty('--card-w', `${cardW}px`);
    document.documentElement.style.setProperty('--card-h', `${cardH}px`);
    document.documentElement.style.setProperty('--ring-radius', '0px');
    document.documentElement.style.setProperty('--emitter-size', `${emitterSize}px`);

    return { cardW, cardH, sideSpacing, sideZ, centerZ: 0, pivotZ: 0, emitterSize };
  }

  let orbitMetrics = computeOrbitMetrics();

  function computeCardOrbitStyle(idx, selectedIdx) {
    if (totalModules <= 1) {
      return {
        transform: 'translate3d(0px, 0px, 0px) rotateY(0deg) scale(1)',
        opacity: '1',
        pointerEvents: ''
      };
    }

    let offset = idx - selectedIdx;
    if (offset > totalModules / 2) offset -= totalModules;
    if (offset < -totalModules / 2) offset += totalModules;

    const absOffset = Math.abs(offset);
    const sign = offset === 0 ? 0 : offset > 0 ? 1 : -1;
    const { sideSpacing, sideZ, cardW, cardH } = orbitMetrics;

    if (absOffset === 0) {
      return {
        transform: 'translate3d(0px, 0px, 0px) rotateY(0deg) scale(1)',
        opacity: '1',
        pointerEvents: ''
      };
    }

    if (absOffset === 1) {
      const x = sign * sideSpacing;
      const y = Math.round(cardH * 0.035);
      const z = -sideZ;
      const yaw = sign * 26;
      return {
        transform: `translate3d(${x}px, ${y}px, ${z}px) rotateY(${yaw}deg) scale(0.9)`,
        opacity: '0.86',
        pointerEvents: ''
      };
    }

    const extra = absOffset - 1;
    const isCompact = cardW <= 200;
    const x = Math.round(sign * (sideSpacing + extra * sideSpacing * (isCompact ? 0.3 : 0.48)));
    const y = Math.round(cardH * 0.06);
    const z = -Math.round(sideZ + extra * cardW * (isCompact ? 0.42 : 0.52));
    const yaw = sign * Math.min(44, 26 + extra * 7);
    const scale = Math.max(0.72, 0.86 - extra * 0.08);
    const opacity = Math.max(0.18, 0.5 - Math.max(0, absOffset - 2) * 0.14).toFixed(2);

    return {
      transform: `translate3d(${x}px, ${y}px, ${z}px) rotateY(${yaw}deg) scale(${scale})`,
      opacity,
      pointerEvents: absOffset > 3 ? 'none' : ''
    };
  }

  // --------------------------------------------------------------------------
  // INITIALIZE ORBIT DOTS & 3D FLOATING HOLOGRAM CARDS
  // --------------------------------------------------------------------------
  // Initialize Top-Right Background Theme Dropdown Menu
  const themeOptionBtns = WORLD_THEMES.map((th) => {
    const btn = el(
      'button',
      {
        type: 'button',
        className: 'theme-option-btn',
        role: 'option',
        'data-theme-option': th.id,
        onClick: (e) => {
          e.stopPropagation();
          state.themeMenuOpen = false;
          handleChangeTheme(th.id, th.name);
        }
      },
      el(
        'div',
        { className: 'theme-option-left' },
        el('span', { className: 'theme-option-icon' }, th.icon),
        el(
          'div',
          { className: 'theme-option-meta' },
          el('span', { className: 'theme-option-name' }, th.shortLabel),
          el('span', { className: 'theme-option-sub' }, th.sub)
        )
      ),
      el('span', { className: 'theme-option-check' })
    );
    if (themeMenuEl) themeMenuEl.appendChild(btn);
    return { id: th.id, btn };
  });

  if (telemetryRightEl && totalModules === 0) {
    telemetryRightEl.style.display = 'none';
  }

  const orbitDotEls = MODULES.map((m, idx) => {
    const dot = el('button', {
      type: 'button',
      className: 'orbit-dot',
      title: `${formatSectionIndex(idx)} • ${m.title}`,
      onClick: () => {
        if (state.visorStandby) return;
        state.activeModule = null;
        rotateToModuleIndex(idx);
        render();
      }
    });
    orbitNodeDotsEl.appendChild(dot);
    return dot;
  });

  const initialSelectedIdx = getSelectedIdx();
  const orbitCardRecords = MODULES.map((mod, idx) => {
    const initialOrbitStyle = computeCardOrbitStyle(idx, initialSelectedIdx);

    const cardEl = el(
      'article',
      {
        className: 'holo-orbit-card far-card',
        style: initialOrbitStyle,
        onClick: () => rotateToModuleIndex(idx)
      },
      el(
        'div',
        { className: 'holo-card-top' },
        el('span', { className: 'holo-mod-code' }, formatSectionIndex(idx))
      ),
      el(
        'div',
        { className: 'holo-card-center' },
        el(
          'div',
          { className: 'holo-icon-orb', 'data-glyph': mod.icon || 'default' },
          createSectionIcon(mod.icon)
        ),
        el('h2', { className: 'holo-card-title' }, mod.title),
        el('p', { className: 'holo-card-desc' }, mod.desc || '')
      )
    );

    ringPivotEl.appendChild(cardEl);
    return { cardEl };
  });

  // --------------------------------------------------------------------------
  // ACTIONS & CONTROLLERS
  // --------------------------------------------------------------------------
  function showToast(msg) {
    state.toast = msg;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      state.toast = null;
      render();
    }, 3200);
    render();
  }

  function triggerLaserFeedback(keyName) {
    state.reticleLocking = true;
    state.pressedKey = keyName;
    if (keyTimer) clearTimeout(keyTimer);
    keyTimer = setTimeout(() => {
      state.reticleLocking = false;
      state.pressedKey = '';
      render();
    }, 160);
  }

  function getInnerCount() {
    switch (state.activeModule) {
      case 'about':
        return ABOUT_ITEMS.length;
      case 'experience':
        return EXPERIENCES.length;
      case 'projects':
        return PROJECTS.length;
      case 'skills':
        return SKILL_CATEGORIES[state.skillTabIdx].items.length;
      case 'services':
        return SERVICES.length;
      case 'contact':
        return QUICK_PROMPTS.length;
      case 'socials':
        return SOCIAL_LINKS.length;
      case 'world':
        return WORLD_THEMES.length;
      default: {
        const customMod = MODULES.find((m) => m.id === state.activeModule);
        return customMod && Array.isArray(customMod.items) ? customMod.items.length : 1;
      }
    }
  }

  function openModuleByIndex(idx) {
    if (state.visorStandby) return;
    const mod = MODULES[idx];
    if (!mod) return;
    if (window.holoSFX) window.holoSFX.playLock();
    state.innerIdx = 0;
    state.activeModule = mod.id;
    if (mod.id === 'skills') {
      state.skillZone = 'tabs';
    }
    render();
  }

  function rotateToModuleIndex(targetIdx) {
    if (state.visorStandby || totalModules <= 0) return;
    const selectedIdx = getSelectedIdx();
    let delta = (targetIdx - selectedIdx) % totalModules;
    if (delta > totalModules / 2) delta -= totalModules;
    if (delta < -totalModules / 2) delta += totalModules;

    if (delta === 0) {
      triggerLaserFeedback('ENTER');
      openModuleByIndex(targetIdx);
    } else {
      triggerLaserFeedback(delta > 0 ? 'RIGHT' : 'LEFT');
      if (window.holoSFX) window.holoSFX.playMove();
      if (world) world.nudgeCamera(delta * 0.16, 0);
      state.ringStep += delta;
      render();
    }
  }

  function handleSendQuickPrompt(promptIdx) {
    const item = QUICK_PROMPTS[promptIdx];
    if (!item || state.isTyping) return;
    if (window.holoSFX) window.holoSFX.playLock();
    state.messages.push({ from: 'outgoing', text: item.q });
    state.isTyping = true;
    render();

    setTimeout(() => {
      state.isTyping = false;
      state.messages.push({ from: 'incoming', text: item.a });
      if (window.holoSFX) window.holoSFX.playMessage();
      render();
    }, 780);
  }

  function handleChangeTheme(themeId, themeName) {
    const found = WORLD_THEMES.find((t) => t.id === themeId);
    state.worldTheme = themeId;
    if (world) world.setTheme(themeId);
    if (window.holoSFX) window.holoSFX.playLock();
    showToast(`${(found && found.icon) || '💠'} Theme: ${themeName}`);
  }

  function copyText(txt, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).catch(() => {});
    }
    if (window.holoSFX) window.holoSFX.playLock();
    showToast(`✅ Copied to clipboard: ${label || txt}`);
  }

  function openSocialLink(soc) {
    if (!soc || !soc.url) return;
    if (window.holoSFX) window.holoSFX.playLock();
    if (soc.url.startsWith('mailto:')) {
      showToast(`✉️ Opening email app for ${soc.handle}`);
      window.location.href = soc.url;
    } else {
      showToast(`🌐 Opening ${soc.platform} in a new tab...`);
      window.open(soc.url, '_blank', 'noopener,noreferrer');
    }
  }

  function findAdjacentSkill(direction) {
    if (!deckSession || !Array.isArray(deckSession.itemEls)) return null;
    const chips = deckSession.itemEls;
    const currentEl = chips[state.innerIdx];
    if (!currentEl) return null;

    const currentRect = currentEl.getBoundingClientRect();
    const currentCenterX = currentRect.left + currentRect.width / 2;
    const currentCenterY = currentRect.top + currentRect.height / 2;
    const rowThreshold = Math.max(12, currentRect.height * 0.6);
    let bestIdx = null;
    let bestDy = Infinity;
    let bestDx = Infinity;

    chips.forEach((chipEl, idx) => {
      if (idx === state.innerIdx) return;
      const rect = chipEl.getBoundingClientRect();
      const dx = rect.left + rect.width / 2 - currentCenterX;
      const dy = rect.top + rect.height / 2 - currentCenterY;
      const absDx = Math.abs(dx);
      const absDy = Math.abs(dy);

      if (direction === 'LEFT' || direction === 'RIGHT') {
        if (absDy > rowThreshold) return;
        if (direction === 'LEFT' && dx > -4) return;
        if (direction === 'RIGHT' && dx < 4) return;
        if (absDx < bestDx) {
          bestDx = absDx;
          bestIdx = idx;
        }
        return;
      }

      if (direction === 'UP' && dy > -rowThreshold) return;
      if (direction === 'DOWN' && dy < rowThreshold) return;

      if (absDy < bestDy - 4 || (Math.abs(absDy - bestDy) <= 4 && absDx < bestDx)) {
        bestDy = absDy;
        bestDx = absDx;
        bestIdx = idx;
      }
    });

    return bestIdx;
  }

  function executeCommand(cmd) {
    // Wake Visor from Standby on any key press
    if (state.visorStandby) {
      state.visorStandby = false;
      if (window.holoSFX) window.holoSFX.playVisorPower(true);
      render();
      return;
    }

    if (cmd === 'BACK') {
      triggerLaserFeedback('BACK');
      if (state.activeModule !== null) {
        if (window.holoSFX) window.holoSFX.playBack();
        state.activeModule = null;
      } else {
        state.visorStandby = true;
        if (window.holoSFX) window.holoSFX.playVisorPower(false);
      }
      render();
      return;
    }

    // 1. 3D FLOATING HOLOGRAM ORBIT MODE
    if (state.activeModule === null) {
      if (totalModules <= 0) return;
      if (cmd === 'RIGHT' || cmd === 'DOWN') {
        triggerLaserFeedback(cmd);
        if (window.holoSFX) window.holoSFX.playMove();
        if (world) world.nudgeCamera(0.22, cmd === 'DOWN' ? 0.08 : 0);
        if (totalModules > 1) state.ringStep += 1;
        render();
      } else if (cmd === 'LEFT' || cmd === 'UP') {
        triggerLaserFeedback(cmd);
        if (window.holoSFX) window.holoSFX.playMove();
        if (world) world.nudgeCamera(-0.22, cmd === 'UP' ? -0.08 : 0);
        if (totalModules > 1) state.ringStep -= 1;
        render();
      } else if (cmd === 'ENTER') {
        triggerLaserFeedback('ENTER');
        openModuleByIndex(getSelectedIdx());
      }
      return;
    }

    // 2. EXPANDED HOLOGRAM PROJECTION DECK MODE
    const count = getInnerCount();
    if (cmd === 'DOWN') {
      triggerLaserFeedback('DOWN');
      if (window.holoSFX) window.holoSFX.playMove();
      if (state.activeModule === 'skills') {
        if (state.skillZone === 'tabs') {
          state.skillZone = 'skills';
        } else {
          const nextIdx = findAdjacentSkill('DOWN');
          if (nextIdx !== null) state.innerIdx = nextIdx;
        }
      } else if (count > 0) {
        state.innerIdx = (state.innerIdx + 1) % count;
      }
      render();
    } else if (cmd === 'UP') {
      triggerLaserFeedback('UP');
      if (window.holoSFX) window.holoSFX.playMove();
      if (state.activeModule === 'skills') {
        if (state.skillZone === 'skills') {
          const prevIdx = findAdjacentSkill('UP');
          if (prevIdx !== null) {
            state.innerIdx = prevIdx;
          } else {
            state.skillZone = 'tabs';
          }
        }
      } else if (count > 0) {
        state.innerIdx = (state.innerIdx - 1 + count) % count;
      }
      render();
    } else if (cmd === 'LEFT' || cmd === 'RIGHT') {
      triggerLaserFeedback(cmd);
      if (window.holoSFX) window.holoSFX.playMove();
      if (state.activeModule === 'skills' && state.skillZone === 'tabs') {
        if (SKILL_CATEGORIES.length > 0) {
          state.skillTabIdx =
            cmd === 'RIGHT'
              ? (state.skillTabIdx + 1) % SKILL_CATEGORIES.length
              : (state.skillTabIdx - 1 + SKILL_CATEGORIES.length) % SKILL_CATEGORIES.length;
          state.innerIdx = 0;
        }
      } else if (state.activeModule === 'skills') {
        const nextIdx = findAdjacentSkill(cmd);
        if (nextIdx !== null) state.innerIdx = nextIdx;
      } else if (count > 0) {
        state.innerIdx =
          cmd === 'RIGHT'
            ? (state.innerIdx + 1) % count
            : (state.innerIdx - 1 + count) % count;
      }
      render();
    } else if (cmd === 'ENTER') {
      triggerLaserFeedback('ENTER');
      if (state.activeModule === 'about') {
        const item = ABOUT_ITEMS[state.innerIdx];
        if (item && item.actionCopy) {
          copyText(item.actionCopy, item.actionCopy);
        } else {
          if (window.holoSFX) window.holoSFX.playLock();
          render();
        }
      } else if (state.activeModule === 'experience') {
        if (window.holoSFX) window.holoSFX.playLock();
        render();
      } else if (state.activeModule === 'projects') {
        openProject(PROJECTS[state.innerIdx]);
      } else if (state.activeModule === 'skills') {
        if (state.skillZone === 'tabs') {
          state.skillZone = 'skills';
          if (window.holoSFX) window.holoSFX.playMove();
          render();
        } else {
          if (window.holoSFX) window.holoSFX.playLock();
          render();
        }
      } else if (state.activeModule === 'services') {
        if (MODULES.some((m) => m.id === 'contact')) {
          if (window.holoSFX) window.holoSFX.playLock();
          state.activeModule = 'contact';
          state.innerIdx = 0;
          render();
        } else {
          copyText('hello@danang.dev', 'hello@danang.dev');
        }
      } else if (state.activeModule === 'contact') {
        handleSendQuickPrompt(state.innerIdx);
        render();
      } else if (state.activeModule === 'socials') {
        const soc = SOCIAL_LINKS[state.innerIdx];
        openSocialLink(soc);
      } else if (state.activeModule === 'world') {
        const th = WORLD_THEMES[state.innerIdx];
        handleChangeTheme(th.id, th.name);
      } else {
        const customMod = MODULES.find((m) => m.id === state.activeModule);
        const customItem =
          customMod && Array.isArray(customMod.items) ? customMod.items[state.innerIdx] : null;
        const copyVal = customItem && (customItem.copy || customItem.actionCopy);
        const urlVal = customItem && (customItem.url || customItem.href);
        if (copyVal) {
          copyText(copyVal, customItem.title || copyVal);
        } else if (urlVal) {
          if (window.holoSFX) window.holoSFX.playLock();
          window.open(urlVal, '_blank', 'noopener,noreferrer');
        } else if (customMod) {
          if (window.holoSFX) window.holoSFX.playLock();
          render();
        }
      }
    }
  }

  // --------------------------------------------------------------------------
  // EXPANDED FLOATING HOLOGRAM PROJECTION DECK BUILDER & IN-PLACE UPDATER
  // --------------------------------------------------------------------------
  function mountDeck(moduleId) {
    const modMeta = MODULES.find((m) => m.id === moduleId);
    if (!modMeta) return null;
    const modIndex = Math.max(0, MODULES.findIndex((m) => m.id === moduleId));
    const modIndexLabel = formatSectionIndex(modIndex);

    const session = {
      moduleId,
      layerEl: null,
      bodyEl: null,
      itemEls: [],
      expDetailEls: [],
      skillTabBtns: [],
      skillGridEl: null,
      lastSkillTabIdx: null,
      footerHintEl: null,
      chatAreaEl: null,
      chatEndEl: null,
      typingEl: null,
      renderedMsgCount: 0,
      worldRowRefs: []
    };

    const headerEl = el(
      'header',
      { className: 'holo-deck-header' },
      el(
        'div',
        { className: 'holo-deck-title-group' },
        el(
          'div',
          { className: 'holo-deck-icon', 'data-glyph': modMeta.icon || 'default' },
          createSectionIcon(modMeta.icon)
        ),
        el(
          'div',
          null,
          el('div', { className: 'holo-deck-kicker' }, modIndexLabel),
          el('h2', { className: 'holo-deck-title' }, modMeta.title)
        )
      ),
      el(
        'div',
        { className: 'holo-deck-actions' },
        el(
          'button',
          {
            type: 'button',
            className: 'holo-close-btn',
            onClick: () => executeCommand('BACK')
          },
          '[ESC]'
        )
      )
    );

    let bodyEl = null;

    // 01: ABOUT ME
    if (moduleId === 'about') {
      bodyEl = el(
        'div',
        { className: 'holo-deck-body' },
        el(
          'div',
          { className: 'holo-profile-banner' },
          el(
            'div',
            { style: { display: 'flex', alignItems: 'center', gap: '14px' } },
            el('div', { className: 'holo-avatar-hex' }, '🕶️'),
            el(
              'div',
              null,
              el(
                'div',
                {
                  style: {
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: '18px',
                    fontWeight: 700
                  }
                },
                'Danang Wijayanto'
              ),
              el(
                'div',
                { style: { fontSize: '12px', color: 'var(--holo-primary)' } },
                'Software/Product, and AI Engineer'
              )
            )
          )
        ),
        ABOUT_ITEMS.map((item, idx) => {
          const card = el(
            'div',
            {
              className: 'holo-data-card',
              onClick: () => {
                state.innerIdx = idx;
                if (item.actionCopy) {
                  copyText(item.actionCopy, item.actionCopy);
                } else {
                  render();
                }
              }
            },
            el('div', { className: 'card-title' }, item.title),
            item.subtitle && el('div', { className: 'card-subtitle' }, item.subtitle),
            item.detail && el('div', { className: 'card-desc' }, item.detail),
            item.stats &&
              el(
                'div',
                { className: 'stat-grid-2col' },
                item.stats.map((st) =>
                  el(
                    'div',
                    { className: 'stat-bar-row' },
                    el(
                      'div',
                      { className: 'stat-bar-header' },
                      el('span', null, st.label),
                      el('span', { style: { color: st.color } }, `${st.val}%`)
                    ),
                    el(
                      'div',
                      { className: 'stat-track' },
                      el('div', {
                        className: 'stat-fill',
                        style: { width: `${st.val}%`, background: st.color }
                      })
                    )
                  )
                )
              )
          );
          session.itemEls[idx] = card;
          return card;
        })
      );
    }

    // 02: EXPERIENCE LOGS
    else if (moduleId === 'experience') {
      bodyEl = el(
        'div',
        { className: 'holo-deck-body' },
        EXPERIENCES.map((exp, idx) => {
          const detailEl = el(
            'div',
            {
              className: 'card-desc',
              style: {
                whiteSpace: 'pre-line',
                paddingTop: '8px',
                marginTop: '8px',
                borderTop: '1px solid rgba(255,255,255,0.12)',
                color: '#f1f5f9'
              }
            },
            exp.details
          );
          session.expDetailEls[idx] = detailEl;

          const card = el(
            'div',
            {
              className: 'holo-data-card',
              onClick: () => {
                state.innerIdx = idx;
                if (window.holoSFX) window.holoSFX.playLock();
                render();
              }
            },
            el(
              'div',
              { className: 'experience-card-head' },
              createExperienceLogo(exp),
              el(
                'div',
                { className: 'experience-card-meta' },
                el('div', { className: 'card-title' }, exp.role),
                el('div', { className: 'card-subtitle' }, exp.company)
              )
            )
          );
          session.itemEls[idx] = card;
          return card;
        })
      );
    }

    // 03: PROJECTS SHOWCASE
    else if (moduleId === 'projects') {
      bodyEl = el(
        'div',
        { className: 'holo-deck-body projects-deck-body' },
        el(
          'div',
          { className: 'projects-rail', role: 'listbox', 'aria-label': 'Daftar project' },
          PROJECTS.map((proj, idx) => {
            const imageSrc = proj.image || proj.thumbnail || proj.thumb;
            const bannerEl = el(
              'div',
              {
                className: `project-banner${imageSrc ? ' has-image' : ''}`,
                style: { background: proj.bg }
              },
              imageSrc &&
                el('img', {
                  className: 'project-thumb',
                  src: imageSrc,
                  alt: '',
                  loading: 'lazy',
                  decoding: 'async',
                  draggable: 'false'
                }),
              el(
                'span',
                {
                  style: {
                    fontSize: '10px',
                    fontWeight: 700,
                    background: 'rgba(0,0,0,0.45)',
                    padding: '3px 9px',
                    borderRadius: '999px',
                    width: 'fit-content'
                  }
                },
                proj.category
              )
            );

            if (imageSrc) {
              const thumbEl = bannerEl.querySelector('.project-thumb');
              if (thumbEl) {
                thumbEl.addEventListener('error', () => {
                  thumbEl.remove();
                  bannerEl.classList.remove('has-image');
                });
              }
            }

            const card = el(
              'div',
              {
                className: 'holo-data-card project-card',
                role: 'option',
                'aria-selected': 'false',
                onClick: () => {
                  state.innerIdx = idx;
                  if (window.holoSFX) window.holoSFX.playMove();
                  render();
                }
              },
              bannerEl,
              el('div', { className: 'card-title', style: { paddingRight: 0 } }, proj.title),
              el('div', { className: 'card-desc' }, proj.desc),
              el(
                'div',
                { className: 'chip-row' },
                proj.tech.map((t) => el('span', { className: 'tech-chip' }, t))
              )
            );
            session.itemEls[idx] = card;
            return card;
          })
        )
      );
    }

    // 04: SKILL MATRIX
    else if (moduleId === 'skills') {
      const tabBar = el(
        'div',
        { className: 'holo-tab-bar' },
        SKILL_CATEGORIES.map((cat, cIdx) => {
          const btn = el(
            'button',
            {
              type: 'button',
              className: 'holo-tab-btn',
              onClick: () => {
                state.skillTabIdx = cIdx;
                state.innerIdx = 0;
                state.skillZone = 'tabs';
                if (window.holoSFX) window.holoSFX.playMove();
                render();
              }
            },
            cat.tab
          );
          session.skillTabBtns[cIdx] = btn;
          return btn;
        })
      );

      const gridEl = el('div', {
        className: 'skill-grid',
        role: 'listbox',
        'aria-label': 'Daftar skill'
      });
      session.skillGridEl = gridEl;

      bodyEl = el('div', { className: 'holo-deck-body skills-deck-body' }, tabBar, gridEl);
    }

    // 05: SERVICES
    else if (moduleId === 'services') {
      bodyEl = el(
        'div',
        { className: 'holo-deck-body' },
        SERVICES.map((srv, idx) => {
          const card = el(
            'div',
            {
              className: 'holo-data-card',
              onClick: () => {
                state.innerIdx = idx;
                if (MODULES.some((m) => m.id === 'contact')) {
                  if (window.holoSFX) window.holoSFX.playLock();
                  state.activeModule = 'contact';
                  state.innerIdx = 0;
                  render();
                } else {
                  copyText('hello@danang.dev', 'hello@danang.dev');
                }
              }
            },
            el(
              'div',
              { style: { display: 'flex', alignItems: 'center', gap: '12px' } },
              el('span', { style: { fontSize: '26px' } }, srv.icon),
              el(
                'div',
                null,
                el('div', { className: 'card-title' }, srv.title),
                el('div', { className: 'card-subtitle' }, srv.price)
              )
            ),
            el('div', { className: 'card-desc' }, srv.desc)
          );
          session.itemEls[idx] = card;
          return card;
        })
      );
    }

    // 06: HOLOGRAPHIC COMMS CHAT
    else if (moduleId === 'contact') {
      const chatEndEl = el('div');
      const chatAreaEl = el('div', { className: 'chat-messages-area' }, chatEndEl);
      session.chatAreaEl = chatAreaEl;
      session.chatEndEl = chatEndEl;

      const quickBoxEl = el(
        'div',
        { className: 'quick-replies-box' },
        QUICK_PROMPTS.map((qp, idx) => {
          const btn = el(
            'button',
            {
              type: 'button',
              className: 'quick-reply-btn',
              onClick: () => {
                state.innerIdx = idx;
                handleSendQuickPrompt(idx);
                render();
              }
            },
            `➤ ${qp.q}`
          );
          session.itemEls[idx] = btn;
          return btn;
        })
      );

      bodyEl = el('div', { className: 'holo-chat-layout' }, chatAreaEl, quickBoxEl);
    }

    // 07: NEURAL LINKS (SOCIALS)
    else if (moduleId === 'socials') {
      bodyEl = el(
        'div',
        { className: 'holo-deck-body' },
        SOCIAL_LINKS.map((soc, idx) => {
          const isMail = soc.url.startsWith('mailto:');
          const card = el(
            'div',
            {
              className: 'holo-data-card',
              title: isMail
                ? `Buka aplikasi email (${soc.handle})`
                : `Buka ${soc.platform} di tab baru`,
              onClick: () => {
                state.innerIdx = idx;
                openSocialLink(soc);
              }
            },
            el(
              'div',
              { className: 'social-card-row' },
              el(
                'div',
                { className: 'social-card-main' },
                createSocialIcon(soc.icon),
                el(
                  'div',
                  { className: 'social-card-meta' },
                  el('div', { className: 'card-title' }, soc.platform),
                  el('div', { className: 'card-subtitle' }, soc.handle)
                )
              )
            )
          );
          session.itemEls[idx] = card;
          return card;
        })
      );
    }

    // 08: SKYBOX & LASER SPECTRUM CORE
    else if (moduleId === 'world') {
      bodyEl = el(
        'div',
        { className: 'holo-deck-body' },
        WORLD_THEMES.map((th, idx) => {
          const onlineTagEl = el('span', { className: 'mission-tag', style: { margin: 0 } }, 'ONLINE');
          const rowContainerEl = el(
            'div',
            {
              style: {
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px'
              }
            },
            el(
              'div',
              { style: { display: 'flex', alignItems: 'center', gap: '12px' } },
              el('span', { style: { fontSize: '25px' } }, th.icon),
              el(
                'div',
                null,
                el('div', { className: 'card-title' }, th.name),
                el('div', { className: 'card-desc', style: { marginTop: '3px' } }, th.desc)
              )
            )
          );

          const card = el(
            'div',
            {
              className: 'holo-data-card',
              onClick: () => {
                state.innerIdx = idx;
                handleChangeTheme(th.id, th.name);
              }
            },
            rowContainerEl
          );

          session.itemEls[idx] = card;
          session.worldRowRefs[idx] = { themeId: th.id, rowContainerEl, onlineTagEl };
          return card;
        })
      );
    }

    // CUSTOM DYNAMIC MODULE FALLBACK (SUPPORTS NEWLY ADDED SECTIONS IN MODULES)
    else {
      const customItems =
        Array.isArray(modMeta.items) && modMeta.items.length > 0
          ? modMeta.items
          : [
              {
                title: modMeta.title,
                subtitle: modMeta.tag || modMeta.code,
                desc: modMeta.desc || 'Modul hologram kustom siap dikustomisasi.'
              }
            ];

      bodyEl = el(
        'div',
        { className: 'holo-deck-body' },
        customItems.map((item, idx) => {
          const copyVal = item.copy || item.actionCopy;
          const urlVal = item.url || item.href;
          const card = el(
            'div',
            {
              className: 'holo-data-card',
              onClick: () => {
                state.innerIdx = idx;
                if (copyVal) {
                  copyText(copyVal, item.title || copyVal);
                } else if (urlVal) {
                  if (window.holoSFX) window.holoSFX.playLock();
                  window.open(urlVal, '_blank', 'noopener,noreferrer');
                  render();
                } else {
                  render();
                }
              }
            },
            (item.badge || item.tag) &&
              el('span', { className: 'mission-tag' }, item.badge || item.tag),
            el('div', { className: 'card-title' }, item.title || modMeta.title),
            item.subtitle && el('div', { className: 'card-subtitle' }, item.subtitle),
            (item.desc || item.detail) &&
              el(
                'div',
                { className: 'card-desc', style: { whiteSpace: 'pre-line' } },
                item.desc || item.detail
              )
          );
          session.itemEls[idx] = card;
          return card;
        })
      );
    }

    const footerHintEl = el(
      'span',
      null,
      moduleId === 'skills'
        ? '[◀ ▶] Switch Tab • [▼] Select Skill'
        : moduleId === 'projects'
        ? '[◀ ▶] Slide Projects'
        : '[▲ ▼ / ◀ ▶] Select Item'
    );
    session.footerHintEl = footerHintEl;
    const footerEl = el(
      'footer',
      { className: 'holo-deck-footer' },
      footerHintEl,
      el('span', null, '[ENTER] Open • [ESC] Back')
    );

    const panelClass =
      moduleId === 'contact' ? 'holo-deck-panel is-chat-deck' : 'holo-deck-panel';
    const panelEl = el('section', { className: panelClass }, headerEl, bodyEl, footerEl);
    session.bodyEl = bodyEl;
    const layerEl = el(
      'div',
      {
        className: 'holo-projection-layer',
        onClick: (e) => {
          if (e.target === e.currentTarget) executeCommand('BACK');
        }
      },
      panelEl
    );

    session.layerEl = layerEl;
    rootEl.insertBefore(layerEl, controlDockEl);
    return session;
  }

  function updateDeck(session) {
    const modId = session.moduleId;

    if (modId === 'skills') {
      const currentItems = SKILL_CATEGORIES[state.skillTabIdx].items;
      session.skillTabBtns.forEach((btn, cIdx) => {
        const isActive = state.skillTabIdx === cIdx;
        btn.classList.toggle('active', isActive);
        btn.classList.toggle('nav-focused', isActive && state.skillZone === 'tabs');
      });

      if (session.footerHintEl) {
        session.footerHintEl.textContent =
          state.skillZone === 'tabs'
            ? '[◀ ▶] Switch Tab • [▼ / ENTER] Select Skill'
            : '[◀ ▶ ▲ ▼] Browse Skills • [▲] Back to Tabs';
      }

      const tabChanged = session.lastSkillTabIdx !== state.skillTabIdx;
      if (tabChanged || session.itemEls.length !== currentItems.length) {
        session.skillGridEl.innerHTML = '';
        session.itemEls = currentItems.map((skillName, idx) => {
          const chip = el('button', {
            type: 'button',
            className: 'skill-chip',
            role: 'option',
            'aria-selected': 'false',
            onClick: () => {
              state.innerIdx = idx;
              state.skillZone = 'skills';
              if (window.holoSFX) window.holoSFX.playMove();
              render();
            }
          });

          const iconPath = SKILL_ICONS[skillName];
          if (iconPath) {
            const iconEl = el('img', {
              className: 'skill-chip-icon',
              src: iconPath,
              alt: '',
              loading: 'lazy',
              decoding: 'async',
              draggable: 'false'
            });
            iconEl.addEventListener('error', () => {
              iconEl.remove();
              chip.insertBefore(
                el('span', { className: 'skill-chip-dot', 'aria-hidden': 'true' }),
                chip.firstChild
              );
            });
            chip.appendChild(iconEl);
          } else {
            chip.appendChild(el('span', { className: 'skill-chip-dot', 'aria-hidden': 'true' }));
          }

          chip.appendChild(el('span', { className: 'skill-chip-name' }, skillName));
          session.skillGridEl.appendChild(chip);
          return chip;
        });

        if (tabChanged) {
          if (session.bodyEl) session.bodyEl.scrollTop = 0;
          const activeTab = session.skillTabBtns[state.skillTabIdx];
          if (activeTab && activeTab.scrollIntoView) {
            activeTab.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
          }
          session.lastSkillTabIdx = state.skillTabIdx;
        }
      }

      session.itemEls.forEach((chip, idx) => {
        const focused = state.skillZone !== 'tabs' && state.innerIdx === idx;
        chip.classList.toggle('laser-focused', focused);
        chip.setAttribute('aria-selected', String(focused));
      });
      return;
    }

    // Highlight focused card / button across all modules
    session.itemEls.forEach((itemEl, idx) => {
      const focused = state.innerIdx === idx;
      itemEl.classList.toggle('laser-focused', focused);
      if (modId === 'projects') {
        itemEl.setAttribute('aria-selected', String(focused));
      }
    });

    if (modId === 'experience') {
      session.itemEls.forEach((cardEl, idx) => {
        const detailEl = session.expDetailEls[idx];
        const shouldShow = state.innerIdx === idx;
        if (shouldShow && detailEl.parentNode !== cardEl) {
          cardEl.appendChild(detailEl);
        } else if (!shouldShow && detailEl.parentNode === cardEl) {
          detailEl.remove();
        }
      });
    } else if (modId === 'contact') {
      const anchor = session.typingEl || session.chatEndEl;
      while (session.renderedMsgCount < state.messages.length) {
        const m = state.messages[session.renderedMsgCount];
        const bubble = el('div', { className: `chat-bubble ${m.from}` }, m.text);
        session.chatAreaEl.insertBefore(bubble, anchor);
        session.renderedMsgCount += 1;
      }

      if (state.isTyping && !session.typingEl) {
        session.typingEl = el(
          'div',
          { className: 'chat-bubble incoming' },
          'Mendekode sinyal balasan hologram... ⚡'
        );
        session.chatAreaEl.insertBefore(session.typingEl, session.chatEndEl);
      } else if (!state.isTyping && session.typingEl) {
        session.typingEl.remove();
        session.typingEl = null;
      }
    } else if (modId === 'world') {
      session.worldRowRefs.forEach((ref) => {
        const isOnline = state.worldTheme === ref.themeId;
        if (isOnline && ref.onlineTagEl.parentNode !== ref.rowContainerEl) {
          ref.rowContainerEl.appendChild(ref.onlineTagEl);
        } else if (!isOnline && ref.onlineTagEl.parentNode === ref.rowContainerEl) {
          ref.onlineTagEl.remove();
        }
      });
    }
  }

  // --------------------------------------------------------------------------
  // FAST 3D RING TRANSFORM UPDATER (USED BY BOTH PARALLAX & RENDER)
  // --------------------------------------------------------------------------
  function updateRingTransform() {
    // Very subtle parallax tilt; card offsets handle most of the depth.
    ringPivotEl.style.transform = `translateZ(0px) rotateX(${(state.parallax.pitch * 0.18).toFixed(2)}deg) rotateY(${(state.parallax.yawOffset * 0.18).toFixed(2)}deg)`;
  }

  // --------------------------------------------------------------------------
  // MASTER DOM SYNC / RENDER
  // --------------------------------------------------------------------------
  function render() {
    const selectedIdx = getSelectedIdx();
    const lockedModule = MODULES[selectedIdx] || {
      code: 'SYS-00',
      title: 'Empty Sector'
    };

    // 1. Sync Body Theme & Standby / Pixel Character World
    if (state.worldTheme !== prevWorldTheme) {
      document.body.setAttribute('data-theme', state.worldTheme);
    }

    if (state.visorStandby !== prevVisorStandby || state.activeModule !== prevActiveModule) {
      const isHomeNonVisor = state.visorStandby && state.activeModule === null;
      if (state.visorStandby) {
        document.body.classList.add('visor-standby');
        document.body.classList.remove('world-blurred');
      } else {
        document.body.classList.remove('visor-standby');
        document.body.classList.add('world-blurred');
      }
      if (pixelWorld) {
        pixelWorld.setActive(isHomeNonVisor);
      }
    }

    // 2. Top HUD Bar Controls
    visorToggleBtn.classList.toggle('active', !state.visorStandby);
    visorToggleIcon.textContent = state.visorStandby ? '💠' : '👁️';
    visorToggleLabel.textContent = state.visorStandby ? 'Open Portfolio' : 'Show World';

    sfxToggleIcon.textContent = state.soundOn ? '🔊' : '🔇';
    sfxToggleLabel.textContent = state.soundOn ? 'SFX ON' : 'MUTE';

    // Sync Theme Picker Button & Dropdown Menu
    const activeThemeMeta =
      WORLD_THEMES.find((t) => t.id === state.worldTheme) || WORLD_THEMES[0];
    if (themePickerIcon && activeThemeMeta) {
      themePickerIcon.textContent = activeThemeMeta.icon;
    }
    if (themePickerLabel) {
      themePickerLabel.textContent = 'Theme';
    }
    if (themeDropdownEl && themePickerBtn && themeMenuEl) {
      themeDropdownEl.classList.toggle('open', state.themeMenuOpen);
      themePickerBtn.classList.toggle('active', state.themeMenuOpen);
      themePickerBtn.setAttribute('aria-expanded', String(state.themeMenuOpen));
      if (state.themeMenuOpen) {
        themeMenuEl.removeAttribute('hidden');
      } else {
        themeMenuEl.setAttribute('hidden', '');
      }
    }
    themeOptionBtns.forEach((rec) => {
      const isCurrent = rec.id === state.worldTheme;
      rec.btn.classList.toggle('active', isCurrent);
      rec.btn.setAttribute('aria-selected', String(isCurrent));
    });

    // 3. Toast Banner
    if (state.toast) {
      if (!toastEl) {
        toastEl = el('div', { className: 'visor-toast' }, state.toast);
        rootEl.insertBefore(toastEl, telemetryLeftEl);
      } else {
        toastEl.textContent = state.toast;
      }
    } else if (toastEl) {
      toastEl.remove();
      toastEl = null;
    }

    // 4. Side Telemetries & Dynamic 3D Orbit Cards
    if (selectedIdx !== prevSelectedIdx || state.ringStep !== prevRingStep || orbitDirty) {
      telemetryLockedValEl.textContent = `${formatSectionIndex(selectedIdx)} • ${lockedModule.title}`;

      orbitDotEls.forEach((dot, idx) => {
        dot.classList.toggle('active', selectedIdx === idx);
      });

      orbitCardRecords.forEach((rec, idx) => {
        const rawDiff = Math.abs(idx - selectedIdx);
        const circularDist =
          totalModules > 0 ? Math.min(rawDiff, totalModules - rawDiff) : rawDiff;
        const distClass =
          circularDist === 0 ? 'locked-card' : circularDist === 1 ? 'side-card' : 'far-card';

        rec.cardEl.className = `holo-orbit-card ${distClass}`;

        const orbitStyle = computeCardOrbitStyle(idx, selectedIdx);
        rec.cardEl.style.transform = orbitStyle.transform;
        rec.cardEl.style.opacity = orbitStyle.opacity;
        rec.cardEl.style.pointerEvents = orbitStyle.pointerEvents;
      });

      orbitDirty = false;
    }

    // 5. Center Stage
    heroHeaderEl.classList.toggle('dimmed', Boolean(state.activeModule));
    holo3dSceneEl.classList.toggle('receded', Boolean(state.activeModule));
    updateRingTransform();

    // 6. Expanded Hologram Projection Deck
    if (state.visorStandby && state.activeModule !== null) {
      state.activeModule = null;
    }
    if (state.activeModule === null) {
      if (deckSession) {
        deckSession.layerEl.remove();
        deckSession = null;
      }
    } else {
      if (!deckSession || deckSession.moduleId !== state.activeModule) {
        if (deckSession) {
          deckSession.layerEl.remove();
        }
        deckSession = mountDeck(state.activeModule);
      }
      if (deckSession) {
        updateDeck(deckSession);
      }
    }

    // 7. Bottom Holographic Arrow Control Console
    const activeSectionMeta = state.activeModule
      ? MODULES.find((m) => m.id === state.activeModule)
      : null;
    dockModeTagEl.textContent = state.activeModule
      ? `SECTION • ${(activeSectionMeta ? activeSectionMeta.title : state.activeModule).toUpperCase()}`
      : `${formatSectionIndex(selectedIdx)} • ${lockedModule.title.toUpperCase()}`;

    arrowBtns.forEach((btn) => {
      const dir = btn.getAttribute('data-arrow-btn');
      btn.classList.toggle('pressed', state.pressedKey === dir);
    });

    dockEnterBtn.classList.toggle('pressed', state.pressedKey === 'ENTER');
    dockEnterBtn.textContent = state.activeModule ? 'OPEN ↵' : 'ENTER ↵';

    dockBackBtn.classList.toggle('pressed', state.pressedKey === 'BACK');
    dockBackBtn.textContent = state.activeModule ? 'BACK [ESC]' : 'ESC';

    // 8. Standby Floating Wake Prompt (freshly mounted on standby so toastDrop animation runs)
    if (state.visorStandby && !wakePromptEl) {
      wakePromptEl = el(
        'button',
        {
          type: 'button',
          className: 'standby-wake-prompt',
          onClick: () => executeCommand('UP')
        },
        el('span', null, '💠'),
        el('span', { className: 'wake-label-desktop' }, 'PRESS Enter or Arrow'),
        el('span', { className: 'wake-label-mobile' }, 'TAP to Open')
      );
      rootEl.appendChild(wakePromptEl);
    } else if (!state.visorStandby && wakePromptEl) {
      wakePromptEl.remove();
      wakePromptEl = null;
    }

    // 9. Post-DOM Commit Scroll Effects
    if (
      deckSession &&
      (state.innerIdx !== prevInnerIdx || state.activeModule !== prevActiveModule)
    ) {
      const focusedEl = deckSession.itemEls[state.innerIdx];
      if (focusedEl && focusedEl.scrollIntoView) {
        focusedEl.scrollIntoView({
          block: 'nearest',
          inline: state.activeModule === 'skills' || state.activeModule === 'projects' ? 'center' : 'nearest',
          behavior: 'smooth'
        });
      }
    }

    if (
      state.activeModule === 'contact' &&
      deckSession &&
      deckSession.chatEndEl &&
      (state.activeModule !== prevActiveModule ||
        state.messages.length !== prevMsgLen ||
        state.isTyping !== prevIsTyping)
    ) {
      deckSession.chatEndEl.scrollIntoView({ behavior: 'smooth' });
    }

    prevWorldTheme = state.worldTheme;
    prevVisorStandby = state.visorStandby;
    prevActiveModule = state.activeModule;
    prevInnerIdx = state.innerIdx;
    prevMsgLen = state.messages.length;
    prevIsTyping = state.isTyping;
    prevSelectedIdx = selectedIdx;
    prevRingStep = state.ringStep;
  }

  // Recompute dynamic 3D orbit radius & card sizing on viewport resize
  window.addEventListener('resize', () => {
    orbitMetrics = computeOrbitMetrics();
    orbitDirty = true;
    render();
  });

  // --------------------------------------------------------------------------
  // BIND EVENTS & BOOTSTRAP WORLD ENGINES
  // --------------------------------------------------------------------------
  visorToggleBtn.addEventListener('click', () => {
    const next = !state.visorStandby;
    if (next && state.activeModule !== null) {
      state.activeModule = null;
    }
    state.visorStandby = next;
    if (window.holoSFX) window.holoSFX.playVisorPower(!next);
    render();
  });

  sfxToggleBtn.addEventListener('click', () => {
    if (window.holoSFX) {
      state.soundOn = window.holoSFX.toggle();
      render();
    }
  });

  if (themePickerBtn) {
    themePickerBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      state.themeMenuOpen = !state.themeMenuOpen;
      if (window.holoSFX) window.holoSFX.playMove();
      themePickerBtn.blur();
      render();
    });
  }

  function isMobileOrTouchMode() {
    if (window.matchMedia) {
      return window.matchMedia('(max-width: 760px), (hover: none) and (pointer: coarse)').matches;
    }
    return window.innerWidth <= 760;
  }

  window.addEventListener('click', (e) => {
    if (
      state.themeMenuOpen &&
      themeDropdownEl &&
      !themeDropdownEl.contains(e.target)
    ) {
      state.themeMenuOpen = false;
      render();
      return;
    }

    // In mobile/touch mode ("TAP to Open"), tapping anywhere on the Home page wakes Visor
    // (hiding "TAP to Open" and showing the 3D sections + bottom arrow dock)
    if (state.visorStandby && !state.themeMenuOpen && isMobileOrTouchMode()) {
      const target = e.target;
      if (
        target &&
        target.closest &&
        target.closest(
          '.hud-top-bar, .standby-wake-prompt, .holo-control-dock, .holo-projection-layer'
        )
      ) {
        return;
      }
      executeCommand('UP');
    }
  });

  arrowBtns.forEach((btn) => {
    const dir = btn.getAttribute('data-arrow-btn');
    btn.addEventListener('click', () => executeCommand(dir));
  });

  dockEnterBtn.addEventListener('click', () => executeCommand('ENTER'));
  dockBackBtn.addEventListener('click', () => executeCommand('BACK'));

  // Subtle 3D Mouse Parallax Tilt on the Floating Hologram Ring
  window.addEventListener('mousemove', (e) => {
    const nx = (e.clientX / window.innerWidth - 0.5) * 2;
    const ny = (e.clientY / window.innerHeight - 0.5) * 2;
    state.parallax.pitch = -4 - ny * 4.5;
    state.parallax.yawOffset = nx * 5.5;
    updateRingTransform();
  });

  // Global Keyboard Arrow / WASD / Enter / Esc Listener
  window.addEventListener('keydown', (e) => {
    const key = e.key;
    if ((key === 'Escape' || key === 'Backspace') && state.themeMenuOpen) {
      e.preventDefault();
      state.themeMenuOpen = false;
      render();
      return;
    }
    if (state.themeMenuOpen) {
      state.themeMenuOpen = false;
    }

    // Free scrolling for long / newly added hologram sections
    if (
      state.activeModule &&
      deckSession &&
      deckSession.bodyEl &&
      (key === 'PageDown' || key === 'PageUp' || key === 'Home' || key === 'End')
    ) {
      e.preventDefault();
      const scroller = deckSession.bodyEl;
      const pageAmount = Math.max(140, scroller.clientHeight * 0.8);
      if (key === 'PageDown') {
        scroller.scrollBy({ top: pageAmount, behavior: 'smooth' });
      } else if (key === 'PageUp') {
        scroller.scrollBy({ top: -pageAmount, behavior: 'smooth' });
      } else if (key === 'Home') {
        scroller.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        scroller.scrollTo({ top: scroller.scrollHeight, behavior: 'smooth' });
      }
      return;
    }

    if (key === 'ArrowUp' || key === 'w' || key === 'W') {
      e.preventDefault();
      executeCommand('UP');
    } else if (key === 'ArrowDown' || key === 's' || key === 'S') {
      e.preventDefault();
      executeCommand('DOWN');
    } else if (key === 'ArrowLeft' || key === 'a' || key === 'A') {
      e.preventDefault();
      executeCommand('LEFT');
    } else if (key === 'ArrowRight' || key === 'd' || key === 'D') {
      e.preventDefault();
      executeCommand('RIGHT');
    } else if (key === 'Enter' || key === ' ') {
      e.preventDefault();
      executeCommand('ENTER');
    } else if (key === 'Escape' || key === 'Backspace') {
      e.preventDefault();
      executeCommand('BACK');
    }
  });

  // Touch Swipe Support for 3D Hologram Ring on Mobile/Tablets
  mainStageEl.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches && e.touches.length === 1) {
        touchStartX = e.touches[0].clientX;
      }
    },
    { passive: true }
  );

  mainStageEl.addEventListener(
    'touchend',
    (e) => {
      if (touchStartX === null || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      touchStartX = null;
      if (Math.abs(dx) > 36 && state.activeModule === null) {
        executeCommand(dx < 0 ? 'RIGHT' : 'LEFT');
      }
    },
    { passive: true }
  );

  // Initialize 60FPS Background Skyline World & 2D Pixel Characters Layer
  const worldCanvas = document.getElementById('world-canvas');
  if (worldCanvas && window.CityWorld) {
    world = new window.CityWorld(worldCanvas);
    world.setTheme('cyber');
  }

  const pixelCanvas = document.getElementById('pixel-chars-canvas');
  if (pixelCanvas && window.PixelCharacterWorld) {
    pixelWorld = new window.PixelCharacterWorld(pixelCanvas);
    pixelWorld.setActive(true);
  }

  // Initial Render
  render();
})();
