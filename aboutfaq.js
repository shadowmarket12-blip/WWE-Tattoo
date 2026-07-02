// FAQ Accordion
document.addEventListener("DOMContentLoaded", function () {
  const faqQuestions = document.querySelectorAll(".wabt-faq-question");

  faqQuestions.forEach((question) => {
    question.addEventListener("click", function () {
      const currentItem = this.closest(".wabt-faq-item");
      const answer = currentItem.querySelector(".wabt-faq-answer");
      const isActive = currentItem.classList.contains("wabt-active");

      document
        .querySelectorAll(".wabt-faq-item.wabt-active")
        .forEach((item) => {
          const otherAnswer = item.querySelector(".wabt-faq-answer");
          item.classList.remove("wabt-active");
          otherAnswer.style.height = "0px";
        });

      if (!isActive) {
        currentItem.classList.add("wabt-active");
        const innerContent = answer.querySelector(".wabt-faq-ainner");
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

// ============================================
// BENTO GRID ANIMATIONS & INTERACTIONS
// ============================================

document.addEventListener('DOMContentLoaded', function() {
  
  // Intersection Observer for scroll animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0) scale(1)';
        }, index * 100);
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe all bento cards
  const cards = document.querySelectorAll('.bento-card');
  cards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px) scale(0.95)';
    card.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
    observer.observe(card);
  });

  // Hover effect - subtle 3D tilt for cards
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = (y - centerY) / 30;
      const rotateY = (centerX - x) / 30;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
  });

  // Animate overall rating counter
  const ratingScore = document.querySelector('.rating-score');
  if (ratingScore) {
    const targetScore = parseFloat(ratingScore.textContent);
    let currentScore = 0;
    const duration = 2000;
    const steps = 60;
    const increment = targetScore / steps;
    const stepDuration = duration / steps;
    
    const ratingObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          let step = 0;
          const counter = setInterval(() => {
            step++;
            currentScore += increment;
            if (step >= steps) {
              ratingScore.textContent = targetScore.toFixed(1);
              clearInterval(counter);
            } else {
              ratingScore.textContent = currentScore.toFixed(1);
            }
          }, stepDuration);
          ratingObserver.unobserve(entry.target);
        }
      });
    });
    
    ratingObserver.observe(ratingScore);
  }

  // Add ripple effect on click
  cards.forEach(card => {
    card.addEventListener('click', function(e) {
      const ripple = document.createElement('div');
      ripple.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: radial-gradient(circle at center, rgba(255,255,255,0.3), transparent);
        pointer-events: none;
        animation: rippleEffect 0.6s ease-out;
        border-radius: inherit;
      `;
      
      card.appendChild(ripple);
      
      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });

  // Add ripple animation keyframes
  const style = document.createElement('style');
  style.textContent = `
    @keyframes rippleEffect {
      0% {
        opacity: 1;
        transform: scale(0.8);
      }
      100% {
        opacity: 0;
        transform: scale(1.2);
      }
    }
  `;
  document.head.appendChild(style);
});