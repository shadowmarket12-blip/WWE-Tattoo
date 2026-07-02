document.addEventListener("DOMContentLoaded", function () {
  const faqQuestions = document.querySelectorAll(".tsrv-faq-question");

  faqQuestions.forEach((question) => {
    question.addEventListener("click", function () {
      const currentItem = this.closest(".tsrv-faq-item");
      const answer = currentItem.querySelector(".tsrv-faq-answer");
      const isActive = currentItem.classList.contains("tsrv-active");

      document
        .querySelectorAll(".tsrv-faq-item.tsrv-active")
        .forEach((item) => {
          const otherAnswer = item.querySelector(".tsrv-faq-answer");
          item.classList.remove("tsrv-active");
          otherAnswer.style.height = "0px";
        });

      if (!isActive) {
        currentItem.classList.add("tsrv-active");
        const innerContent = answer.querySelector(".tsrv-faq-answer-inner");
        answer.style.height = innerContent.offsetHeight + "px";

        answer.addEventListener("transitionend", function handler(e) {
          if (e.propertyName === "height") {
            answer.style.height = "auto";
            answer.removeEventListener("transitionend", handler);
          }
        });
      }
    });
  });
});
