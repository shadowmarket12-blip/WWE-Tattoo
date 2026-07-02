document.addEventListener("DOMContentLoaded", function () {
  const wfaqQuestions = document.querySelectorAll(".wfaq-question");

  wfaqQuestions.forEach((question) => {
    question.addEventListener("click", function () {
      const currentItem = this.closest(".wfaq-item");
      const answer = currentItem.querySelector(".wfaq-answer");
      const answerWrap = answer.querySelector(".wfaq-answer-wrap");
      const isActive = currentItem.classList.contains("wfaq-active");

      // Close all other FAQ items
      document.querySelectorAll(".wfaq-item.wfaq-active").forEach((faq) => {
        if (faq !== currentItem) {
          const otherAnswer = faq.querySelector(".wfaq-answer");

          // Animate close
          otherAnswer.style.height = otherAnswer.scrollHeight + "px";
          otherAnswer.offsetHeight; // Force reflow
          otherAnswer.style.height = "0px";

          faq.classList.remove("wfaq-active");
        }
      });

      // Toggle current FAQ item
      if (!isActive) {
        // OPEN
        currentItem.classList.add("wfaq-active");

        // Get actual content height
        const targetHeight = answerWrap.offsetHeight;
        answer.style.height = targetHeight + "px";

        // Clean up after animation
        const handleTransitionEnd = function (e) {
          if (e.propertyName === "height") {
            answer.style.height = "auto";
            answer.removeEventListener("transitionend", handleTransitionEnd);
          }
        };

        answer.addEventListener("transitionend", handleTransitionEnd);
      } else {
        // CLOSE
        answer.style.height = answer.scrollHeight + "px";
        answer.offsetHeight; // Force reflow
        answer.style.height = "0px";

        currentItem.classList.remove("wfaq-active");
      }
    });
  });
});
