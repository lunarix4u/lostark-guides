const toc = document.getElementById('toc');
if (toc) {
  const list = toc.querySelector('ul');
  document.querySelectorAll('article h2, article h3').forEach((h, i) => {
    if (!h.id) h.id = 'part-' + i;
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = '#' + h.id;
    a.textContent = h.textContent;
    if (h.tagName === 'H3') li.className = 'sub';
    li.append(a);
    list.append(li);
  });
  if (innerWidth <= 860) toc.open = false;
}

// свечение под курсором (только для мыши)
if (matchMedia('(pointer: fine)').matches) {
  const glow = document.createElement('div');
  glow.className = 'glow';
  document.body.append(glow);
  addEventListener('pointermove', e => {
    glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    glow.style.opacity = 1;
  });
  document.documentElement.addEventListener('pointerleave', () => glow.style.opacity = 0);
}

// закрывать выпадающее меню по клику мимо него
addEventListener('click', e => {
  document.querySelectorAll('.drop[open]').forEach(d => { if (!d.contains(e.target)) d.open = false; });
});
