(() => {
  const contents = document.querySelector('.note-toc');
  if (!contents) return;

  const entries = Array.from(contents.querySelectorAll('a[href^="#"]'), link => ({
    link,
    section: document.getElementById(link.hash.slice(1)),
  })).filter(entry => entry.section);
  if (!entries.length) return;

  let currentLink;
  let framePending = false;

  function highlightCurrentSection() {
    framePending = false;
    const contentsThreshold = contents.getBoundingClientRect().bottom + 24;
    let active = entries[0];
    for (const entry of entries) {
      const sectionMargin = parseFloat(getComputedStyle(entry.section).scrollMarginBlockStart);
      const threshold = Math.max(contentsThreshold, sectionMargin + 2);
      if (entry.section.getBoundingClientRect().top > threshold) break;
      active = entry;
    }

    const page = document.scrollingElement;
    if (page.scrollTop > 0 && page.scrollHeight - page.clientHeight - page.scrollTop <= 2) {
      active = entries[entries.length - 1];
    }

    if (active.link === currentLink) return;
    currentLink?.removeAttribute('aria-current');
    currentLink = active.link;
    currentLink.setAttribute('aria-current', 'location');
  }

  function scheduleHighlight() {
    if (framePending) return;
    framePending = true;
    requestAnimationFrame(highlightCurrentSection);
  }

  window.addEventListener('scroll', scheduleHighlight, { passive: true });
  window.addEventListener('resize', scheduleHighlight);
  window.addEventListener('hashchange', scheduleHighlight);
  window.addEventListener('load', scheduleHighlight);
  highlightCurrentSection();
})();
