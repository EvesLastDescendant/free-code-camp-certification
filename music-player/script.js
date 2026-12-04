import {allSongs} from "./data.js";
const playlistSongs = document.getElementById("playlist-songs");
const playButton = document.getElementById("play");
const pauseButton = document.getElementById("pause");
const nextButton = document.getElementById("next");
const previousButton = document.getElementById("previous");
const playingSong = document.getElementById("player-song-title");
const songArtist = document.getElementById("player-song-artist");
const userData = {
    songs: allSongs,
    currentSong: null,
    songCurrentTime: 0,
};

const audio = new Audio();

audio.addEventListener("ended", playNextSong);

const songs = document.querySelectorAll(".playlist-song");

function playSong(songId, start = true) {
    const song = userData.songs.find((song) => song.id === songId);
    audio.src = song.src;
    audio.title = song.title;
    if (userData.currentSong === null || start) {
        audio.currentTime = 0;
    } else {
        audio.currentTime = userData.songCurrentTime;
    }
    playButton.classList.add("playing");
    userData.currentSong = song;
    setPlayerDisplay();
    highlightCurrentSong();
    setPlayButtonAccessibleText();
    audio.play().then(r => console.info(r || "song playing"));
}

function pauseSong() {
    userData.songCurrentTime = audio.currentTime;
    playButton.classList.remove("playing");
    audio.pause();
}

function setPlayerDisplay() {
    playingSong.textContent = userData.currentSong?.title || "";
    songArtist.textContent = userData.currentSong?.artist || "";
}

function highlightCurrentSong() {
    const previousCurrentSong = document.querySelector(".playlist-song[aria-current='true']");
    if (previousCurrentSong) {
        previousCurrentSong.removeAttribute("aria-current");
    }
    const songToHighlight = document.getElementById(`song-${userData.currentSong?.id}`);
    songToHighlight?.setAttribute("aria-current", "true");
}

function setPlayButtonAccessibleText() {
    playButton.setAttribute("aria-label", userData.currentSong === null ? 'Play' : `Play ${userData.currentSong.title}`);
}

playButton.addEventListener("click", () => {
    if (userData.currentSong === null) {
        playSong(userData.songs[0].id);
    } else {
        playSong(userData.currentSong.id, false);
    }
});

pauseButton.addEventListener("click", pauseSong);

songs.forEach((song) => {
    const button = song.querySelector("button");
    const n = Number(song.id.split("-")[1]);
    button.addEventListener("click", () => {
        playSong(n);
    });
});

function getCurrentSongIndex() {
    return userData.songs.indexOf(userData.currentSong) || null;
}

function getNextSong() {
    return userData.songs[getCurrentSongIndex() + 1];
}

function getPreviousSong() {
    return userData.songs[getCurrentSongIndex() - 1] || undefined;
}

function playNextSong() {
    if (userData.currentSong === null) {
        playSong(userData.songs[0].id);
        return;
    }
    if (userData.currentSong && getCurrentSongIndex() !== userData.songs.length -1 ) {
        userData.currentSong = getNextSong();
        playSong(userData.currentSong.id);
    } else {
        userData.currentSong = null;
        userData.songCurrentTime = 0;
        setPlayerDisplay();
        highlightCurrentSong();
        setPlayButtonAccessibleText();
        pauseSong();
    }
}

function playPreviousSong() {
    if (userData.currentSong === null) return;
    const prevSong = getPreviousSong();
    if (prevSong === undefined) {
        playSong(userData.songs[0].id);
    } else {
        userData.currentSong = prevSong;
        playSong(userData.currentSong.id);
    }
}

nextButton.addEventListener("click", playNextSong);
previousButton.addEventListener("click", playPreviousSong);