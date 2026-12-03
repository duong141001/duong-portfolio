(() => {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const timeline = document.querySelector('.timeline');
  const animations = new Set();
  let observer;
  let frame = 0;

  function animate(element, frames, options) {
    const animation = element.animate(frames, options);
    animations.add(animation);
    animation.onfinish = () => {
      animations.delete(animation);
      animation.cancel();
    };
  }

  function updateTimeline() {
    frame = 0;
    if (!timeline) return;
    const rect = timeline.getBoundingClientRect();
    const progress = Math.max(0, Math.min(1, (innerHeight * .8 - rect.top) / rect.height));
    timeline.style.setProperty('--timeline-progress', progress);
  }

  function requestProgress() {
    if (!frame) frame = requestAnimationFrame(updateTimeline);
  }

  function stop() {
    observer?.disconnect();
    animations.forEach(animation => animation.cancel());
    animations.clear();
    cancelAnimationFrame(frame);
    frame = 0;
    window.removeEventListener('scroll', requestProgress);
    window.removeEventListener('resize', requestProgress);
    timeline?.style.removeProperty('--timeline-progress');
  }

  function start() {
    stop();
    if (motion.matches || !Element.prototype.animate || !window.IntersectionObserver) return;

    observer = new IntersectionObserver(entries => {
      entries.filter(entry => entry.isIntersecting).forEach((entry, i) => {
        observer.unobserve(entry.target);
        animate(entry.target, [
          { opacity: 0, transform: 'translateY(32px)' },
          { opacity: 1, transform: 'translateY(0)' }
        ], { duration: 700, delay: i * 110, fill: 'backwards', easing: 'cubic-bezier(.2,.65,.3,1)' });
      });
    }, { threshold: .08 });

    document.querySelectorAll('.skill, .tools, .credentials, .project, .job, .contact-grid')
      .forEach(element => observer.observe(element));

    if (!location.hash || location.hash === '#dau-trang' || location.hash === '#noi-dung') {
      const orbit = document.querySelector('.hm-orbit');
      if (orbit) animate(orbit, [{ opacity: .25 }, { opacity: 1 }], { duration: 1100, easing: 'ease-out' });
    }

    window.addEventListener('scroll', requestProgress, { passive: true });
    window.addEventListener('resize', requestProgress);
    requestProgress();
  }

  motion.addEventListener('change', start);
  start();
})();
