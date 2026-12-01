const doors = document.querySelectorAll('.door');
const progress = document.getElementById('progress');
const doorStatus = document.getElementById('door-status');
const riddle = document.getElementById('riddle');
const title = document.getElementById('riddle-title');
const question = document.getElementById('question');
const quiz = document.getElementById('quiz');
const answerStatus = document.getElementById('answer-status');
const devMode = document.querySelector('main').dataset.devMode === 'on';

let loading = false;
let currentDoor;

async function request(url, options, status, loadingMessage) {
    loading = true;
    status.textContent = loadingMessage;

    try {
        const response = await fetch(url, options);
        const data = await response.json();
        status.textContent = data.message || '';
        if (response.ok) return data;
    } catch {
        status.textContent = 'Die Verbindung ist fehlgeschlagen. Bitte versuche es noch einmal.';
    } finally {
        loading = false;
    }
}

function updateDoors(states) {
    let opened = 0;

    for (const door of doors) {
        const state = states[door.dataset.day] || 'geschlossen';
        door.disabled = state === 'geschlossen';
        door.dataset.state = state;
        door.title = state;

        if (state === 'geöffnet' || state === 'gelöst') {
            opened++;
        }
    }

    progress.textContent = `${opened} von ${doors.length} Türen geöffnet`;
}

document.addEventListener('keydown', (event) => {
    if (!event.ctrlKey || event.altKey || event.metaKey || event.shiftKey || event.key.toLowerCase() !== 'y') return;

    event.preventDefault();
    if (event.repeat) return;

    const url = new URL(window.location.href);
    if (devMode) {
        url.searchParams.delete('dev');
    } else {
        url.searchParams.set('dev', '1');
    }
    window.location.replace(url);
});

for (const door of doors) {
    door.addEventListener('click', async () => {
        if (loading) return;

        const params = new URLSearchParams({ day: door.dataset.day });
        if (devMode) params.set('dev', '1');
        const url = `door.php?${params}`;
        const data = await request(url, {}, doorStatus, 'Tür wird geöffnet …');
        if (!data) return;

        if (currentDoor) currentDoor.classList.remove('current');
        currentDoor = door;
        currentDoor.classList.add('current');
        updateDoors(data.doorStates);

        title.textContent = `Tür ${data.day}`;
        question.textContent = data.question;
        quiz.action = url;
        quiz.reset();
        answerStatus.textContent = '';
        riddle.hidden = false;
        title.focus();
    });
}

quiz.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (loading || !currentDoor) return;

    const options = { method: 'POST', body: new FormData(quiz) };
    const data = await request(quiz.action, options, answerStatus, 'Antwort wird geprüft …');
    if (data && data.solved) updateDoors(data.doorStates);
});

const snow = document.querySelector('.snow');

for (let index = 0; index < 32; index++) {
    const flake = document.createElement('span');
    const duration = 13 + Math.random() * 14;
    const left = ((index % 8 + Math.random()) / 8) * 100;

    flake.className = 'snowflake';
    flake.style.setProperty('--left', `${left}%`);
    flake.style.setProperty('--size', `${4 + Math.random() * 2}px`);
    flake.style.setProperty('--opacity', 0.45 + Math.random() * 0.4);
    flake.style.setProperty('--drift', `${Math.random() * 100 - 50}px`);
    flake.style.setProperty('--duration', `${duration}s`);
    flake.style.setProperty('--delay', `${-Math.random() * duration}s`);
    snow.append(flake);
}

function updateSnowPlayback() {
    snow.classList.toggle('is-paused', document.hidden);
}

document.addEventListener('visibilitychange', updateSnowPlayback);
updateSnowPlayback();
