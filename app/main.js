// HearthLedger entry point: a small hash router. Each route renders one
// view from views.js into the page and binds its controls; changing any
// figure re-renders the current page from the shared state, so every page
// always shows the same book.

import {
  bindBills,
  bindGoals,
  bindPlanner,
  bindSpending,
  renderBills,
  renderGoals,
  renderOverview,
  renderPlanner,
  renderSpending,
} from './views.js';

const ROUTES = {
  overview: { render: renderOverview, bind: null },
  planner: { render: renderPlanner, bind: bindPlanner },
  spending: { render: renderSpending, bind: bindSpending },
  bills: { render: renderBills, bind: bindBills },
  goals: { render: renderGoals, bind: bindGoals },
};

const page = document.querySelector('#page');
const navLinks = document.querySelectorAll('#mainnav a');

function routeName() {
  const name = location.hash.replace(/^#\/?/, '').split('?')[0];
  return ROUTES[name] ? name : 'overview';
}

function show() {
  const name = routeName();
  const route = ROUTES[name];
  page.innerHTML = route.render();
  if (route.bind) route.bind(page, show);
  navLinks.forEach((link) => {
    const active = link.dataset.route === name;
    link.classList.toggle('is-active', active);
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}

window.addEventListener('hashchange', show);
show();
