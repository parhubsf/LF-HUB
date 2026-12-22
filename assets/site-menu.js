const siteMenuButton = document.querySelector('.lf-menu-toggle');
const siteNavigation = document.getElementById(siteMenuButton.getAttribute('aria-controls'));

function setSiteMenu(open) {
  siteNavigation.classList.toggle('open', open);
  siteMenuButton.setAttribute('aria-expanded', String(open));
}

siteMenuButton.addEventListener('click', () => {
  setSiteMenu(siteMenuButton.getAttribute('aria-expanded') === 'false');
});

siteNavigation.addEventListener('click', event => {
  if (event.target.closest('a')) setSiteMenu(false);
});

siteMenuButton.closest('header').addEventListener('keydown', event => {
  if (event.key === 'Escape' && siteMenuButton.getAttribute('aria-expanded') === 'true') {
    setSiteMenu(false);
    siteMenuButton.focus();
  }
});
