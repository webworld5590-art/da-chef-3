document.addEventListener("DOMContentLoaded", () => {
  // Scroll Reveal Animation
  const reveals = document.querySelectorAll(".reveal");

  const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    const elementVisible = 100;

    reveals.forEach((reveal) => {
      const elementTop = reveal.getBoundingClientRect().top;
      if (elementTop < windowHeight - elementVisible) {
        reveal.classList.add("active");
      }
    });
  };

  window.addEventListener("scroll", revealOnScroll);
  revealOnScroll(); // Trigger once on load

  // Modal Logic
  const modal = document.getElementById("bookingModal");
  const modalOverlay = document.getElementById("modalOverlay");
  const closeBtn = document.querySelector(".close-btn");
  const bookBtns = document.querySelectorAll(".book-btn");

  bookBtns.forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      modalOverlay.classList.add("active");
    });
  });

  const closeModal = () => {
    modalOverlay.classList.remove("active");
  };

  if(closeBtn) closeBtn.addEventListener("click", closeModal);
  if(modalOverlay) {
      modalOverlay.addEventListener("click", (e) => {
        if (e.target === modalOverlay) closeModal();
      });
  }
});

  // --- Mobile Menu Logic ---
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('nav ul');
  const navLinks = document.querySelectorAll('nav ul li a');

  if(hamburger) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('toggle');
      navMenu.classList.toggle('active');
    });
  }

  // Close menu when a link is clicked
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('toggle');
      navMenu.classList.remove('active');
    });
  });