document.addEventListener("DOMContentLoaded", function () {
  // ========================
  // FILTER FUNCTIONALITY
  // ========================
  const filterBtns = document.querySelectorAll(".twg-filter-btn");
  const gridItems = document.querySelectorAll(".twg-grid-item");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      // Remove active class from all buttons
      filterBtns.forEach((b) => b.classList.remove("twg-active-filter"));
      // Add active class to clicked button
      this.classList.add("twg-active-filter");

      const filterValue = this.getAttribute("data-filter");

      gridItems.forEach((item) => {
        if (filterValue === "all") {
          item.classList.remove("twg-hide");
        } else {
          const category = item.getAttribute("data-category");
          if (category === filterValue) {
            item.classList.remove("twg-hide");
          } else {
            item.classList.add("twg-hide");
          }
        }
      });
    });
  });

  // ========================
  // LIGHTBOX FUNCTIONALITY
  // ========================
  const lightbox = document.getElementById("twgLightbox");
  const lightboxImg = document.getElementById("twgLightboxImg");
  const lightboxCounter = document.querySelector(".twg-lightbox-counter");
  const closeBtn = document.querySelector(".twg-lightbox-close");
  const prevBtn = document.querySelector(".twg-lightbox-prev");
  const nextBtn = document.querySelector(".twg-lightbox-next");

  let currentImageIndex = 0;
  let visibleImages = [];

  // Update visible images list
  function updateVisibleImages() {
    visibleImages = Array.from(
      document.querySelectorAll(
        ".twg-grid-item:not(.twg-hide) .twg-img-box img",
      ),
    );
  }

  // Open lightbox
  function openLightbox(index) {
    updateVisibleImages();
    currentImageIndex = index;

    if (visibleImages.length > 0) {
      const imgSrc = visibleImages[currentImageIndex].getAttribute("src");
      lightboxImg.setAttribute("src", imgSrc);
      lightbox.classList.add("twg-lightbox-open");
      document.body.style.overflow = "hidden";
      updateCounter();
    }
  }

  // Close lightbox
  function closeLightbox() {
    lightbox.classList.remove("twg-lightbox-open");
    document.body.style.overflow = "";
  }

  // Update counter
  function updateCounter() {
    lightboxCounter.textContent =
      currentImageIndex + 1 + " / " + visibleImages.length;
  }

  // Next image
  function nextImage() {
    if (visibleImages.length > 0) {
      currentImageIndex = (currentImageIndex + 1) % visibleImages.length;
      const imgSrc = visibleImages[currentImageIndex].getAttribute("src");
      lightboxImg.style.opacity = "0";
      setTimeout(() => {
        lightboxImg.setAttribute("src", imgSrc);
        lightboxImg.style.opacity = "1";
      }, 200);
      updateCounter();
    }
  }

  // Previous image
  function prevImage() {
    if (visibleImages.length > 0) {
      currentImageIndex =
        (currentImageIndex - 1 + visibleImages.length) % visibleImages.length;
      const imgSrc = visibleImages[currentImageIndex].getAttribute("src");
      lightboxImg.style.opacity = "0";
      setTimeout(() => {
        lightboxImg.setAttribute("src", imgSrc);
        lightboxImg.style.opacity = "1";
      }, 200);
      updateCounter();
    }
  }

  // Add click event to all zoom buttons
  document.querySelectorAll(".twg-zoom-btn").forEach((btn, index) => {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      updateVisibleImages();

      // Find the index of this image in visible images
      const img = this.closest(".twg-grid-item").querySelector("img");
      const imgIndex = visibleImages.indexOf(img);
      openLightbox(imgIndex >= 0 ? imgIndex : 0);
    });
  });

  // Add click event to grid items (click anywhere on image)
  document.querySelectorAll(".twg-grid-item").forEach((item, index) => {
    item.addEventListener("click", function (e) {
      if (!e.target.classList.contains("twg-zoom-btn")) {
        updateVisibleImages();
        const img = this.querySelector("img");
        const imgIndex = visibleImages.indexOf(img);
        openLightbox(imgIndex >= 0 ? imgIndex : 0);
      }
    });
  });

  // Close lightbox events
  closeBtn.addEventListener("click", closeLightbox);

  lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // Navigation buttons
  prevBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    prevImage();
  });

  nextBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    nextImage();
  });

  // Keyboard navigation
  document.addEventListener("keydown", function (e) {
    if (!lightbox.classList.contains("twg-lightbox-open")) return;

    if (e.key === "Escape") {
      closeLightbox();
    } else if (e.key === "ArrowRight") {
      nextImage();
    } else if (e.key === "ArrowLeft") {
      prevImage();
    }
  });

  // Touch swipe support for mobile
  let touchStartX = 0;
  let touchEndX = 0;

  lightbox.addEventListener("touchstart", function (e) {
    touchStartX = e.changedTouches[0].screenX;
  });

  lightbox.addEventListener("touchend", function (e) {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  });

  function handleSwipe() {
    const swipeThreshold = 50;
    if (touchEndX < touchStartX - swipeThreshold) {
      nextImage(); // Swipe left
    }
    if (touchEndX > touchStartX + swipeThreshold) {
      prevImage(); // Swipe right
    }
  }
});

document.addEventListener("DOMContentLoaded", function () {
  // FAQ Accordion
  const gfaqQuestions = document.querySelectorAll(".gfaq-question");

  gfaqQuestions.forEach((question) => {
    question.addEventListener("click", function () {
      const currentItem = this.closest(".gfaq-item");
      const answer = currentItem.querySelector(".gfaq-answer");
      const isActive = currentItem.classList.contains("gfaq-active");

      // Close all other FAQ items
      document.querySelectorAll(".gfaq-item.gfaq-active").forEach((item) => {
        if (item !== currentItem) {
          const otherAnswer = item.querySelector(".gfaq-answer");
          item.classList.remove("gfaq-active");
          otherAnswer.style.height = "0px";
        }
      });

      // Toggle current FAQ item
      if (!isActive) {
        // Open
        currentItem.classList.add("gfaq-active");
        const innerContent = answer.querySelector(".gfaq-answer-inner");
        const targetHeight = innerContent.offsetHeight;
        answer.style.height = targetHeight + "px";

        // Set to auto after transition
        answer.addEventListener("transitionend", function handler(e) {
          if (e.propertyName === "height") {
            answer.style.height = "auto";
            answer.removeEventListener("transitionend", handler);
          }
        });
      } else {
        // Close
        answer.style.height = answer.scrollHeight + "px";
        // Force reflow
        answer.offsetHeight;
        answer.style.height = "0px";
        currentItem.classList.remove("gfaq-active");
      }
    });
  });
});
