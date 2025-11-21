
// Initialize AOS
AOS.init({
  duration: 800,
  once: true,
});

// Scroll to projects on button click
document.getElementById("view-work-btn").addEventListener("click", () => {
  const el = document.getElementById("projects");
  if (el) el.scrollIntoView({ behavior: "smooth" });
});

// Animate project cards with GSAP
window.addEventListener("load", () => {
  const cards = document.querySelectorAll("[data-project]");
  gsap.from(cards, {
    opacity: 0,
    y: 40,
    duration: 0.7,
    stagger: 0.2,
    ease: "power3.out",
  });

  // Setup contact button toggle for showing contact information
  const contactBtn = document.getElementById("contact-btn");
  const contactInfo = document.getElementById("contact-info");
  if (contactBtn && contactInfo) {
    contactBtn.addEventListener("click", () => {
      // Toggle the visibility of the contact info
      const isHidden = contactInfo.style.display === "none" || contactInfo.style.display === "";
      contactInfo.style.display = isHidden ? "block" : "none";
    });
  }

  // Make the project card behave like a clickable link
  // When the card is clicked it will navigate to the to‑do list page (todo.html).
  const todoCard = document.querySelector("[data-project]");
  if (todoCard) {
    todoCard.addEventListener("click", () => {
      // Navigate to the to‑do list when the card is clicked
      window.location.href = "todo.html";
    });
  }

  // Animate the emoji using GSAP
  // The emoji gently bounces up and down to add some personality to the hero section.
  const emojiEl = document.getElementById("emoji");
  if (emojiEl) {
    gsap.to(emojiEl, {
      y: -10,
      repeat: -1,
      yoyo: true,
      duration: 0.8,
      ease: "power1.inOut",
    });
  }
});
