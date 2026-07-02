const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navLinks.classList.remove("active");
  });
});

window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");

  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// ============================================
// ACTIVE LINK HIGHLIGHT - ADD THIS CODE BELOW
// ============================================

// Function to set active link based on current page URL
function setActiveLink() {
  // Get current page URL
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  
  // Get all navigation links
  const navLinks = document.querySelectorAll('.nav-links a');
  
  // Remove active class from all links
  navLinks.forEach(link => {
    link.classList.remove('active');
  });
  
  // Add active class to matching link
  navLinks.forEach(link => {
    const linkHref = link.getAttribute('href');
    
    // Check if the link href matches current page
    if (linkHref === currentPage) {
      link.classList.add('active');
    }
    // Handle home page (index.html or empty)
    else if ((currentPage === '' || currentPage === 'index.html' || currentPage === '/') && 
             (linkHref === 'index.html' || linkHref === 'home.html' || linkHref === '/' || linkHref === './')) {
      link.classList.add('active');
    }
  });
}

// Run on page load
document.addEventListener('DOMContentLoaded', setActiveLink);

// Also run immediately in case DOM already loaded
setActiveLink();




// Video Background Optimization
document.addEventListener('DOMContentLoaded', function() {
  const video = document.querySelector('#home .video-background video');
  
  if (video) {
    // Ensure video plays
    video.play().catch(function(error) {
      console.log("Video autoplay failed:", error);
    });
    
    // Pause video when not in viewport for performance
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          video.play();
        } else {
          video.pause();
        }
      });
    }, { threshold: 0.1 });
    
    observer.observe(document.querySelector('#home'));
    
    // Reduce video quality on mobile for better performance
    if (window.innerWidth <= 768) {
      video.setAttribute('playsinline', '');
      video.setAttribute('preload', 'metadata');
    }
  }
});