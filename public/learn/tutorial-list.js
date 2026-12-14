(() => {
  function openLinkedTutorial() {
    const target = document.getElementById(location.hash.slice(1));
    const tutorial = target?.closest('details.tutorial');
    if (!tutorial) return;

    tutorial.open = true;
    tutorial.scrollIntoView({ block: 'start' });
  }

  window.addEventListener('hashchange', openLinkedTutorial);
  openLinkedTutorial();
})();
