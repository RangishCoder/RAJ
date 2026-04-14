/* ============================================
   PORTFOLIO JS — M. RAJKUMAR
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ── CUSTOM CURSOR (pointer devices only) ──
  const cursor = document.getElementById('cursor');
  const cursorTrail = document.getElementById('cursorTrail');
  const isPointer = window.matchMedia('(hover:hover) and (pointer:fine)').matches;

  if (isPointer && cursor && cursorTrail) {
    let mouseX = 0, mouseY = 0, trailX = 0, trailY = 0;

    document.addEventListener('mousemove', e => {
      mouseX = e.clientX; mouseY = e.clientY;
      cursor.style.left = mouseX + 'px';
      cursor.style.top  = mouseY + 'px';
    });

    (function animateTrail() {
      trailX += (mouseX - trailX) * 0.12;
      trailY += (mouseY - trailY) * 0.12;
      cursorTrail.style.left = trailX + 'px';
      cursorTrail.style.top  = trailY + 'px';
      requestAnimationFrame(animateTrail);
    })();

    const hoverEls = document.querySelectorAll('a, button, .proj-card, .tl-card, .ci, .domain-pill');
    hoverEls.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.style.cssText += ';width:20px;height:20px;background:var(--yellow);border:3px solid var(--black)';
        cursorTrail.style.cssText += ';width:60px;height:60px;border:3px dashed var(--black);background:var(--yellow)';
      });
      el.addEventListener('mouseleave', () => {
        cursor.style.cssText += ';width:14px;height:14px;background:var(--pink);border:3px solid var(--black)';
        cursorTrail.style.cssText += ';width:44px;height:44px;border:3px solid var(--black);background:transparent';
      });
    });
  }

  // ── NAV SCROLL SHRINK ─────────────────────
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  // ── HAMBURGER ─────────────────────────────
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');

  function openMenu() {
    mobileMenu.classList.add('open');
    document.body.style.overflow = 'hidden';
    const [s1,,s3] = hamburger.querySelectorAll('span');
    hamburger.querySelectorAll('span')[0].style.transform = 'rotate(45deg) translate(5px,5px)';
    hamburger.querySelectorAll('span')[1].style.opacity  = '0';
    hamburger.querySelectorAll('span')[2].style.transform = 'rotate(-45deg) translate(5px,-5px)';
  }
  function closeMenu() {
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
    hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
  window.closeMobile = closeMenu;

  hamburger.addEventListener('click', () => mobileMenu.classList.contains('open') ? closeMenu() : openMenu());
  document.addEventListener('keydown', e => e.key === 'Escape' && closeMenu());

  // ── COUNTER ANIMATION ─────────────────────
  function animateCounter(el, target, duration = 1600) {
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { el.textContent = target; clearInterval(timer); }
      else el.textContent = Math.floor(start);
    }, 16);
  }

  // ── INTERSECTION OBSERVERS ────────────────
  const ioOpts = { threshold: 0.12, rootMargin: '0px 0px -50px 0px' };

  // Generic reveal
  const revealIO = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); revealIO.unobserve(e.target); } });
  }, ioOpts);

  document.querySelectorAll('.about-left, .about-right, .proj-card, .skills-col, .contact-left, .contact-right').forEach(el => {
    el.classList.add('reveal');
    revealIO.observe(el);
  });

  // Section headers
  document.querySelectorAll('.section-header').forEach(el => {
    el.style.cssText = 'opacity:0;transform:translateY(20px);transition:opacity .6s ease,transform .6s ease';
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.style.opacity = '1'; el.style.transform = 'translateY(0)'; io.disconnect(); }
    }, { threshold: 0.2 });
    io.observe(el);
  });

  // Timeline items staggered
  const tlIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const delay = parseInt(e.target.dataset.index || 0) * 120;
        setTimeout(() => e.target.classList.add('visible'), delay);
        tlIO.unobserve(e.target);
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.tl-item').forEach(el => tlIO.observe(el));

  // Skill bars
  const skillsSection = document.querySelector('.skills');
  if (skillsSection) {
    const skillIO = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        e.target.querySelectorAll('.bar-fill').forEach((bar, i) => {
          setTimeout(() => { bar.style.width = bar.dataset.width + '%'; }, i * 90);
        });
        skillIO.unobserve(e.target);
      }
    }, { threshold: 0.2 });
    skillIO.observe(skillsSection);
  }

  // Hero counters
  const heroStats = document.querySelector('.hero-stats');
  if (heroStats) {
    const cIO = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        document.querySelectorAll('.stat-num').forEach(el => {
          const t = parseInt(el.dataset.count);
          if (!isNaN(t)) animateCounter(el, t);
        });
        cIO.unobserve(e.target);
      }
    }, { threshold: 0.4 });
    cIO.observe(heroStats);
  }

  // Active nav highlight on scroll
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-links a');
  const activeIO  = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        navLinks.forEach(l => l.style.color = '');
        const active = document.querySelector(`.nav-links a[href="#${e.target.id}"]`);
        if (active) active.style.color = 'var(--yellow)';
      }
    });
  }, { threshold: 0.4 });
  sections.forEach(s => activeIO.observe(s));

  // ── 3D TILT ON PROJECT CARDS (pointer only) ──
  if (isPointer) {
    document.querySelectorAll('.proj-card').forEach(card => {
      card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        const rx = ((e.clientY - r.top  - r.height / 2) / (r.height / 2)) * 4;
        const ry = ((e.clientX - r.left - r.width  / 2) / (r.width  / 2)) * -4;
        card.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translate(-2px,-2px)`;
      });
      card.addEventListener('mouseleave', () => { card.style.transform = ''; });
    });
  }

  // ── SMOOTH ANCHOR SCROLL ──────────────────
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      const target = document.querySelector(a.getAttribute('href'));
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // ── HORIZONTAL SCROLL ON DESKTOP ──────────────────
  const projSection = document.querySelector('.projects');
  const projSticky = document.querySelector('.projects-sticky');
  const projGrid = document.querySelector('.proj-grid');
  
  if (projSection && projSticky && projGrid) {
    function updateHorizontalScroll() {
      if (window.innerWidth >= 1024) {
        const totalScrollHeight = projSection.offsetHeight - window.innerHeight;
        const sectionTop = projSection.getBoundingClientRect().top;
        const stickyTop = parseInt(getComputedStyle(projSticky).top) || 72;
        const scrollDistance = stickyTop - sectionTop;
        
        if (scrollDistance < 0) {
           projGrid.style.transform = `translateX(0px)`;
        } else if (scrollDistance > totalScrollHeight) {
           const maxWalk = projGrid.scrollWidth - window.innerWidth + 96;
           projGrid.style.transform = `translateX(-${maxWalk}px)`;
        } else {
           const progress = scrollDistance / totalScrollHeight;
           const maxWalk = projGrid.scrollWidth - window.innerWidth + 96; /* 96px for extra right margin feeling */
           projGrid.style.transform = `translateX(-${progress * maxWalk}px)`;
        }
      } else {
        projGrid.style.transform = '';
      }
    }
    
    window.addEventListener('scroll', updateHorizontalScroll, { passive: true });
    window.addEventListener('resize', updateHorizontalScroll, { passive: true });
    updateHorizontalScroll();
  }

  // ── CONTACT FORM ──────────────────────────
  window.handleForm = function(e) {
    e.preventDefault();
    const btn     = e.target.querySelector('.btn-submit');
    const success = document.getElementById('formSuccess');
    const orig    = btn.textContent;
    btn.textContent = 'SENDING...';
    btn.style.opacity = '.7';
    setTimeout(() => {
      btn.textContent  = orig;
      btn.style.opacity = '1';
      success.classList.add('show');
      e.target.reset();
      setTimeout(() => success.classList.remove('show'), 4000);
    }, 1200);
  };

  // ── PAGE FADE IN ──────────────────────────
  document.body.style.cssText += ';opacity:0;transition:opacity .35s ease';
  window.addEventListener('load', () => { document.body.style.opacity = '1'; });

});
