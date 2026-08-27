const dateElement = document.querySelector('#date');
const timeElement = document.querySelector('#time');
const timezoneElement = document.querySelector('#timezone');
const statusText = document.querySelector('#status-text');
const errorElement = document.querySelector('#error');
const refreshButton = document.querySelector('#refresh');
const themeToggle = document.querySelector('#theme-toggle');
const API_URL = window.API_URL || 'http://localhost:3000';

function updateThemeButton() {
  const isDark = document.documentElement.dataset.theme === 'dark';
  themeToggle.textContent = isDark ? 'Tema claro' : 'Tema escuro';
  themeToggle.setAttribute('aria-label', isDark ? 'Ativar tema claro' : 'Ativar tema escuro');
}

themeToggle.addEventListener('click', () => {
  const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = nextTheme;
  localStorage.setItem('theme', nextTheme);
  updateThemeButton();
});

updateThemeButton();

async function loadDateTime() {
  statusText.textContent = 'Atualizando';
  errorElement.hidden = true;

  try {
    const response = await fetch(`${API_URL}/`);
    if (!response.ok) throw new Error('API indisponível');

    const data = await response.json();
    const [date, time] = data.date.split(/,\s*/);
    dateElement.textContent = date;
    timeElement.textContent = time || '--:--:--';
    timezoneElement.textContent = 'America/Sao_Paulo';
    statusText.textContent = 'Online';
  } catch (error) {
    statusText.textContent = 'Offline';
    errorElement.hidden = false;
  }
}

refreshButton.addEventListener('click', loadDateTime);
loadDateTime();
setInterval(loadDateTime, 30000);
