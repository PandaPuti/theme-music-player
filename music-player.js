const songImage = document.getElementById("song-image");
const songName = document.getElementById("song-name");
const songArtist = document.getElementById("song-artist");

const songSlider = document.getElementById("slider-song");

const playpauseButton = document.getElementById("playpause-song");
const prevSongButton = document.getElementById("prev-song");
const nextSongButton = document.getElementById("next-song");

const theme = document.getElementById("theme-bg");
const musicPlayer = document.getElementById("music-player");

const songs = [
  {
    image: "./songs/images/image-1.jpg",
    name: "Teri Kashish",
    artist: "Rahul Sapkal",
    audio: "./songs/rahulsapkal-teri-kashish-romantic-hindi-hip-hop-love-song-lo-fi-rap-ballad-503808.mp3",
    mood: "love"
  },
  {
    image: "./songs/images/image-2.jpg",
    name: "Teri Ye Adaa",
    artist: "Kontraa",
    audio: "./songs/kontraa-teri-ye-adaa-romantic-song-206526.mp3",
    mood: "love"
  },
  {
    image: "./songs/images/image-3.jpg",
    name: "Teri Khamoshi",
    artist: "Rahul Sapkal",
    audio: "./songs/rahulsapkal-teri-khamoshi-emotional-romantic-hindi-song-sad-love-ballad-504285.mp3",
    mood: "sad"
  },
];

const audioElement = document.createElement("audio");
let currentSongIndex = 0;

updateSong();

prevSongButton.addEventListener('click', function(){
  if(currentSongIndex == 0){
    return
  }
  currentSongIndex-- ;
  updateSong();
  audioElement.play();
});

playpauseButton.addEventListener('click', function(){
  if(!audioElement.paused){
    audioElement.pause();
    playpauseButton.classList.remove("fa-circle-play");
    playpauseButton.classList.add("fa-circle-pause");
  }
  else{
    audioElement.play();
    playpauseButton.classList.remove("fa-circle-pause");
    playpauseButton.classList.add("fa-circle-play");
  }
});

nextSongButton.addEventListener('click', function(){
  if (currentSongIndex == songs.length - 1) {
    return
  }
  currentSongIndex++;
  updateSong();
  audioElement.play();
});


function updateSong(){
  const {image, name, artist, audio, mood} = songs[currentSongIndex];

  songImage.src = image;
  songName.innerText = name
  songArtist.innerText = artist;
  audioElement.src = audio;

  audioElement.onloadedmetadata = function(){
    songSlider.value = 0;
    songSlider.max = audioElement.duration;
  }
  
  // Dynamically update the background particles!
  updateParticleImage(mood);
};

songSlider.addEventListener('change', function(){
  audioElement.currentTime = songSlider.value;
});

function moveSlider(){
  songSlider.value = audioElement.currentTime;
};

setInterval(moveSlider, 1000);

function updateParticleImage(mood) {
  let imageUrl = "";

  // 1. Define which image goes with which mood
  if (mood === "love") {
    imageUrl = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23ff9a9e'><path d='M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z'/></svg>"; // Path to your heart image
    theme.style.backgroundImage = "linear-gradient(to top, #ff9a9e 0%, #fecfef 99%, #fecfef 100%)" ;
    musicPlayer.style.backgroundColor = "#fecfef";
  } else if (mood === "sad") {
    imageUrl = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23a1c4fd'><path d='M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM9 22l-1 2h2zm4 0l-1 2h2zm4 0l-1 2h2z'/></svg>";  // Path to your broken heart/rain image

    theme.style.backgroundImage = "linear-gradient(to top, #09203f 0%, #537895 100%)" ;
    musicPlayer.style.backgroundColor = "#2A5298";
  } else {
    imageUrl = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23ff9a9e'><path d='M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z'/></svg>";
    theme.style.backgroundImage = "linear-gradient(to top, #ff9a9e 0%, #fecfef 99%, #fecfef 100%)" ;
    musicPlayer.style.backgroundColor = "#fecfef";
  }

  // 2. Check if particles.js is already initialized
  if (window.pJSDom && window.pJSDom.length > 0) {
    // Update the image source inside the active particles configuration
    window.pJSDom[0].pJS.particles.shape.image.src = imageUrl;
    
    // Refresh the particles to apply the new image immediately
    window.pJSDom[0].pJS.fn.particlesRefresh();
  } else {
    // Fallback: If particles haven't loaded yet, initialize it normally
    initParticles(imageUrl);
  }
};

