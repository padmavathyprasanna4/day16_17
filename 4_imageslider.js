const slides = document.getElementById('slides');
  const thumbnails = document.getElementById('thumbnails').children;
  const totalSlides = slides.children.length;
  let index = 0;
  let interval = null;

  function updateSlider() {
    slides.style.transform = `translateX(-${index * 100}%)`;
    Array.from(thumbnails).forEach((thumb, i) => {
      thumb.classList.toggle('active', i === index);
    });
  }

  function nextSlide() {
    index = (index + 1) % totalSlides;
    updateSlider();
  }

  function prevSlide() {
    index = (index - 1 + totalSlides) % totalSlides;
    updateSlider();
  }

  // Event listeners for buttons
  document.getElementById('next').addEventListener('click', () => {
    nextSlide();
    resetInterval();
  });

  document.getElementById('prev').addEventListener('click', () => {
    prevSlide();
    resetInterval();
  });

  // Event listeners for thumbnails
  Array.from(thumbnails).forEach((thumb, i) => {
    thumb.addEventListener('click', () => {
      index = i;
      updateSlider();
      resetInterval();
    });
  });

  // Auto slide every 3 seconds
  function startInterval() {
    interval = setInterval(nextSlide, 3000);
  }

  function resetInterval() {
    clearInterval(interval);
    startInterval();
  }

  // Initialize
  updateSlider();
  startInterval();