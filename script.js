const menu = document.querySelector('.menu');
const nav = document.querySelector('.topbar nav');
menu.addEventListener('click', () => nav.classList.toggle('open'));
document.querySelectorAll('.topbar nav a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
document.getElementById('year').textContent = new Date().getFullYear();
// Smooth circular magnifying cursor: desktop only.
(() => {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const lens = document.createElement('div');
  lens.className = 'cursor-lens';
  lens.setAttribute('aria-hidden', 'true');
  const magnifiedPage = document.createElement('div');
  magnifiedPage.className = 'cursor-lens-page';
  const makeSnapshot = () => {
    const pageCopy = document.body.cloneNode(true);
    pageCopy.querySelectorAll('script, .cursor-lens').forEach(node => node.remove());
    pageCopy.removeAttribute('id');
    const bodyStyle = getComputedStyle(document.body);
    magnifiedPage.style.background = bodyStyle.backgroundColor;
    magnifiedPage.style.color = bodyStyle.color;
    magnifiedPage.style.fontFamily = bodyStyle.fontFamily;
    magnifiedPage.replaceChildren(pageCopy);
  };
  makeSnapshot();
  lens.appendChild(magnifiedPage);
  document.body.appendChild(lens);

  const zoom = 1.42;
  let targetX = -300, targetY = -300;
  let currentX = targetX, currentY = targetY;
  let raf = 0;
  const render = () => {
    const dx = targetX - currentX;
    const dy = targetY - currentY;
    currentX += dx * 0.28;
    currentY += dy * 0.28;
    const size = lens.classList.contains('is-active') ? 87 : 71;
    const radius = size / 2;
    lens.style.transform = `translate3d(${currentX - radius}px,${currentY - radius}px,0)`;
    magnifiedPage.style.left = `${radius - currentX * zoom}px`;
    magnifiedPage.style.top = `${radius - (currentY + window.scrollY) * zoom}px`;
    magnifiedPage.style.transform = `scale(${zoom})`;
    if (Math.abs(dx) > 0.15 || Math.abs(dy) > 0.15) raf = requestAnimationFrame(render);
    else raf = 0;
  };
  const requestRender = () => { if (!raf) raf = requestAnimationFrame(render); };

  document.addEventListener('mousemove', event => {
    targetX = event.clientX;
    targetY = event.clientY;
    lens.classList.add('is-visible');
    requestRender();
  }, { passive: true });
  document.addEventListener('mouseover', event => {
    if (event.target.closest('a, button, .project, .cap-grid article')) lens.classList.add('is-active');
    else lens.classList.remove('is-active');
    requestRender();
  });
  window.addEventListener('scroll', requestRender, { passive: true });
  document.addEventListener('mouseleave', () => lens.classList.remove('is-visible'));
  window.addEventListener('resize', () => { makeSnapshot(); requestRender(); });
})();
