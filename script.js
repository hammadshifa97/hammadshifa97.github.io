document.addEventListener('DOMContentLoaded', () => {
  initYear();
  initHeaderScroll();
  initMobileMenu();
  initActiveNavLinks();
  initTolaConverter();
  initFilterGroup('projectFilters', '#workGrid .work-card');
  initFilterGroup('skillFilters', '#skillsGrid .skill-group');
  initProjectModal();
  initCopyButtons();
  initContactForm();
});

function initYear() {
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

function initHeaderScroll() {
  const header = document.getElementById('siteHeader');
  if (!header) return;

  const updateHeader = () => {
    header.classList.toggle('scrolled', window.scrollY > 16);
  };

  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });
}

function initMobileMenu() {
  const toggle = document.getElementById('menuToggle');
  const drawer = document.getElementById('mobileDrawer');
  if (!toggle || !drawer) return;

  const closeDrawer = () => {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation menu');
    drawer.hidden = true;
  };

  const openDrawer = () => {
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Close navigation menu');
    drawer.hidden = false;
  };

  toggle.addEventListener('click', () => {
    const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
    if (isExpanded) {
      closeDrawer();
    } else {
      openDrawer();
    }
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeDrawer);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      closeDrawer();
      toggle.focus();
    }
  });
}

function initActiveNavLinks() {
  const sections = document.querySelectorAll('main section[id]');
  const allLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
  if (!sections.length || !allLinks.length) return;

  const setActive = (id) => {
    allLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActive(entry.target.id);
        }
      });
    },
    { rootMargin: '-30% 0px -55% 0px' }
  );

  sections.forEach((sec) => observer.observe(sec));
}

function initTolaConverter() {
  const gramsInput = document.getElementById('gramsInput');
  const karatSelect = document.getElementById('karatSelect');
  const tmrOutput = document.getElementById('tmrOutput');
  const decimalTolaOutput = document.getElementById('decimalTolaOutput');
  const pureGoldOutput = document.getElementById('pureGoldOutput');

  if (!gramsInput || !karatSelect || !tmrOutput || !decimalTolaOutput || !pureGoldOutput) {
    return;
  }

  const GRAMS_PER_TOLA = 11.6638038;

  const updateConversion = () => {
    const raw = gramsInput.value.trim();
    const parsedGrams = raw === '' ? 0 : Number.parseFloat(raw);
    const grams = Number.isFinite(parsedGrams) && parsedGrams > 0 ? parsedGrams : 0;
    const karat = Number.parseFloat(karatSelect.value) || 24;

    if (grams === 0) {
      tmrOutput.textContent = '0 Tola · 0 Masha · 0.00 Ratti';
      decimalTolaOutput.textContent = '0.0000 Tola';
      pureGoldOutput.textContent = '0.000 g';
      return;
    }

    const totalTola = grams / GRAMS_PER_TOLA;
    let tola = Math.floor(totalTola);
    const remainingMasha = (totalTola - tola) * 12;
    let masha = Math.floor(remainingMasha);
    let ratti = (remainingMasha - masha) * 8;

    // Handle floating-point rounding rollover (e.g., 8.00 Ratti -> +1 Masha)
    if (ratti >= 7.995) {
      ratti = 0;
      masha += 1;
    }
    if (masha >= 12) {
      masha = 0;
      tola += 1;
    }

    const pureGrams = (grams * karat) / 24;

    tmrOutput.textContent = `${tola} Tola · ${masha} Masha · ${ratti.toFixed(2)} Ratti`;
    decimalTolaOutput.textContent = `${totalTola.toFixed(4)} Tola`;
    pureGoldOutput.textContent = `${pureGrams.toFixed(3)} g`;
  };

  gramsInput.addEventListener('input', updateConversion);
  karatSelect.addEventListener('change', updateConversion);
  updateConversion();
}

function initFilterGroup(barId, cardSelector) {
  const bar = document.getElementById(barId);
  if (!bar) return;

  const buttons = bar.querySelectorAll('.filter-chip');
  const cards = document.querySelectorAll(cardSelector);

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      cards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.hidden = !match;
      });
    });
  });
}

const PROJECT_DETAILS = {
  jewelmanager: {
    category: 'Enterprise Multi-Tenant ERP',
    title: 'JewelManager ERP Platform',
    summary: 'Enterprise-grade multi-tenant jewelry and retail management ERP deployed across 50+ production tenants.',
    bullets: [
      'Rebased legacy frontend into Angular 16 standalone components with strict TypeScript.',
      'Built IndexedDB caching layer (AppCacheDB) for master data, cutting redundant HTTP API calls by 80%.',
      'Created real-time precious metal & multi-currency formula engine (Tola/Masha/Ratti to Grams, Karat purity, Kaat in/out, Pakistan vs. Oman regional rules).',
      'Tuned SQL Server stored procedures and indexes, cutting report/ledger response times from 12s to under 1.5s.'
    ],
    tags: ['Angular 16+', 'ASP.NET Core Web API', 'SQL Server', 'IndexedDB', 'JWT & RBAC', 'WebSockets']
  },
  ecommerce: {
    category: 'eCommerce & FinTech',
    title: 'eCommerce & Payment Gateway Suite',
    summary: 'Full-featured online storefront with inventory-linked stock management and resilient multi-bank payment processing.',
    bullets: [
      'Supports product catalog management, variant pricing, real-time stock counts, shopping cart, and admin fulfillment.',
      'Integrated HBL, BAL, and PayFast payment gateways with automated transaction retry state handling.',
      'Built end-to-end backend order reconciliation and checkout order-status tracking.'
    ],
    tags: ['ASP.NET Core', 'Angular', 'HBL', 'BAL', 'PayFast', 'SQL Server']
  },
  rfid: {
    category: 'Desktop & Web Hardware Integration',
    title: 'RFID Inventory & Attendance System',
    summary: 'Real-time desktop and web RFID applications for asset tracking, employee attendance, and high-volume jewelry inventory.',
    bullets: [
      'Automated barcode tag printing and RFID batch-scanning handling 1,000+ daily inventory movements with zero lag.',
      'Reconciles real-time RFID scans against SQL Server stock records asynchronously.',
      'Built dedicated desktop applications alongside web dashboards for live monitoring.'
    ],
    tags: ['C# / .NET', 'RFID Hardware', 'Desktop Apps', 'SQL Server', 'Async Processing']
  },
  cms: {
    category: 'WordPress & Shopify Client Work',
    title: 'Custom WordPress & Shopify Storefronts',
    summary: 'Delivered production CMS and eCommerce websites for international and local brands during tenure at TechniSoft.',
    bullets: [
      'Frenzy.pk (WordPress) — custom theme customization, plugin integration, and responsive UI.',
      'Ocesta.com (WordPress) — custom feature implementation and cross-browser optimization.',
      'Friscart.com (WordPress) — eCommerce storefront setup, performance tuning, and UX enhancements.',
      'Broncoo.com (Shopify) — custom Shopify storefront configuration, theme styling, and product UX.'
    ],
    tags: ['WordPress', 'Shopify', 'Custom Themes', 'Plugins', 'Responsive Design']
  },
  hotel: {
    category: 'Full-Stack React & Node.js',
    title: 'Hotel Booking Platform',
    summary: 'Interactive hotel reservation platform built with ReactJS, Node.js, and RESTful APIs.',
    bullets: [
      'Search hotels by city, compare room prices, and browse detailed hotel listings.',
      'Full user authentication (sign up, log in/out) and room booking management.',
      'Managed global client state cleanly with React useContext and REST API integration.'
    ],
    tags: ['ReactJS', 'useContext', 'Node.js', 'REST API', 'Bootstrap']
  },
  inotebook: {
    category: 'ReactJS Productivity & Utility Apps',
    title: 'iNotebook Cloud App & WordCounter Utility',
    summary: 'Two focused web applications demonstrating state management, authentication, and text-processing utilities.',
    bullets: [
      'iNotebook: Full CRUD cloud notes application with user signup/login and Redux + useContext state management.',
      'WordCounter App: Real-time word/character/sentence/paragraph counter, reading time estimator, email extractor, extra-space remover, and case formatter.'
    ],
    tags: ['ReactJS', 'Redux', 'useContext', 'Node.js', 'REST API', 'JavaScript']
  }
};

function initProjectModal() {
  const modal = document.getElementById('projectModal');
  const closeBtn = document.getElementById('modalClose');
  const triggers = document.querySelectorAll('.work-detail-btn');
  if (!modal || !closeBtn || !triggers.length) return;

  let lastTrigger = null;

  const closeModal = () => {
    modal.hidden = true;
    if (lastTrigger) lastTrigger.focus();
  };

  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const data = PROJECT_DETAILS[btn.dataset.project];
      if (!data) return;
      lastTrigger = btn;
      document.getElementById('modalCategory').textContent = data.category;
      document.getElementById('modalTitle').textContent = data.title;
      document.getElementById('modalSummary').textContent = data.summary;
      document.getElementById('modalBullets').innerHTML = data.bullets.map((b) => `<li>${b}</li>`).join('');
      document.getElementById('modalTags').innerHTML = data.tags.map((t) => `<span>${t}</span>`).join('');
      modal.hidden = false;
      closeBtn.focus();
    });
  });

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });
}

function initCopyButtons() {
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.dataset.copy;
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        showToast(`Copied: ${text}`);
      } catch {
        showToast(`Copy: ${text}`);
      }
    });
  });
}

function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const message = document.getElementById('contactMessage').value.trim();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:hammadshifa97@gmail.com?subject=${subject}&body=${body}`;
    showToast('Opening your email client...');
    form.reset();
  });
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2600);
}
