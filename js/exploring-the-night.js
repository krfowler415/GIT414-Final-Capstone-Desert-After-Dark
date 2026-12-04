/* Preparation checklist */

const prepForm = document.querySelector('#prep-form');
const prepItems = [...prepForm.querySelectorAll('input[type="checkbox"]')];
const prepStatus = document.querySelector('#prep-status');

function updatePreparation() {
  const reviewed = prepItems.filter((item) => item.checked).length;
  prepStatus.textContent = `${reviewed} of ${prepItems.length} groups reviewed`;
}

prepForm.addEventListener('change', updatePreparation);
updatePreparation();
prepStatus.parentElement.hidden = false;
