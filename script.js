
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menu?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', open);
});
document.querySelectorAll('.nav a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

const filters = document.querySelectorAll('.filter');
const projects = document.querySelectorAll('.project');
filters.forEach(button => {
  button.addEventListener('click', () => {
    filters.forEach(b => b.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;
    projects.forEach(project => {
      project.classList.toggle('hidden', filter !== 'todos' && project.dataset.category !== filter);
    });
  });
});

document.getElementById('contactForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(e.currentTarget);
  const subject = encodeURIComponent(data.get('assunto') || 'Novo projeto — Pingo Studio');
  const body = encodeURIComponent(
    `Olá, Pingo Studio!%0A%0ANome: ${data.get('nome')}%0AE-mail: ${data.get('email')}%0A%0A${data.get('mensagem')}`
  );
  window.location.href = `mailto:hello@pingostudio.com?subject=${subject}&body=${body}`;
});
