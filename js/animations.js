/* AFECEN Animations JS */

document.addEventListener('DOMContentLoaded', () => {
  initScrollAnimations();
  initButtonRipples();
});

// Scroll Reveal using IntersectionObserver
function initScrollAnimations() {
  const revealElements = document.querySelectorAll('.reveal');
  
  if ('IntersectionObserver' in window) {
    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -10% 0px', // Trigger slightly before entering fully
      threshold: 0.15
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          // Once animated, no need to watch it anymore
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    revealElements.forEach(el => {
      revealObserver.observe(el);
    });
  } else {
    // Fallback for older browsers
    revealElements.forEach(el => {
      el.classList.add('active');
    });
  }
}

// Button Ripple Effect
function initButtonRipples() {
  const buttons = document.querySelectorAll('.btn, .ripple-btn');

  buttons.forEach(button => {
    button.addEventListener('click', function(e) {
      // Create ripple element
      const ripple = document.createElement('span');
      ripple.classList.add('ripple');
      
      // Position ripple inside the button
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      ripple.style.width = ripple.style.height = `${size}px`;
      
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
      
      // Append ripple to button
      this.appendChild(ripple);
      
      // Remove ripple after animation
      ripple.addEventListener('animationend', () => {
        ripple.remove();
      });
    });
  });
}
