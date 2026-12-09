/* Match anchors → measure the rail → update on scroll, hash and resize. */
for (const rail of document.querySelectorAll('[data-section-rail]')) {
  const entries = [...rail.querySelectorAll('a[href^="#"]')]
    .map(link => ({
      link,
      section: document.getElementById(link.getAttribute('href').slice(1)),
    }))
    .filter(entry => entry.section);

  if (!entries.length) continue;

  const lists = [...rail.querySelectorAll('.section-rail__links')];
  let active;
  let frame;
  let hashTarget = entries.find(({ link }) => link.hash === location.hash);
  let needsMeasure = true;

  function update() {
    frame = undefined;
    const readingLine = window.innerHeight * .25;
    const atBottom = Math.ceil(window.scrollY + window.innerHeight) >=
      document.documentElement.scrollHeight;
    const current = hashTarget ?? (atBottom
      ? entries.at(-1)
      : entries.findLast(({ section }) => section.getBoundingClientRect().top <= readingLine)
        ?? entries[0]);
    hashTarget = undefined;

    if (current === active && !needsMeasure) return;

    const list = current.link.closest('.section-rail__links');
    const listBox = list.getBoundingClientRect();
    const linkBox = current.link.getBoundingClientRect();
    const elbow = parseFloat(getComputedStyle(current.link, '::after').height);
    const reach = (linkBox.top + linkBox.height / 2 - listBox.top - elbow + 1) / listBox.height;

    active?.link.removeAttribute('aria-current');
    current.link.setAttribute('aria-current', 'location');
    for (const group of lists) {
      group.style.setProperty('--rail-reach', group === list ? Math.max(0, reach) : 0);
    }

    active = current;
    needsMeasure = false;
  }

  function schedule() {
    frame ??= requestAnimationFrame(update);
  }

  update();
  requestAnimationFrame(() => requestAnimationFrame(() => rail.setAttribute('data-live', '')));
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('hashchange', () => {
    hashTarget = entries.find(({ link }) => link.hash === location.hash);
    schedule();
  });
  const resize = new ResizeObserver(() => {
    needsMeasure = true;
    schedule();
  });
  for (const element of [document.body, ...lists]) resize.observe(element);
  window.addEventListener('resize', schedule);
}
