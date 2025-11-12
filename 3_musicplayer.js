 const songs = [
      { title: "Acoustic Breeze", src: "https://www.bensound.com/bensound-music/bensound-acousticbreeze.mp3" },
      { title: "Creative Minds", src: "https://www.bensound.com/bensound-music/bensound-creativeminds.mp3" },
      { title: "Sunny", src: "https://www.bensound.com/bensound-music/bensound-sunny.mp3" }
    ];

    let currentSong = 0;
    const audio = document.getElementById("audio");
    const songTitle = document.getElementById("songTitle");
    const timeDisplay = document.getElementById("time");
    const playBtn = document.getElementById("playBtn");
    const pauseBtn = document.getElementById("pauseBtn");
    const stopBtn = document.getElementById("stopBtn");
    const nextBtn = document.getElementById("nextBtn");
    const prevBtn = document.getElementById("prevBtn");
    const volumeSlider = document.getElementById("volume");

    // Load the current song
    function loadSong(index) {
      audio.src = songs[index].src;
      songTitle.textContent = "Song: " + songs[index].title;
    }

    // Play song
    function playSong() {
      audio.play();
    }

    // Pause song
    function pauseSong() {
      audio.pause();  // ✅ this now correctly pauses playback
    }

    // Stop song
    function stopSong() {
      audio.pause();
      audio.currentTime = 0; // resets to start
    }

    // Next song
    function nextSong() {
      currentSong = (currentSong + 1) % songs.length;
      loadSong(currentSong);
      playSong();
    }

    // Previous song
    function prevSong() {
      currentSong = (currentSong - 1 + songs.length) % songs.length;
      loadSong(currentSong);
      playSong();
    }

    // Update current time and duration
    function updateTime() {
      const current = formatTime(audio.currentTime);
      const duration = formatTime(audio.duration);
      timeDisplay.textContent = `${current} / ${duration}`;
    }

    // Format seconds to mm:ss
    function formatTime(seconds) {
      if (isNaN(seconds)) return "00:00";
      const mins = Math.floor(seconds / 60);
      const secs = Math.floor(seconds % 60);
      return `${mins < 10 ? "0" + mins : mins}:${secs < 10 ? "0" + secs : secs}`;
    }

    // Volume control
    volumeSlider.addEventListener("input", () => {
      audio.volume = volumeSlider.value;
    });

    // Event listeners
    playBtn.addEventListener("click", playSong);
    pauseBtn.addEventListener("click", pauseSong);
    stopBtn.addEventListener("click", stopSong);
    nextBtn.addEventListener("click", nextSong);
    prevBtn.addEventListener("click", prevSong);
    audio.addEventListener("timeupdate", updateTime);
    audio.addEventListener("ended", nextSong);

    // Initialize first song
    loadSong(currentSong);