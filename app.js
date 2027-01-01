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
const accountButton = document.querySelector('#account-button');
const accountLabel = document.querySelector('#account-label');
const accountIcon = document.querySelector('.account-icon');
const accountDialog = document.querySelector('#account-dialog');
const accountForm = document.querySelector('#account-form');
const profilePanel = document.querySelector('#profile-panel');
const signoutConfirm = document.querySelector('#signout-confirm');
const signOutButton = document.querySelector('#sign-out-button');
const cancelProfileEditButton = document.querySelector('#cancel-profile-edit');

function getProfile() {
  try {
    return JSON.parse(localStorage.getItem('abodie-profile')) || null;
  } catch {
    return null;
  }
}

function getSessionCount() {
  const profile = getProfile();
  const key = profile ? `abodie-sessions:${profile.email}` : 'abodie-sessions';
  return Number(localStorage.getItem(key) || 0);
}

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
    const profile = getProfile();
    const key = profile ? `abodie-sessions:${profile.email}` : 'abodie-sessions';
    localStorage.setItem(key, String(getSessionCount() + 1));
    updateProgress();
  });
}

function updateProgress() {
  const sessions = getSessionCount();
  progressCount.textContent = `${sessions} ${sessions === 1 ? 'session' : 'sessions'} done`;
}

function updateAccount() {
  const profile = getProfile();
  signoutConfirm.hidden = true;
  cancelProfileEditButton.hidden = true;
  if (profile) {
    accountLabel.textContent = profile.name.split(' ')[0];
    accountIcon.textContent = profile.name.charAt(0).toUpperCase();
    document.querySelector('#account-title').textContent = 'Your profile';
    document.querySelector('#account-intro').textContent = 'Your workout history, saved on this device.';
    document.querySelector('#profile-name-display').textContent = profile.name;
    document.querySelector('#profile-email-display').textContent = profile.email;
    document.querySelector('#profile-avatar').textContent = profile.name.charAt(0).toUpperCase();
    document.querySelector('#profile-session-count').textContent = getSessionCount();
    document.querySelector('#profile-session-label').textContent = `${getSessionCount() === 1 ? 'workout' : 'workouts'} completed`;
    document.querySelector('#account-note').textContent = 'This profile is stored only on this device. Your email is not used to sign in anywhere else.';
    profilePanel.hidden = false;
    accountForm.hidden = true;
  } else {
    accountLabel.textContent = 'Sign up';
    accountIcon.textContent = 'A';
    document.querySelector('#account-title').textContent = 'Create your profile';
    document.querySelector('#account-intro').textContent = 'Sign up to keep your workout progress together on this device.';
    document.querySelector('#submit-label').textContent = 'Create profile';
    document.querySelector('#account-note').textContent = 'Your profile is stored only on this device. No password or cloud account is created.';
    profilePanel.hidden = true;
    accountForm.hidden = false;
  }
  document.querySelector('#profile-name').value = profile?.name || '';
  document.querySelector('#profile-email').value = profile?.email || '';
  updateProgress();
}

accountButton.addEventListener('click', () => {
  updateAccount();
  if (typeof accountDialog.showModal === 'function') accountDialog.showModal();
  else accountDialog.setAttribute('open', '');
});
document.querySelector('#edit-profile-button').addEventListener('click', () => {
  profilePanel.hidden = true;
  accountForm.hidden = false;
  cancelProfileEditButton.hidden = false;
  document.querySelector('#account-intro').textContent = 'Update your profile details. Your workout history stays linked to this profile.';
  document.querySelector('#submit-label').textContent = 'Save profile';
  document.querySelector('#profile-name').focus();
});
cancelProfileEditButton.addEventListener('click', updateAccount);
document.querySelector('#dialog-close').addEventListener('click', () => accountDialog.close());
accountDialog.addEventListener('click', (event) => {
  if (event.target === accountDialog) accountDialog.close();
});
accountForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(accountForm);
  const profile = {
    name: String(data.get('name')).trim(),
    email: String(data.get('email')).trim().toLowerCase()
  };
  if (!profile.name || !profile.email) return;
  const previousProfile = getProfile();
  if (previousProfile && previousProfile.email !== profile.email) {
    const previousKey = `abodie-sessions:${previousProfile.email}`;
    const nextKey = `abodie-sessions:${profile.email}`;
    const previousSessions = Number(localStorage.getItem(previousKey) || 0);
    const nextSessions = Number(localStorage.getItem(nextKey) || 0);
    if (previousSessions) localStorage.setItem(nextKey, String(previousSessions + nextSessions));
    localStorage.removeItem(previousKey);
  }
  localStorage.setItem('abodie-profile', JSON.stringify(profile));
  updateAccount();
});
signOutButton.addEventListener('click', () => {
  profilePanel.hidden = true;
  signoutConfirm.hidden = false;
  document.querySelector('#account-title').textContent = 'Sign out';
  document.querySelector('#account-intro').textContent = 'You can sign back in on this device any time.';
  document.querySelector('#account-note').textContent = 'Signing out will not erase your saved workouts.';
});
document.querySelector('#cancel-sign-out').addEventListener('click', updateAccount);
document.querySelector('#confirm-sign-out').addEventListener('click', () => {
  localStorage.removeItem('abodie-profile');
  updateAccount();
  document.querySelector('#profile-name').focus();
});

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
updateAccount();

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
