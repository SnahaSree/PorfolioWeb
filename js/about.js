document.addEventListener('DOMContentLoaded', function() {
  // Set current year in footer
  document.getElementById('year').textContent = new Date().getFullYear();

  // Animate progress bars
  const progressBars = document.querySelectorAll('.progress-fill');
  
  const animateProgressBars = function() {
    progressBars.forEach(bar => {
      const width = bar.getAttribute('data-width');
      bar.style.width = width + '%';
    });
  };

  // Check if progress bars are in view
  const skillsSection = document.querySelector('.skills-section');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateProgressBars();
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  observer.observe(skillsSection);

  // Animate timeline items on scroll
  const timelineItems = document.querySelectorAll('.timeline-item');
  
  const animateTimeline = function() {
    timelineItems.forEach((item, index) => {
      const itemPosition = item.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;
      
      if (itemPosition < windowHeight - 100) {
        item.style.opacity = '1';
        item.style.transform = 'translateY(0)';
      }
    });
  };

  // Set initial state
  timelineItems.forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(50px)';
    item.style.transition = 'all 0.5s ease';
  });

  // Run once on load
  animateTimeline();

  // Run on scroll
  window.addEventListener('scroll', animateTimeline);

  // Hover effect for education cards
  const educationCards = document.querySelectorAll('.education-card');
  
  educationCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      const icon = this.querySelector('.education-icon');
      icon.style.transform = 'rotate(15deg) scale(1.1)';
    });
    
    card.addEventListener('mouseleave', function() {
      const icon = this.querySelector('.education-icon');
      icon.style.transform = 'rotate(0) scale(1)';
    });
  });
});