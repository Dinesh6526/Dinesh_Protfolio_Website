
const themeToggle = document.getElementById('themeToggle');

themeToggle.addEventListener('click', function () {
  document.body.classList.toggle('dark-theme');
  const darkModeIsOn = document.body.classList.contains('dark-theme');
  themeToggle.textContent = darkModeIsOn ? '☀' : '☾';
  themeToggle.setAttribute('aria-label', darkModeIsOn ? 'Switch to light theme' : 'Switch to dark theme');
});


const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');

contactForm.addEventListener('submit', function (event) {
  event.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name || !email || !message) {
    showFeedback('Please complete all fields before submitting.', false);
    return;
  }

  if (!emailPattern.test(email)) {
    showFeedback('Please enter a valid email address.', false);
    return;
  }

  showFeedback('Thanks! The form details passed validation. This demo does not send an email yet.', true);
  contactForm.reset();
});

function showFeedback(message, isSuccess) {
  formFeedback.textContent = message;
  formFeedback.style.color = isSuccess ? '#16834b' : '#c0392b';
}
