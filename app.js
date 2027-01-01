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

const storage = {
  get(key) {
    try { return localStorage.getItem(key); } catch (error) {
      console.error('Could not read saved Abɔdiɛ data:', error);
      return null;
    }
  },
  set(key, value) {
    try { localStorage.setItem(key, value); } catch (error) {
      console.error('Could not save Abɔdiɛ data:', error);
    }
  },
  remove(key) {
    try { localStorage.removeItem(key); } catch (error) {
      console.error('Could not remove saved Abɔdiɛ data:', error);
    }
  }
};

function getProfile() {
  try {
    return JSON.parse(storage.get('abodie-profile')) || null;
  } catch {
    return null;
  }
}

function getSessionKey(profile = getProfile()) {
  return profile ? `abodie-sessions:${profile.email}` : 'abodie-sessions';
}

function getSessionCount() {
  return Number(storage.get(getSessionKey()) || 0);
}

function updateHeaderAccount() {
  const label = document.querySelector('#account-label');
  const icon = document.querySelector('.account-icon');
  const profile = getProfile();
  if (label) label.textContent = profile ? profile.name.split(' ')[0] : 'Sign up';
  if (icon) icon.textContent = profile ? profile.name.charAt(0).toUpperCase() : 'A';
}

function updateTrackerCount() {
  const counter = document.querySelector('#progress-count');
  if (!counter) return;
  const count = getSessionCount();
  counter.textContent = `${count} ${count === 1 ? 'session' : 'sessions'} done`;
}

function renderPlan(level) {
  const workoutContent = document.querySelector('#workout-content');
  const plan = plans[level];
  if (!workoutContent || !plan) return;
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
    storage.set(getSessionKey(), String(getSessionCount() + 1));
    updateTrackerCount();
  });
}

function initWorkoutTracker() {
  const levelButtons = [...document.querySelectorAll('.level-option')];
  if (!levelButtons.length) return;
  const savedLevel = storage.get('abodie-level');
  const initialLevel = plans[savedLevel] ? savedLevel : 'beginner';
  levelButtons.forEach((button) => {
    const active = button.dataset.level === initialLevel;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
    button.addEventListener('click', () => {
      levelButtons.forEach((item) => {
        const selected = item === button;
        item.classList.toggle('active', selected);
        item.setAttribute('aria-pressed', String(selected));
      });
      storage.set('abodie-level', button.dataset.level);
      renderPlan(button.dataset.level);
    });
  });
  renderPlan(initialLevel);
  updateTrackerCount();
}

function initProfilePage() {
  const form = document.querySelector('#account-form');
  if (!form) return;

  const profilePanel = document.querySelector('#profile-panel');
  const signoutConfirm = document.querySelector('#signout-confirm');
  const cancelEditButton = document.querySelector('#cancel-profile-edit');
  const profileNameInput = document.querySelector('#profile-name');
  const profileEmailInput = document.querySelector('#profile-email');

  function showForm(profile, isEditing = false) {
    document.querySelector('#account-title').innerHTML = profile
      ? 'Your <em>profile.</em>'
      : 'Create your<br><em>profile.</em>';
    document.querySelector('#account-intro').textContent = profile
      ? 'Update your details. Your workout history stays linked to your profile.'
      : 'Save your completed sessions on this device and keep your progress close.';
    document.querySelector('#submit-label').textContent = profile ? 'Save changes' : 'Create my profile';
    document.querySelector('#account-note').textContent = 'Your profile is stored only on this device. No password or cloud account is created.';
    profileNameInput.value = profile?.name || '';
    profileEmailInput.value = profile?.email || '';
    form.hidden = false;
    profilePanel.hidden = true;
    signoutConfirm.hidden = true;
    cancelEditButton.hidden = !isEditing;
  }

  function showProfile(profile = getProfile()) {
    if (!profile) {
      showForm(null);
      return;
    }
    document.querySelector('#account-title').innerHTML = 'Your<br><em>profile.</em>';
    document.querySelector('#account-intro').textContent = 'Your training details and progress, saved on this device.';
    document.querySelector('#profile-name-display').textContent = profile.name;
    document.querySelector('#profile-email-display').textContent = profile.email;
    document.querySelector('#profile-avatar').textContent = profile.name.charAt(0).toUpperCase();
    const count = getSessionCount();
    document.querySelector('#profile-session-count').textContent = count;
    document.querySelector('#profile-session-label').textContent = `${count === 1 ? 'workout' : 'workouts'} completed`;
    document.querySelector('#account-note').textContent = 'Your profile is local to this device. Your email is not used to sign in anywhere else.';
    form.hidden = true;
    profilePanel.hidden = false;
    signoutConfirm.hidden = true;
    cancelEditButton.hidden = true;
  }

  document.querySelector('#edit-profile-button')?.addEventListener('click', () => {
    showForm(getProfile(), true);
    profileNameInput.focus();
  });
  cancelEditButton?.addEventListener('click', () => showProfile());
  document.querySelector('#sign-out-button')?.addEventListener('click', () => {
    profilePanel.hidden = true;
    signoutConfirm.hidden = false;
    document.querySelector('#account-title').innerHTML = 'Sign out?';
    document.querySelector('#account-intro').textContent = 'You can create your profile again on this device whenever you’re ready.';
    document.querySelector('#account-note').textContent = 'Signing out will not erase your saved workout progress.';
  });
  document.querySelector('#cancel-sign-out')?.addEventListener('click', () => showProfile());
  document.querySelector('#confirm-sign-out')?.addEventListener('click', () => {
    storage.remove('abodie-profile');
    updateHeaderAccount();
    showForm(null);
    profileNameInput.focus();
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const previousProfile = getProfile();
    const profile = {
      name: profileNameInput.value.trim(),
      email: profileEmailInput.value.trim().toLowerCase()
    };
    if (!profile.name || !profile.email) return;
    if (previousProfile && previousProfile.email !== profile.email) {
      const previousKey = getSessionKey(previousProfile);
      const nextKey = getSessionKey(profile);
      const movedCount = Number(storage.get(previousKey) || 0);
      const targetCount = Number(storage.get(nextKey) || 0);
      if (movedCount) storage.set(nextKey, String(movedCount + targetCount));
      storage.remove(previousKey);
    }
    storage.set('abodie-profile', JSON.stringify(profile));
    updateHeaderAccount();
    showProfile(profile);
  });

  const profile = getProfile();
  if (profile) showProfile(profile);
  else showForm(null);
}

document.querySelectorAll('.year').forEach((year) => {
  year.textContent = new Date().getFullYear();
});
updateHeaderAccount();
initWorkoutTracker();
initProfilePage();

let installPrompt;
const installButton = document.querySelector('#install-button');
window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  installPrompt = event;
  if (installButton) installButton.hidden = false;
});
installButton?.addEventListener('click', async () => {
  if (!installPrompt) return;
  installPrompt.prompt();
  await installPrompt.userChoice;
  installPrompt = null;
  installButton.hidden = true;
});
window.addEventListener('appinstalled', () => {
  if (installButton) installButton.hidden = true;
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch((error) => {
      console.error('Service worker registration failed:', error);
    });
  });
}
