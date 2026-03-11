const songs = [
    { title: "Sitara", artist: "Rose", src: "songs/song1.mp3", cover: "songs/cover1.jpg" },
    { title: "Guitar", artist: "Labid Khan", src: "songs/song2.mp3", cover: "songs/cover2.jpg" },
    { title: "Piano", artist: "Nusrat Jahan", src: "songs/song3.mp3", cover: "songs/cover3.jpg" }
  ];
  
  const audio = document.getElementById('audio');
  const playBtn = document.getElementById('play');
  const prevBtn = document.getElementById('prev');
  const nextBtn = document.getElementById('next');
  const shuffleBtn = document.getElementById('shuffle');
  const repeatBtn = document.getElementById('repeat');
  
  const songTitle = document.getElementById('song-title');
  const songArtist = document.getElementById('song-artist');
  const coverImg = document.getElementById('cover');
  const progressBar = document.getElementById('progress-bar');
  const currentTimeEl = document.getElementById('current-time');
  const durationEl = document.getElementById('duration');
  const volumeBar = document.getElementById('volume-bar');
  const playlistEl = document.getElementById('playlist');
  
  let currentSong = 0;
  let isPlaying = false;
  let shuffle = false;
  let repeat = false;
  

  songs.forEach((song, index) => {
    const li = document.createElement('li');
    li.textContent = `${song.title} - ${song.artist}`;
    li.addEventListener('click', () => {
      currentSong = index;
      loadSong(currentSong);
      playSong();
    });
    playlistEl.appendChild(li);
  });
  
 
  function loadSong(index) {
    const song = songs[index];
    audio.src = song.src;
    songTitle.textContent = song.title;
    songArtist.textContent = song.artist;
    coverImg.src = song.cover;
    updatePlaylistUI();
  }
  
  
  function playSong() {
    audio.play();
    isPlaying = true;
    playBtn.innerHTML = '&#10074;&#10074;';
    coverImg.classList.add('playing');
  }
  
  function pauseSong() {
    audio.pause();
    isPlaying = false;
    playBtn.innerHTML = '&#9658;';
    coverImg.classList.remove('playing');
  }
  
  
  function nextSong() {
    if (shuffle) {
      currentSong = Math.floor(Math.random() * songs.length);
    } else {
      currentSong = (currentSong + 1) % songs.length;
    }
    loadSong(currentSong);
    playSong();
  }
  
  function prevSong() {
    currentSong = (currentSong - 1 + songs.length) % songs.length;
    loadSong(currentSong);
    playSong();
  }
  
  
  playBtn.addEventListener('click', () => isPlaying ? pauseSong() : playSong());
  nextBtn.addEventListener('click', nextSong);
  prevBtn.addEventListener('click', prevSong);
  
  
  shuffleBtn.addEventListener('click', () => shuffle = !shuffle);
  repeatBtn.addEventListener('click', () => repeat = !repeat);
  
 
  audio.addEventListener('timeupdate', () => {
    const { currentTime, duration } = audio;
    progressBar.value = (currentTime / duration) * 100 || 0;
    currentTimeEl.textContent = formatTime(currentTime);
    durationEl.textContent = formatTime(duration);
  });
  
  
  progressBar.addEventListener('input', () => audio.currentTime = (progressBar.value/100) * audio.duration);
  
  
  volumeBar.addEventListener('input', () => audio.volume = volumeBar.value);
  
  
  audio.addEventListener('ended', () => repeat ? playSong() : nextSong());
  
 
  function formatTime(time) {
    if (isNaN(time)) return '0:00';
    const minutes = Math.floor(time/60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds<10 ? '0'+seconds : seconds}`;
  }
  
  
  function updatePlaylistUI() {
    document.querySelectorAll('#playlist li').forEach((li, index) => {
      li.classList.toggle('active', index === currentSong);
    });
  }
  
  
  loadSong(currentSong);