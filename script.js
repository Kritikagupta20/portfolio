/* ============================================================
   KRITIKA GUPTA — PORTFOLIO  |  script.js
   JavaScript Interactivity — JS Assignment
   ============================================================ */


/* --- NAVBAR TOGGLE --- */
function toggleNav() {
  document.getElementById('navLinks').classList.toggle('open');
}


/* --- SMOOTH SCROLL --- */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});


/* ============================================================
   TASK 1.2 — ADD HOBBY BENEFIT TO LIST
   ============================================================ */
function addHobby() {
  const input = document.getElementById('hobbyInput');
  const text = input.value.trim();

  if (text === '') {
    alert('Please enter a benefit before adding!');
    return;
  }

  const list = document.getElementById('hobbyList');
  const li = document.createElement('li');
  li.innerHTML = `
    ${text}
    <button class="delete-btn" onclick="deleteHobby(this)">
      <i class="fas fa-trash-alt"></i> Delete
    </button>
  `;
  list.appendChild(li);
  input.value = '';
  input.focus();
}

/* Allow pressing Enter key to add a hobby */
document.addEventListener('DOMContentLoaded', function () {
  document.getElementById('hobbyInput').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') addHobby();
  });
});


/* ============================================================
   TASK 1.3 — DELETE HOBBY BENEFIT FROM LIST
   ============================================================ */
function deleteHobby(btn) {
  const li = btn.parentElement;
  li.style.transition = 'opacity 0.3s, transform 0.3s';
  li.style.opacity = '0';
  li.style.transform = 'translateX(20px)';
  setTimeout(() => li.remove(), 300);
}


/* ============================================================
   TASK 2.1 — CONTACT FORM ALERT ON SUBMISSION
   ============================================================ */
function handleSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('cname').value;
  alert(`Thank you, ${name}! Your message has been submitted successfully.\nI will get back to you soon.`);
  e.target.reset();
}


/* ============================================================
   TASK 3.1 — DYNAMIC DATE & TIME IN FOOTER
   Format: day, dd month yyyy, HH:mm:ss
   ============================================================ */
function updateClock() {
  const now = new Date();

  const days = [
    'Sunday', 'Monday', 'Tuesday', 'Wednesday',
    'Thursday', 'Friday', 'Saturday'
  ];
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const day   = days[now.getDay()];
  const date  = String(now.getDate()).padStart(2, '0');
  const month = months[now.getMonth()];
  const year  = now.getFullYear();
  const hh    = String(now.getHours()).padStart(2, '0');
  const mm    = String(now.getMinutes()).padStart(2, '0');
  const ss    = String(now.getSeconds()).padStart(2, '0');

  document.getElementById('footerDateTime').textContent =
    `${day}, ${date} ${month} ${year}, ${hh}:${mm}:${ss}`;
}

/* Start clock immediately and update every second */
updateClock();
setInterval(updateClock, 1000);
