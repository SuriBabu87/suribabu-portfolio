/* ==========================================================================
   SURI BABU MANIKALA — Interactive Portfolio Logic
   Real-time demos, filtering, live clock, command palette, theme & modals
   ========================================================================== */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     Data (sourced directly from Suri Babu Manikala's resume)
     ------------------------------------------------------------------------ */
  const ROLES = [
    'B.Tech in Machine Learning Student',
    'Computer Vision & Deep Learning Builder',
    'NLP & Automation Enthusiast',
    'Full-Stack Web Developer (MERN + SQL)',
  ];

  const SKILLS = [
    { name: 'Python', category: 'Languages', detail: 'Primary language for Emotion Detection (TensorFlow, OpenCV), CurioQuiz (NLTK/spaCy), and Infosys Springboard Python Certification.' },
    { name: 'Java', category: 'Languages', detail: 'Strong foundation in OOP concepts, problem-solving, and application development — backed by Infosys Springboard Java Certification.' },
    { name: 'C', category: 'Languages', detail: 'Core procedural programming, memory fundamentals, and algorithmic problem-solving.' },
    { name: 'HTML', category: 'Web Dev', detail: 'Semantic, accessible web markup practiced during the Full Stack Development (FSD) Workshop and web projects.' },
    { name: 'CSS', category: 'Web Dev', detail: 'Responsive layouts, Flexbox/Grid, modern styling systems, and UI polish across desktop and mobile.' },
    { name: 'JavaScript', category: 'Web Dev', detail: 'Interactive client-side logic, DOM engineering, real-time demos, and asynchronous API integration.' },
    { name: 'React', category: 'Web Dev', detail: 'Component-based frontend engineering for responsive single-page applications.' },
    { name: 'Node.js', category: 'Web Dev', detail: 'Server-side JavaScript runtime for building fast APIs and backend services.' },
    { name: 'Express.js', category: 'Web Dev', detail: 'Lightweight REST API routing and middleware layer for full-stack JavaScript applications.' },
    { name: 'MySQL', category: 'Databases', detail: 'Relational database design, structured queries, and normalized schema modeling.' },
    { name: 'MongoDB', category: 'Databases', detail: 'Document-oriented NoSQL storage for flexible, JSON-like application data.' },
    { name: 'GitHub', category: 'Tools', detail: 'Hosting projects, collaborating via pull requests, and showcasing code at github.com/SuriBabu87.' },
    { name: 'Git', category: 'Tools', detail: 'Version control workflows, branching, commit history, and collaborative source management.' },
    { name: 'VS Code', category: 'Tools', detail: 'Daily IDE for Python, Java, C, and full-stack web development.' },
    { name: 'Jupyter Notebook', category: 'Tools', detail: 'Interactive environment used for data preprocessing, EDA, and ML model experiments.' },
    { name: 'Time Management', category: 'Soft Skills', detail: 'Balancing B.Tech ML coursework, SkillDzire internship, workshops, and independent project builds.' },
    { name: 'Teamwork', category: 'Soft Skills', detail: 'Collaborating effectively in workshops, academic teams, and peer learning environments.' },
    { name: 'Leadership', category: 'Soft Skills', detail: 'Taking ownership of technical milestones and helping guide peers through practical tasks.' },
  ];

  const CREDENTIALS = {
    education: [
      {
        title: 'B.Tech in Machine Learning',
        org: 'Lakireddy Balireddy College of Engineering, Mylavaram',
        date: '2023 – 2027',
        desc: 'Undergraduate program focused on machine learning, deep learning, NLP, operating systems, and software engineering fundamentals.',
        badge: 'CGPA: 7.87',
      },
      {
        title: 'Intermediate (MPC)',
        org: 'Vikas Junior College, Jangareddygudem',
        date: '2021 – 2023',
        desc: 'Strong analytical foundation in mathematics and sciences prior to specializing in machine learning.',
        badge: 'Percentage: 90.5%',
      },
      {
        title: 'SSC (Secondary School Certificate)',
        org: 'Kids E.M School, Jangareddygudem',
        date: '2020 – 2021',
        desc: 'Completed secondary education with consistent academic distinction.',
        badge: 'Percentage: 87.5%',
      },
    ],
    internship: [
      {
        title: 'Machine Learning Virtual Intern',
        org: 'SkillDzire',
        date: 'May 2025 – Jun 2025',
        desc: 'Successfully completed a short-term internship in Machine Learning, gaining hands-on experience in data preprocessing, model development, and fundamental machine learning concepts.',
        badge: 'Hands-on ML Experience',
      },
    ],
    certifications: [
      {
        id: 'cert-java',
        issuer: 'Infosys Springboard',
        title: 'Java Programming Certification',
        summary: 'Java fundamentals, object-oriented programming concepts, and application development.',
        topics: ['Java syntax & control flow', 'Object-Oriented Programming (OOP)', 'Classes, inheritance & polymorphism', 'Application development fundamentals'],
      },
      {
        id: 'cert-os',
        issuer: 'Infosys Springboard',
        title: 'Operating Systems Certification',
        summary: 'Core operating system concepts including process management, memory management, scheduling, and file systems.',
        topics: ['Process & thread management', 'CPU scheduling algorithms', 'Memory management & paging', 'File systems & resource allocation'],
      },
      {
        id: 'cert-python',
        issuer: 'Infosys Springboard',
        title: 'Python Programming Certification',
        summary: 'Python fundamentals, programming concepts, problem-solving, and application development.',
        topics: ['Python core syntax & data structures', 'Functions & modular design', 'Problem-solving patterns', 'Application development basics'],
      },
    ],
    workshops: [
      {
        id: 'ws-iot',
        issuer: '1-Week Workshop',
        title: 'Internet of Things (IoT) Workshop',
        summary: 'Participated in a 1-Week hands-on Internet of Things (IoT) Workshop exploring connected devices and sensor workflows.',
        topics: ['IoT architecture overview', 'Sensors & microcontroller basics', 'Device connectivity concepts', 'Practical automation scenarios'],
      },
      {
        id: 'ws-linux',
        issuer: '1-Week Workshop',
        title: 'Linux Workshop',
        summary: 'Participated in a 1-Week Linux Workshop covering essential command-line workflows and system navigation.',
        topics: ['Linux shell & core commands', 'File permissions & directory hierarchy', 'Process inspection utilities', 'Developer CLI productivity'],
      },
      {
        id: 'ws-fsd',
        issuer: 'Technical Workshop',
        title: 'Full Stack Development (FSD) Workshop',
        summary: 'Participated in a Full Stack Development workshop spanning frontend UI and backend integration concepts.',
        topics: ['Responsive HTML/CSS/JS interfaces', 'Frontend & backend communication', 'Database integration basics', 'End-to-end web app structure'],
      },
    ],
  };

  const CURIO_SAMPLES = {
    ml: 'Machine learning enables computers to learn patterns from data without being explicitly programmed. A hybrid CNN and RNN architecture combines convolutional spatial extraction with recurrent temporal modeling. TensorFlow provides efficient neural network training pipelines on datasets like FER2013. OpenCV detects human faces in live video streams for real-time emotion recognition. Data preprocessing cleans raw inputs to improve model accuracy and prevent overfitting.',
    os: 'Operating systems manage computer hardware resources and provide common services for application software. Process management handles execution lifecycles, context switching, and interprocess synchronization. CPU scheduling algorithms determine which ready process receives processor time next. Memory management allocates RAM efficiently through techniques like paging and virtual memory. File systems organize persistent data into structured directories and storage blocks.',
    java: 'Java is an object-oriented programming language designed for portability across platforms using the virtual machine. Encapsulation bundles data fields and methods together inside cohesive class definitions. Inheritance allows specialized subclasses to reuse and extend behavior from existing parent classes. Polymorphism enables a unified interface to invoke different implementations dynamically at runtime. Exception handling separates error recovery logic cleanly from primary application workflows.',
  };

  const STOPWORDS = new Set([
    'about', 'above', 'after', 'again', 'against', 'along', 'among', 'because', 'before', 'below',
    'between', 'beyond', 'common', 'could', 'during', 'enable', 'enables', 'every', 'existing',
    'first', 'found', 'gives', 'human', 'inside', 'large', 'later', 'likely', 'makes', 'might',
    'other', 'provide', 'provides', 'receive', 'receives', 'should', 'since', 'still', 'their',
    'there', 'these', 'thing', 'things', 'those', 'through', 'under', 'using', 'which', 'while',
    'without', 'would', 'across', 'allow', 'allows', 'being', 'combine', 'combines', 'together',
    'cleanly', 'primary', 'existing', 'structured', 'efficient', 'efficiently',
  ]);

  const DOMAIN_DISTRACTORS = [
    'compiler', 'bandwidth', 'encryption', 'recursion', 'normalization', 'gradient',
    'throughput', 'deadlock', 'serialization', 'abstraction', 'clustering', 'tokenization',
    'latency', 'pipeline', 'semaphore', 'quantization', 'polymorphism', 'embedding',
  ];

  /* ------------------------------------------------------------------------
     Helpers & Toast
     ------------------------------------------------------------------------ */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function showToast(message) {
    const container = $('#toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span style="color:var(--accent-bright)">✓</span><span>${escapeHtml(message)}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, 2600);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  async function copyText(text, label = 'Text') {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      showToast(`${label} copied to clipboard`);
    } catch {
      showToast(`Could not copy ${label.toLowerCase()}`);
    }
  }

  /* ------------------------------------------------------------------------
     Theme Toggle
     ------------------------------------------------------------------------ */
  const htmlEl = document.documentElement;
  const sunIcon = $('#theme-icon-sun');
  const moonIcon = $('#theme-icon-moon');

  function applyTheme(theme) {
    htmlEl.setAttribute('data-theme', theme);
    localStorage.setItem('suri-theme', theme);
    const isLight = theme === 'light';
    sunIcon.style.display = isLight ? 'none' : 'block';
    moonIcon.style.display = isLight ? 'block' : 'none';
  }

  applyTheme(localStorage.getItem('suri-theme') || 'dark');

  $('#theme-toggle').addEventListener('click', () => {
    const next = htmlEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    showToast(`Switched to ${next} mode`);
  });

  /* ------------------------------------------------------------------------
     Live IST Clock & Year
     ------------------------------------------------------------------------ */
  function updateClock() {
    const el = $('#live-clock');
    if (!el) return;
    try {
      const timeStr = new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      }).format(new Date());
      el.textContent = `Mylavaram, IN · ${timeStr.toUpperCase()} IST`;
    } catch {
      el.textContent = 'Mylavaram, IN · Live';
    }
  }
  updateClock();
  setInterval(updateClock, 1000);
  $('#year').textContent = new Date().getFullYear();

  /* ------------------------------------------------------------------------
     Typing Role Effect
     ------------------------------------------------------------------------ */
  const typedEl = $('#typed-role');
  if (!prefersReducedMotion && typedEl) {
    let roleIdx = 0;
    let charIdx = ROLES[0].length;
    let deleting = true;

    const tick = () => {
      const word = ROLES[roleIdx];
      if (!deleting) {
        charIdx++;
        typedEl.textContent = word.slice(0, charIdx);
        if (charIdx === word.length) {
          deleting = true;
          return setTimeout(tick, 1800);
        }
        return setTimeout(tick, 48);
      } else {
        charIdx--;
        typedEl.textContent = word.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % ROLES.length;
          return setTimeout(tick, 280);
        }
        return setTimeout(tick, 24);
      }
    };
    setTimeout(tick, 1800);
  }

  /* ------------------------------------------------------------------------
     Ambient Neural-Dot Canvas
     ------------------------------------------------------------------------ */
  const canvas = $('#bg-canvas');
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    const pointer = { x: -999, y: -999 };
    const dots = [];

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      dots.length = 0;
      const count = Math.min(54, Math.floor((width * height) / 26000));
      for (let i = 0; i < count; i++) {
        dots.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.28,
          vy: (Math.random() - 0.5) * 0.28,
          r: Math.random() * 1.6 + 0.9,
        });
      }
    }

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    }, { passive: true });

    function animate() {
      ctx.clearRect(0, 0, width, height);
      const isLight = htmlEl.getAttribute('data-theme') === 'light';
      const dotColor = isLight ? 'rgba(15, 23, 42, 0.16)' : 'rgba(52, 211, 153, 0.34)';
      const lineRGB = isLight ? '5, 150, 105' : '16, 185, 129';

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        d.x += d.vx;
        d.y += d.vy;
        if (d.x < 0 || d.x > width) d.vx *= -1;
        if (d.y < 0 || d.y > height) d.vy *= -1;

        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = dotColor;
        ctx.fill();

        for (let j = i + 1; j < dots.length; j++) {
          const d2 = dots[j];
          const dist = Math.hypot(d.x - d2.x, d.y - d2.y);
          if (dist < 140) {
            ctx.beginPath();
            ctx.moveTo(d.x, d.y);
            ctx.lineTo(d2.x, d2.y);
            ctx.strokeStyle = `rgba(${lineRGB}, ${(1 - dist / 140) * (isLight ? 0.08 : 0.14)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        const pd = Math.hypot(d.x - pointer.x, d.y - pointer.y);
        if (pd < 150) {
          ctx.beginPath();
          ctx.moveTo(d.x, d.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.strokeStyle = `rgba(${lineRGB}, ${(1 - pd / 150) * 0.25})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
      requestAnimationFrame(animate);
    }
    animate();
  }

  /* ------------------------------------------------------------------------
     Scroll Progress, Scroll-Spy & Reveal Animations
     ------------------------------------------------------------------------ */
  const progressBar = $('#scroll-progress');
  const navLinks = $$('.nav-link');
  const sections = navLinks.map((a) => $(a.getAttribute('href'))).filter(Boolean);

  function onScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = docHeight > 0 ? `${(scrollTop / docHeight) * 100}%` : '0%';

    let current = '';
    for (const sec of sections) {
      if (scrollTop >= sec.offsetTop - 160) current = sec.id;
    }
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  $$('.reveal').forEach((el) => revealObserver.observe(el));

  // Animated Counters
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      counterObserver.unobserve(el);
      if (prefersReducedMotion) return;
      const target = parseFloat(el.dataset.count);
      const decimals = parseInt(el.dataset.decimals || '0', 10);
      const suffix = el.dataset.suffix || '';
      const duration = 900;
      const start = performance.now();

      const step = (now) => {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = (target * eased).toFixed(decimals) + suffix;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, { threshold: 0.5 });

  $$('[data-count]').forEach((el) => counterObserver.observe(el));

  /* ------------------------------------------------------------------------
     Mobile Drawer
     ------------------------------------------------------------------------ */
  const mobileBtn = $('#mobile-menu-btn');
  const mobileDrawer = $('#mobile-drawer');
  mobileBtn.addEventListener('click', () => {
    const isOpen = mobileDrawer.classList.toggle('open');
    mobileBtn.setAttribute('aria-expanded', String(isOpen));
  });
  $$('a', mobileDrawer).forEach((link) => {
    link.addEventListener('click', () => {
      mobileDrawer.classList.remove('open');
      mobileBtn.setAttribute('aria-expanded', 'false');
    });
  });

  /* ------------------------------------------------------------------------
     Copy Buttons
     ------------------------------------------------------------------------ */
  $$('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', () => copyText(btn.dataset.copy, btn.dataset.label || 'Text'));
  });

  /* ------------------------------------------------------------------------
     Skills Explorer
     ------------------------------------------------------------------------ */
  let activeSkillFilter = 'All';
  let skillQuery = '';
  let selectedSkillName = null;

  const skillsGrid = $('#skills-grid');
  const detailBanner = $('#skill-detail-banner');
  const detailTitle = $('#skill-detail-title');
  const detailDesc = $('#skill-detail-desc');

  function renderSkills() {
    const q = skillQuery.trim().toLowerCase();
    const filtered = SKILLS.filter((s) => {
      const catOk = activeSkillFilter === 'All' || s.category === activeSkillFilter;
      const qOk = !q || s.name.toLowerCase().includes(q) || s.category.toLowerCase().includes(q) || s.detail.toLowerCase().includes(q);
      return catOk && qOk;
    });

    if (!filtered.length) {
      skillsGrid.innerHTML = `<div style="grid-column:1/-1;color:var(--text-muted);padding:24px;text-align:center;">No skills match “${escapeHtml(skillQuery)}”.</div>`;
      return;
    }

    skillsGrid.innerHTML = filtered.map((s) => `
      <button class="skill-chip ${selectedSkillName === s.name ? 'selected' : ''}" data-skill-name="${escapeHtml(s.name)}">
        <span class="skill-cat">${escapeHtml(s.category)}</span>
        <span class="skill-name">${escapeHtml(s.name)}</span>
      </button>
    `).join('');

    $$('.skill-chip', skillsGrid).forEach((chip) => {
      chip.addEventListener('click', () => {
        const skill = SKILLS.find((s) => s.name === chip.dataset.skillName);
        if (!skill) return;
        selectedSkillName = skill.name;
        detailTitle.textContent = `${skill.name} — ${skill.category}`;
        detailDesc.textContent = skill.detail;
        detailBanner.classList.add('visible');
        renderSkills();
      });
    });
  }

  $$('[data-skill-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeSkillFilter = btn.dataset.skillFilter;
      $$('[data-skill-filter]').forEach((b) => b.classList.toggle('active', b === btn));
      renderSkills();
    });
  });

  $('#skill-search').addEventListener('input', (e) => {
    skillQuery = e.target.value;
    renderSkills();
  });

  $('#skill-detail-close').addEventListener('click', () => {
    selectedSkillName = null;
    detailBanner.classList.remove('visible');
    renderSkills();
  });

  renderSkills();

  /* ------------------------------------------------------------------------
     Credentials Tabs & Modal
     ------------------------------------------------------------------------ */
  const credPanel = $('#cred-panel');

  function renderCredTab(tab) {
    if (tab === 'education' || tab === 'internship') {
      const items = CREDENTIALS[tab];
      credPanel.innerHTML = `
        <div class="timeline">
          ${items.map((item) => `
            <div class="timeline-item">
              <div class="timeline-top">
                <h3 class="timeline-title">${escapeHtml(item.title)}</h3>
                <span class="timeline-date">${escapeHtml(item.date)}</span>
              </div>
              <div class="timeline-org">${escapeHtml(item.org)}</div>
              <p class="timeline-desc">${escapeHtml(item.desc)}</p>
              <span class="score-badge">★ ${escapeHtml(item.badge)}</span>
            </div>
          `).join('')}
        </div>
      `;
    } else {
      const items = CREDENTIALS[tab];
      credPanel.innerHTML = `
        <div class="cred-card-grid">
          ${items.map((item) => `
            <button class="cred-card" data-cred-id="${escapeHtml(item.id)}" data-cred-group="${tab}">
              <span class="cred-issuer">${escapeHtml(item.issuer)}</span>
              <h4>${escapeHtml(item.title)}</h4>
              <p>${escapeHtml(item.summary)}</p>
              <span class="cred-action">Inspect topics →</span>
            </button>
          `).join('')}
        </div>
      `;
      $$('.cred-card', credPanel).forEach((card) => {
        card.addEventListener('click', () => {
          const item = CREDENTIALS[card.dataset.credGroup].find((c) => c.id === card.dataset.credId);
          if (!item) return;
          $('#cred-modal-title').textContent = item.title;
          $('#cred-modal-sub').textContent = item.issuer;
          $('#cred-modal-body').innerHTML = `
            <p style="color:var(--text-secondary)">${escapeHtml(item.summary)}</p>
            <div>
              <h4 style="font-family:var(--font-mono);font-size:0.78rem;text-transform:uppercase;color:var(--accent-bright);margin-bottom:10px;">Key Areas Covered</h4>
              <ul class="project-bullets">
                ${item.topics.map((t) => `<li>${escapeHtml(t)}</li>`).join('')}
              </ul>
            </div>
          `;
          openModal('cred-modal');
        });
      });
    }
  }

  $$('.cred-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('.cred-tab').forEach((b) => b.classList.toggle('active', b === btn));
      renderCredTab(btn.dataset.credTab);
    });
  });

  renderCredTab('education');

  /* ------------------------------------------------------------------------
     Generic Modal System
     ------------------------------------------------------------------------ */
  function openModal(id) {
    const backdrop = $(`#${id}`);
    if (!backdrop) return;
    backdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (id === 'cmd-modal') {
      renderCmdList('');
      setTimeout(() => $('#cmd-input').focus(), 40);
    }
    if (id === 'emotion-modal') {
      startEmotionLoop();
    }
  }

  function closeModal(backdrop) {
    if (!backdrop) return;
    backdrop.classList.remove('open');
    if (backdrop.id === 'emotion-modal') {
      stopEmotionLoop();
      stopWebcam();
    }
    if (!$$('.modal-backdrop.open').length) {
      document.body.style.overflow = '';
    }
  }

  $$('[data-open-modal]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.openModal));
  });
  $('#nav-resume-btn').addEventListener('click', () => openModal('resume-modal'));
  $('#hero-resume-btn').addEventListener('click', () => openModal('resume-modal'));
  $('#footer-resume-btn').addEventListener('click', () => openModal('resume-modal'));
  $('#print-resume-btn').addEventListener('click', () => window.print());

  $$('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(btn.closest('.modal-backdrop')));
  });

  $$('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal(backdrop);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const open = $$('.modal-backdrop.open');
      if (open.length) closeModal(open[open.length - 1]);
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      const cmdModal = $('#cmd-modal');
      if (cmdModal.classList.contains('open')) closeModal(cmdModal);
      else openModal('cmd-modal');
    }
  });

  /* ------------------------------------------------------------------------
     Emotion Detection Live Studio (Real Webcam + Interactive Preview)
     ------------------------------------------------------------------------ */
  const EMOTIONS = [
    { name: 'Happy', emoji: '😊' },
    { name: 'Sad', emoji: '😢' },
    { name: 'Angry', emoji: '😠' },
    { name: 'Neutral', emoji: '😐' },
    { name: 'Fear', emoji: '😨' },
  ];

  let activeEmotion = 'Happy';
  let emotionAutoCycle = true;
  let emotionTimer = null;
  let webcamStream = null;

  function computeConfidenceVector(primaryName) {
    const raw = EMOTIONS.map((em) => {
      if (em.name === primaryName) return 76 + Math.random() * 17;
      return 1 + Math.random() * 8;
    });
    const sum = raw.reduce((a, b) => a + b, 0);
    return EMOTIONS.map((em, i) => ({
      ...em,
      score: Math.round((raw[i] / sum) * 1000) / 10,
    }));
  }

  function renderEmotionReadout() {
    const list = $('#confidence-list');
    const probs = computeConfidenceVector(activeEmotion);
    const top = probs.reduce((a, b) => (a.score > b.score ? a : b));
    const emObj = EMOTIONS.find((e) => e.name === activeEmotion) || EMOTIONS[0];

    $('#sim-emoji').textContent = emObj.emoji;
    $('#bbox-label').textContent = `${top.name.toUpperCase()} · ${top.score.toFixed(1)}%`;

    list.innerHTML = probs.map((p) => `
      <div class="conf-row ${p.name === top.name ? 'top' : ''}">
        <div class="conf-meta">
          <span>${p.emoji} ${p.name}</span>
          <span>${p.score.toFixed(1)}%</span>
        </div>
        <div class="conf-track">
          <div class="conf-fill" style="width:${Math.min(100, p.score)}%"></div>
        </div>
      </div>
    `).join('');
  }

  function startEmotionLoop() {
    renderEmotionReadout();
    stopEmotionLoop();
    emotionTimer = setInterval(() => {
      if (!emotionAutoCycle) return;
      renderEmotionReadout();
    }, 1100);
  }

  function stopEmotionLoop() {
    if (emotionTimer) {
      clearInterval(emotionTimer);
      emotionTimer = null;
    }
  }

  async function stopWebcam() {
    if (webcamStream) {
      webcamStream.getTracks().forEach((t) => t.stop());
      webcamStream = null;
    }
    const stage = $('#camera-stage');
    const video = $('#webcam-video');
    video.srcObject = null;
    stage.classList.remove('live');
    $('#webcam-toggle-btn').textContent = 'Enable Live Webcam';
    $('#hud-mode').textContent = 'SOURCE: SIMULATOR';
  }

  $('#webcam-toggle-btn').addEventListener('click', async () => {
    if (webcamStream) {
      await stopWebcam();
      showToast('Webcam stopped — back to preview simulator');
      return;
    }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showToast('Webcam API unavailable in this browser — using preview simulator');
      return;
    }
    try {
      webcamStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: false });
      const video = $('#webcam-video');
      video.srcObject = webcamStream;
      $('#camera-stage').classList.add('live');
      $('#webcam-toggle-btn').textContent = 'Stop Live Webcam';
      $('#hud-mode').textContent = 'SOURCE: LIVE WEBCAM';
      showToast('Live webcam enabled (simulated emotion overlay)');
    } catch {
      showToast('Camera access declined or unavailable — staying in simulator mode');
    }
  });

  $$('[data-set-emotion]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeEmotion = btn.dataset.setEmotion;
      renderEmotionReadout();
    });
  });

  $('#auto-cycle-btn').addEventListener('click', (e) => {
    emotionAutoCycle = !emotionAutoCycle;
    e.currentTarget.textContent = emotionAutoCycle ? 'Pause Live Fluctuation' : 'Resume Live Fluctuation';
  });

  /* ------------------------------------------------------------------------
     CurioQuiz — Working Client-Side Automatic MCQ Generator
     ------------------------------------------------------------------------ */
  const curioInput = $('#curio-input');
  const quizOutput = $('#quiz-output');
  const copyJsonBtn = $('#copy-quiz-json-btn');
  const resetQuizBtn = $('#reset-quiz-btn');

  let generatedQuiz = [];
  let userAnswers = {};

  curioInput.value = CURIO_SAMPLES.ml;

  $$('[data-sample]').forEach((btn) => {
    btn.addEventListener('click', () => {
      curioInput.value = CURIO_SAMPLES[btn.dataset.sample];
      generateQuiz();
    });
  });

  function extractCandidateTerms(sentence) {
    const words = [];
    const regex = /\b([A-Za-z][A-Za-z0-9-]{4,})\b/g;
    let match;
    while ((match = regex.exec(sentence)) !== null) {
      const word = match[1];
      if (STOPWORDS.has(word.toLowerCase())) continue;
      words.push({ word, index: match.index });
    }
    return words;
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function generateQuiz(silent = false) {
    const raw = curioInput.value.trim();
    if (raw.length < 40) {
      if (!silent) showToast('Please paste at least 1–2 informative sentences');
      return;
    }

    const sentences = raw
      .split(/(?<=[.!?])\s+/)
      .map((s) => s.trim())
      .filter((s) => s.length >= 28);

    if (!sentences.length) {
      if (!silent) showToast('Could not detect complete sentences — try adding periods');
      return;
    }

    const globalPool = Array.from(
      new Set(
        sentences
          .flatMap((s) => extractCandidateTerms(s).map((t) => t.word.trim()))
      )
    );

    const quiz = [];
    sentences.slice(0, 6).forEach((sentence, idx) => {
      const candidates = extractCandidateTerms(sentence);
      if (!candidates.length) return;
      // Prefer mid-sentence technical acronyms/proper nouns and longer informative terms
      candidates.sort((a, b) => {
        const aAcronym = /^[A-Z0-9]{2,}/.test(a.word) ? 4 : (a.index > 0 && /^[A-Z]/.test(a.word) ? 3 : 0);
        const bAcronym = /^[A-Z0-9]{2,}/.test(b.word) ? 4 : (b.index > 0 && /^[A-Z]/.test(b.word) ? 3 : 0);
        const aScore = aAcronym + Math.min(a.word.length, 16) * 0.45;
        const bScore = bAcronym + Math.min(b.word.length, 16) * 0.45;
        return bScore - aScore;
      });
      const answer = candidates[0].word;
      const regex = new RegExp(`\\b${answer.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`);
      const question = sentence.replace(regex, '____________');

      const distractorsPool = shuffle(
        [...globalPool, ...DOMAIN_DISTRACTORS].filter(
          (w) => w.toLowerCase() !== answer.toLowerCase()
        )
      );
      const uniqueDistractors = [];
      const seen = new Set([answer.toLowerCase()]);
      for (const term of distractorsPool) {
        if (!seen.has(term.toLowerCase())) {
          seen.add(term.toLowerCase());
          uniqueDistractors.push(term);
        }
        if (uniqueDistractors.length === 3) break;
      }

      quiz.push({
        id: idx + 1,
        question,
        answer,
        options: shuffle([answer, ...uniqueDistractors]),
        sourceSentence: sentence,
      });
    });

    if (!quiz.length) {
      if (!silent) showToast('Try providing richer technical sentences to extract keywords');
      return;
    }

    generatedQuiz = quiz;
    userAnswers = {};
    copyJsonBtn.disabled = false;
    resetQuizBtn.disabled = false;
    renderQuiz();
    if (!silent) showToast(`Generated ${quiz.length} interactive MCQs`);
  }

  function renderQuiz() {
    if (!generatedQuiz.length) {
      quizOutput.innerHTML = '';
      return;
    }
    const answeredCount = Object.keys(userAnswers).length;
    const correctCount = generatedQuiz.filter((q) => userAnswers[q.id] === q.answer).length;

    quizOutput.innerHTML = `
      <div class="quiz-toolbar">
        <span style="font-size:0.86rem;color:var(--text-secondary)">Generated <strong>${generatedQuiz.length}</strong> questions · Click an option to test yourself</span>
        <span class="quiz-score">Score: ${correctCount} / ${generatedQuiz.length} (${answeredCount} answered)</span>
      </div>
      ${generatedQuiz.map((q, idx) => {
        const picked = userAnswers[q.id];
        return `
          <div class="quiz-card">
            <div class="quiz-q">Q${idx + 1}. ${escapeHtml(q.question)}</div>
            <div class="quiz-options">
              ${q.options.map((opt) => {
                let cls = '';
                if (picked) {
                  if (opt === q.answer) cls = 'correct';
                  else if (opt === picked) cls = 'wrong';
                }
                return `<button class="quiz-opt ${cls}" data-qid="${q.id}" data-opt="${escapeHtml(opt)}" ${picked ? 'disabled' : ''}>${escapeHtml(opt)}</button>`;
              }).join('')}
            </div>
            ${picked ? `<div class="quiz-explanation"><strong>Answer:</strong> ${escapeHtml(q.answer)} — <em>${escapeHtml(q.sourceSentence)}</em></div>` : ''}
          </div>
        `;
      }).join('')}
    `;

    $$('.quiz-opt', quizOutput).forEach((btn) => {
      btn.addEventListener('click', () => {
        const qid = Number(btn.dataset.qid);
        userAnswers[qid] = btn.dataset.opt;
        renderQuiz();
      });
    });
  }

  $('#generate-mcq-btn').addEventListener('click', () => generateQuiz(false));
  resetQuizBtn.addEventListener('click', () => {
    userAnswers = {};
    renderQuiz();
  });
  copyJsonBtn.addEventListener('click', () => {
    copyText(JSON.stringify(generatedQuiz.map(({ question, options, answer }) => ({ question, options, answer })), null, 2), 'Quiz JSON');
  });

  // Pre-generate sample quiz silently so it's immediately populated when opened
  generateQuiz(true);

  /* ------------------------------------------------------------------------
     Contact Form (Validation + Local Draft Save + Mailto / Clipboard)
     ------------------------------------------------------------------------ */
  const contactForm = $('#contact-form');
  const cName = $('#c-name');
  const cEmail = $('#c-email');
  const cSubject = $('#c-subject');
  const cMessage = $('#c-message');
  const charCount = $('#char-count');

  const DRAFT_KEY = 'suri-contact-draft';

  function saveDraft() {
    localStorage.setItem(DRAFT_KEY, JSON.stringify({
      name: cName.value,
      email: cEmail.value,
      subject: cSubject.value,
      message: cMessage.value,
    }));
    charCount.textContent = `${cMessage.value.length} / 600`;
  }

  try {
    const saved = JSON.parse(localStorage.getItem(DRAFT_KEY) || 'null');
    if (saved) {
      cName.value = saved.name || '';
      cEmail.value = saved.email || '';
      if (saved.subject) cSubject.value = saved.subject;
      cMessage.value = saved.message || '';
      charCount.textContent = `${cMessage.value.length} / 600`;
    }
  } catch { /* ignore */ }

  [cName, cEmail, cSubject, cMessage].forEach((el) => el.addEventListener('input', saveDraft));

  function validateForm() {
    let ok = true;
    $('#err-name').textContent = '';
    $('#err-email').textContent = '';
    $('#err-message').textContent = '';

    if (cName.value.trim().length < 2) {
      $('#err-name').textContent = 'Please enter your name.';
      ok = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cEmail.value.trim())) {
      $('#err-email').textContent = 'Please enter a valid email address.';
      ok = false;
    }
    if (cMessage.value.trim().length < 10) {
      $('#err-message').textContent = 'Please write at least 10 characters.';
      ok = false;
    }
    return ok;
  }

  function formatEmailBody() {
    return `Hi Suri Babu,\n\n${cMessage.value.trim()}\n\nBest regards,\n${cName.value.trim()}\n${cEmail.value.trim()}`;
  }

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    const subject = encodeURIComponent(`[Portfolio] ${cSubject.value} — from ${cName.value.trim()}`);
    const body = encodeURIComponent(formatEmailBody());
    window.location.href = `mailto:suri.23761a4229@gmail.com?subject=${subject}&body=${body}`;
    showToast('Opening your email client with the draft');
  });

  $('#copy-message-btn').addEventListener('click', () => {
    if (!validateForm()) return;
    copyText(`Subject: ${cSubject.value}\n\n${formatEmailBody()}`, 'Formatted message');
  });

  $('#clear-form-btn').addEventListener('click', () => {
    contactForm.reset();
    localStorage.removeItem(DRAFT_KEY);
    charCount.textContent = '0 / 600';
    ['err-name', 'err-email', 'err-message'].forEach((id) => { $(`#${id}`).textContent = ''; });
    showToast('Draft cleared');
  });

  /* ------------------------------------------------------------------------
     Command Palette (Ctrl+K)
     ------------------------------------------------------------------------ */
  const COMMANDS = [
    { label: 'Try Emotion Detection Live Studio', hint: 'DEMO', action: () => openModal('emotion-modal') },
    { label: 'Try CurioQuiz MCQ Generator', hint: 'NLP TOOL', action: () => openModal('curio-modal') },
    { label: 'Open Printable Resume', hint: 'PDF / PRINT', action: () => openModal('resume-modal') },
    { label: 'Jump to About', hint: '#about', action: () => location.assign('#about') },
    { label: 'Jump to Projects', hint: '#projects', action: () => location.assign('#projects') },
    { label: 'Jump to Skills Explorer', hint: '#skills', action: () => location.assign('#skills') },
    { label: 'Jump to Credentials', hint: '#credentials', action: () => location.assign('#credentials') },
    { label: 'Jump to Contact Form', hint: '#contact', action: () => location.assign('#contact') },
    { label: 'Copy Email (suri.23761a4229@gmail.com)', hint: 'COPY', action: () => copyText('suri.23761a4229@gmail.com', 'Email') },
    { label: 'Copy Phone (+91 9949910882)', hint: 'COPY', action: () => copyText('+91 9949910882', 'Phone') },
    { label: 'Toggle Dark / Light Theme', hint: 'THEME', action: () => $('#theme-toggle').click() },
    { label: 'Open GitHub (SuriBabu87)', hint: 'LINK', action: () => window.open('https://github.com/SuriBabu87', '_blank', 'noopener') },
  ];

  const cmdInput = $('#cmd-input');
  const cmdList = $('#cmd-list');
  let cmdIndex = 0;
  let visibleCmds = COMMANDS.slice();

  function renderCmdList(query) {
    const q = query.trim().toLowerCase();
    visibleCmds = COMMANDS.filter((c) => !q || c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q));
    cmdIndex = 0;
    if (!visibleCmds.length) {
      cmdList.innerHTML = `<div style="padding:18px;text-align:center;color:var(--text-muted);font-size:0.88rem;">No matching commands.</div>`;
      return;
    }
    cmdList.innerHTML = visibleCmds.map((c, i) => `
      <button class="cmd-item ${i === cmdIndex ? 'active' : ''}" data-cmd-idx="${i}">
        <span>${escapeHtml(c.label)}</span>
        <small>${escapeHtml(c.hint)}</small>
      </button>
    `).join('');

    $$('.cmd-item', cmdList).forEach((btn) => {
      btn.addEventListener('click', () => {
        const cmd = visibleCmds[Number(btn.dataset.cmdIdx)];
        closeModal($('#cmd-modal'));
        if (cmd) cmd.action();
      });
    });
  }

  cmdInput.addEventListener('input', (e) => renderCmdList(e.target.value));
  cmdInput.addEventListener('keydown', (e) => {
    if (!visibleCmds.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      cmdIndex = (cmdIndex + 1) % visibleCmds.length;
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      cmdIndex = (cmdIndex - 1 + visibleCmds.length) % visibleCmds.length;
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const cmd = visibleCmds[cmdIndex];
      closeModal($('#cmd-modal'));
      if (cmd) cmd.action();
      return;
    } else {
      return;
    }
    $$('.cmd-item', cmdList).forEach((b, i) => b.classList.toggle('active', i === cmdIndex));
  });

  $('#cmd-open-btn').addEventListener('click', () => openModal('cmd-modal'));
  $('#footer-cmd-btn').addEventListener('click', () => openModal('cmd-modal'));
})();
