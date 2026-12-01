const menuToggle = document.querySelector('#menu-toggle');
const navLinks = document.querySelector('#nav-links');

menuToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('mobile-open');
  menuToggle.setAttribute('aria-expanded', String(open));
});

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('mobile-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

const form = document.querySelector('#contact-form');
const formMessage = document.querySelector('#form-message');
form.addEventListener('submit', event => {
  event.preventDefault();
  const name = document.querySelector('#name').value.trim();
  formMessage.textContent = `Thanks, ${name}! Your demo message has been received.`;
  form.reset();
});
