import { createIcons, icons } from 'lucide';

// Inicializar ícones
createIcons({ icons });

// Mobile Menu Toggle
const mobileBtn = document.querySelector('.mobile-menu-btn');
const mobileNav = document.querySelector('.mobile-nav');
const mobileLinks = document.querySelectorAll('.mobile-nav a');

if (mobileBtn && mobileNav) {
  mobileBtn.addEventListener('click', () => {
    mobileNav.classList.toggle('active');
    const icon = mobileNav.classList.contains('active') ? 'X' : 'Menu';
    // Re-render icon if needed, but simple toggle is often enough. 
    // Since we use lucide, we might need to swap the icon manually or just use CSS.
    // For simplicity, we keep the menu icon static or swap innerHTML if we want to be fancy.
  });

  // Fechar menu ao clicar em um link
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('active');
    });
  });
}

// Smooth Scroll para links internos (polyfill simples caso CSS scroll-behavior não suporte)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Header Shadow on Scroll
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.style.boxShadow = '0 4px 6px -1px rgb(0 0 0 / 0.1)';
    header.style.padding = '0.5rem 0';
  } else {
    header.style.boxShadow = 'none';
    header.style.padding = '1rem 0';
  }
});
