const doors = document.querySelectorAll('.door');
const progress = document.getElementById('progress');
const doorStatus = document.getElementById('door-status');
const riddle = document.getElementById('riddle');
const title = document.getElementById('riddle-title');
const question = document.getElementById('question');
const quiz = document.getElementById('quiz');
const answerStatus = document.getElementById('answer-status');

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

    progress.textContent = `${opened} von 24 Türen geöffnet`;
}

for (const door of doors) {
    door.addEventListener('click', async () => {
        if (loading) return;

        const url = `door.php?day=${door.dataset.day}`;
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
