(function () {
  const videoIds = [
    "IH4HVz8e8Kc",
    "GYJJ8fyUcuc",
    "s6cGiUIoJ3E",
    "5R6nvHGMbjs",
    "eX5TTf2WPYo",
    "OMs98ft0v18",
  ];

  function createCardHTML(videoId) {
    return `
          <article class="video-card" data-video="${videoId}">
            <div class="video-wrapper">
              <img src="https://img.youtube.com/vi/${videoId}/hqdefault.jpg" alt="Tattoo design video thumbnail" loading="lazy" />
              <button class="play-btn" aria-label="Play video">▶</button>
            </div>
          </article>
        `;
  }

  function buildTrackHTML(ids) {
    // Create original cards
    const originalCards = ids.map((id) => createCardHTML(id)).join("");
    // Duplicate exactly the same set to allow translateX(-50%) loop
    const duplicatedCards = ids.map((id) => createCardHTML(id)).join("");
    return originalCards + duplicatedCards;
  }

  // Reference to track container
  const track = document.getElementById("videoTrack");

  // Insert all cards into the track
  track.innerHTML = buildTrackHTML(videoIds);

  // ----- Attach click event listeners to every card -----
  function attachVideoEvents() {
    const cards = document.querySelectorAll(".video-card");

    cards.forEach((card) => {
      card.addEventListener("click", function (e) {
        // Prevent if user clicked on an already playing card or clicked inside iframe
        if (this.classList.contains("playing")) return;

        // If the click happened on an iframe (already playing), ignore duplicate action
        if (e.target.tagName === "IFRAME") return;

        const videoId = this.dataset.video;
        if (!videoId) return;

        const wrapper = this.querySelector(".video-wrapper");
        if (!wrapper) return;

        // Mark card as playing and replace content with autoplay iframe
        this.classList.add("playing");

        // Insert iframe with autoplay and modest controls
        wrapper.innerHTML = `
              <iframe
                src="https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1"
                title="YouTube video player"
                allow="autoplay; encrypted-media; picture-in-picture"
                allowfullscreen
                style="border:0; width:100%; height:100%; display:block;">
              </iframe>
            `;
      });
    });
  }

  // Initial attachment
  attachVideoEvents();

  // Optional: If you ever dynamically refresh cards, re-run attachment.
  // In this design we keep the same cards, so no mutation needed.

  // Ensure that when animation loops, the duplicated cards maintain same behavior.
  // (They already have the same dataset and classes, so event listeners work fine.)
})();
