const form = document.querySelector('#donation-form');
const currency = document.querySelector('#currency');
const amount = document.querySelector('#amount');
const presets = document.querySelector('#presets');
const review = document.querySelector('#review');
const suggestedAmounts = { TZS: [25000, 50000, 100000], USD: [25, 50, 100] };

function formatAmount(value) {
  return new Intl.NumberFormat('en-TZ', {
    style: 'currency',
    currency: currency.value,
    currencyDisplay: 'code',
    minimumFractionDigits: 0,
    maximumFractionDigits: currency.value === 'TZS' ? 0 : 2
  }).format(value);
}

function renderPresets() {
  presets.replaceChildren(...suggestedAmounts[currency.value].map(value => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = formatAmount(value);
    button.setAttribute('aria-pressed', String(amount.valueAsNumber === value));
    button.onclick = () => {
      amount.value = value;
      for (const item of presets.children) item.setAttribute('aria-pressed', String(item === button));
    };
    return button;
  }));
}

currency.onchange = () => {
  amount.value = '';
  amount.step = currency.value === 'TZS' ? '1' : '0.01';
  renderPresets();
};
amount.oninput = () => {
  [...presets.children].forEach((button, index) => {
    button.setAttribute('aria-pressed', String(amount.valueAsNumber === suggestedAmounts[currency.value][index]));
  });
};
form.onsubmit = event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const formatted = formatAmount(amount.valueAsNumber);
  document.querySelector('#review-amount').textContent = formatted;
  const message = `Hello WIPAHS, I would like to donate ${formatted} to Medewell Hospital for general hospital support. Please confirm the payment instructions and reference to use.`;
  document.querySelector('#contact-wipahs').href = 'https://wa.me/255683786313?text=' + encodeURIComponent(message);
  form.hidden = true;
  review.hidden = false;
  document.querySelector('#review-heading').focus();
};
document.querySelector('#edit').onclick = () => {
  review.hidden = true;
  form.hidden = false;
  amount.focus();
};
renderPresets();
