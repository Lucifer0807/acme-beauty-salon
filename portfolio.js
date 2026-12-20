/* Portfolio: mark the slide in view, update the counter and progress bar. */
(() => {
  const slides = [...document.querySelectorAll('[data-slide]')];
  const photos = slides.filter((s) => s.hasAttribute('data-photo'));
  const count = document.querySelector('[data-count]');
  const bar = document.querySelector('[data-progress]');
  const pad = (n) => String(n).padStart(2, '0');
  let last = 0;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      e.target.classList.toggle('is-on', e.isIntersecting);
      if (!e.isIntersecting) return;
      const i = slides.indexOf(e.target);
      bar.style.transform = `scaleX(${i / (slides.length - 1)})`;
      const before = slides.slice(0, i + 1).filter((s) => s.hasAttribute('data-photo')).length;
      if (e.target.hasAttribute('data-photo')) last = before;
      count.textContent = pad(Math.max(1, last || before));
      // warm up the next two photos so swiping never shows a blank frame
      slides.slice(i + 1, i + 3).forEach((s) => s.querySelectorAll('img[loading="lazy"]').forEach((im) => (im.loading = 'eager')));
    });
  }, { threshold: 0.6 });
  slides.forEach((s) => io.observe(s));
  if (!photos.length) count.textContent = '00';
})();
