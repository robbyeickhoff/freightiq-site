(() => {
  function openLinkedTutorial() {
    const target = document.getElementById(location.hash.slice(1));
    const tutorial = target?.closest('details.tutorial');
    if (!tutorial) return;

    tutorial.open = true;
    tutorial.scrollIntoView({ block: 'start' });
  }

  // Keep the phone controls in view when opening a phone lesson.
  for (const lesson of document.querySelectorAll('#setting-up-freightiq, #import-manifest, #navigate-route, #additional-intel, #operations-board, #driving-alerts, #offline-stop-access, #locked-personal-intel')) {
    lesson.addEventListener('toggle', () => {
      if (lesson.open && matchMedia('(max-width: 760px)').matches) {
        const player = lesson.querySelector('.route-phone, .portrait-walkthrough');
        player.scrollIntoView({ block: 'center' });
      }
    });
  }

  window.addEventListener('hashchange', openLinkedTutorial);
  openLinkedTutorial();
})();
