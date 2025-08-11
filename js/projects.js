// main.js - Shared functionality
document.addEventListener('DOMContentLoaded', function() {
  // Set current year in footer
  document.getElementById('year').textContent = new Date().getFullYear();

  // Mobile menu toggle
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
  });

  // Close mobile menu when clicking on a link
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('active');
    });
  });
});

// projects.js - Projects page specific functionality
document.addEventListener('DOMContentLoaded', function() {
  // Project Filtering
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectItems = document.querySelectorAll('.project-item');
  
  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Remove active class from all buttons
      filterButtons.forEach(btn => btn.classList.remove('active'));
      // Add active class to clicked button
      button.classList.add('active');
      
      const filterValue = button.getAttribute('data-filter');
      
      projectItems.forEach(item => {
        if (filterValue === 'all' || item.classList.contains(filterValue)) {
          item.style.display = 'block';
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
          }, 50);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'translateY(20px)';
          setTimeout(() => {
            item.style.display = 'none';
          }, 300);
        }
      });
    });
  });

  // Project Details Toggle
  const projectItemsContainers = document.querySelectorAll('.project-item');
  const projectDetailsButtons = document.querySelectorAll('.project-links .link-btn:nth-child(2)');
  
  projectDetailsButtons.forEach((button, index) => {
    button.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      projectItemsContainers[index].classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  // Close project details when clicking close button
  document.querySelectorAll('.project-details .btn').forEach(button => {
    button.addEventListener('click', (e) => {
      if (e.target.classList.contains('btn-primary')) return;
      e.preventDefault();
      const projectItem = e.target.closest('.project-item');
      projectItem.classList.remove('active');
      document.body.style.overflow = '';
    });
  });

  // Close project details when clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.project-details') && !e.target.closest('.project-links .link-btn:nth-child(2)')) {
      projectItemsContainers.forEach(container => {
        container.classList.remove('active');
        document.body.style.overflow = '';
      });
    }
  });

  // Testimonial Slider
  const testimonialSlides = document.querySelectorAll('.testimonial-slide');
  const sliderDots = document.querySelectorAll('.slider-dot');
  const prevBtn = document.querySelector('.slider-prev');
  const nextBtn = document.querySelector('.slider-next');
  let currentSlide = 0;
  let slideInterval;

  function showSlide(index) {
    // Wrap around if at beginning or end
    if (index >= testimonialSlides.length) {
      index = 0;
    } else if (index < 0) {
      index = testimonialSlides.length - 1;
    }
    
    // Hide all slides
    testimonialSlides.forEach(slide => slide.classList.remove('active'));
    sliderDots.forEach(dot => dot.classList.remove('active'));
    
    // Show current slide
    currentSlide = index;
    testimonialSlides[currentSlide].classList.add('active');
    sliderDots[currentSlide].classList.add('active');
  }

  function nextSlide() {
    showSlide(currentSlide + 1);
  }

  function prevSlide() {
    showSlide(currentSlide - 1);
  }

  // Dot navigation
  sliderDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      resetInterval();
      showSlide(index);
    });
  });

  // Button navigation
  prevBtn.addEventListener('click', () => {
    resetInterval();
    prevSlide();
  });

  nextBtn.addEventListener('click', () => {
    resetInterval();
    nextSlide();
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      resetInterval();
      prevSlide();
    } else if (e.key === 'ArrowRight') {
      resetInterval();
      nextSlide();
    }
  });

  // Auto-rotation
  function startInterval() {
    slideInterval = setInterval(nextSlide, 5000);
  }

  function resetInterval() {
    clearInterval(slideInterval);
    startInterval();
  }

  // Pause on hover
  const sliderContainer = document.querySelector('.testimonials-slider');
  sliderContainer.addEventListener('mouseenter', () => {
    clearInterval(slideInterval);
  });

  sliderContainer.addEventListener('mouseleave', startInterval);

  // Initialize
  showSlide(0);
  startInterval();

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