const playPauseBtn = document.getElementById('play-icon');

let state = 'play'

playPauseBtn.addEventListener('click', () => {
    if(state === 'play') {
        playPauseBtn.textContent = '⏸';
        state = 'pause';
    } else {
        playPauseBtn.textContent = '▶'
        state = 'play'
    }
});