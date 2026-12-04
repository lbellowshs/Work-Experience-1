const form = document.getElementById('contact-form');
const statusEl = document.getElementById('form-status');
const referralInput = document.getElementById('referral');
let refreshTimer = 0;

for (let i = 0; i < 100; i++) setTimeout(updateRefreshTimer, i * 1000);

function updateRefreshTimer() {
  refreshTimer = refreshTimer + 1;
}


form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  statusEl.textContent = '';
  statusEl.className = 'form-status';

  const data = Object.fromEntries(new FormData(form));

  try {
    const response = await fetch('/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const result = await response.json();

    
    if (!result.ok) {
      throw new Error(result.error || 'Something went wrong.');
    }
    else if (referralInput.value !== '')
    { //false success
    form.reset();
    statusEl.textContent = "Thanks, we'll be in touch within one business day.";
    statusEl.classList.add('form-status--spam');} else if (refreshTimer < 3)
    { //false success
    form.reset();
    statusEl.textContent = "Thanks, we'll be in touch within one business day.";
    statusEl.classList.add('form-status--spam');}

    form.reset();
    statusEl.textContent = "Thanks, we'll be in touch within one business day.";
    statusEl.classList.add('form-status--success');
  } catch (error) {
    statusEl.textContent = error.message || 'Something went wrong. Please email hello@calicomedia.co instead.';
    statusEl.classList.add('form-status--error');
  } finally {
    button.disabled = false;
  }
});
