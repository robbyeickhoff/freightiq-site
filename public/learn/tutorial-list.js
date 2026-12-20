(() => {
  const phone = matchMedia('(max-width: 760px)');
  const lessons = document.querySelectorAll('details.tutorial');

  const headers = new ResizeObserver(entries => {
    for (const { target } of entries) {
      target.parentElement.style.setProperty('--summary-height', target.offsetHeight + 'px');
    }
  });

  function updatePlayers(lesson) {
    const active = lesson.open && lesson.closest('.group').open;
    const mobilePlayer = lesson.querySelector('.route-phone, .portrait-walkthrough');
    for (const frame of lesson.querySelectorAll('iframe[data-src]')) {
      const visible = active && frame.matches('.route-phone') === phone.matches;
      if (visible && !frame.hasAttribute('src')) frame.src = frame.dataset.src;
      if (!visible && frame.hasAttribute('src')) frame.removeAttribute('src');
    }
    if (active && phone.matches && mobilePlayer) {
      mobilePlayer.scrollIntoView({ block: 'center' });
    } else if (active) {
      lesson.scrollIntoView({ block: 'start' });
    }
  }

  function openLinkedTutorial() {
    const target = document.getElementById(location.hash.slice(1));
    const lesson = target?.closest('details.tutorial');
    if (!lesson) return;
    lesson.closest('.group').open = true;
    lesson.open = true;
    lesson.querySelector('summary').focus({ preventScroll: true });
    lesson.scrollIntoView({ block: 'start' });
    updatePlayers(lesson);
  }

  for (const group of document.querySelectorAll('details.group')) {
    group.addEventListener('toggle', () => {
      if (group.open) return;
      const lesson = group.querySelector('.tutorial[open]');
      if (lesson) lesson.open = false;
    });
  }
  for (const lesson of lessons) {
    headers.observe(lesson.querySelector('summary'));
    lesson.addEventListener('toggle', () => updatePlayers(lesson));
    updatePlayers(lesson);
  }
  phone.addEventListener('change', () => lessons.forEach(updatePlayers));
  window.addEventListener('hashchange', openLinkedTutorial);
  openLinkedTutorial();
})();
