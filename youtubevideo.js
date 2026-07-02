document.addEventListener("DOMContentLoaded", function () {
  const track = document.getElementById("wabtVideoTrack");
  const slides = track.querySelectorAll(".wabt-video-slide");
  const prevBtn = document.getElementById("wabtVideoPrev");
  const nextBtn = document.getElementById("wabtVideoNext");
  const dotsContainer = document.getElementById("wabtVideoDots");

  // Modal elements
  const videoModal = document.getElementById("wabtVideoModal");
  const videoIframe = document.getElementById("wabtVideoIframe");
  const modalClose = document.getElementById("wabtModalClose");

  let currentIndex = 0;
  let autoScrollInterval;
  let cardsPerView = 3;
  let isTransitioning = false;

  // ========================
  // CAROUSEL FUNCTIONS
  // ========================

  // Get cards per view based on screen size
  function getCardsPerView() {
    const width = window.innerWidth;
    if (width <= 480) return 1;
    if (width <= 768) return 1;
    if (width <= 991) return 2;
    return 3;
  }

  // Create navigation dots
  function createDots() {
    dotsContainer.innerHTML = "";
    cardsPerView = getCardsPerView();
    const totalDots = Math.ceil(slides.length / cardsPerView);

    for (let i = 0; i < totalDots; i++) {
      const dot = document.createElement("button");
      dot.classList.add("wabt-video-dot");
      dot.setAttribute("aria-label", "Slide group " + (i + 1));
      if (i === 0) dot.classList.add("wabt-dot-active");

      dot.addEventListener("click", function () {
        goToGroup(i);
        resetAutoScroll();
      });

      dotsContainer.appendChild(dot);
    }
  }

  // Update active dot
  function updateDots() {
    const dots = document.querySelectorAll(".wabt-video-dot");
    const activeGroup = Math.floor(currentIndex / cardsPerView);

    dots.forEach((dot, index) => {
      if (index === activeGroup) {
        dot.classList.add("wabt-dot-active");
      } else {
        dot.classList.remove("wabt-dot-active");
      }
    });
  }

  // Get slide width including gap
  function getSlideWidth() {
    if (slides.length === 0) return 0;
    const gap = parseInt(window.getComputedStyle(track).gap) || 25;
    return slides[0].offsetWidth + gap;
  }

  // Go to specific group
  function goToGroup(groupIndex) {
    cardsPerView = getCardsPerView();
    const maxGroups = Math.ceil(slides.length / cardsPerView) - 1;

    // Handle boundaries
    if (groupIndex < 0) {
      groupIndex = maxGroups;
    } else if (groupIndex > maxGroups) {
      groupIndex = 0;
    }

    currentIndex = groupIndex * cardsPerView;

    // Ensure we don't exceed slide count
    if (currentIndex >= slides.length) {
      currentIndex = Math.max(0, slides.length - cardsPerView);
    }

    moveToSlide(currentIndex);
    updateDots();
  }

  // Move to specific slide index
  function moveToSlide(index) {
    if (isTransitioning) return;
    isTransitioning = true;

    const slideWidth = getSlideWidth();
    track.style.transform = `translateX(-${index * slideWidth}px)`;

    setTimeout(() => {
      isTransitioning = false;
    }, 600);
  }

  // Next slide
  function nextSlide() {
    if (isTransitioning) return;

    cardsPerView = getCardsPerView();
    const maxIndex = Math.max(0, slides.length - cardsPerView);

    // If at end, go to start
    if (currentIndex + cardsPerView >= slides.length) {
      currentIndex = 0;
    } else {
      currentIndex += cardsPerView;
    }

    // Safety check
    if (currentIndex > maxIndex) {
      currentIndex = maxIndex;
    }

    moveToSlide(currentIndex);
    updateDots();
  }

  // Previous slide
  function prevSlide() {
    if (isTransitioning) return;

    cardsPerView = getCardsPerView();
    const maxIndex = Math.max(0, slides.length - cardsPerView);

    // If at start, go to end
    if (currentIndex - cardsPerView < 0) {
      currentIndex = maxIndex;
    } else {
      currentIndex -= cardsPerView;
    }

    // Safety check
    if (currentIndex < 0) {
      currentIndex = 0;
    }

    moveToSlide(currentIndex);
    updateDots();
  }

  // ========================
  // AUTO SCROLL
  // ========================

  function startAutoScroll() {
    stopAutoScroll();
    autoScrollInterval = setInterval(() => {
      nextSlide();
    }, 3500);
  }

  function stopAutoScroll() {
    if (autoScrollInterval) {
      clearInterval(autoScrollInterval);
      autoScrollInterval = null;
    }
  }

  function resetAutoScroll() {
    stopAutoScroll();
    startAutoScroll();
  }

  // ========================
  // BUTTON EVENTS
  // ========================

  if (prevBtn) {
    prevBtn.addEventListener("click", function (e) {
      e.preventDefault();
      prevSlide();
      resetAutoScroll();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", function (e) {
      e.preventDefault();
      nextSlide();
      resetAutoScroll();
    });
  }

  // ========================
  // TOUCH & SWIPE
  // ========================

  let touchStartX = 0;
  let touchStartY = 0;
  let touchEndX = 0;
  let touchEndY = 0;

  if (track) {
    track.addEventListener(
      "touchstart",
      function (e) {
        touchStartX = e.changedTouches[0].screenX;
        touchStartY = e.changedTouches[0].screenY;
        stopAutoScroll();
      },
      { passive: true },
    );

    track.addEventListener(
      "touchend",
      function (e) {
        touchEndX = e.changedTouches[0].screenX;
        touchEndY = e.changedTouches[0].screenY;
        handleSwipe();
        startAutoScroll();
      },
      { passive: true },
    );
  }

  function handleSwipe() {
    const diffX = touchStartX - touchEndX;
    const diffY = touchStartY - touchEndY;

    // Only trigger if horizontal swipe is greater than vertical
    if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
      if (diffX > 0) {
        nextSlide(); // Swipe left
      } else {
        prevSlide(); // Swipe right
      }
    }
  }

  // ========================
  // MOUSE DRAG
  // ========================

  let isDragging = false;
  let startPosX = 0;
  let currentTranslate = 0;
  let prevTranslate = 0;

  if (track) {
    track.addEventListener("mousedown", function (e) {
      isDragging = true;
      startPosX = e.pageX;
      track.style.transition = "none";
      stopAutoScroll();
      prevTranslate = -currentIndex * getSlideWidth();
    });

    track.addEventListener("mousemove", function (e) {
      if (!isDragging) return;
      e.preventDefault();
      currentTranslate = prevTranslate + (e.pageX - startPosX);
      track.style.transform = `translateX(${currentTranslate}px)`;
    });

    track.addEventListener("mouseup", function () {
      if (!isDragging) return;
      isDragging = false;
      track.style.transition =
        "transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)";

      const movedBy = currentTranslate - prevTranslate;
      const slideWidth = getSlideWidth();

      if (Math.abs(movedBy) > 100) {
        if (movedBy < 0) {
          nextSlide();
        } else {
          prevSlide();
        }
      } else {
        moveToSlide(currentIndex);
      }

      startAutoScroll();
    });

    track.addEventListener("mouseleave", function () {
      if (isDragging) {
        isDragging = false;
        track.style.transition =
          "transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)";
        moveToSlide(currentIndex);
        startAutoScroll();
      }
    });

    // Pause on hover
    track.addEventListener("mouseenter", function () {
      stopAutoScroll();
    });

    track.addEventListener("mouseleave", function () {
      if (!isDragging) {
        startAutoScroll();
      }
    });
  }

  // ========================
  // VIDEO MODAL FUNCTIONS
  // ========================

  function openVideo(videoUrl) {
    if (!videoUrl || videoUrl.includes("YOUR_VIDEO_ID")) {
      console.log(
        "Please add your YouTube video ID in data-video-url attribute",
      );
      return;
    }

    // Build YouTube URL with autoplay
    let finalUrl = videoUrl;
    if (videoUrl.includes("youtube.com/embed/")) {
      if (videoUrl.includes("?")) {
        finalUrl = videoUrl + "&autoplay=1&rel=0&modestbranding=1";
      } else {
        finalUrl = videoUrl + "?autoplay=1&rel=0&modestbranding=1";
      }
    }

    videoIframe.src = finalUrl;
    videoModal.classList.add("wabt-modal-open");
    document.body.style.overflow = "hidden";
    stopAutoScroll();
  }

  function closeVideo() {
    videoIframe.src = "";
    videoModal.classList.remove("wabt-modal-open");
    document.body.style.overflow = "";
    startAutoScroll();
  }

  // Click on video cards to open modal
  document.querySelectorAll(".wabt-video-card").forEach(function (card) {
    card.addEventListener("click", function (e) {
      // Don't trigger if dragging
      if (isDragging) return;

      const videoUrl = this.getAttribute("data-video-url");
      if (videoUrl) {
        openVideo(videoUrl);
      }
    });
  });

  // Modal close button
  if (modalClose) {
    modalClose.addEventListener("click", function (e) {
      e.stopPropagation();
      closeVideo();
    });
  }

  // Close on backdrop click
  if (videoModal) {
    videoModal.addEventListener("click", function (e) {
      if (
        e.target === videoModal ||
        e.target.classList.contains("wabt-video-modal-bg")
      ) {
        closeVideo();
      }
    });
  }

  // Close on Escape key
  document.addEventListener("keydown", function (e) {
    if (
      e.key === "Escape" &&
      videoModal &&
      videoModal.classList.contains("wabt-modal-open")
    ) {
      closeVideo();
    }
  });

  // ========================
  // RESIZE HANDLER
  // ========================

  let resizeTimeout;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(function () {
      const oldCardsPerView = cardsPerView;
      cardsPerView = getCardsPerView();

      // Recalculate if cards per view changed
      if (oldCardsPerView !== cardsPerView) {
        createDots();
      }

      // Reset position
      currentIndex = Math.floor(currentIndex / cardsPerView) * cardsPerView;
      if (currentIndex >= slides.length) {
        currentIndex = Math.max(0, slides.length - cardsPerView);
      }

      moveToSlide(currentIndex);
      updateDots();
    }, 300);
  });

  // ========================
  // INITIALIZATION
  // ========================

  function init() {
    if (slides.length === 0) {
      console.warn("No video slides found");
      return;
    }

    cardsPerView = getCardsPerView();
    createDots();
    moveToSlide(0);
    updateDots();
    startAutoScroll();

    console.log(
      "Video carousel initialized with " +
        slides.length +
        " slides, showing " +
        cardsPerView +
        " per view",
    );
  }

  // Start the carousel
  init();
});
