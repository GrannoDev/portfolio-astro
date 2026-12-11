const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const pointer = matchMedia('(hover: hover) and (pointer: fine)');

function setupFilters(group: HTMLElement) {
  const buttons = Array.from(group.querySelectorAll('button'));
  const cards = Array.from(document.querySelectorAll<HTMLElement>('#project-list > li'));
  group.style.setProperty('--count', String(buttons.length));
  group.hidden = false;

  function select(button: HTMLButtonElement, index: number) {
    const active = buttons.findIndex((item) => item.getAttribute('aria-pressed') === 'true');
    if (active === index) return;

    buttons[active].setAttribute('aria-pressed', 'false');
    button.setAttribute('aria-pressed', 'true');
    group.style.setProperty('--selected', String(index));
    const filter = button.dataset.filter;
    const before = cards.filter((card) => !card.hidden);
    const after = cards.filter((card) => filter === 'all' || card.dataset.kind === filter);

    function update() {
      cards.forEach((card) => { card.hidden = !after.includes(card); });
    }

    if (reduceMotion.matches || !document.startViewTransition || !CSS.supports('selector(:active-view-transition-type(projects))')) {
      update();
      return;
    }

    // Pair by grid slot. On phones a project can move several screens.
    // Cards in the same slot only need to follow the change in row height.
    function pair(items: HTMLElement[]) {
      items.forEach((card, i) => {
        card.style.setProperty('--slot', `project-${i}`);
        const steady = before[i] === after[i];
        card.style.setProperty('--change', steady ? 'steady' : 'tile');
        card.style.setProperty('--tech', steady ? `tech-${i}` : 'none');
      });
    }
    pair(before);
    const transition = document.startViewTransition({
      types: [
        'projects',
        index > active ? 'projects-next' : 'projects-previous',
        after.length < before.length ? 'projects-contract' : 'projects-expand',
      ],
      update() {
        if (button.getAttribute('aria-pressed') !== 'true') return;
        update();
        pair(after);
      },
    });
    // A second click can cancel the first capture before it is ready.
    transition.ready.catch((error: unknown) => {
      if (!(error instanceof DOMException && error.name === 'AbortError')) throw error;
    });
  }

  buttons.forEach((button, index) => button.addEventListener('click', () => select(button, index)));
}

const filters = document.querySelector<HTMLElement>('#projects .filters');
if (filters) setupFilters(filters);

function updateScene(project: Element) {
  const active = project.matches(':focus-visible') ||
    (pointer.matches ? project.matches(':hover') : project.hasAttribute('data-in-view'));
  if (project.hasAttribute('data-active') === active) return;
  project.toggleAttribute('data-active', active);
  if (!active) return;

  // Play a one-shot scene through to its resting pose, even if the pointer leaves.
  const scene = project.getAnimations({subtree: true}).filter((anim) => anim instanceof CSSAnimation);
  if (!scene.some((anim) => anim.playState === 'running')) {
    scene.forEach((anim) => anim.play());
  }
}

// On touch screens the illustration plays as it enters the viewport.
// The whole card stays a normal link, including on the first tap.
const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    const project = entry.target.closest('.project');
    if (!project || pointer.matches) continue;
    project.toggleAttribute('data-in-view', entry.intersectionRatio >= .65);
    updateScene(project);
  }
}, {threshold: .65});

for (const project of document.querySelectorAll<HTMLAnchorElement>('.project')) {
  const reflection = project.querySelector<HTMLElement>('.reflection')!;
  const preview = project.querySelector('.preview')!;

  const activate = () => updateScene(project);

  function updateInput() {
    if (pointer.matches) {
      observer.unobserve(preview);
      project.removeAttribute('data-in-view');
    } else {
      observer.observe(preview);
    }
    activate();
  }

  updateInput();
  pointer.addEventListener('change', updateInput);
  project.addEventListener('pointerenter', activate);
  project.addEventListener('pointerleave', activate);
  project.addEventListener('focus', activate);
  project.addEventListener('blur', activate);
  project.addEventListener('pointermove', (event) => {
    if (!pointer.matches || reduceMotion.matches) return;
    const {x, y, width, height} = project.getBoundingClientRect();
    reflection.style.transform = `translate(${(event.clientX - x) / width * 100 - 50}%, ${(event.clientY - y) / height * 50 - 25}%)`;
  });
}
