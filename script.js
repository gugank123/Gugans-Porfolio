// Navigation scroll effect
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 100) {
    navbar.style.background = 'rgba(13, 13, 23, 0.95)';
  } else {
    navbar.style.background = 'rgba(13, 13, 23, 0.8)';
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
  threshold: 0.1,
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
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

// Smooth reveal for nav links
document.querySelectorAll('.nav-links a').forEach((link, index) => {
  link.style.transitionDelay = `${index * 0.1}s`;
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
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    setTimeout(() => {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, index * 100);
  });
});