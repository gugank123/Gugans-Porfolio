// Navigation scroll effect
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 100) {
    navbar.style.background = 'rgba(15, 15, 35, 0.95)';
  } else {
    navbar.style.background = 'rgba(15, 15, 35, 0.8)';
  }
});

// Theme toggle
const themeToggle = document.querySelector('.theme-toggle');
const themeSun = document.getElementById('theme-sun');
const themeMoon = document.getElementById('theme-moon');

const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

if (prefersDark) {
  document.body.classList.add('dark-mode');
  themeSun.style.display = 'none';
  themeMoon.style.display = 'block';
} else {
  themeSun.style.display = 'block';
  themeMoon.style.display = 'none';
}

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  
  if (document.body.classList.contains('dark-mode')) {
    themeSun.style.display = 'none';
    themeMoon.style.display = 'block';
    localStorage.setItem('theme', 'dark');
  } else {
    themeSun.style.display = 'block';
    themeMoon.style.display = 'none';
    localStorage.setItem('theme', 'light');
  }
});

// Check for saved theme preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark' && !prefersDark) {
  document.body.classList.add('dark-mode');
  themeSun.style.display = 'none';
  themeMoon.style.display = 'block';
} else if (savedTheme === 'light' && prefersDark) {
  document.body.classList.remove('dark-mode');
  themeSun.style.display = 'block';
  themeMoon.style.display = 'none';
}

// Animate elements on scroll
const observeOptions = {
  threshold: 0.15,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observeOptions);

// Observe all sections with fade-in class
document.querySelectorAll('.about-content, .project-card, .skill-category, .education-card, .contact-info').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1), transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
  observer.observe(el);
});

// Smooth reveal for nav links
document.querySelectorAll('.nav-links a').forEach((link, index) => {
  link.style.transitionDelay = `${index * 0.15}s`;
  link.style.opacity = '0';
  link.style.transform = 'translateY(20px)';
  link.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  
  const observeLink = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  });
  observeLink.observe(link);
});

// Smooth scroll for anchor links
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

// Staggered reveal on load
window.addEventListener('load', () => {
  const elements = document.querySelectorAll('.hero-content h1, .hero-content h2, .hero-content p, .hero-content .btn');
  elements.forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1), transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
    setTimeout(() => {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, index * 120);
  });
});

// Parallax effect for hero
document.addEventListener('mousemove', (e) => {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  const x = e.clientX / window.innerWidth - 0.5;
  const y = e.clientY / window.innerHeight - 0.5;
  const cards = document.querySelectorAll('.project-card, .education-card');
  cards.forEach((card, index) => {
    const speed = (index + 1) * 0.02;
    card.style.transform = `perspective(1000px) rotateY(${ -x * speed }deg) rotateX(${ y * speed }deg)translateY(${ -y * 10 }px)`;
  });
});

// Reset parallax on mouse leave
document.querySelector('.hero').addEventListener('mouseleave', () => {
  const cards = document.querySelectorAll('.project-card, .education-card');
  cards.forEach(card => {
    card.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) translateY(0px)';
  });
});