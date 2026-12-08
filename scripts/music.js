const bangButton = document.getElementById('bang');
const cloudButton = document.getElementById('cloud');

const trackName = document.getElementById('current-track');

// const audio = document.getElementById('music');

bangButton.addEventListener('click', () => {
    audio.src = 'media/BANG.wav';
    audio.load();
    audio.play();

    trackName.textContent = 'Bang Bang Baby';
});

cloudButton.addEventListener('click', () => {
    audio.src = 'media/CLOUD.wav';
    audio.load();
    audio.play();

    trackName.textContent = 'Cloud Bridges';
});