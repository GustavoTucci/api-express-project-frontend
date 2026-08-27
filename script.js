const dateElement = document.querySelector('#date');
const timeElement = document.querySelector('#time');
const timezoneElement = document.querySelector('#timezone');
const statusText = document.querySelector('#status-text');
const errorElement = document.querySelector('#error');
const refreshButton = document.querySelector('#refresh');
const API_URL = window.API_URL || 'http://localhost:3000';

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
