(() => {
  const createStopSteps = [
    [1, 'Tap the search bar. We’ll enter 955 3rd Ave for you.', 'Search bar', [2, 6, 96, 6]],
    [2, 'Tap 955 3rd Ave in the search results.', '955 3rd Ave', [2, 27, 96, 8]],
    [3, 'Tap Create Stop for the address you found.', 'Create Stop', [8, 64, 84, 6], 52],
    [4, 'Tap Adjust Pin if the stop pin needs to move.', 'Adjust Pin', [3, 88, 94, 5], 49],
    [13, 'Once the crosshair is over the correct spot, tap Use This Location.', 'Use This Location', [3, 84, 94, 5], 78],
    [17, 'Tap the name field to enter the business name.', 'Business name', [3, 70.4, 94, 5.9], 61],
    [5, 'Confirm the name and address, then tap Create Stop.', 'Create Stop', [51, 56.5, 46, 5.6]],
    [6, 'Tap Add Missing Core Intel to open Quick Intel.', 'Add Missing Core Intel', [7, 46, 86, 6]],
    [18, 'Truck Fit is set to 48′. Tap Dock. Back In is set to Yes in the next screen.', 'Dock', [7, 79, 42, 6]],
    [19, 'Tap Save Intel to save your selections.', 'Save Intel', [33, 90, 64, 6]],
    [8, 'Tap Set Delivery Zone to mark the delivery location.', 'Set Delivery Zone', [7, 32, 86, 6]],
    [9, 'Once the crosshair is over the unloading spot, tap Save Delivery Zone.', 'Save Delivery Zone', [51, 86, 46, 6]],
    [7, 'Core Intel is complete. Tap Map to see the finished stop card.', 'Map', [2, 91, 21, 7]],
    [11, 'The next driver might be you. Saving Core Intel helps whoever comes next know what fits, where to unload, and whether to back in.'],
  ];

  function startPlayer(player) {
    const lesson = player.querySelector('[data-portrait-lesson]');
    const steps = lesson ? JSON.parse(lesson.textContent) : createStopSteps;
    const mobile = matchMedia('(max-width: 760px)');
    const stage = player.querySelector('.portrait-screen');
    const status = player.querySelector('.portrait-status');
    let screen = stage.querySelector('img');
    const target = player.querySelector('.portrait-target');
    const instruction = player.querySelector('.portrait-instruction');
    const progress = player.querySelector('[data-progress]');
    const back = player.querySelector('[data-back]');
    const next = player.querySelector('[data-next]');
    let index = 0;

    const imageUrl = (number) => lesson
      ? player.dataset.imageDirectory + (typeof number === 'string' ? number + '.svg' : String(number).padStart(2, '0') + '.webp')
      : '/learn/portrait/' + String(number).padStart(2, '0') + (number === 17 ? '.jpg' : '.webp');

    const images = new Map();
    let request = 0;

    function requestImage(url) {
      return new Promise((resolve, reject) => {
        const image = new Image();
        image.onload = () => resolve(image);
        image.onerror = () => reject(new Error('Could not load walkthrough screenshot'));
        image.src = url;
      });
    }

    function loadImage(number) {
      if (!images.has(number)) {
        const url = imageUrl(number);
        const load = requestImage(url)
          .catch(() => requestImage(url + '?retry=' + Date.now()))
          .catch(error => {
            images.delete(number);
            throw error;
          });
        images.set(number, load);
      }
      return images.get(number);
    }

    function placeInstruction(bounds, calloutTop) {
      const [left, top, width, height] = bounds;
      // Earlier lessons use an explicit null to position the prompt above the target.
      const positioned = player.hasAttribute('data-auto-placement') ? calloutTop != null : calloutTop !== undefined;
      const above = positioned || (top >= 38 && top + height > 54);
      const center = left + width / 2;
      const align = Math.min(85, Math.max(15, center));
      // Center the box in the screenshot while pointing to off-center controls.
      instruction.style.setProperty('--callout-x', align + '%');
      instruction.style.setProperty('--callout-align', align + '%');
      instruction.style.setProperty('--callout-y', above
        ? 'calc(' + (calloutTop ?? top) + '% - 7px)'
        : 'calc(' + (top + height) + '% + 7px)');
      instruction.dataset.side = above ? 'above' : 'below';
    }

    async function render(step, finished = false) {
      const current = ++request;
      player.hidden = !mobile.matches;
      if (player.hidden) return;
      const [number, prompt, label, bounds, calloutTop, placement, interaction] = steps[step];
      const finishAction = step === steps.length - 1 && player.dataset.finish;
      stage.setAttribute('aria-busy', 'true');
      status.hidden = true;
      let image;
      try {
        image = await loadImage(number);
      } catch {
        if (current === request) {
          stage.setAttribute('aria-busy', 'false');
          status.textContent = 'This step couldn’t load. Tap Next to try again.';
          status.hidden = false;
        }
        return;
      }
      if (current !== request) return;

      const tappedHotspot = document.activeElement === target;
      index = step;
      image.alt = 'FreightIQ walkthrough, step ' + (index + 1);
      if (image !== screen) screen.replaceWith(image);
      screen = image;
      instruction.textContent = finished ? player.dataset.finish : prompt;
      instruction.hidden = number === 'intro' || number === 'tip';
      if (instruction.hidden) image.alt = prompt;
      if (interaction === 'advance') {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'portrait-prompt-target';
        button.setAttribute('aria-label', 'Next');
        button.addEventListener('click', advance);
        instruction.append(button);
      }
      progress.textContent = (index + 1) + ' of ' + steps.length;
      back.disabled = index === 0;
      const complete = index === steps.length - 1 && (!finishAction || finished);
      next.textContent = complete ? 'Replay lesson' : 'Next';
      next.classList.toggle('portrait-replay', complete);
      target.disabled = interaction === 'read-only';
      target.hidden = !bounds || finished;
      if (!target.hidden) {
        const [left, top, width, height] = bounds.map(value => value + '%');
        Object.assign(target.style, { left, top, width, height });
        target.setAttribute('aria-label', label);
        placeInstruction(bounds, calloutTop);
      } else {
        delete instruction.dataset.side;
        instruction.style.setProperty('--callout-x', '50%');
        instruction.style.setProperty('--callout-align', '50%');
        instruction.style.setProperty('--callout-y', '5%');
      }
      if (lesson) {
        player.dataset.promptPlacement = placement ?? 'overlay';
        if (placement === 'top') stage.before(instruction);
        else if (placement === 'bottom') stage.after(instruction);
        else stage.append(instruction);
      }
      stage.setAttribute('aria-busy', 'false');
      if (tappedHotspot && (target.disabled || target.hidden)) next.focus({ preventScroll: true });

      const upcoming = steps[index + 1];
      if (upcoming) loadImage(upcoming[0]).catch(() => {});
    }

    let retryStep = 0;
    function move(step) {
      if (stage.getAttribute('aria-busy') === 'true') return;
      retryStep = step;
      render(step);
    }

    back.addEventListener('click', () => move(Math.max(0, index - 1)));
    function advance() {
      if (!status.hidden) return move(retryStep);
      if (index === steps.length - 1 && player.dataset.finish && !target.hidden) {
        return render(index, true);
      }
      move((index + 1) % steps.length);
    }
    next.addEventListener('click', advance);
    target.addEventListener('click', advance);
    mobile.addEventListener('change', () => render(index));
    render(index);
  }

  document.querySelectorAll('.portrait-walkthrough').forEach(startPlayer);
})();
