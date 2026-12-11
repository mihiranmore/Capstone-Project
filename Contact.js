const MY_EMAIL = 'Mera_Email@gmail.com';   
const form = document.getElementById('form');
const nameBox = document.getElementById('name');
const emailBox = document.getElementById('email');
const messageBox = document.getElementById('message');

form.addEventListener('submit', function (event) {
  event.preventDefault();
  const nameOk = nameBox.value.trim().length >= 2;
  const emailOk = emailBox.value.includes('@');
  const messageOk = messageBox.value.trim().length >= 10;
  nameBox.classList.toggle('is-invalid', !nameOk);
  emailBox.classList.toggle('is-invalid', !emailOk);
  messageBox.classList.toggle('is-invalid', !messageOk);
  if (nameOk && emailOk && messageOk) {
    const subject = 'Portfolio message from ' + nameBox.value.trim();
    const body = messageBox.value.trim() + '\n\nFrom: ' + emailBox.value.trim();
    window.location.href = 'mailto:' + MY_EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    form.reset();
  }
});
