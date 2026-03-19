/* ===========================================
   HermanRX Partnership Page — App Logic
   =========================================== */

// ==========================================
// THERAPY DATA (sourced from CPA Tool)
// ==========================================

const THERAPY_DATA = {
  'weight-loss': {
    name: 'Weight Loss',
    color: '#4ecdc4',
    therapies: [
      {
        name: 'Semaglutide + B12',
        description: 'GLP-1 receptor agonist for weight management. Compounded with B12 for enhanced energy.',
        pricing: '$112–$250/mo',
        pricingDetail: '$249.97/mo (monthly) • $112.50/mo (annual plan)',
        cpa: 120,
        badge: 'GLP-1',
        popular: true
      },
      {
        name: 'Tirzepatide + B12',
        description: 'Dual GIP/GLP-1 agonist — the most potent weight loss therapy available via telehealth.',
        pricing: '$196–$350/mo',
        pricingDetail: '$349.97/mo (monthly) • $195.82/mo (annual plan)',
        cpa: 120,
        badge: 'GLP-1',
        popular: true
      }
    ]
  },
  'longevity': {
    name: 'Peptides & Longevity',
    color: '#a78bfa',
    therapies: [
      {
        name: 'Sermorelin (Standard)',
        description: 'Growth hormone releasing peptide for recovery, sleep, and anti-aging.',
        pricing: '$195/mo',
        pricingDetail: 'Flat monthly pricing — all-inclusive',
        cpa: 50,
        badge: null,
        popular: false
      },
      {
        name: 'Sermorelin (Premium)',
        description: 'Enhanced Sermorelin formulation for advanced longevity protocols.',
        pricing: '$330/mo',
        pricingDetail: 'Flat monthly pricing — all-inclusive',
        cpa: 50,
        badge: 'Premium',
        popular: false
      },
      {
        name: 'B12 (Methylcobalamin)',
        description: 'Injectable B12 for energy, mood, cognitive function, and metabolic support.',
        pricing: '$140/mo',
        pricingDetail: 'Flat monthly pricing — all-inclusive',
        cpa: 50,
        badge: null,
        popular: false
      },
      {
        name: 'Glutathione',
        description: 'Master antioxidant for detox, skin health, and immune function.',
        pricing: '$60/mo',
        pricingDetail: 'Flat monthly pricing — all-inclusive',
        cpa: 50,
        badge: null,
        popular: false
      },
      {
        name: 'NAD+',
        description: 'Cellular energy and longevity coenzyme. Key for anti-aging and cognitive performance.',
        pricing: '$199/mo',
        pricingDetail: 'Flat monthly pricing — all-inclusive',
        cpa: 50,
        badge: null,
        popular: false
      }
    ]
  },
  'hormones': {
    name: 'Hormones',
    color: '#60a5fa',
    therapies: [
      {
        name: 'Testosterone (TRT)',
        description: 'Testosterone replacement therapy for men. Restores energy, strength, libido, and overall vitality.',
        pricing: '$199/mo',
        pricingDetail: 'Flat monthly pricing — all-inclusive',
        cpa: 50,
        badge: null,
        popular: true
      },
      {
        name: 'Estrogen / Progesterone',
        description: 'Bioidentical hormone therapy for women. Addresses menopause symptoms, mood, and bone health. Coming soon.',
        pricing: 'TBD',
        pricingDetail: 'Pricing coming soon',
        cpa: 50,
        badge: 'Coming Soon',
        popular: false
      },
      {
        name: 'Thyroid Optimization',
        description: 'Thyroid hormone support for metabolism, energy, and weight management.',
        pricing: '$150/mo',
        pricingDetail: 'Flat monthly pricing — all-inclusive',
        cpa: 50,
        badge: null,
        popular: false
      },
      {
        name: 'DHEA',
        description: 'Precursor hormone supporting adrenal function, energy, immune health, and anti-aging.',
        pricing: '$99/mo',
        pricingDetail: 'Flat monthly pricing — all-inclusive',
        cpa: 50,
        badge: null,
        popular: false
      }
    ]
  },
  'sexual-health': {
    name: 'Sexual Health',
    color: '#f472b6',
    therapies: [
      {
        name: 'Tadalafil (Generic Cialis)',
        description: 'Daily PDE5 inhibitor for erectile dysfunction. Compounded for affordability.',
        pricing: '$90/mo',
        pricingDetail: 'Flat monthly pricing — all-inclusive',
        cpa: 25,
        badge: null,
        popular: false
      },
      {
        name: 'Sildenafil (Generic Viagra)',
        description: 'On-demand ED treatment. Compounded at licensed US pharmacies.',
        pricing: '$90/mo',
        pricingDetail: 'Flat monthly pricing — all-inclusive',
        cpa: 25,
        badge: null,
        popular: false
      },
      {
        name: 'PT-141',
        description: 'Peptide therapy for sexual desire and arousal in both men and women.',
        pricing: '$189/mo',
        pricingDetail: 'Flat monthly pricing — all-inclusive',
        cpa: 25,
        badge: null,
        popular: false
      }
    ]
  },
  'other': {
    name: 'Other Therapies',
    color: '#fbbf24',
    therapies: [
      {
        name: 'LDN (Low Dose Naltrexone)',
        description: 'Off-label therapy for autoimmune conditions, chronic pain, and inflammation.',
        pricing: '$189/mo',
        pricingDetail: 'Flat monthly pricing — all-inclusive',
        cpa: 50,
        badge: null,
        popular: false
      },
      {
        name: 'Metformin',
        description: 'Anti-aging and metabolic health. Prescribed for longevity and blood sugar optimization.',
        pricing: '$50/mo',
        pricingDetail: '$149 / 3-month supply — all-inclusive',
        cpa: 50,
        badge: null,
        popular: false
      }
    ]
  }
};

// ==========================================
// STATE
// ==========================================

let currentCategory = 'weight-loss';

// ==========================================
// EARNINGS CALCULATOR
// ==========================================

function updateCalculator() {
  const patients = parseInt(document.getElementById('calc-patients').value);
  const cpa = parseInt(document.getElementById('calc-cpa').value);

  // Update display values
  document.getElementById('calc-patients-value').textContent = patients;
  document.getElementById('calc-cpa-value').textContent = '$' + cpa;

  // Calculate earnings
  const monthly = patients * cpa;
  const sixMonth = monthly * 6;
  const annual = monthly * 12;

  // Animate counters
  animateValue('calc-monthly-earnings', monthly);
  animateValue('calc-6month-earnings', sixMonth);
  animateValue('calc-annual-earnings', annual);

  // Update slider fill
  updateSliderFill(document.getElementById('calc-patients'));
  updateSliderFill(document.getElementById('calc-cpa'));
}

function animateValue(elementId, targetValue) {
  const el = document.getElementById(elementId);
  const current = parseInt(el.textContent.replace(/[^0-9-]/g, '')) || 0;
  const diff = targetValue - current;
  
  if (Math.abs(diff) < 2) {
    el.textContent = formatCurrency(targetValue);
    return;
  }

  const duration = 300;
  const startTime = performance.now();

  function animate(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    const value = Math.round(current + diff * eased);
    el.textContent = formatCurrency(value);

    if (progress < 1) {
      requestAnimationFrame(animate);
    }
  }

  requestAnimationFrame(animate);
}

function formatCurrency(n) {
  if (n >= 1000) {
    return '$' + n.toLocaleString('en-US');
  }
  return '$' + n;
}

function updateSliderFill(slider) {
  const min = parseFloat(slider.min);
  const max = parseFloat(slider.max);
  const val = parseFloat(slider.value);
  const pct = ((val - min) / (max - min)) * 100;
  slider.style.background = `linear-gradient(to right, rgba(212,197,124,0.6) 0%, rgba(212,197,124,0.6) ${pct}%, rgba(255,255,255,0.08) ${pct}%, rgba(255,255,255,0.08) 100%)`;
}

// ==========================================
// THERAPY CARDS
// ==========================================

function renderTherapies(category) {
  const grid = document.getElementById('therapy-grid');
  const cat = THERAPY_DATA[category];

  if (!cat) return;

  // Update category CPA banner
  const bannerValue = document.getElementById('cpa-banner-value');
  if (bannerValue) {
    const cpas = cat.therapies.map(t => t.cpa);
    const minCpa = Math.min(...cpas);
    const maxCpa = Math.max(...cpas);
    bannerValue.textContent = minCpa === maxCpa ? `$${minCpa}` : `$${minCpa}–$${maxCpa}`;
  }

  const catColor = cat.color || 'var(--gold)';

  grid.innerHTML = cat.therapies.map(t => `
    <div class="therapy-card${t.popular ? ' popular' : ''}">
      <div class="therapy-card-header">
        <h3 class="therapy-name">${t.name}</h3>
        ${t.badge ? `<span class="therapy-category-pill" style="background:${catColor}15;color:${catColor}">${t.badge}</span>` : ''}
      </div>
      <p class="therapy-desc">${t.description}</p>
      <div class="therapy-price-row">
        <span class="therapy-price-label">Patient Pays</span>
        <span class="therapy-price-value">${t.pricing}</span>
      </div>
      <div style="font-size:11px;color:var(--text-muted);padding:4px 0 0;">${t.pricingDetail}</div>
      <div class="therapy-cpa-row">
        <span class="therapy-price-label">Your CPA</span>
        <span class="therapy-cpa-value">$${t.cpa}</span>
      </div>
    </div>
  `).join('');

  // Animate cards in
  const cards = grid.querySelectorAll('.therapy-card');
  cards.forEach((card, i) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(16px)';
    setTimeout(() => {
      card.style.transition = 'opacity 0.5s cubic-bezier(0.16, 1, 0.3, 1), transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, i * 60);
  });
}

// ==========================================
// FAQ ACCORDION
// ==========================================

function initFAQ() {
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const wasOpen = item.classList.contains('open');

      // Close all
      document.querySelectorAll('.faq-item').forEach(fi => fi.classList.remove('open'));
            
      // Toggle clicked
      if (!wasOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      } else {
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  });
}

// ==========================================
// SCROLL ANIMATIONS (IntersectionObserver)
// ==========================================

function initScrollReveal() {
  // Mark elements for reveal
  const selectors = [
    '.section-header',
    '.calc-control',
    '.calc-result-card',
    '.therapy-card',
    '.step-card',
    '.why-card',
    '.faq-item',
    '.impact-cta',
    '.apply-card'
  ];

  selectors.forEach(sel => {
    document.querySelectorAll(sel).forEach(el => el.classList.add('reveal'));
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ==========================================
// NAVBAR
// ==========================================

function initNavbar() {
  const navbar = document.getElementById('navbar');
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');

  // Scroll state
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  });

  // Mobile toggle
  toggle.addEventListener('click', () => {
    links.classList.toggle('open');
    const isOpen = links.classList.contains('open');
    toggle.querySelectorAll('span').forEach((span, i) => {
      if (isOpen) {
        if (i === 0) { span.style.transform = 'rotate(45deg) translate(5px, 5px)'; }
        if (i === 1) { span.style.opacity = '0'; }
        if (i === 2) { span.style.transform = 'rotate(-45deg) translate(5px, -5px)'; }
      } else {
        span.style.transform = '';
        span.style.opacity = '';
      }
    });
  });

  // Close on link click
  links.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.querySelectorAll('span').forEach(span => {
        span.style.transform = '';
        span.style.opacity = '';
      });
    });
  });
}

// ==========================================
// THERAPY TABS
// ==========================================

function initTherapyTabs() {
  document.querySelectorAll('.therapy-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.therapy-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentCategory = tab.dataset.cat;
      renderTherapies(currentCategory);
    });
  });
}

// ==========================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ==========================================

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        const offset = 80; // navbar height
        const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
}

// ==========================================
// METRIC COUNTER ANIMATION
// ==========================================

function initMetricCounters() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.count);
        if (!target) return;
        
        const duration = 1200;
        const startTime = performance.now();
        
        function animate(currentTime) {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 4);
          el.textContent = Math.round(target * eased);
          if (progress < 1) requestAnimationFrame(animate);
          else el.textContent = target;
        }
        
        requestAnimationFrame(animate);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('.metric-value[data-count]').forEach(el => observer.observe(el));
}

// ==========================================
// INITIALIZATION
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
  // Init navbar
  initNavbar();

  // Init calculator
  const sliders = ['calc-patients', 'calc-cpa'];
  sliders.forEach(id => {
    const slider = document.getElementById(id);
    if (slider) slider.addEventListener('input', updateCalculator);
  });
  updateCalculator(); // initial render

  // Init therapies
  initTherapyTabs();
  renderTherapies('weight-loss');

  // Init FAQ
  initFAQ();

  // Init scroll reveal
  initScrollReveal();

  // Init smooth scroll
  initSmoothScroll();

  // Init metric counters
  initMetricCounters();
});
