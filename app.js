const plans = {
  beginner: {
    name: 'The Foundation',
    detail: 'A gentle full-body session to learn the movements and build a steady habit.',
    rounds: '2 rounds', time: '15–20 min',
    exercises: [['Chair-free squats', '8–10 reps'], ['Wall or knee push-ups', '6–8 reps'], ['Glute bridges', '10 reps'], ['Standing knee raises', '8 each side'], ['Rest between moves', '30–60 sec']]
  },
  intermediate: {
    name: 'The Builder',
    detail: 'A balanced circuit for stronger legs, chest and core. Keep each rep controlled.',
    rounds: '3 rounds', time: '25–30 min',
    exercises: [['Bodyweight squats', '15 reps'], ['Push-ups', '8–12 reps'], ['Reverse lunges', '10 each side'], ['Plank shoulder taps', '10 each side'], ['Mountain climbers', '20 total']]
  },
  advanced: {
    name: 'The Power Session',
    detail: 'A higher-intensity challenge. Scale the pace to keep your form clean.',
    rounds: '4 rounds', time: '30–40 min',
    exercises: [['Tempo squats', '20 reps'], ['Push-ups', '15 reps'], ['Jumping lunges', '10 each side'], ['Pike push-ups', '8–10 reps'], ['Plank hold', '45–60 sec']]
  }
};

const workoutContent = document.querySelector('#workout-content');
const levelButtons = [...document.querySelectorAll('.level-option')];
const progressCount = document.querySelector('#progress-count');

function renderPlan(level) {
  const plan = plans[level];
  workoutContent.innerHTML = `
    <div class="workout-summary">
      <span class="tag">${level.toUpperCase()} · FULL BODY</span>
      <h3>${plan.name}</h3>
      <p>${plan.detail}</p>
      <div class="workout-meta"><span>${plan.rounds}</span><span>${plan.time}</span><span>No equipment</span></div>
      <button class="complete-button" type="button">Mark session complete <span aria-hidden="true">✓</span></button>
    </div>
    <ol class="exercise-list">${plan.exercises.map(([exercise, reps], index) => `<li><span>0${index + 1}</span>${exercise}<strong>${reps}</strong></li>`).join('')}</ol>
  `;
  workoutContent.querySelector('.complete-button').addEventListener('click', () => {
    const sessions = Number(localStorage.getItem('abodie-sessions') || 0) + 1;
    localStorage.setItem('abodie-sessions', String(sessions));
    updateProgress();
  });
}

function updateProgress() {
  const sessions = Number(localStorage.getItem('abodie-sessions') || 0);
  progressCount.textContent = `${sessions} ${sessions === 1 ? 'session' : 'sessions'} done`;
}

levelButtons.forEach((button) => {
  button.addEventListener('click', () => {
    levelButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    renderPlan(button.dataset.level);
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();
renderPlan('beginner');
updateProgress();

let installPrompt;
const installButton = document.querySelector('#install-button');
window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  installPrompt = event;
  installButton.hidden = false;
});
installButton.addEventListener('click', async () => {
  if (!installPrompt) return;
  installPrompt.prompt();
  await installPrompt.userChoice;
  installPrompt = null;
  installButton.hidden = true;
});
window.addEventListener('appinstalled', () => {
  installButton.hidden = true;
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch((error) => {
      console.error('Service worker registration failed:', error);
    });
  });
}
