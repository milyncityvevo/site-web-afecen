/* AFECEN Publications Search & Pagination JS */

document.addEventListener('DOMContentLoaded', () => {
  initPublicationsSearch();
});

function initPublicationsSearch() {
  const searchInput = document.querySelector('.search-input');
  const pubFilterButtons = document.querySelectorAll('.pub-filter-btn');
  const pubList = document.querySelector('.publications-list');
  const paginationContainer = document.querySelector('.pagination');
  
  if (!pubList) return;

  const pubRows = Array.from(pubList.querySelectorAll('.pub-row'));
  if (pubRows.length === 0) return;

  const itemsPerPage = 4; // Show 4 publications per page
  let currentPage = 1;
  let currentSearchQuery = '';
  let activeFilter = 'all';

  // Get active items based on current search and filter
  function getFilteredItems() {
    return pubRows.filter(row => {
      const title = row.querySelector('.pub-row-title').textContent.toLowerCase();
      const summary = row.querySelector('.pub-row-summary').textContent.toLowerCase();
      const author = row.querySelector('.pub-author').textContent.toLowerCase();
      const tag = row.querySelector('.pub-tag').textContent.toLowerCase();
      const rowType = row.getAttribute('data-type');

      const matchesSearch = title.includes(currentSearchQuery) || 
                            summary.includes(currentSearchQuery) || 
                            author.includes(currentSearchQuery) ||
                            tag.includes(currentSearchQuery);

      const matchesFilter = activeFilter === 'all' || rowType === activeFilter;

      return matchesSearch && matchesFilter;
    });
  }

  // Display specific page of items
  function displayPage(page, items) {
    const startIndex = (page - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;

    // First hide all rows
    pubRows.forEach(row => {
      row.style.display = 'none';
      row.style.opacity = '0';
    });

    // Show only page items
    const pageItems = items.slice(startIndex, endIndex);
    
    if (pageItems.length === 0) {
      // Show empty message
      let emptyMsg = pubList.querySelector('.empty-search-msg');
      const isEn = localStorage.getItem('afecen-lang') === 'en';
      const frText = 'Aucun document ne correspond à vos critères de recherche.';
      const enText = 'No documents match your search criteria.';
      if (!emptyMsg) {
        emptyMsg = document.createElement('div');
        emptyMsg.className = 'empty-search-msg';
        emptyMsg.setAttribute('data-fr-text', frText);
        emptyMsg.setAttribute('data-en-text', enText);
        emptyMsg.style.cssText = `
          text-align: center;
          padding: 40px;
          color: var(--color-text-muted);
          font-family: var(--font-heading);
          font-size: 1.1rem;
        `;
        emptyMsg.textContent = isEn ? enText : frText;
        pubList.appendChild(emptyMsg);
      } else {
        emptyMsg.textContent = isEn ? enText : frText;
        emptyMsg.style.display = 'block';
      }
    } else {
      const emptyMsg = pubList.querySelector('.empty-search-msg');
      if (emptyMsg) emptyMsg.style.display = 'none';

      pageItems.forEach((row, idx) => {
        row.style.display = 'flex';
        // Fade in effect
        setTimeout(() => {
          row.style.opacity = '1';
        }, idx * 50);
      });
    }

    setupPagination(items.length);
  }

  // Generate pagination buttons
  function setupPagination(totalItems) {
    if (!paginationContainer) return;
    paginationContainer.innerHTML = '';

    const totalPages = Math.ceil(totalItems / itemsPerPage);
    if (totalPages <= 1) return; // No pagination needed for 1 page

    // Previous Button
    const prevBtn = document.createElement('button');
    prevBtn.className = 'page-link';
    prevBtn.innerHTML = '‹';
    prevBtn.disabled = currentPage === 1;
    prevBtn.addEventListener('click', () => {
      if (currentPage > 1) {
        currentPage--;
        displayPage(currentPage, getFilteredItems());
      }
    });
    paginationContainer.appendChild(prevBtn);

    // Number Buttons
    for (let i = 1; i <= totalPages; i++) {
      const pageBtn = document.createElement('button');
      pageBtn.className = `page-link ${i === currentPage ? 'active' : ''}`;
      pageBtn.textContent = i;
      pageBtn.addEventListener('click', () => {
        currentPage = i;
        displayPage(currentPage, getFilteredItems());
      });
      paginationContainer.appendChild(pageBtn);
    }

    // Next Button
    const nextBtn = document.createElement('button');
    nextBtn.className = 'page-link';
    nextBtn.innerHTML = '›';
    nextBtn.disabled = currentPage === totalPages;
    nextBtn.addEventListener('click', () => {
      if (currentPage < totalPages) {
        currentPage++;
        displayPage(currentPage, getFilteredItems());
      }
    });
    paginationContainer.appendChild(nextBtn);
  }

  // Handle Search Input
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      currentSearchQuery = e.target.value.toLowerCase().trim();
      currentPage = 1; // reset to page 1 on new search
      displayPage(currentPage, getFilteredItems());
    });
  }

  // Handle Filter Button clicks
  pubFilterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      pubFilterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      activeFilter = btn.getAttribute('data-filter');
      currentPage = 1; // reset to page 1
      displayPage(currentPage, getFilteredItems());
    });
  });

  // Initial Run
  displayPage(1, pubRows);
  
  // Initialize Publications PDF Download Modal
  initPublicationModal();
}

function initPublicationModal() {
  const modal = document.getElementById('pub-download-modal');
  if (!modal) return;

  const closeBtn = document.getElementById('pub-modal-close');
  const okBtn = document.getElementById('pub-modal-ok');
  const form = document.getElementById('pub-download-form');
  const emailInput = document.getElementById('pub-modal-email');
  const docNameEl = document.getElementById('pub-modal-doc-name');
  const successState = document.getElementById('pub-modal-success');
  const sentEmailEl = document.getElementById('pub-modal-sent-email');

  function openModal(docTitle) {
    if (docNameEl) docNameEl.textContent = docTitle || 'Document AFECEN';
    if (form) {
      form.reset();
      form.style.display = 'flex';
    }
    if (successState) {
      successState.style.display = 'none';
    }
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    // Auto-focus email input after animation
    setTimeout(() => {
      if (emailInput) emailInput.focus();
    }, 150);
  }

  function closeModal() {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // Delegate click for download buttons (works even after search/pagination re-renders)
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.pub-download-btn');
    if (btn) {
      e.preventDefault();
      const docTitle = btn.closest('.pub-row')?.querySelector('.pub-row-title')?.textContent?.trim() ||
                       btn.getAttribute('data-pub-title');
      openModal(docTitle);
    }
  });

  // Close button handlers
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (okBtn) okBtn.addEventListener('click', closeModal);

  // Close on backdrop click
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });

  // Handle Form Submission
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = emailInput ? emailInput.value.trim() : '';
      if (!email || !email.includes('@')) {
        if (emailInput) emailInput.focus();
        return;
      }

      if (sentEmailEl) sentEmailEl.textContent = email;
      form.style.display = 'none';
      if (successState) successState.style.display = 'flex';
      if (okBtn) okBtn.focus();
    });
  }
}
