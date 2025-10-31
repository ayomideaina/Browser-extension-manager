const toggleBtn = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const body = document.body;
const removeButtons = document.querySelectorAll('.remove-btn');

if (localStorage.getItem('theme') === 'light') {
  body.classList.add('light-mode');
  themeIcon.src = 'assets/images/icon-moon.svg';
}

toggleBtn.addEventListener('click', () => {
  body.classList.toggle('light-mode');
  const isLight = body.classList.contains('light-mode');
  themeIcon.src = isLight ? 'assets/images/icon-moon.svg' : 'assets/images/icon-sun.svg';
  localStorage.setItem('theme', isLight ? 'light' : 'dark');
});



removeButtons.forEach(button => {
  button.addEventListener('click', () => {
    const card = button.closest('.card'); 
    if (card) {
  
      card.classList.add('removing');
      setTimeout(() => card.remove(), 400); 
    }
  });
});