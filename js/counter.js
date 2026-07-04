/* AFECEN Counter JS */

document.addEventListener('DOMContentLoaded', () => {
  initCounters();
});

function initCounters() {
  const statNumbers = document.querySelectorAll('.stat-number');
  if (statNumbers.length === 0) return;

  const duration = 2000; // Total duration of the counting animation in ms

  const countUp = (el) => {
    // Get target number from data-target attribute, or fallback to the text inside
    const targetValue = parseInt(el.getAttribute('data-target'), 10) || parseInt(el.textContent, 10);
    if (isNaN(targetValue)) return;
    
    let startTime = null;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      // Calculate current value using ease-out cubic
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      const currentValue = Math.floor(easedProgress * targetValue);
      
      // Format number if it is in thousands or has custom suffixes (like '+')
      const suffix = el.getAttribute('data-suffix') || '';
      el.textContent = currentValue.toLocaleString() + suffix;

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        el.textContent = targetValue.toLocaleString() + suffix;
      }
    };

    requestAnimationFrame(animate);
  };

  if ('IntersectionObserver' in window) {
    const observerOptions = {
      root: null,
      threshold: 0.5 // Trigger when at least 50% of the element is visible
    };

    const counterObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          countUp(entry.target);
          observer.unobserve(entry.target); // Animate only once
        }
      });
    }, observerOptions);

    statNumbers.forEach(number => {
      // Set initial state to 0 before animation triggers
      const suffix = number.getAttribute('data-suffix') || '';
      number.textContent = '0' + suffix;
      counterObserver.observe(number);
    });
  } else {
    // Fallback if IntersectionObserver is not supported
    statNumbers.forEach(el => {
      const target = el.getAttribute('data-target') || el.textContent;
      const suffix = el.getAttribute('data-suffix') || '';
      el.textContent = target + suffix;
    });
  }
}
