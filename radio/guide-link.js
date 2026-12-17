(() => {
  const selector = '.fm-feature .radio-inline-link';
  const href = new URL('./submit-a-song/', location.href).pathname;
  function addLink() {
    const archive = document.querySelector(selector);
    if (!archive || archive.parentElement.querySelector('a[href="' + href + '"]')) return;
    const row = document.createElement('p');
    const link = document.createElement('a');
    link.className = 'radio-inline-link';
    link.href = href;
    link.textContent = 'איך שולחים שיר להשמעה בקול נס ציונה? ↗';
    row.append(link);
    archive.before(row);
  }
  addLink();
  // React hydration can replace the initial radio section.
  new MutationObserver(addLink).observe(document.body, { childList: true, subtree: true });
})();
