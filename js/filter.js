/* AFECEN Filter JS */

document.addEventListener('DOMContentLoaded', () => {
  initPortfolioFilters();
});

function initPortfolioFilters() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  if (filterButtons.length === 0 || projectCards.length === 0) return;

  filterButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      // Remove active class from all buttons
      filterButtons.forEach(b => b.classList.remove('active'));
      
      // Add active class to clicked button
      btn.classList.add('active');

      const selectedCategory = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');

        if (selectedCategory === 'all' || cardCategory === selectedCategory) {
          // Show matching cards with transition
          card.style.display = 'block';
          // Force a reflow for transition to take effect
          void card.offsetHeight;
          card.style.opacity = '1';
          card.style.transform = 'translateY(0) scale(1)';
        } else {
          // Hide non-matching cards
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px) scale(0.95)';
          // Wait for transition to finish before display: none
          setTimeout(() => {
            if (card.style.opacity === '0') {
              card.style.display = 'none';
            }
          }, 400); // matches --transition-normal in variables.css
        }
      });
    });
  });
}
