/**
 * ApexVision / Nexus Digital - Task1 Interactive JavaScript Engine
 * Provides Theme Switching, Mobile Nav Drawer, Filterable Portfolio, 
 * Dynamic Modals, Form Validation, Accordions, and Stat Counters.
 */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initMobileNav();
  initStatsCounter();
  initPricingToggle();
  initPortfolioFilter();
  initModal();
  initFAQAccordion();
  initBlogSearch();
  initContactForm();
});

/* -------------------------------------------------------------------------- */
/* 1. Theme Switcher (Dark / Light Mode)                                      */
/* -------------------------------------------------------------------------- */
function initThemeToggle() {
  const toggleBtns = document.querySelectorAll('.theme-toggle');
  const savedTheme = localStorage.getItem('nexus_theme') || 'dark';

  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcons(savedTheme);

  toggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'light' ? 'dark' : 'light';

      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('nexus_theme', newTheme);
      updateThemeIcons(newTheme);
    });
  });
}

function updateThemeIcons(theme) {
  const toggleBtns = document.querySelectorAll('.theme-toggle');
  toggleBtns.forEach(btn => {
    btn.innerHTML = theme === 'light' ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
  });
}

/* -------------------------------------------------------------------------- */
/* 2. Mobile Navigation Drawer                                                */
/* -------------------------------------------------------------------------- */
function initMobileNav() {
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');

  if (!hamburger || !mobileNav) return;

  hamburger.addEventListener('click', () => {
    const isActive = mobileNav.classList.contains('active');
    if (isActive) {
      mobileNav.classList.remove('active');
      hamburger.innerHTML = '<i class="fas fa-bars"></i>';
    } else {
      mobileNav.classList.add('active');
      hamburger.innerHTML = '<i class="fas fa-times"></i>';
    }
  });

  // Close drawer on link click
  const navLinks = mobileNav.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('active');
      hamburger.innerHTML = '<i class="fas fa-bars"></i>';
    });
  });
}

/* -------------------------------------------------------------------------- */
/* 3. Stat Counter Animation                                                  */
/* -------------------------------------------------------------------------- */
function initStatsCounter() {
  const statNumbers = document.querySelectorAll('.stat-number');
  if (!statNumbers.length) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-target') || '0', 10);
        const suffix = el.getAttribute('data-suffix') || '';
        let start = 0;
        const duration = 2000;
        const stepTime = Math.abs(Math.floor(duration / target));

        const timer = setInterval(() => {
          start += Math.ceil(target / 50);
          if (start >= target) {
            el.textContent = target + suffix;
            clearInterval(timer);
          } else {
            el.textContent = start + suffix;
          }
        }, stepTime);

        obs.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(stat => observer.observe(stat));
}

/* -------------------------------------------------------------------------- */
/* 4. Pricing Switcher (Monthly / Yearly)                                    */
/* -------------------------------------------------------------------------- */
function initPricingToggle() {
  const toggleSwitch = document.getElementById('pricingToggle');
  if (!toggleSwitch) return;

  const monthlyPrices = document.querySelectorAll('.price-monthly');
  const yearlyPrices = document.querySelectorAll('.price-yearly');

  toggleSwitch.addEventListener('click', () => {
    toggleSwitch.classList.toggle('active');
    const isYearly = toggleSwitch.classList.contains('active');

    if (isYearly) {
      monthlyPrices.forEach(el => el.style.display = 'none');
      yearlyPrices.forEach(el => el.style.display = 'inline-block');
    } else {
      monthlyPrices.forEach(el => el.style.display = 'inline-block');
      yearlyPrices.forEach(el => el.style.display = 'none');
    }
  });
}

/* -------------------------------------------------------------------------- */
/* 5. Portfolio Filtering                                                     */
/* -------------------------------------------------------------------------- */
function initPortfolioFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  if (!filterBtns.length || !portfolioItems.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      portfolioItems.forEach(item => {
        const category = item.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          item.style.display = 'block';
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          }, 50);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.9)';
          setTimeout(() => {
            item.style.display = 'none';
          }, 300);
        }
      });
    });
  });
}

/* -------------------------------------------------------------------------- */
/* 6. Dynamic Project Modal                                                   */
/* -------------------------------------------------------------------------- */
const projectData = {
  '1': {
    title: 'FinTech Mobile Banking Suite',
    category: 'Mobile & Cloud',
    client: 'Apex Capital Inc.',
    tech: 'React Native, Node.js, AWS, Redis',
    description: 'A enterprise-grade iOS & Android banking suite serving over 500,000 active monthly users with real-time analytics, biometrics, and multi-currency transactions.'
  },
  '2': {
    title: 'AI Healthcare Diagnostics Portal',
    category: 'AI & Data Science',
    client: 'MediHealth Labs',
    tech: 'Python, PyTorch, React, Docker',
    description: 'Cloud-native intelligent imaging portal analyzing MRI & X-ray scans using deep neural networks to assist radiologists in faster diagnostic reporting.'
  },
  '3': {
    title: 'E-Commerce Omnichannel Platform',
    category: 'Web Engineering',
    client: 'Velox Retail Group',
    tech: 'Next.js, Tailwind, GraphQL, Stripe',
    description: 'High-performance ecommerce platform handling 20,000+ requests per minute with sub-second page loads, global CDN edge caching, and automated inventory sync.'
  },
  '4': {
    title: 'Cybersecurity Threat Monitoring UI',
    category: 'Security & Cloud',
    client: 'ShieldSec Tech',
    tech: 'TypeScript, WebSockets, Go, D3.js',
    description: 'Real-time security analytics dashboard providing live network traffic visualization, anomaly detection alerts, and threat incident reporting.'
  }
};

function initModal() {
  const modal = document.getElementById('projectModal');
  const modalClose = document.querySelector('.modal-close');
  const viewBtns = document.querySelectorAll('.view-project-btn');

  if (!modal) return;

  viewBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const projectId = btn.getAttribute('data-project');
      const data = projectData[projectId];

      if (data) {
        document.getElementById('modalTitle').textContent = data.title;
        document.getElementById('modalCategory').textContent = data.category;
        document.getElementById('modalClient').textContent = data.client;
        document.getElementById('modalTech').textContent = data.tech;
        document.getElementById('modalDesc').textContent = data.description;

        modal.classList.add('active');
      }
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', () => {
      modal.classList.remove('active');
    });
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
    }
  });
}

/* -------------------------------------------------------------------------- */
/* 7. FAQ Accordion                                                           */
/* -------------------------------------------------------------------------- */
function initFAQAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const header = item.querySelector('.faq-header');
    const content = item.querySelector('.faq-content');

    if (!header || !content) return;

    header.addEventListener('click', () => {
      const isActive = item.classList.contains('active');

      // Close all other accordion items
      faqItems.forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.classList.remove('active');
          const otherContent = otherItem.querySelector('.faq-content');
          if (otherContent) otherContent.style.maxHeight = null;
        }
      });

      if (isActive) {
        item.classList.remove('active');
        content.style.maxHeight = null;
      } else {
        item.classList.add('active');
        content.style.maxHeight = content.scrollHeight + 'px';
      }
    });
  });
}

/* -------------------------------------------------------------------------- */
/* 8. Blog Search Filter                                                     */
/* -------------------------------------------------------------------------- */
function initBlogSearch() {
  const searchInput = document.getElementById('blogSearch');
  const blogCards = document.querySelectorAll('.blog-card');

  if (!searchInput || !blogCards.length) return;

  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();

    blogCards.forEach(card => {
      const title = card.querySelector('.blog-title')?.textContent.toLowerCase() || '';
      const excerpt = card.querySelector('.blog-excerpt')?.textContent.toLowerCase() || '';
      const tags = card.querySelector('.blog-meta')?.textContent.toLowerCase() || '';

      if (title.includes(query) || excerpt.includes(query) || tags.includes(query)) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  });
}

/* -------------------------------------------------------------------------- */
/* 9. Contact Form Validation                                                */
/* -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const alertSuccess = document.getElementById('formSuccessAlert');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const subjectInput = document.getElementById('subject');
    const messageInput = document.getElementById('message');

    // Reset errors
    document.querySelectorAll('.form-error').forEach(err => err.style.display = 'none');

    // Validate Name
    if (!nameInput.value.trim()) {
      showError(nameInput, 'Please enter your full name.');
      isValid = false;
    }

    // Validate Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailInput.value.trim() || !emailRegex.test(emailInput.value.trim())) {
      showError(emailInput, 'Please enter a valid email address.');
      isValid = false;
    }

    // Validate Subject
    if (!subjectInput.value.trim()) {
      showError(subjectInput, 'Please provide a subject.');
      isValid = false;
    }

    // Validate Message
    if (!messageInput.value.trim() || messageInput.value.trim().length < 10) {
      showError(messageInput, 'Message must be at least 10 characters long.');
      isValid = false;
    }

    if (isValid) {
      if (alertSuccess) {
        alertSuccess.style.display = 'block';
        alertSuccess.textContent = 'Thank you! Your message has been sent successfully. Our team will reach out within 24 hours.';
      }
      form.reset();
      setTimeout(() => {
        if (alertSuccess) alertSuccess.style.display = 'none';
      }, 6000);
    }
  });
}

function showError(inputEl, message) {
  const parent = inputEl.closest('.form-group');
  if (!parent) return;
  const errorEl = parent.querySelector('.form-error');
  if (errorEl) {
    errorEl.textContent = message;
    errorEl.style.display = 'block';
  }
}
