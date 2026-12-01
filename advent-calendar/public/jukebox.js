const tracks = [
    {
        title: 'Merry Early Christmas',
        artist: 'Alex McCulloch',
        source: 'https://opengameart.org/content/merry-early-christmas',
        audio: 'https://opengameart.org/sites/default/files/merry_early_christmas_0.mp3',
    },
    {
        title: 'Deck The Halls',
        artist: 'John Bartmann',
        source: 'https://freemusicarchive.org/music/John_Bartmann/public-domain-lofi-xmas-sludge/deck-the-halls-1/',
        audio: 'https://files.freemusicarchive.org/storage-freemusicarchive-org/tracks/EFagpm3Eo4ZOYP4Kg1oO2DsawvGPtQBP1CXcE4BY.mp3',
    },
];

const jukebox = document.querySelector('.jukebox');
const audio = document.getElementById('jukebox-audio');
const trackLink = document.getElementById('jukebox-track');
const playButton = document.getElementById('jukebox-play');
const playIcon = document.getElementById('jukebox-play-icon');
const pauseIcon = document.getElementById('jukebox-pause-icon');
const volume = document.getElementById('jukebox-volume');
const playbackError = document.getElementById('jukebox-error');
let trackIndex = 0;

function selectTrack() {
    const track = tracks[trackIndex];
    trackLink.textContent = track.title;
    trackLink.href = track.source;
    trackLink.title = `${track.artist} · CC0`;
    audio.src = track.audio;
    playbackError.textContent = '';
}

function showPlaybackError() {
    playbackError.textContent = 'Titel konnte nicht geladen werden.';
}

function playTrack() {
    playbackError.textContent = '';
    audio.play().catch((error) => {
        if (error.name !== 'AbortError') showPlaybackError();
    });
}

function skipTrack(step, resume = !audio.paused) {
    trackIndex = (trackIndex + step + tracks.length) % tracks.length;
    selectTrack();
    if (resume) playTrack();
}

function updatePlaybackButton() {
    playIcon.hidden = !audio.paused;
    pauseIcon.hidden = audio.paused;
    playButton.title = audio.paused ? 'Musik abspielen' : 'Musik pausieren';
}

playButton.addEventListener('click', () => {
    if (audio.paused) {
        if (audio.error) audio.load();
        playTrack();
    } else {
        audio.pause();
    }
});

document.getElementById('jukebox-previous').addEventListener('click', () => skipTrack(-1));
document.getElementById('jukebox-next').addEventListener('click', () => skipTrack(1));
volume.addEventListener('input', () => {
    audio.volume = volume.value / 100;
});
audio.addEventListener('play', updatePlaybackButton);
audio.addEventListener('pause', updatePlaybackButton);
audio.addEventListener('emptied', updatePlaybackButton);
audio.addEventListener('ended', () => skipTrack(1, true));
audio.addEventListener('error', () => {
    updatePlaybackButton();
    showPlaybackError();
});

audio.volume = volume.value / 100;
selectTrack();
jukebox.hidden = false;
