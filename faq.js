document.addEventListener("DOMContentLoaded", function () {
  const faqQuestions = document.querySelectorAll(".faq-question");

  faqQuestions.forEach((question) => {
    question.addEventListener("click", function () {
      const currentItem = this.parentElement;
      const answer = currentItem.querySelector(".faq-answer");
      const isActive = currentItem.classList.contains("active");

      // Close all other FAQ items with animation
      document.querySelectorAll(".faq-item").forEach((faq) => {
        if (faq !== currentItem && faq.classList.contains("active")) {
          const otherAnswer = faq.querySelector(".faq-answer");

          // Collapse other items
          otherAnswer.style.maxHeight = otherAnswer.scrollHeight + "px";

          // Force reflow
          otherAnswer.offsetHeight;

          // Animate to 0
          otherAnswer.style.maxHeight = "0px";

          // Remove active class after animation
          setTimeout(() => {
            faq.classList.remove("active");
            otherAnswer.style.maxHeight = "";
          }, 500);
        }
      });

      // Toggle current FAQ item
      if (!isActive) {
        // Opening
        currentItem.classList.add("active");

        // Set max-height to actual content height
        answer.style.maxHeight = answer.scrollHeight + "px";

        // Clean up after animation completes
        answer.addEventListener("transitionend", function handler() {
          answer.style.maxHeight = "none";
          answer.removeEventListener("transitionend", handler);
        });
      } else {
        // Closing - set current height first
        answer.style.maxHeight = answer.scrollHeight + "px";

        // Force reflow
        answer.offsetHeight;

        // Animate to 0
        answer.style.maxHeight = "0px";

        // Remove active class after animation
        setTimeout(() => {
          currentItem.classList.remove("active");
          answer.style.maxHeight = "";
        }, 500);
      }
    });
  });
});
