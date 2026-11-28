const rotationDelay = 8000;
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const controlsTemplate = document.querySelector('#gallery-controls');
const renderDialog = document.querySelector('#render-dialog');
const dialogTitle = renderDialog.querySelector('#render-title');
const dialogImage = renderDialog.querySelector('.render-dialog-image');
const dialogCaption = renderDialog.querySelector('.render-dialog-caption');
const dialogPrevious = renderDialog.querySelector('.gallery-prev');
const dialogNext = renderDialog.querySelector('.gallery-next');
let expandedGallery;

function renderExpandedImage() {
  const slide = expandedGallery.current();
  dialogImage.src = slide.link.href;
  dialogImage.alt = slide.image.alt;
  dialogCaption.textContent = `${slide.position} / ${expandedGallery.length} · ${slide.image.alt}`;
}

function stepExpandedImage(direction) {
  expandedGallery.step(direction);
  renderExpandedImage();
}

function handleArrowKey(event, step) {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  step(event.key === 'ArrowLeft' ? -1 : 1);
}

dialogPrevious.addEventListener('click', () => stepExpandedImage(-1));
dialogNext.addEventListener('click', () => stepExpandedImage(1));
renderDialog.addEventListener('keydown', (event) => {
  if (expandedGallery?.length > 1) handleArrowKey(event, stepExpandedImage);
});
renderDialog.addEventListener('click', (event) => {
  if (event.target === renderDialog) renderDialog.close();
});
renderDialog.addEventListener('close', () => {
  expandedGallery?.current().link.focus({ preventScroll: true });
  expandedGallery = undefined;
});

function initializeGallery(gallery) {
  const viewport = gallery.querySelector('.gallery-viewport');
  const slides = [...viewport.querySelectorAll('.gallery-slide')].map((link, index) => ({
    link,
    image: link.querySelector('img'),
    position: index + 1,
  }));
  if (slides.length === 0) return;

  const multiple = slides.length > 1;
  const controls = controlsTemplate.content.firstElementChild.cloneNode(true);
  const rotation = controls.querySelector('.gallery-rotation');
  const counter = controls.querySelector('.gallery-count');
  const announcement = controls.querySelector('[role="status"]');
  const canExpand = typeof renderDialog.showModal === 'function';
  const title = document.getElementById(gallery.getAttribute('aria-labelledby')).textContent;
  let index = 0;
  let playing;
  let hovered = false;
  let visible = !('IntersectionObserver' in window);
  let timer;

  viewport.prepend(controls);
  if (multiple) gallery.setAttribute('aria-roledescription', 'carousel');
  for (const element of controls.querySelectorAll('[data-multiple]')) element.hidden = !multiple;

  function showSlide(nextIndex, announce = false) {
    const previous = slides[index].link;
    const restoreSlideFocus = document.activeElement === previous;
    previous.hidden = true;
    index = (nextIndex + slides.length) % slides.length;
    const slide = slides[index];
    slide.link.hidden = false;
    counter.textContent = `${slide.position} / ${slides.length}`;
    if (announce) announcement.textContent = `Render ${slide.position} of ${slides.length}. ${slide.image.alt}`;
    if (restoreSlideFocus) slide.link.focus({ preventScroll: true });
  }

  function scheduleRotation() {
    window.clearTimeout(timer);
    if (!playing || hovered || !visible || document.hidden || renderDialog.open) return;
    slides[(index + 1) % slides.length].image.loading = 'eager';
    timer = window.setTimeout(() => {
      if (renderDialog.open) return;
      showSlide(index + 1);
      scheduleRotation();
    }, rotationDelay);
  }

  function setPlaying(enabled) {
    playing = enabled;
    rotation.dataset.playing = String(enabled);
    rotation.setAttribute('aria-label', enabled ? 'Pause automatic rotation' : 'Start automatic rotation');
    rotation.title = rotation.getAttribute('aria-label');
    scheduleRotation();
  }

  function stepManually(direction) {
    setPlaying(false);
    showSlide(index + direction, true);
  }

  showSlide(0);
  setPlaying(multiple && !motionPreference.matches);

  for (const slide of slides) {
    if (!canExpand) continue;
    slide.link.setAttribute('aria-haspopup', 'dialog');
    slide.link.addEventListener('click', (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      setPlaying(false);
      expandedGallery = {
        length: slides.length,
        current: () => slides[index],
        step: (direction) => showSlide(index + direction),
      };
      dialogTitle.textContent = title;
      dialogPrevious.hidden = !multiple;
      dialogNext.hidden = !multiple;
      renderExpandedImage();
      renderDialog.showModal();
    });
  }

  if (!multiple) return;
  rotation.addEventListener('click', () => setPlaying(!playing));
  controls.querySelector('.gallery-prev').addEventListener('click', () => stepManually(-1));
  controls.querySelector('.gallery-next').addEventListener('click', () => stepManually(1));
  gallery.addEventListener('keydown', (event) => handleArrowKey(event, stepManually));
  gallery.addEventListener('focusin', (event) => {
    if (event.target.matches(':focus-visible')) setPlaying(false);
  });
  gallery.addEventListener('mouseenter', () => {
    hovered = true;
    scheduleRotation();
  });
  gallery.addEventListener('mouseleave', () => {
    hovered = false;
    scheduleRotation();
  });
  motionPreference.addEventListener('change', () => {
    if (motionPreference.matches) setPlaying(false);
  });
  document.addEventListener('visibilitychange', scheduleRotation);
  renderDialog.addEventListener('close', scheduleRotation);

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.35;
      scheduleRotation();
    }, { threshold: 0.35 }).observe(gallery);
  }
}

for (const gallery of document.querySelectorAll('.product-gallery')) initializeGallery(gallery);
