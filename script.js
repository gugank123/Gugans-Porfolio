// Navigation scroll effect
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 100) {
    navbar.style.background = 'rgba(13, 13, 23, 0.95)';
  } else {
    navbar.style.background = 'rgba(13, 13, 23, 0.8)';
  }
});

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