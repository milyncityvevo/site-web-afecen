/* AFECEN Gallery/Lightbox JS */

document.addEventListener('DOMContentLoaded', () => {
  initGalleryLightbox();
});

function initGalleryLightbox() {
  const images = document.querySelectorAll('.project-img-wrap img');
  if (images.length === 0) return;

  // Create Lightbox Container and Elements dynamically
  const lightbox = document.createElement('div');
  lightbox.id = 'gallery-lightbox';
  lightbox.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(5, 22, 43, 0.95);
    z-index: 2000;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    opacity: 0;
    visibility: hidden;
    transition: opacity 0.4s ease, visibility 0.4s ease;
  `;

  const closeBtn = document.createElement('button');
  closeBtn.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <line x1="18" y1="6" x2="6" y2="18"></line>
      <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
  `;
  closeBtn.style.cssText = `
    position: absolute;
    top: 30px;
    right: 30px;
    background: none;
    border: none;
    color: #FFFFFF;
    cursor: pointer;
    padding: 10px;
    transition: color 0.2s;
  `;
  closeBtn.addEventListener('mouseenter', () => closeBtn.style.color = '#D4AF37');
  closeBtn.addEventListener('mouseleave', () => closeBtn.style.color = '#FFFFFF');

  const lightboxImg = document.createElement('img');
  lightboxImg.style.cssText = `
    max-width: 85%;
    max-height: 75%;
    border-radius: 4px;
    box-shadow: 0 10px 40px rgba(0,0,0,0.5);
    transform: scale(0.9);
    transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  `;

  const caption = document.createElement('div');
  caption.style.cssText = `
    color: #FFFFFF;
    margin-top: 20px;
    font-family: 'Poppins', sans-serif;
    font-size: 1.1rem;
    font-weight: 500;
    text-align: center;
  `;

  lightbox.appendChild(closeBtn);
  lightbox.appendChild(lightboxImg);
  lightbox.appendChild(caption);
  document.body.appendChild(lightbox);

  // Open Lightbox
  images.forEach(img => {
    img.style.cursor = 'zoom-in';
    img.addEventListener('click', (e) => {
      e.preventDefault();
      
      const src = img.getAttribute('src');
      const alt = img.getAttribute('alt') || 'Projet AFECEN';
      
      lightboxImg.setAttribute('src', src);
      caption.textContent = alt;
      
      lightbox.style.visibility = 'visible';
      lightbox.style.opacity = '1';
      lightboxImg.style.transform = 'scale(1)';
      document.body.style.overflow = 'hidden'; // Stop background scroll
    });
  });

  // Close Lightbox function
  const closeLightbox = () => {
    lightbox.style.opacity = '0';
    lightboxImg.style.transform = 'scale(0.9)';
    setTimeout(() => {
      lightbox.style.visibility = 'hidden';
      document.body.style.overflow = '';
    }, 400);
  };

  closeBtn.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // Support ESC keyboard key to close
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.style.opacity === '1') {
      closeLightbox();
    }
  });
}
