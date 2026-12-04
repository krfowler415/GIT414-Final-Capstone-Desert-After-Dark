/* Light pollution illustrative skyglow */

const skyControls = document.querySelector('#sky-controls');
const skyLight = document.querySelector('#sky-light');
const skyView = document.querySelector('#sky-view');

function updateSky() {
  const amount = Number(skyLight.value);
  let description;

  if (amount === 0) {
    description = 'Natural darkness';
  } else if (amount <= 35) {
    description = 'Low skyglow';
  } else if (amount <= 70) {
    description = 'Moderate skyglow';
  } else {
    description = 'Heavy skyglow';
  }

  skyView.style.setProperty('--skyglow', amount / 100);
  skyLight.style.setProperty('--sky-fill', `${amount}%`);
  skyLight.setAttribute(
    'aria-valuetext',
    `${description}, ${amount} percent of the illustrative scale`
  );
}

skyLight.addEventListener('input', updateSky);
updateSky();
skyControls.hidden = false;
