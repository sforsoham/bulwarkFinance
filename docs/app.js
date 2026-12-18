(() => {
  const prefersMotion = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;

  // 1. Scroll progress bar fallback for browsers without native animation-timeline: scroll()
  if (prefersMotion && !CSS.supports('animation-timeline', 'scroll()')) {
    const progressEl = document.getElementById('scroll-progress');
    if (progressEl) {
      const updateProgress = () => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
        progressEl.style.transform = `scaleX(${ratio})`;
      };
      window.addEventListener('scroll', updateProgress, { passive: true });
      updateProgress();
    }
  }

  // 2. Scroll reveal fallback for browsers without native animation-timeline: view()
  if (
    prefersMotion &&
    !CSS.supports('(animation-timeline: view()) and (animation-range: entry)')
  ) {
    const blocks = document.querySelectorAll('.reveal-block');
    blocks.forEach((el) => el.classList.add('is-fallback-reveal'));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.14 }
    );

    blocks.forEach((el) => observer.observe(el));
  }

  // 3. Accessible native <dialog> lightbox for Play Store screenshots
  const dialog = document.getElementById('screenshot-lightbox');
  const dialogImg = document.getElementById('lightbox-img');
  const dialogTitle = document.getElementById('lightbox-title');

  if (dialog && dialogImg && dialogTitle) {
    document.querySelectorAll('[data-lightbox-src]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const src = trigger.getAttribute('data-lightbox-src');
        const alt = trigger.getAttribute('data-lightbox-title') || 'App Screenshot';
        if (!src) return;
        dialogImg.src = src;
        dialogImg.alt = alt;
        dialogTitle.textContent = alt;
        dialog.showModal();
      });
    });
  }
})();
