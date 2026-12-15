const menu = document.getElementById('menu');
const links = document.getElementById('links');
menu.addEventListener('click', () => {
  const opened = links.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(opened));
  menu.textContent = opened ? '✕' : '☰';
});
links.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  links.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
  menu.textContent = '☰';
}));
document.querySelectorAll('[data-filter]').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-filter]').forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;
    document.querySelectorAll('.projects article').forEach(card => {
      card.classList.toggle('hidden', filter !== 'all' && card.dataset.kind !== filter);
    });
  });
});
document.getElementById('copy').addEventListener('click', async () => {
  const email = 'kirirupatrick064@gmail.com';
  const feedback = document.getElementById('feedback');
  try {
    await navigator.clipboard.writeText(email);
    feedback.textContent = 'Email address copied!';
  } catch {
    feedback.textContent = 'Please copy this email: ' + email;
  }
});
document.getElementById('year').textContent = new Date().getFullYear();
