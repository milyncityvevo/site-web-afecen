/* AFECEN Contact & Consultation Form Handler */

document.addEventListener('DOMContentLoaded', () => {
  initContactForm();
});

function getCurrentLang() {
  return localStorage.getItem('afecen-lang') === 'en' ? 'en' : 'fr';
}

function initContactForm() {
  const form = document.querySelector('.contact-form');
  if (!form) return;

  let msgBox = form.querySelector('.form-message');
  if (!msgBox) {
    msgBox = document.createElement('div');
    msgBox.className = 'form-message';
    form.insertBefore(msgBox, form.firstChild);
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const lang = getCurrentLang();

    // Hide previous messages
    msgBox.style.display = 'none';
    msgBox.className = 'form-message';
    msgBox.textContent = '';

    // Support both home page (#nom, #sujet) and contact subpage (#name, #office)
    const nameInput = form.querySelector('#nom') || form.querySelector('#name');
    const emailInput = form.querySelector('#email');
    const topicInput = form.querySelector('#sujet') || form.querySelector('#office');
    const messageInput = form.querySelector('#message');

    const name = nameInput ? nameInput.value.trim() : '';
    const email = emailInput ? emailInput.value.trim() : '';
    const topicValue = topicInput ? topicInput.value : '';
    const topicLabel =
      topicInput && topicInput.selectedOptions && topicInput.selectedOptions[0]
        ? topicInput.selectedOptions[0].textContent.trim()
        : topicValue;
    const message = messageInput ? messageInput.value.trim() : '';

    // Front-end validations
    if (!name || name.length < 2) {
      showFeedback(
        lang === 'en'
          ? 'Please enter a valid name (at least 2 characters).'
          : 'Veuillez saisir un nom valide (au moins 2 caractères).',
        'error'
      );
      if (nameInput) nameInput.focus();
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      showFeedback(
        lang === 'en'
          ? 'Please enter a valid work email address.'
          : 'Veuillez saisir une adresse e-mail professionnelle valide.',
        'error'
      );
      if (emailInput) emailInput.focus();
      return;
    }

    if (!topicValue) {
      showFeedback(
        lang === 'en'
          ? 'Please select a topic or office for your request.'
          : 'Veuillez sélectionner le sujet ou le bureau de votre demande.',
        'error'
      );
      if (topicInput) topicInput.focus();
      return;
    }

    if (!message || message.length < 10) {
      showFeedback(
        lang === 'en'
          ? 'Your message must contain at least 10 characters.'
          : 'Votre message doit contenir au moins 10 caractères.',
        'error'
      );
      if (messageInput) messageInput.focus();
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalChildren = Array.from(submitBtn.childNodes).map(n => n.cloneNode(true));

    submitBtn.disabled = true;
    submitBtn.textContent = lang === 'en' ? 'Sending request...' : 'Envoi en cours...';

    const subjectText = `[AFECEN] ${topicLabel} - ${name}`;
    const bodyText =
      lang === 'en'
        ? `Consultation Request\n\nFull Name: ${name}\nWork Email: ${email}\nSubject / Office: ${topicLabel}\n\nDetails:\n${message}`
        : `Demande de consultation\n\nNom complet : ${name}\nEmail professionnel : ${email}\nObjet / Bureau : ${topicLabel}\n\nDétails du besoin :\n${message}`;

    const mailtoHref =
      `mailto:contact@afecen.com?subject=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`;

    try {
      const response = await fetch('/api/consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          subject: topicLabel,
          message,
          sourcePage: window.location.pathname,
        }),
      });

      const data = await response.json().catch(() => ({ ok: false }));

      if (response.ok && data && data.ok) {
        if (data.delivered) {
          showFeedback(
            lang === 'en'
              ? 'Thank you! Your consultation request has been sent to contact@afecen.com. Our team will respond within 24 business hours.'
              : 'Merci ! Votre demande de consultation a bien été envoyée à contact@afecen.com. Notre équipe vous contactera sous 24h ouvrées.',
            'success'
          );
        } else {
          // Trigger standard mail client notification to contact@afecen.com
          triggerMailto(mailtoHref);
          showFeedbackWithMailLink(
            lang === 'en'
              ? 'Your consultation request is ready to be emailed to contact@afecen.com. If your mail app did not open automatically, click below:'
              : 'Votre demande de consultation a été préparée pour contact@afecen.com. Si votre messagerie ne s\'est pas ouverte automatiquement, cliquez ci-dessous :',
            lang === 'en' ? 'Send to contact@afecen.com' : 'Envoyer à contact@afecen.com',
            mailtoHref
          );
        }
        form.reset();
      } else {
        throw new Error('SERVER_VALIDATION_ERROR');
      }
    } catch {
      // Offline / static preview fallback: notify directly via mailto
      triggerMailto(mailtoHref);
      showFeedbackWithMailLink(
        lang === 'en'
          ? 'Your request has been prepared for contact@afecen.com. Click below to confirm sending via your email client:'
          : 'Votre demande a été préparée pour contact@afecen.com. Cliquez ci-dessous pour finaliser l\'envoi par courriel :',
        lang === 'en' ? 'Send to contact@afecen.com' : 'Envoyer à contact@afecen.com',
        mailtoHref
      );
      form.reset();
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = '';
      originalChildren.forEach(node => submitBtn.appendChild(node));
    }
  });

  function triggerMailto(href) {
    const link = document.createElement('a');
    link.href = href;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  function showFeedback(text, type) {
    msgBox.textContent = text;
    msgBox.classList.add(type);
    msgBox.style.display = 'block';
    msgBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function showFeedbackWithMailLink(text, linkLabel, href) {
    msgBox.textContent = '';
    const p = document.createElement('p');
    p.textContent = text;
    p.style.marginBottom = '8px';

    const a = document.createElement('a');
    a.href = href;
    a.textContent = linkLabel;
    a.style.display = 'inline-block';
    a.style.fontWeight = '700';
    a.style.textDecoration = 'underline';
    a.style.color = '#1e7e34';

    msgBox.appendChild(p);
    msgBox.appendChild(a);
    msgBox.classList.add('success');
    msgBox.style.display = 'block';
    msgBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}
