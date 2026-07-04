/* AFECEN Slider JS */

document.addEventListener('DOMContentLoaded', () => {
  initTestimonialsSlider();
});

function initTestimonialsSlider() {
  const container = document.querySelector('.testimonials-slider-container');
  if (!container) return;

  const track = container.querySelector('.testimonials-track');
  const slides = container.querySelectorAll('.testimonial-slide');
  const dotsContainer = container.querySelector('.slider-dots');
  
  if (slides.length === 0) return;

  let currentIndex = 0;
  let autoplayTimer = null;
  const autoplayInterval = 5000; // 5 seconds per slide

  // Touch Navigation variables
  let touchStartX = 0;
  let touchEndX = 0;

  // Generate Navigation Dots dynamically if empty
  if (dotsContainer && dotsContainer.children.length === 0) {
    slides.forEach((_, idx) => {
      const dot = document.createElement('div');
      dot.classList.add('slider-dot');
      if (idx === 0) dot.classList.add('active');
      dot.setAttribute('data-index', idx);
      dotsContainer.appendChild(dot);
    });
  }

  const dots = container.querySelectorAll('.slider-dot');

  // Go to a specific slide index
  function goToSlide(index) {
    if (index < 0) {
      index = slides.length - 1;
    } else if (index >= slides.length) {
      index = 0;
    }

    currentIndex = index;
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    
    // Update dots status
    dots.forEach((dot, idx) => {
      if (idx === currentIndex) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  }

  // Next slide helper
  function nextSlide() {
    goToSlide(currentIndex + 1);
  }

  // Prev slide helper
  function prevSlide() {
    goToSlide(currentIndex - 1);
  }

  // Autoplay control
  function startAutoplay() {
    stopAutoplay();
    autoplayTimer = setInterval(nextSlide, autoplayInterval);
  }

  function stopAutoplay() {
    if (autoplayTimer) {
      clearInterval(autoplayTimer);
    }
  }

  // Dot click events
  dots.forEach(dot => {
    dot.addEventListener('click', (e) => {
      const index = parseInt(e.target.getAttribute('data-index'), 10);
      goToSlide(index);
      startAutoplay(); // Reset timer on interaction
    });
  });

  // Pause autoplay on mouse enter, resume on leave
  container.addEventListener('mouseenter', stopAutoplay);
  container.addEventListener('mouseleave', startAutoplay);

  // Tactile Navigation (Swipe support)
  container.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
    stopAutoplay();
  }, { passive: true });

  container.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipeGesture();
    startAutoplay();
  }, { passive: true });

  function handleSwipeGesture() {
    const swipeThreshold = 50; // Minimum distance in pixels
    const deltaX = touchEndX - touchStartX;
    
    if (Math.abs(deltaX) > swipeThreshold) {
      if (deltaX < 0) {
        // Swiped Left -> Next Slide
        nextSlide();
      } else {
        // Swiped Right -> Prev Slide
        prevSlide();
      }
    }
  }

  // Initialize
  goToSlide(0);
  startAutoplay();
}
