// ATHLETE landing page motion (Motion 14 vanilla API). Progressive enhancement: the page is complete without this file,
// and nothing moves when the visitor prefers reduced motion. Only transform and opacity are animated.
(function () {
  var M = window.Motion;
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!M || calm) return;
  var root = document.documentElement;
  var ease = [0.16, 1, 0.3, 1];

  // Measure the route before hiding it, so the stroke can draw itself in.
  var trace = document.querySelector('.route .trace');
  if (trace && trace.getTotalLength) trace.style.setProperty('--len', String(Math.ceil(trace.getTotalLength())));
  root.classList.add('js');

  // Safety net: if anything below throws, show the final state after a moment.
  var settle = setTimeout(function () { root.classList.remove('js'); }, 2500);
  try {
    // Hero: masked headline lines rise, then badge, lede, actions and facts follow in order.
    M.animate('h1 .line > span', { transform: ['translateY(105%)', 'translateY(0%)'] }, { duration: 0.9, delay: M.stagger(0.12, { startDelay: 0.1 }), ease: ease });
    M.animate('[data-hero]', { opacity: [0, 1], transform: ['translateY(18px)', 'translateY(0px)'] }, { duration: 0.8, delay: M.stagger(0.09, { startDelay: 0.35 }), ease: ease });
    if (trace) M.animate(trace, { strokeDashoffset: [trace.style.getPropertyValue('--len'), 0] }, { duration: 2.4, delay: 0.4, ease: [0.65, 0, 0.35, 1] });

    // Sections reveal once as they enter the viewport.
    M.inView('[data-reveal]', function (element) {
      M.animate(element, { opacity: [0, 1], transform: ['translateY(28px)', 'translateY(0px)'] }, { duration: 0.8, ease: ease });
    }, { amount: 0.18 });

    // Restrained depth: product screenshots drift a few pixels against the scroll (desktop pointers only).
    if (window.matchMedia('(hover: hover) and (min-width: 1024px)').matches) {
      document.querySelectorAll('[data-drift] img').forEach(function (img) {
        M.scroll(M.animate(img, { transform: ['translateY(18px) scale(1.04)', 'translateY(-18px) scale(1.04)'] }, { ease: 'linear' }), { target: img.parentElement, offset: ['start end', 'end start'] });
      });
    }
    clearTimeout(settle);
  } catch (error) {
    root.classList.remove('js');
  }
})();
