const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

if (!motionPreference.matches && 'IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;

      entry.target.classList.add('revealed');
      observer.unobserve(entry.target);
    }
  });

  for (const element of document.querySelectorAll('[data-reveal]')) {
    revealObserver.observe(element);
  }
}
