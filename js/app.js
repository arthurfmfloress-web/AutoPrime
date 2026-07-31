/**
 * AUTO PRIME FUNILARIA — CINEMATIC ENGINE v3
 * GSAP + ScrollTrigger + Lenis Smooth Scroll
 * Ultra-premium micro-interactions & scroll storytelling
 */

(function () {
  'use strict';

  // Wait for GSAP + Lenis
  function ready(fn) {
    if (document.readyState === 'complete' || document.readyState === 'interactive') {
      setTimeout(fn, 1);
    } else {
      document.addEventListener('DOMContentLoaded', fn);
    }
  }

  ready(function () {
    // Fallback if CDN fails
    const hasGSAP = typeof gsap !== 'undefined';
    const hasLenis = typeof Lenis !== 'undefined';

    if (hasGSAP) {
      gsap.registerPlugin(ScrollTrigger);
      // Default high-quality ease
      gsap.defaults({ ease: 'power3.out', duration: 0.9 });
    }

    initLenis(hasLenis, hasGSAP);
    initHeader();
    initCalculator();
    initBeforeAfterSlider(hasGSAP);
    initStatsCounters(hasGSAP);
    initSmoothScrollAnchors();
    initMagnetic(hasGSAP);
    initRipple();
    initCursorGlow();
    initFAQ();
    initHeroTimeline(hasGSAP);
    initScrollStory(hasGSAP);
    initProcessTimeline(hasGSAP);
    initCardHovers(hasGSAP);
    initParallaxDepth(hasGSAP);
  });

  /* =========================================================
     LENIS SMOOTH SCROLL (buttery)
     ========================================================= */
  function initLenis(hasLenis, hasGSAP) {
    if (!hasLenis) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
      touchMultiplier: 1.6,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Sync with ScrollTrigger
    if (hasGSAP) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);
    }

    window.__lenis = lenis;
  }

  /* =========================================================
     HEADER + PROGRESS
     ========================================================= */
  function initHeader() {
    const header = document.querySelector('.header');
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');

    // Progress bar
    let progressBar = document.querySelector('.scroll-progress');
    if (!progressBar) {
      progressBar = document.createElement('div');
      progressBar.className = 'scroll-progress';
      document.body.appendChild(progressBar);
    }

    function onScroll() {
      const y = window.scrollY || window.pageYOffset;
      if (y > 35) header.classList.add('scrolled');
      else header.classList.remove('scrolled');

      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const p = docH > 0 ? (y / docH) * 100 : 0;
      progressBar.style.width = p + '%';
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (mobileToggle && navMenu) {
      mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('open');
        const icon = mobileToggle.querySelector('i');
        if (icon) {
          icon.classList.toggle('fa-bars');
          icon.classList.toggle('fa-times');
        }
      });
      document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
          navMenu.classList.remove('open');
          const icon = mobileToggle.querySelector('i');
          if (icon) {
            icon.classList.add('fa-bars');
            icon.classList.remove('fa-times');
          }
        });
      });
    }
  }

  /* =========================================================
     CALCULATOR
     ========================================================= */
  let selectedState = {
    serviceId: 'funilaria',
    serviceName: 'Funilaria & Lanternagem Express',
    vehicleId: 'hatch',
    vehicleName: 'Hatch / Compacto',
    damageId: 'leve',
    damageName: 'Leve (Riscos superficiais)'
  };

  function initCalculator() {
    const serviceBtns = document.querySelectorAll('.btn-select-service');
    const vehicleBtns = document.querySelectorAll('.btn-select-vehicle');
    const damageBtns = document.querySelectorAll('.btn-select-damage');
    const whatsappBtn = document.getElementById('btn-send-whatsapp');

    function updateSelections() {
      const s = document.getElementById('summary-service');
      const v = document.getElementById('summary-vehicle');
      const d = document.getElementById('summary-damage');
      if (s) s.textContent = selectedState.serviceName;
      if (v) v.textContent = selectedState.vehicleName;
      if (d) d.textContent = selectedState.damageName;

      if (whatsappBtn) {
        const msg = `Olá! Gostaria de solicitar um orçamento para a *Auto Prime Funilaria*:\n\n` +
          `🛠️ *Serviço:* ${selectedState.serviceName}\n` +
          `🚗 *Veículo:* ${selectedState.vehicleName}\n` +
          `⚠️ *Nível do Dano:* ${selectedState.damageName}\n\n` +
          `Poderiam me informar a disponibilidade e estimativa de prazo? Obrigado!`;
        whatsappBtn.href = `https://wa.me/5511976812002?text=${encodeURIComponent(msg)}`;
      }
    }

    function bindGroup(btns, type) {
      btns.forEach(btn => {
        btn.addEventListener('click', () => {
          btns.forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
          if (type === 'service') {
            selectedState.serviceId = btn.dataset.id;
            selectedState.serviceName = btn.dataset.name;
          } else if (type === 'vehicle') {
            selectedState.vehicleId = btn.dataset.id;
            selectedState.vehicleName = btn.dataset.name;
          } else {
            selectedState.damageId = btn.dataset.id;
            selectedState.damageName = btn.dataset.name;
          }
          updateSelections();

          // Micro bounce
          if (typeof gsap !== 'undefined') {
            gsap.fromTo(btn, { scale: 0.94 }, { scale: 1, duration: 0.35, ease: 'back.out(2.2)' });
          } else {
            btn.style.transform = 'scale(0.96)';
            setTimeout(() => btn.style.transform = '', 160);
          }
        });
      });
    }

    bindGroup(serviceBtns, 'service');
    bindGroup(vehicleBtns, 'vehicle');
    bindGroup(damageBtns, 'damage');
    updateSelections();
  }

  /* =========================================================
     BEFORE / AFTER SLIDER
     ========================================================= */
  function initBeforeAfterSlider(hasGSAP) {
    const container = document.querySelector('.before-after-container');
    const overlay = document.querySelector('.ba-overlay');
    const handle = document.querySelector('.ba-handle');
    if (!container || !overlay || !handle) return;

    let isDragging = false;
    const INITIAL = 58;

    function setPercent(p) {
      p = Math.max(3, Math.min(97, p));
      overlay.style.width = p + '%';
      handle.style.left = p + '%';
    }

    function fromEvent(x) {
      const rect = container.getBoundingClientRect();
      const pct = ((x - rect.left) / rect.width) * 100;
      setPercent(pct);
    }

    setPercent(INITIAL);

    // Cinematic auto demo
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          io.unobserve(container);
          if (hasGSAP) {
            const tl = gsap.timeline();
            tl.to(overlay, { width: '82%', duration: 1.1, ease: 'power3.inOut' }, 0)
              .to(handle, { left: '82%', duration: 1.1, ease: 'power3.inOut' }, 0)
              .to(overlay, { width: '28%', duration: 1.0, ease: 'power3.inOut' }, 1.3)
              .to(handle, { left: '28%', duration: 1.0, ease: 'power3.inOut' }, 1.3)
              .to(overlay, { width: INITIAL + '%', duration: 0.9, ease: 'power3.out' }, 2.4)
              .to(handle, { left: INITIAL + '%', duration: 0.9, ease: 'power3.out' }, 2.4);
          } else {
            // CSS fallback sequence
            overlay.style.transition = handle.style.transition = 'all 1.1s cubic-bezier(0.16,1,0.3,1)';
            setPercent(82);
            setTimeout(() => { setPercent(28); setTimeout(() => {
              setPercent(INITIAL);
              overlay.style.transition = handle.style.transition = '';
            }, 1100); }, 1200);
          }
        }
      });
    }, { threshold: 0.35 });
    io.observe(container);

    handle.addEventListener('mousedown', e => { isDragging = true; handle.classList.add('dragging'); e.preventDefault(); });
    window.addEventListener('mouseup', () => { isDragging = false; handle.classList.remove('dragging'); });
    container.addEventListener('mousemove', e => { if (isDragging) fromEvent(e.clientX); });

    handle.addEventListener('touchstart', () => { isDragging = true; handle.classList.add('dragging'); }, { passive: true });
    window.addEventListener('touchend', () => { isDragging = false; handle.classList.remove('dragging'); });
    container.addEventListener('touchmove', e => {
      if (isDragging && e.touches[0]) fromEvent(e.touches[0].clientX);
    }, { passive: true });

    container.addEventListener('click', e => {
      if (e.target === handle || handle.contains(e.target)) return;
      fromEvent(e.clientX);
    });
  }

  /* =========================================================
     STATS COUNTERS
     ========================================================= */
  function initStatsCounters(hasGSAP) {
    const counters = document.querySelectorAll('.counter-val');
    if (!counters.length) return;

    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        counters.forEach(el => {
          const target = parseInt(el.dataset.target, 10) || 0;
          if (hasGSAP) {
            const obj = { val: 0 };
            gsap.to(obj, {
              val: target,
              duration: 2.2,
              ease: 'expo.out',
              onUpdate: () => { el.textContent = Math.floor(obj.val).toLocaleString('pt-BR'); }
            });
          } else {
            // Fallback RAF
            const start = performance.now();
            const dur = 2200;
            function tick(now) {
              const t = Math.min((now - start) / dur, 1);
              const eased = 1 - Math.pow(1 - t, 4);
              el.textContent = Math.floor(eased * target).toLocaleString('pt-BR');
              if (t < 1) requestAnimationFrame(tick);
            }
            requestAnimationFrame(tick);
          }
        });
      });
    }, { threshold: 0.4 });
    const section = document.querySelector('.hero-stats');
    if (section) io.observe(section);
  }

  /* =========================================================
     ANCHOR SMOOTH (Lenis aware)
     ========================================================= */
  function initSmoothScrollAnchors() {
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', function (e) {
        const id = this.getAttribute('href');
        if (id === '#') return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        const headerH = document.querySelector('.header')?.offsetHeight || 85;
        const top = target.getBoundingClientRect().top + window.pageYOffset - headerH - 8;

        if (window.__lenis) {
          window.__lenis.scrollTo(top, { duration: 1.3 });
        } else {
          window.scrollTo({ top, behavior: 'smooth' });
        }
      });
    });
  }

  /* =========================================================
     MAGNETIC BUTTONS (GSAP)
     ========================================================= */
  function initMagnetic(hasGSAP) {
    const els = document.querySelectorAll('.btn-primary, .btn-whatsapp, .btn-amber, .fab-whatsapp');
    els.forEach(el => {
      el.addEventListener('mousemove', e => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        if (hasGSAP) {
          gsap.to(el, { x: x * 0.28, y: y * 0.28, duration: 0.35, ease: 'power2.out' });
        } else {
          el.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
        }
      });
      el.addEventListener('mouseleave', () => {
        if (hasGSAP) {
          gsap.to(el, { x: 0, y: 0, duration: 0.55, ease: 'elastic.out(1, 0.4)' });
        } else {
          el.style.transition = 'transform 0.45s cubic-bezier(0.16,1,0.3,1)';
          el.style.transform = '';
          setTimeout(() => el.style.transition = '', 450);
        }
      });
    });
  }

  /* =========================================================
     RIPPLE
     ========================================================= */
  function initRipple() {
    document.querySelectorAll('.btn').forEach(btn => {
      btn.addEventListener('click', function (e) {
        const r = this.getBoundingClientRect();
        const ripple = document.createElement('span');
        ripple.className = 'ripple-effect';
        ripple.style.left = (e.clientX - r.left) + 'px';
        ripple.style.top = (e.clientY - r.top) + 'px';
        this.appendChild(ripple);
        setTimeout(() => ripple.remove(), 700);
      });
    });
  }

  /* =========================================================
     CURSOR GLOW
     ========================================================= */
  function initCursorGlow() {
    if (window.innerWidth < 992 || 'ontouchstart' in window) return;
    const glow = document.createElement('div');
    glow.className = 'cursor-glow';
    document.body.appendChild(glow);
    let mx = 0, my = 0, cx = 0, cy = 0;
    document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; }, { passive: true });
    (function loop() {
      cx += (mx - cx) * 0.11;
      cy += (my - cy) * 0.11;
      glow.style.transform = `translate(${cx - 150}px, ${cy - 150}px)`;
      requestAnimationFrame(loop);
    })();
  }

  /* =========================================================
     FAQ
     ========================================================= */
  function initFAQ() {
    const items = document.querySelectorAll('.faq-item');
    if (!items.length) return;

    items.forEach(item => {
      const btn = item.querySelector('.faq-question');
      if (!btn) return;

      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();

        const isOpen = item.classList.contains('active');

        // Close all
        items.forEach(i => {
          i.classList.remove('active');
          const b = i.querySelector('.faq-question');
          if (b) b.setAttribute('aria-expanded', 'false');
        });

        // Open clicked if it was closed
        if (!isOpen) {
          item.classList.add('active');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  /* =========================================================
     HERO TIMELINE (entrance)
     ========================================================= */
  function initHeroTimeline(hasGSAP) {
    if (!hasGSAP) return;

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from('.hero-badge', { opacity: 0, y: 24, filter: 'blur(8px)', duration: 0.7 }, 0.1)
      .from('.hero-title', { opacity: 0, y: 48, filter: 'blur(12px)', scale: 0.96, duration: 1.05 }, 0.25)
      .from('.hero-subtitle', { opacity: 0, y: 28, filter: 'blur(6px)', duration: 0.8 }, 0.5)
      .from('.hero-actions .btn', { opacity: 0, y: 20, stagger: 0.12, duration: 0.65 }, 0.7)
      .from('.hero-stats .stat-item', { opacity: 0, y: 22, stagger: 0.1, duration: 0.6 }, 0.9)
      .from('.hero-visual', { opacity: 0, x: 50, scale: 0.93, filter: 'blur(14px)', duration: 1.15 }, 0.35);
  }

  /* =========================================================
     SCROLL STORY — universal reveal
     ========================================================= */
  function initScrollStory(hasGSAP) {
    if (!hasGSAP) {
      // CSS fallback already in place via .reveal classes
      document.querySelectorAll('.section-header, .service-card, .diferencial-card, .process-step, .testimonial-card, .insta-card, .contact-info-item, .faq-item, .calc-step, .calc-summary-box, .insta-profile-card').forEach((el, i) => {
        el.classList.add('reveal');
        el.style.setProperty('--reveal-delay', `${(i % 5) * 0.07}s`);
      });
      const io = new IntersectionObserver(entries => {
        entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('revealed'); });
      }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
      document.querySelectorAll('.reveal').forEach(el => io.observe(el));
      return;
    }

    // GSAP version — buttery
    const groups = [
      { sel: '.section-header', y: 40, stagger: 0 },
      { sel: '.service-card', y: 50, stagger: 0.08 },
      { sel: '.diferencial-card', y: 45, stagger: 0.07 },
      { sel: '.process-step', y: 40, stagger: 0.09 },
      { sel: '.testimonial-card', y: 40, stagger: 0.1 },
      { sel: '.insta-card', y: 35, stagger: 0.06 },
      { sel: '.contact-info-item', y: 30, stagger: 0.08 },
      { sel: '.faq-item', y: 25, stagger: 0.06 },
      { sel: '.calc-step', y: 35, stagger: 0.1 },
      { sel: '.calc-summary-box', y: 30, stagger: 0 },
      { sel: '.insta-profile-card', y: 40, stagger: 0 },
    ];

    groups.forEach(g => {
      const els = document.querySelectorAll(g.sel);
      if (!els.length) return;
      gsap.set(els, { opacity: 0, y: g.y, filter: 'blur(7px)' });
      ScrollTrigger.batch(els, {
        start: 'top 88%',
        onEnter: batch => {
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.95,
            stagger: g.stagger,
            ease: 'power3.out',
            overwrite: true
          });
        },
        once: true
      });
    });
  }

  /* =========================================================
     PROCESS TIMELINE — special treatment
     ========================================================= */
  function initProcessTimeline(hasGSAP) {
    if (!hasGSAP) return;
    const steps = document.querySelectorAll('.process-step');
    if (!steps.length) return;

    gsap.set(steps, { opacity: 0, y: 30, scale: 0.92 });
    ScrollTrigger.create({
      trigger: '.process-timeline',
      start: 'top 80%',
      onEnter: () => {
        gsap.to(steps, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          stagger: 0.12,
          ease: 'back.out(1.4)'
        });
      },
      once: true
    });
  }

  /* =========================================================
     CARD HOVERS — subtle 3D
     ========================================================= */
  function initCardHovers(hasGSAP) {
    if (!hasGSAP || window.innerWidth < 992) return;

    document.querySelectorAll('.service-card, .diferencial-card').forEach(card => {
      card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        gsap.to(card, {
          rotateY: x * 7,
          rotateX: -y * 5,
          transformPerspective: 900,
          duration: 0.4,
          ease: 'power2.out'
        });
      });
      card.addEventListener('mouseleave', () => {
        gsap.to(card, { rotateY: 0, rotateX: 0, duration: 0.7, ease: 'power3.out' });
      });
    });
  }

  /* =========================================================
     PARALLAX DEPTH
     ========================================================= */
  function initParallaxDepth(hasGSAP) {
    if (!hasGSAP) return;

    const visual = document.querySelector('.hero-visual');
    const content = document.querySelector('.hero-content');
    if (visual) {
      gsap.to(visual, {
        y: 120,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });
    }
    if (content) {
      gsap.to(content, {
        y: 60,
        opacity: 0.35,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });
    }

    // Mouse 3D on hero frame
    const hero = document.querySelector('.hero');
    const frame = document.querySelector('.hero-card-frame');
    if (hero && frame && window.innerWidth > 992) {
      hero.addEventListener('mousemove', e => {
        const r = hero.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        gsap.to(frame, {
          rotateY: x * 8,
          rotateX: -y * 5,
          scale: 1.025,
          transformPerspective: 1100,
          duration: 0.5,
          ease: 'power2.out'
        });
      });
      hero.addEventListener('mouseleave', () => {
        gsap.to(frame, { rotateY: 0, rotateX: 0, scale: 1, duration: 0.8, ease: 'power3.out' });
      });
    }
  }

})();
