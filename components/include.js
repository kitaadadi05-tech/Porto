(function () {
  const targets = document.querySelectorAll('[data-include]');

  if (!targets.length) {
    document.dispatchEvent(new CustomEvent('partials:loaded'));
    return;
  }

  Promise.all(
    Array.from(targets).map(async (node) => {
      const file = node.getAttribute('data-include');
      if (!file) return;
      const response = await fetch(file, { cache: 'no-store' });
      if (!response.ok) throw new Error(`Failed to load ${file}: ${response.status}`);
      node.innerHTML = await response.text();
    })
  )
    .then(() => document.dispatchEvent(new CustomEvent('partials:loaded')))
    .catch((error) => {
      console.error(error);
      document.dispatchEvent(new CustomEvent('partials:loaded'));
    });
})();
