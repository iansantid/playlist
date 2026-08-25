const songs = [
    {
        name: "Don't Cry",
        band: "Guns N' Roses",
        file: "songs/Guns_N_Roses_-_Don_t_Cry_Alternate_Lyrics_2022_Remaster_(mp3.pm).mp3",
        cover: "imagens/D_NQ_NP_734513-MLA99533826312_122025-O.webp"
    },

    {
        name: "Minha próxima música",
        band: "Outro artista",
        file: "songs/proxima-musica.mp3",
        cover: "imagens/proxima-capa.jpg"
    }
];

let currentSong = 0;

let isPlaying = false;

let isShuffle = false;

let isRepeat = false;


const song = document.getElementById("song");

const playButton = document.getElementById("play");

const previousButton = document.getElementById("previous");

const nextButton = document.getElementById("next");

const shuffleButton = document.getElementById("shuffle");

const repeatButton = document.getElementById("repeat");

const likeButton = document.getElementById("like");

const cover = document.getElementById("cover");

const songName = document.getElementById("song-name");

const bandName = document.getElementById("band-name");

const progressBar = document.getElementById("progress-bar");

const currentProgress = document.getElementById("current-progress");

const currentTime = document.getElementById("current-time");

const duration = document.getElementById("duration");

const volume = document.getElementById("volume");

const musicContainer = document.querySelector(".music-container");

const playlistItems = document.querySelectorAll(".playlist-item");


// -------------------------
// CARREGAR MÚSICA
// -------------------------

function loadSong(index) {

    const selectedSong = songs[index];

    song.src = selectedSong.file;

    cover.src = selectedSong.cover;

    songName.textContent = selectedSong.name;

    bandName.textContent = selectedSong.band;

    playlistItems.forEach(item => {
        item.classList.remove("active");
    });

    if (playlistItems[index]) {
        playlistItems[index].classList.add("active");
    }

}


// -------------------------
// PLAY
// -------------------------

function playSong() {

    song.play();

    isPlaying = true;

    playButton.innerHTML =
        '<i class="bi bi-pause-circle-fill"></i>';

    musicContainer.classList.add("playing");
}


// -------------------------
// PAUSE
// -------------------------

function pauseSong() {

    song.pause();

    isPlaying = false;

    playButton.innerHTML =
        '<i class="bi bi-play-circle-fill"></i>';

    musicContainer.classList.remove("playing");
}


// -------------------------
// PLAY / PAUSE
// -------------------------

playButton.addEventListener("click", () => {

    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }

});


// -------------------------
// PRÓXIMA
// -------------------------

function nextSong() {

    if (isShuffle) {

        currentSong =
            Math.floor(Math.random() * songs.length);

    } else {

        currentSong++;

        if (currentSong >= songs.length) {
            currentSong = 0;
        }

    }

    loadSong(currentSong);

    playSong();
}

nextButton.addEventListener("click", nextSong);


// -------------------------
// ANTERIOR
// -------------------------

previousButton.addEventListener("click", () => {

    currentSong--;

    if (currentSong < 0) {
        currentSong = songs.length - 1;
    }

    loadSong(currentSong);

    playSong();

});


// -------------------------
// SHUFFLE
// -------------------------

shuffleButton.addEventListener("click", () => {

    isShuffle = !isShuffle;

    shuffleButton.classList.toggle(
        "active",
        isShuffle
    );

});


// -------------------------
// REPEAT
// -------------------------

repeatButton.addEventListener("click", () => {

    isRepeat = !isRepeat;

    repeatButton.classList.toggle(
        "active",
        isRepeat
    );

});


// -------------------------
// MÚSICA TERMINOU
// -------------------------

song.addEventListener("ended", () => {

    if (isRepeat) {

        song.currentTime = 0;

        playSong();

    } else {

        nextSong();

    }

});


// -------------------------
// ATUALIZAR PROGRESSO
// -------------------------

song.addEventListener("timeupdate", () => {

    if (!song.duration) return;

    const progress =
        (song.currentTime / song.duration) * 100;

    currentProgress.style.width =
        `${progress}%`;

    currentTime.textContent =
        formatTime(song.currentTime);

});


// -------------------------
// DURAÇÃO
// -------------------------

song.addEventListener("loadedmetadata", () => {

    duration.textContent =
        formatTime(song.duration);

});


// -------------------------
// CLICAR NA BARRA
// -------------------------

progressBar.addEventListener("click", (event) => {

    const width =
        progressBar.clientWidth;

    const clickX =
        event.offsetX;

    song.currentTime =
        (clickX / width) * song.duration;

});


// -------------------------
// FORMATAR TEMPO
// -------------------------

function formatTime(time) {

    if (isNaN(time)) {
        return "0:00";
    }

    const minutes =
        Math.floor(time / 60);

    const seconds =
        Math.floor(time % 60)
        .toString()
        .padStart(2, "0");

    return `${minutes}:${seconds}`;

}


// -------------------------
// VOLUME
// -------------------------

volume.addEventListener("input", () => {

    song.volume = volume.value;

});


// -------------------------
// FAVORITO
// -------------------------

likeButton.addEventListener("click", () => {

    likeButton.classList.toggle("liked");

    const icon =
        likeButton.querySelector("i");

    icon.classList.toggle("bi-heart");

    icon.classList.toggle("bi-heart-fill");

});


// -------------------------
// CLICAR NA PLAYLIST
// -------------------------

playlistItems.forEach(item => {

    item.addEventListener("click", () => {

        currentSong =
            Number(item.dataset.index);

        loadSong(currentSong);

        playSong();

    });

});


// -------------------------
// INICIALIZAÇÃO
// -------------------------

loadSong(currentSong);

song.volume = 1;