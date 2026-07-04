const songImage = document.getElementById("song-image");
const songName = document.getElementById("song-name");
const songArtist = document.getElementById("song-artist");

const songSlider = document.getElementById("slider-song");

const playpauseButton = document.getElementById("playpause-song");
const prevSongButton = document.getElementById("prev-song");
const nextSongButton = document.getElementById("next-song");

const songs = [
  {
    image: ".songs/images/image-1.jpg",
    name: "Teri Kashish",
    artist: "Rahul Sapkal",
    audio: "./songs/rahulsapkal-teri-kashish-romantic-hindi-hip-hop-love-song-lo-fi-rap-ballad-503808.mp3"
  },
  {
    image: ".songs/images/image-2.jpg",
    name: "Teri Ye Adaa",
    artist: "Kontraa",
    audio: "./songs/kontraa-teri-ye-adaa-romantic-song-206526.mp3"
  },
  {
    image: ".songs/images/image-3.jpg",
    name: "Teri Khamoshi",
    artist: "Rahul Sapkal",
    audio: "./songs/rahulsapkal-teri-khamoshi-emotional-romantic-hindi-song-sad-love-ballad-504285.mp3"
  },
];

const audio = document.createElement("audio");
let currentSongIndex = 0;

updateSong();
console.log(audio);
prevSongButton.addEventListener('click', function(){
  if(currentSongIndex == 0){
    return
  }
  currentSongIndex-- ;
  updateSong();
});

playpauseButton.addEventListener('click', function(){
  if(!audio.paused){
    audio.pause();
  }
  else{
    audio.play();
  }
});

nextSongButton.addEventListener('click', function(){
  if (currentSongIndex == songs.length - 1) {
    return
  }
  currentSongIndex++;
  updateSong();
});


function updateSong(){
  const {image, name, artist, audio} = songs[currentSongIndex];
  console.log(image, name, artist, audio);
  songImage.src = image;
  songName.innerText = name
  songArtist.innerText = artist;
  audio.src = audio;

  audio.onloadedmetadata = function(){
    songSlider.value = 0;
    songSlider.max = audio.duration;
  }
};

songSlider.addEventListener('change', function(){
  audio.currentTime = songSlider.value;
});

function moveSlider(){
  songSlider.value = audio.currentTime;
};

setInterval(moveSlider, 1000);