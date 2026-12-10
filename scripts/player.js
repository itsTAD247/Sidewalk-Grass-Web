const playPauseBtn = document.getElementById('play-icon');
const img = document.getElementById('toggleImg');

const audio = document.querySelector('audio');
const durContainer = document.getElementById('duration');

const seekSlide = document.getElementById('seek-slider');

const curContainer = document.getElementById('current-time');

const volSlide = document.getElementById('volume');
const output = document.getElementById('volume-out');
const mute = document.getElementById('mute');

const bangButton = document.getElementById('bang');
const cloudButton = document.getElementById('cloud');
const bitterButton = document.getElementById('bitter');
const sextraButton = document.getElementById('sextra');

const trackName = document.getElementById('current-track');
const albumCover = document.getElementById('album');

let af = null;
let state = 'play';
let muteState = 'unmute';

// Toggle Play/Pause

// Toggle Pause/Play Button
playPauseBtn.addEventListener('click', () => {
    if(state === 'play') {
        audio.play();
        playPauseBtn.textContent = '⏸';
        requestAnimationFrame(whilePlay);
        state = 'pause';
    } else {
        audio.pause();
        playPauseBtn.textContent = '▶'
        cancelAnimationFrame(af);
        state = 'play'
    }
});

//
// Slider Controls
//

// Display Duration

// Calculates the time based on duration of metadata
const time = (secs) => {
    const min = Math.floor(secs / 60);
    const sec = Math.floor(secs % 60);

    const adjustedSec = sec < 10 ? `0${sec}` : `${sec}`

    return `${min}:${adjustedSec}`;
}

// Changes the displayed duration based on lenght of audio file
const displayDur = () => {
    durContainer.textContent = time(audio.duration);
}

// Seek Slider

// Sets the max value of slider to the length of audio file
const setMax = () => {
    seekSlide.max = Math.floor(audio.duration);
}

// Current Time

seekSlide.addEventListener('input', () => {
    curContainer.textContent = time(seekSlide.value);

    if(!audio.paused) {
        cancelAnimationFrame(af);
    }
});

// Updates slider value based on the current time
const whilePlay = () => {
    seekSlide.value = Math.floor(audio.currentTime);
    curContainer.textContent = time(seekSlide.value);

    af = requestAnimationFrame(whilePlay);
}

// Reads the change in value of slider and applies the change to the file
seekSlide.addEventListener('change', () => {
    audio.currentTime = seekSlide.value;
    
    if(!audio.paused) {
        requestAnimationFrame(whilePlay);
    }
});

// Volume Control
volSlide.addEventListener('input', (e) => {
    const value = e.target.value;

    // output.textContent = value;
    audio.volume = value / 100;
});

// Mute Control
mute.addEventListener('click', () => {
    if(muteState === 'unmute') {
        audio.muted = true;

        img.src = 'images/mute.png';
        muteState = 'mute';
    } else {
        audio.muted = false;

        img.src = 'images/unmute.png';
        muteState = 'unmute';
    }

});

bangButton.addEventListener('click', () => {
    audio.src = 'media/BANG.wav';
    audio.load();

    cancelAnimationFrame(af);
    state = 'play';

    trackName.textContent = 'Bang Bang Baby';
    albumCover.src = 'images/ep_cover.jpg';
});

cloudButton.addEventListener('click', () => {
    audio.src = 'media/CLOUD.wav';
    audio.load();

    requestAnimationFrame(whilePlay);
    state = 'play';

    trackName.textContent = 'Cloud Bridges';
    albumCover.src = 'images/ep_cover.jpg';
});

bitterButton.addEventListener('click', () => {
    audio.src = 'media/BITTER.mp3';
    audio.load();

    cancelAnimationFrame(af);
    state = 'play';

    trackName.textContent = 'Bittersweet';
    albumCover.src = 'images/bitter.JPG';
});

sextraButton.addEventListener('click', () => {
    audio.src = 'media/SEXTRA.wav';
    audio.load();

    requestAnimationFrame(whilePlay);
    state = 'play';

    trackName.textContent = 'Sextraterrestrial';
    albumCover.src = 'images/sextra.jpeg';
});

audio.addEventListener('loadedmetadata', () => {
    audio.pause();
    playPauseBtn.textContent = '▶'
    cancelAnimationFrame(af);
    state = 'play'
})

document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.nav-btn, .view-box').forEach(el => el.classList.remove('is-open'));
        btn.classList.add('is-open');
        document.getElementById(btn.dataset.target).classList.add('is-open')
    });
});

if(audio.readyState > 0) {
    displayDur();
    setMax();
} else {
    audio.addEventListener('loadedmetadata', () => {
        displayDur();
        setMax();
    });
}