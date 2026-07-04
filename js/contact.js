/* AFECEN Contact Form Validation JS */

document.addEventListener('DOMContentLoaded', () => {
  initContactForm();
});

function initContactForm() {
  const form = document.querySelector('.contact-form');
  if (!form) return;

  const msgBox = form.querySelector('.form-message');
  
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Hide previous messages
    if (msgBox) {
      msgBox.style.display = 'none';
      msgBox.className = 'form-message';
    }

    // Get input values
    const nom = form.querySelector('#nom').value.trim();
    const email = form.querySelector('#email').value.trim();
    const sujet = form.querySelector('#sujet').value;
    const message = form.querySelector('#message').value.trim();

    // Front-end validations
    if (!nom || nom.length < 2) {
      showFeedback('Veuillez saisir un nom valide (au moins 2 caractères).', 'error');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      showFeedback('Veuillez saisir une adresse e-mail professionnelle valide.', 'error');
      return;
    }

    if (!sujet || sujet === "") {
      showFeedback('Veuillez sélectionner le sujet de votre demande.', 'error');
      return;
    }

    if (!message || message.length < 10) {
      showFeedback('Votre message doit contenir au moins 10 caractères.', 'error');
      return;
    }

    // Success simulation
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    // Disable and show loading
    submitBtn.disabled = true;
    submitBtn.innerHTML = `
      <svg class="animate-spin" style="animation: spin 1s linear infinite; margin-right: 8px;" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <circle cx="12" cy="12" r="10"></circle>
        <path d="M12 2a10 10 0 0 0-10 10"></path>
      </svg>
      Envoi en cours...
    `;

    setTimeout(() => {
      // Re-enable button
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
      
      showFeedback('Merci ! Votre message a bien été envoyé. Notre équipe d\'experts vous contactera sous 24h ouvrées.', 'success');
      form.reset();
    }, 1500); // 1.5 seconds loading simulation
  });

  function showFeedback(text, type) {
    if (!msgBox) {
      alert(text);
      return;
    }

    msgBox.textContent = text;
    msgBox.classList.add(type);
    msgBox.style.display = 'block';
    
    // Auto-scroll to message box if out of view
    msgBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}
