/* AFECEN Navigation JS */

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
});

function initNavigation() {
  const header = document.querySelector('.header');
  const burger = document.querySelector('.burger');
  const nav = document.querySelector('.nav');
  const navLinks = document.querySelectorAll('.nav-link');

  // Sticky Header Scroll Effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Toggle Mobile Menu
  if (burger && nav) {
    burger.addEventListener('click', () => {
      burger.classList.toggle('open');
      nav.classList.toggle('open');
      // Prevent body scroll when menu is open
      document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
    });

    // Close menu when clicking a link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        burger.classList.remove('open');
        nav.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // Active link marking based on current URL
  markActiveLink();
}

function markActiveLink() {
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll('.nav-link');

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    
    // Check if href matches current path (handling roots and subpages)
    if (currentPath === '/' || currentPath.endsWith('index.html')) {
      if (href === 'index.html' || href === '/' || href === './index.html') {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    } else if (href && href !== 'index.html' && href !== '/' && href !== './index.html') {
      // If path contains the directory name of the link
      const folderName = href.split('/')[0];
      if (currentPath.includes(folderName)) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    }
  });
}
