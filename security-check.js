(() => {
  const allowedHosts = ['github.com', 'linkedin.com', 'mailto:'];
  document.querySelectorAll('a[target="_blank"]').forEach((link) => {
    link.setAttribute('rel', 'noopener noreferrer nofollow');
  });

  document.querySelectorAll('a[href^="http"]').forEach((link) => {
    try {
      const url = new URL(link.href);
      if (!allowedHosts.some((host) => url.hostname.endsWith(host.replace('mailto:', '')) || host === 'mailto:')) {
        link.setAttribute('data-safe', 'false');
      }
    } catch (error) {
      console.warn('Invalid external link skipped', error);
    }
  });
})();
