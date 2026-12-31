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
