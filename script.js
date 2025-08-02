// Menu mobile toggle
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('show');
});

// Scroll suave e ativar link ativo
const links = document.querySelectorAll('.nav-link');

links.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    target.scrollIntoView({ behavior: 'smooth' });

    // Atualizar classe ativa
    links.forEach(l => l.classList.remove('active'));
    link.classList.add('active');

    // Fechar menu no mobile
    if (navLinks.classList.contains('show')) {
      navLinks.classList.remove('show');
    }
  });
});
