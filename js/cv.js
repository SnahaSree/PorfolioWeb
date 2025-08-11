document.addEventListener('DOMContentLoaded', function() {
  // Animation on scroll
  const animateOnScroll = () => {
    const elements = document.querySelectorAll('.slide-up');
    
    elements.forEach(element => {
      const elementPosition = element.getBoundingClientRect().top;
      const screenPosition = window.innerHeight / 1.2;
      
      if (elementPosition < screenPosition) {
        element.style.opacity = '1';
        element.style.transform = 'translateY(0)';
      }
    });
  };

  // Set initial state for animated elements
  document.querySelectorAll('.slide-up').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  });

  // Trigger animations when page loads
  setTimeout(animateOnScroll, 300);

  // And on scroll
  window.addEventListener('scroll', animateOnScroll);
});