/* Close the mobile navigation when focus leaves it or Escape is pressed. */

const menuToggle = document.querySelector('#menuToggle');
const menuCheckbox = document.querySelector('#menuCheckbox');

menuToggle.addEventListener('focusout', (event) => {
  if (!menuToggle.contains(event.relatedTarget)) {
    menuCheckbox.checked = false;
  }
});

menuToggle.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuCheckbox.checked) {
    menuCheckbox.checked = false;
    menuCheckbox.focus();
  }
});
