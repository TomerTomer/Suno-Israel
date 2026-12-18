(() => {
  const linkPath = new URL('./voices/', location.href).pathname;
  const add = () => {
    const hero = document.querySelector('.article-hero-copy');
    if (!hero || hero.querySelector('.voices-sticker')) return;
    const link = document.createElement('a');
    link.href = linkPath;
    link.className = 'voices-sticker';
    link.append('לעוד סיפורים');
    const arrow = document.createElement('span');
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '↖';
    link.append(arrow);
    hero.append(link);
  };
  add();
  new MutationObserver(add).observe(document.body, {childList:true,subtree:true});
})();
