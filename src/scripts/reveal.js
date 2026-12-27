// Inlined in <head>: it has to be ready before the first frame of the new page.
addEventListener('pagereveal', (e) => {
  if (!e.viewTransition || document.querySelector('.stage')) return;
  const from = window.navigation?.activation?.from?.url;
  const card = from && [...document.querySelectorAll('.card')].find((c) => c.pathname === new URL(from).pathname);
  if (!card) return;
  const photo = card.querySelector('.card-photo');
  photo.style.viewTransitionName = 'product';
  e.viewTransition.finished.finally(() => { photo.style.viewTransitionName = ''; });
});
