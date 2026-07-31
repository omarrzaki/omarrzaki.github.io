/* ==========================================================================
   Omar Ahmed — Portfolio | JavaScript
   Handles: Theme Toggle, Navbar Scroll, Mobile Nav, Scroll Reveal, Active Link
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* -----------------------------------------------------------------------
     1. Theme Toggle (Light / Dark)
     ----------------------------------------------------------------------- */
  const themeToggle = document.getElementById('theme-toggle');
  const html = document.documentElement;

  // Load saved theme or default to dark
  const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
  html.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  themeToggle.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('portfolio-theme', next);
    updateThemeIcon(next);
  });

  function updateThemeIcon(theme) {
    const sunIcon = themeToggle.querySelector('.icon-sun');
    const moonIcon = themeToggle.querySelector('.icon-moon');
    if (theme === 'dark') {
      sunIcon.style.display = 'block';
      moonIcon.style.display = 'none';
    } else {
      sunIcon.style.display = 'none';
      moonIcon.style.display = 'block';
    }
  }


  /* -----------------------------------------------------------------------
     2. Navbar — Scroll Effect (glassmorphism on scroll)
     ----------------------------------------------------------------------- */
  const navbar = document.getElementById('navbar');

  function handleNavScroll() {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll(); // run on load


  /* -----------------------------------------------------------------------
     3. Mobile Navigation Toggle
     ----------------------------------------------------------------------- */
  const mobileToggle = document.getElementById('nav-mobile-toggle');
  const navLinks = document.getElementById('nav-links');

  mobileToggle.addEventListener('click', () => {
    mobileToggle.classList.toggle('active');
    navLinks.classList.toggle('open');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  });

  // Close mobile nav when a link is clicked
  navLinks.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      mobileToggle.classList.remove('active');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    });
  });


  /* -----------------------------------------------------------------------
     4. Active Nav Link on Scroll (Intersection Observer)
     ----------------------------------------------------------------------- */
  const sections = document.querySelectorAll('section[id]');
  const navLinkElements = document.querySelectorAll('.nav__link[href^="#"]');

  const activeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinkElements.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, {
    rootMargin: `-${parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) + 10}px 0px -60% 0px`,
    threshold: 0
  });

  sections.forEach(section => activeObserver.observe(section));


  /* -----------------------------------------------------------------------
     5. Scroll-Reveal Animation (Intersection Observer)
     ----------------------------------------------------------------------- */
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);  // Animate only once
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));


  /* -----------------------------------------------------------------------
     6. Smooth scroll for anchor links (fallback for older browsers)
     ----------------------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });


  /* -----------------------------------------------------------------------
     7. Phone Contact Popup
     ----------------------------------------------------------------------- */
  const phoneTrigger = document.getElementById('phone-popup-trigger');
  const phonePopup = document.getElementById('phone-popup');
  const phoneOverlay = document.getElementById('phone-popup-overlay');
  const phoneClose = document.getElementById('phone-popup-close');

  if (phoneTrigger && phonePopup) {
    function openPhonePopup() {
      phonePopup.classList.add('active');
      document.body.style.overflow = 'hidden';
    }

    function closePhonePopup() {
      phonePopup.classList.remove('active');
      document.body.style.overflow = '';
    }

    phoneTrigger.addEventListener('click', openPhonePopup);
    phoneTrigger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openPhonePopup();
      }
    });
    phoneOverlay.addEventListener('click', closePhonePopup);
    phoneClose.addEventListener('click', closePhonePopup);

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && phonePopup.classList.contains('active')) {
        closePhonePopup();
      }
    });
  }

});
