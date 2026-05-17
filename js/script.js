/* ============================================
   GAMEDEV PORTFOLIO - Scripts
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ===== BACKGROUND MUSIC =====
  const audio = document.getElementById('bgMusic');
  const musicBtn = document.getElementById('musicToggle');
  if (audio && musicBtn) {
    audio.volume = 0.03;
    let isPlaying = false;
    const play = () => { audio.play(); isPlaying = true; musicBtn.classList.remove('muted'); };
    const pause = () => { audio.pause(); isPlaying = false; musicBtn.classList.add('muted'); };
    musicBtn.addEventListener('click', () => { isPlaying ? pause() : play(); });
    const firstInteraction = () => {
      play();
      document.removeEventListener('click', firstInteraction);
      document.removeEventListener('scroll', firstInteraction);
      document.removeEventListener('touchstart', firstInteraction);
    };
    document.addEventListener('click', firstInteraction);
    document.addEventListener('scroll', firstInteraction);
    document.addEventListener('touchstart', firstInteraction);
  }

  // ===== CURSOR GLOW =====
  const cursor = document.querySelector('.cursor-glow');
  if (cursor) {
    document.addEventListener('mousemove', (e) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
    });
  }

  // ===== NAVBAR SCROLL =====
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });

  // ===== HAMBURGER MENU =====
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('open');
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navMenu.classList.remove('open');
    });
  });

  // ===== ACTIVE NAV LINK =====
  const sections = document.querySelectorAll('section[id]');
  function updateActiveLink() {
    let current = '';
    sections.forEach(section => {
      const top = section.offsetTop - 150;
      if (window.scrollY >= top) {
        current = section.getAttribute('id');
      }
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  }
  window.addEventListener('scroll', updateActiveLink);
  updateActiveLink();

  // ===== PARTICLES =====
  const particlesContainer = document.getElementById('particles');
  if (particlesContainer) {
    const count = window.innerWidth < 768 ? 30 : 60;
    for (let i = 0; i < count; i++) {
      const particle = document.createElement('div');
      const size = Math.random() * 4 + 2;
      const isPurple = Math.random() > 0.5;
      particle.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: ${isPurple ? 'rgba(168, 85, 247, ' : 'rgba(45, 212, 191, '}${Math.random() * 0.4 + 0.1});
        border-radius: 50%;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        pointer-events: none;
        animation: floatParticle ${Math.random() * 6 + 4}s ease-in-out infinite;
        animation-delay: ${Math.random() * 5}s;
        opacity: ${Math.random() * 0.5 + 0.1};
      `;
      particlesContainer.appendChild(particle);
    }
  }

  // ===== PARTICLE KEYFRAME =====
  const styleSheet = document.createElement('style');
  styleSheet.textContent = `
    @keyframes floatParticle {
      0%, 100% { transform: translateY(0) translateX(0); }
      25% { transform: translateY(-20px) translateX(10px); }
      50% { transform: translateY(-10px) translateX(-10px); }
      75% { transform: translateY(-30px) translateX(5px); }
    }
  `;
  document.head.appendChild(styleSheet);

  // ===== SCROLL REVEAL =====
  const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };

  const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        scrollObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe sections and cards
  document.querySelectorAll('.section-title, .about-text, .about-artwork, .stat-card, .project-card, .skill-item, .tool-item, .contact-info, .contact-form').forEach(el => {
    el.classList.add('fade-in-up');
    scrollObserver.observe(el);
  });

  // Observe stat cards with stagger
  document.querySelectorAll('.stat-card, .project-card, .tool-item').forEach((el, i) => {
    el.style.transitionDelay = `${i * 0.08}s`;
  });

  // ===== SKILL BAR ANIMATION =====
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const skill = entry.target;
        const level = skill.dataset.level;
        const fill = skill.querySelector('.skill-fill');
        fill.style.setProperty('--target-width', level + '%');
        skill.classList.add('animated');
        skillObserver.unobserve(skill);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.skill-item').forEach(skill => {
    skillObserver.observe(skill);
  });

  // ===== COUNTER ANIMATION =====
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target);
        const suffix = target === 100 ? '+' : '+';
        let current = 0;
        const increment = Math.ceil(target / 40);
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          el.textContent = current + suffix;
        }, 40);
        counterObserver.unobserve(el);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.stat-number').forEach(el => {
    counterObserver.observe(el);
  });

  // ===== PROJECT FILTER =====
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      projectCards.forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) {
          card.style.display = 'block';
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 50);
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // ===== CONTACT FORM =====
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      const originalText = btn.innerHTML;
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
      btn.disabled = true;
      setTimeout(() => {
        btn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
        btn.style.background = 'linear-gradient(135deg, #2dd4bf, #14b8a6)';
        setTimeout(() => {
          btn.innerHTML = originalText;
          btn.disabled = false;
          btn.style.background = '';
          form.reset();
        }, 3000);
      }, 1500);
    });
  }

  // ===== GLITCH TEXT ON HOVER =====
  document.querySelectorAll('.glow-text').forEach(el => {
    el.addEventListener('mouseenter', () => {
      el.classList.add('glitch');
      setTimeout(() => el.classList.remove('glitch'), 1000);
    });
  });

  // ===== TYPING EFFECT FOR TITLE =====
  const titleEl = document.querySelector('.hero-title');
  if (titleEl) {
    const originalText = titleEl.textContent;
    const emoji = ' 🎮';
    const textOnly = originalText.replace(emoji, '');
    titleEl.textContent = '';
    let charIndex = 0;
    const typeInterval = setInterval(() => {
      if (charIndex < textOnly.length) {
        titleEl.textContent += textOnly[charIndex];
        charIndex++;
      } else {
        clearInterval(typeInterval);
        setTimeout(() => {
          titleEl.textContent = originalText;
        }, 300);
      }
    }, 50);
  }

  // ===== PARALLAX FOR HERO =====
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const hero = document.querySelector('.hero');
    if (hero && scrollY < window.innerHeight) {
      hero.style.backgroundPositionY = scrollY * 0.3 + 'px';
    }
  });

  // ===== SMOOTH SCROLL FOR NAV =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

});
