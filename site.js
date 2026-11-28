const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#primary-nav');
const compactLayout = window.matchMedia('(max-width: 36rem)');

function setMenu(open) {
  menuToggle.setAttribute('aria-expanded', String(open));
  navigation.hidden = !open;
}

function syncNavigation() {
  const focusedInNav = navigation.contains(document.activeElement);
  const focusedOnToggle = document.activeElement === menuToggle;

  if (compactLayout.matches) {
    menuToggle.hidden = false;
    if (focusedInNav) menuToggle.focus();
    setMenu(false);
  } else {
    setMenu(true);
    if (focusedOnToggle) navigation.querySelector('a').focus();
    menuToggle.hidden = true;
  }
}

menuToggle.addEventListener('click', () => {
  setMenu(menuToggle.getAttribute('aria-expanded') === 'false');
});

navigation.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!compactLayout.matches || !link) return;

  // Hand focus to the linked section before collapsing the menu.
  const section = document.getElementById(link.hash.slice(1));
  section.setAttribute('tabindex', '-1');
  section.focus({ preventScroll: true });
  setMenu(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !compactLayout.matches || navigation.hidden || document.querySelector('dialog[open]')) return;
  menuToggle.focus();
  setMenu(false);
});

compactLayout.addEventListener('change', syncNavigation);
syncNavigation();
