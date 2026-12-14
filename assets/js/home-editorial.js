// Home-only reveal: visible by default, once per section, no scroll interception.
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
if (!reduce.matches && 'IntersectionObserver' in window && typeof Element.prototype.animate === 'function') {
  const sections = document.querySelectorAll('body[data-page="home"] .page-main > section:not(.quiet-cover)');
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      if (reduce.matches) continue;
      // Animate only the content, leaving the full-width background stationary.
      for (const child of entry.target.children) {
        if (child.contains(document.activeElement)) continue;
        const animation = child.animate(
          [{opacity:0,transform:'translateY(16px)'},{opacity:1,transform:'translateY(0)'}],
          {duration:650,easing:'cubic-bezier(.22,1,.36,1)'}
        );
        child.addEventListener('focusin', () => animation.finish(), {once:true});
      }
    }
  }, {threshold:0,rootMargin:'0px 0px -10% 0px'});
  for (const section of sections) {
    if (section.getBoundingClientRect().top < window.innerHeight * .9) continue;
    observer.observe(section);
  }
  reduce.addEventListener?.('change', event => { if (event.matches) { observer.disconnect(); for (const section of sections) for (const child of section.children) for (const animation of child.getAnimations()) animation.finish(); } });
}
