(() => {
  // Review mode excludes only FreightIQ counters. Arcade measures its own embeds.
  if (new URLSearchParams(location.search).get('review') === '1' ||
      navigator.globalPrivacyControl || navigator.doNotTrack === '1') return;

  const mobile = matchMedia('(max-width: 760px)');
  for (const lesson of document.querySelectorAll('details.tutorial')) {
    const id = lesson.id === 'tutorial' ? 'create-stop' : lesson.id;
    const group = lesson.closest('.group');
    const frame = lesson.querySelector('.route-phone');
    const inline = lesson.querySelector('.portrait-walkthrough');
    let player, observer, highest, finished, replay;
    const replaySelector = '#replay, #next.replay, .portrait-replay';
    function onClick(event) {
      replay = !!event.target.closest(replaySelector);
    }

    function count(point) {
      fetch('/learn/count', {
        method: 'POST', credentials: 'omit', referrerPolicy: 'no-referrer',
        keepalive: true, redirect: 'error', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify([id, player, point]),
      }).catch(() => {}); // Tracking must never block the lesson or trigger retries.
    }

    function watch() {
      observer?.disconnect();
      if (player !== 'mobile') return;
      const root = inline || frame.contentDocument?.body;
      const progress = root?.querySelector('[data-progress], #progress');
      if (!progress) return;
      const step = () => parseInt(progress.textContent, 10);
      // Inline lessons can resume where they closed. Don't invent skipped steps.
      highest = Math.max(highest, step() || 1);
      root.addEventListener('click', onClick, true);
      if (root.querySelector(replaySelector)) finished = true;
      observer = new MutationObserver(() => {
        if (!lesson.open || !group.open || !mobile.matches) return;
        const n = step();
        if (!n) return;
        if (n === 1 && highest > 1) {
          if (replay) {
            replay = false;
            highest = 1;
            finished = false;
            count(0);
          }
          return;
        }
        if (n > highest) {
          highest = n;
          // The existing Volume 2 counter accepts steps through 18. Completion is separate.
          if (id !== 'smart-sequence-2' || n <= 18) count(n);
        }
        if (!finished && highest > 1 &&
            root.querySelector(replaySelector)) {
          finished = true;
          count(-1);
        }
      });
      observer.observe(progress, { childList: true, subtree: true, characterData: true });
    }

    function sync() {
      const next = lesson.open && group.open ? (mobile.matches ? 'mobile' : 'desktop') : null;
      if (next === player) return;
      observer?.disconnect();
      player = next;
      if (!player) return;
      highest = 1;
      finished = false;
      replay = false;
      count(0);
      watch();
    }
    frame?.addEventListener('load', watch);
    lesson.addEventListener('toggle', sync);
    group.addEventListener('toggle', sync);
    mobile.addEventListener('change', sync);
    sync();
  }
})();
