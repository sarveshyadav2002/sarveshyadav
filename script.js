// 1. Set the current year automatically.
document.getElementById('year').textContent = new Date().getFullYear();

// 2. Simple typing effect (no extra library required).
const roles = ['Java Developer', 'Web Developer', 'MCA Student'];
const output = document.getElementById('typewriter');
let roleIndex = 0;
let letterIndex = roles[0].length;
let deleting = true;
function typeNext() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const word = roles[roleIndex];
  output.textContent = word.slice(0, letterIndex);
  if (deleting) {
    letterIndex--;
    if (letterIndex < 1) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; letterIndex = 0; }
  } else {
    letterIndex++;
    if (letterIndex > roles[roleIndex].length) { letterIndex = roles[roleIndex].length; deleting = true; setTimeout(typeNext, 1700); return; }
  }
  setTimeout(typeNext, deleting ? 65 : 100);
}
setTimeout(typeNext, 1700);

// 3. Close the mobile menu after a navigation link is clicked.
document.querySelectorAll('.navbar-nav a').forEach(link => {
  link.addEventListener('click', () => {
    const menu = document.getElementById('navbarLinks');
    if (menu.classList.contains('show') && window.bootstrap) window.bootstrap.Collapse.getOrCreateInstance(menu).hide();
  });
});

// 4. Send contact messages to the Java backend (which stores them in MySQL).
const form = document.getElementById('contactForm');
const statusBox = document.getElementById('formStatus');
const sendButton = document.getElementById('sendButton');
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  statusBox.className = 'form-status';
  if (!form.checkValidity()) {
    statusBox.textContent = 'Please complete your name, valid email and message.';
    statusBox.classList.add('error');
    form.reportValidity();
    return;
  }
  const data = new URLSearchParams({
    name: form.elements.name.value.trim(),
    email: form.elements.email.value.trim(),
    message: form.elements.message.value.trim()
  });
  if (!data.get('name') || !data.get('message')) {
    statusBox.textContent = 'Name and message cannot be empty.';
    statusBox.classList.add('error');
    return;
  }
  sendButton.disabled = true;
  statusBox.textContent = 'Sending...';
  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: data.toString()
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || 'Unable to save your message.');
    statusBox.textContent = result.message;
    statusBox.classList.add('success');
    form.reset();
  } catch (error) {
    statusBox.textContent = 'The contact server is not available. Please use the email link shown on this page.';
    statusBox.classList.add('error');
  } finally {
    sendButton.disabled = false;
  }
});
