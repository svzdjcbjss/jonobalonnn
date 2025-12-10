// script.js - interactive features for Jono Balon site

document.addEventListener('DOMContentLoaded', function () {
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Theme toggle functionality
  const themeToggle = document.getElementById('theme-toggle');
  const body = document.body;

  // Check for saved theme preference or default to light mode
  const currentTheme = localStorage.getItem('theme') || 'light';
  if (currentTheme === 'dark') {
    body.classList.add('dark-mode');
    themeToggle.textContent = '☀️';
  } else {
    themeToggle.textContent = '🌙';
  }

  themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    const theme = body.classList.contains('dark-mode') ? 'dark' : 'light';
    localStorage.setItem('theme', theme);
    themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
  });

  // Scroll progress bar
  const scrollProgress = document.createElement('div');
  scrollProgress.id = 'scroll-progress';
  document.body.appendChild(scrollProgress);

  window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset;
    const docHeight = document.body.offsetHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    scrollProgress.style.width = scrollPercent + '%';
  });

  // Toggle mobile nav with animation
  navToggle.addEventListener('click', function () {
    navMenu.classList.toggle('open');
    // toggle aria-expanded
    const expanded = navMenu.classList.contains('open');
    navToggle.setAttribute('aria-expanded', expanded);
  });

  // Close mobile menu on link click + smooth scroll handled by CSS
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu.classList.contains('open')) {
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // Highlight active nav item on scroll
  const sections = document.querySelectorAll('main section[id]');
  const navItems = document.querySelectorAll('.nav a');
  const navbar = document.querySelector('.navbar');

  function onScroll() {
    const scrollPos = window.scrollY + (window.innerHeight * 0.2);
    sections.forEach(sec => {
      if (sec.offsetTop <= scrollPos && (sec.offsetTop + sec.offsetHeight) > scrollPos) {
        const id = sec.getAttribute('id');
        navItems.forEach(a => a.classList.toggle('active', a.getAttribute('href') === ('#' + id)));
      }
    });

    // Add scrolled class to navbar for interactivity
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', onScroll);
  onScroll();

  // Scroll animations for sections
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
      }
    });
  }, observerOptions);

  // Observe all sections and cards
  document.querySelectorAll('section, .card').forEach(el => {
    observer.observe(el);
  });

  // Interactive cards - add click effect
  document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', function() {
      this.classList.add('card-clicked');
      setTimeout(() => {
        this.classList.remove('card-clicked');
      }, 300);
    });
  });

  // Back to top button
  const backToTopBtn = document.createElement('button');
  backToTopBtn.innerHTML = '↑';
  backToTopBtn.className = 'back-to-top';
  backToTopBtn.setAttribute('aria-label', 'Kembali ke atas');
  document.body.appendChild(backToTopBtn);

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  // Show/hide back to top button
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });

  // Smooth scroll for all anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // Product hover effects
  document.querySelectorAll('.product').forEach(product => {
    product.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-5px)';
    });
    product.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0)';
    });
  });

  // Typing effect for hero title (optional enhancement)
  const heroTitle = document.querySelector('.hero h1');
  if (heroTitle) {
    const text = heroTitle.textContent;
    heroTitle.textContent = '';
    let i = 0;
    const typeWriter = () => {
      if (i < text.length) {
        heroTitle.textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, 100);
      }
    };
    // Start typing effect after a delay
    setTimeout(typeWriter, 1000);
  }

  // Parallax effect for hero background (subtle)
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
      hero.style.backgroundPositionY = -(scrolled * 0.5) + 'px';
    }
  });
});

document.addEventListener("DOMContentLoaded", () => {
    const bg = document.querySelector(".balloon-bg");

    function createBalloon() {
        // Spawn 1-2 balloons per interval for subtle effect
        const numBalloons = Math.floor(Math.random() * 2) + 1; // 1 to 2
        for (let i = 0; i < numBalloons; i++) {
            const b = document.createElement("div");
            b.classList.add("balloon");

            // posisi horizontal acak
            const left = Math.random() * 90;
            b.style.left = left + "vw";

            // ukuran acak (lebih bervariasi)
            const size = 40 + Math.random() * 60; // 40-100px
            b.style.width = size + "px";
            b.style.height = size * 1.25 + "px";

            // durasi animasi acak (lebih natural, lebih cepat untuk lebih hidup)
            const duration = 4 + Math.random() * 4; // 4-8s
            b.style.animationDuration = duration + "s";

            // warna acak untuk lebih hidup
            const colors = ['#ff9ec4', '#8edbff', '#ffe8a3', '#ffb3c6', '#ff6b9d', '#4ecdc4'];
            const randomColor = colors[Math.floor(Math.random() * colors.length)];
            b.style.background = `radial-gradient(circle at 50% 30%, #fff, ${randomColor})`;

            bg.appendChild(b);

            // hapus setelah animasi selesai
            setTimeout(() => b.remove(), duration * 1000);
        }
    }

    // spawn lebih sering untuk lebih banyak balon
    setInterval(createBalloon, 1800);
});
