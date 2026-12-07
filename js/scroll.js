/* AFECEN Scroll, FAQ Accordion and Back To Top JS */

document.addEventListener('DOMContentLoaded', () => {
  initBackToTop();
  initSmoothScroll();
  initFaqAccordion();
});

// Back To Top Button Behavior
function initBackToTop() {
  const backToTopBtn = document.querySelector('.back-to-top');
  if (!backToTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      backToTopBtn.classList.add('show');
    } else {
      backToTopBtn.classList.remove('show');
    }
  });

  backToTopBtn.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// Smooth scrolling for anchor links
function initSmoothScroll() {
  const anchors = document.querySelectorAll('a[href^="#"]');

  anchors.forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();

        const headerEl = document.querySelector('.header');
        const headerHeight = headerEl ? headerEl.offsetHeight : 0;
        const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - headerHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

// FAQ Accordion: clicking a question shows its answer; closing it keeps all other questions clearly visible & clickable
function initFaqAccordion() {
  const faqItems = Array.from(document.querySelectorAll('.faq-item'));
  if (faqItems.length === 0) return;

  function setItemState(item, open) {
    const trigger = item.querySelector('.faq-trigger');
    const content = item.querySelector('.faq-content');
    if (!trigger || !content) return;

    if (open) {
      item.classList.add('active');
      trigger.setAttribute('aria-expanded', 'true');
      content.style.maxHeight = (content.scrollHeight + 32) + 'px';
    } else {
      item.classList.remove('active');
      trigger.setAttribute('aria-expanded', 'false');
      content.style.maxHeight = '0px';
    }
  }

  faqItems.forEach(item => {
    // Ensure FAQ items are never stuck hidden by scroll-reveal classes
    item.style.opacity = '1';
    item.style.transform = 'none';

    const trigger = item.querySelector('.faq-trigger');
    const content = item.querySelector('.faq-content');
    if (!trigger || !content) return;

    // Initialize state cleanly
    if (item.classList.contains('active')) {
      setItemState(item, true);
    } else {
      setItemState(item, false);
    }

    trigger.addEventListener('click', () => {
      const wasActive = item.classList.contains('active');

      // Close all other items
      faqItems.forEach(otherItem => {
        if (otherItem !== item) {
          setItemState(otherItem, false);
        }
      });

      // Toggle clicked item
      setItemState(item, !wasActive);
    });
  });

  window.recalculateFaqHeights = function() {
    document.querySelectorAll('.faq-item.active .faq-content').forEach(activeContent => {
      activeContent.style.maxHeight = (activeContent.scrollHeight + 32) + 'px';
    });
  };

  window.addEventListener('load', () => {
    if (window.recalculateFaqHeights) window.recalculateFaqHeights();
  });

  window.addEventListener('resize', () => {
    if (window.recalculateFaqHeights) window.recalculateFaqHeights();
  });
}
