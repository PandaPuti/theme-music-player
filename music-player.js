const songImage = document.getElementById("song-image");
const songName = document.getElementById("song-name");
const songArtist = document.getElementById("song-artist");

const songSlider = document.getElementById("slider-song");

const playpauseButton = document.getElementById("playpause-song");
const prevSongButton = document.getElementById("prev-song");
const nextSongButton = document.getElementById("next-song");

const songs = [
  {
    image: ".songs/image/image-1.jpg",
    name: "Teri Kashish",
    artist: "Rahul Sapkal",
    audio: "./songs/rahulsapkal-teri-kashish-romantic-hindi-hip-hop-love-song-lo-fi-rap-ballad-503808.mp3"
  },
  {
    image: ".songs/image/image-2.jpg",
    name: "Teri Ye Adaa",
    artist: "Kontraa",
    audio: "./songs/kontraa-teri-ye-adaa-romantic-song-206526.mp3"
  },
  {
    image: ".songs/image/image-3.jpg",
    name: "Teri Khamoshi",
    artist: "Rahul Sapkal",
    audio: "./songs/rahulsapkal-teri-khamoshi-emotional-romantic-hindi-song-sad-love-ballad-504285.mp3"
  },
];

const audio = document.createElement("audio");
let currentSongIndex = 0;