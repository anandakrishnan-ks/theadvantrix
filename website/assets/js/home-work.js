(() => {
  const index = document.querySelector('.work-index');
  if (!index || !('IntersectionObserver' in window)) return;

  const chapters = new Map();
  for (const link of index.querySelectorAll('a')) {
    const chapter = document.getElementById(link.getAttribute('href').slice(1));
    if (chapter) chapters.set(chapter, link);
  }

  let current;
  let observer;

  function markCurrent(link) {
    if (!link || link === current) return;
    current?.removeAttribute('aria-current');
    link.setAttribute('aria-current', 'location');
    current = link;
  }

  function observeChapters() {
    observer?.disconnect();
    // A one-pixel reading line selects the same chapter in either scroll direction.
    const line = Math.floor(window.innerHeight * .48);
    const bottom = Math.max(0, window.innerHeight - line - 1);
    observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) markCurrent(chapters.get(entry.target));
      }
    }, { rootMargin: `-${line}px 0px -${bottom}px` });
    for (const chapter of chapters.keys()) observer.observe(chapter);
  }

  markCurrent(chapters.values().next().value);
  observeChapters();
  window.addEventListener('resize', observeChapters);
})();
