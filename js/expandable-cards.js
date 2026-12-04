/* Adaptations and Challenges cards */

const expandableCards = [...document.querySelectorAll('.expandable-cards-page .expandable-card')];

function setCardOpen(card, open, restoreFocus = true) {
  const toggle = card.querySelector('.expandable-card__toggle');
  const details = card.querySelector('.expandable-card__details');
  const indicator = card.querySelector('.expandable-card__indicator');
  const name = card.dataset.title;

  // Return keyboard focus to the close button if the details had focus.
  if (!open && restoreFocus && document.activeElement === details) {
    toggle.focus({ preventScroll: true });
  }

  card.classList.toggle('is-open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', `${open ? 'Hide' : 'Show'} details for ${name}`);
  details.setAttribute('aria-hidden', String(!open));
  details.inert = !open;
  details.tabIndex = open ? 0 : -1;
  indicator.textContent = open ? '−' : '+';
  details.scrollTop = 0;
}

expandableCards.forEach((card) => {
  setCardOpen(card, false, false);
  const toggle = card.querySelector('.expandable-card__toggle');

  toggle.addEventListener('click', () => {
    document.body.classList.add('expandable-cards-animated');
    const opening = !card.classList.contains('is-open');

    // Selecting another card closes the previous one.
    expandableCards.forEach((other) => {
      if (other !== card && other.classList.contains('is-open')) {
        setCardOpen(other, false, false);
      }
    });

    setCardOpen(card, opening);
  });
});

// Clicking outside the cards closes the selected card.
document.addEventListener('click', (event) => {
  if (event.target instanceof Element && event.target.closest('.expandable-card')) {
    return;
  }

  expandableCards.forEach((card) => {
    if (card.classList.contains('is-open')) {
      setCardOpen(card, false, false);
    }
  });
});

// Escape closes the selected card; the native button handles Enter and Space.
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') {
    return;
  }

  expandableCards.forEach((card) => {
    if (card.classList.contains('is-open')) {
      setCardOpen(card, false);
    }
  });
});

document.body.classList.add('expandable-cards-ready');
