/* ==========================================
   JULIE ROCKINGHAM - REAL ESTATE & NOTARY
   JavaScript - Interactivity & Functionality
   ========================================== */

// ==========================================
// DOM Elements
// ==========================================

const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
const navLink = document.querySelectorAll(".nav-link");
const bookingForm = document.getElementById("bookingForm");
const formNotice = document.getElementById("formNotice");

// ==========================================
// MOBILE MENU TOGGLE
// ==========================================

/**
 * Toggle mobile navigation menu
 */
hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navLinks.classList.toggle("active");
});

/**
 * Close mobile menu when a link is clicked
 */
navLink.forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navLinks.classList.remove("active");
  });
});

// ==========================================
// SMOOTH SCROLLING
// ==========================================

/**
 * Scroll to a specific section with smooth animation
 * @param {string} sectionId - The ID of the section to scroll to
 */
function scrollToSection(sectionId) {
  const section = document.getElementById(sectionId);
  if (section) {
    section.scrollIntoView({ behavior: "smooth", block: "start" });
    // Close mobile menu if open
    hamburger.classList.remove("active");
    navLinks.classList.remove("active");
  }
}

// ==========================================
// BOOKING FORM VALIDATION & SUBMISSION
// ==========================================

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} - True if valid email format
 */
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validate phone number format
 * @param {string} phone - Phone number to validate
 * @returns {boolean} - True if valid phone format
 */
function isValidPhone(phone) {
  const phoneRegex = /^[\d\s\-\+\(\)]{7,}$/;
  return phoneRegex.test(phone);
}

/**
 * Handle booking form submission
 * @param {Event} event - Form submission event
 */
function handleBookingSubmit(event) {
  event.preventDefault();

  // Get form values
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const service = document.getElementById("service").value;
  const date = document.getElementById("date").value;
  const message = document.getElementById("message").value.trim();

  // Validation checks
  if (!name || name.length < 2) {
    showFormError("Please enter a valid name.");
    return;
  }

  if (!isValidEmail(email)) {
    showFormError("Please enter a valid email address.");
    return;
  }

  if (!isValidPhone(phone)) {
    showFormError("Please enter a valid phone number.");
    return;
  }

  if (!service) {
    showFormError("Please select a service.");
    return;
  }

  if (!date) {
    showFormError("Please select a date.");
    return;
  }

  // Check if date is not in the past
  const selectedDate = new Date(date);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (selectedDate < today) {
    showFormError("Please select a future date.");
    return;
  }

  // If all validations pass, show success message
  showFormSuccess(name, service, date);

  // Reset form
  bookingForm.reset();

  // Here you would typically send data to a backend server
  console.log("Form Data:", {
    name,
    email,
    phone,
    service,
    date,
    message,
    timestamp: new Date(),
  });

  // Optional: Log that form would be sent to backend
  // In a real application, you would send this data via fetch or XMLHttpRequest
}

/**
 * Display form error message
 * @param {string} message - Error message to display
 */
function showFormError(message) {
  formNotice.textContent = "❌ " + message;
  formNotice.style.color = "#e74c3c";
  formNotice.classList.add("show");

  // Hide message after 5 seconds
  setTimeout(() => {
    formNotice.classList.remove("show");
  }, 5000);
}

/**
 * Display form success message
 * @param {string} name - Client name
 * @param {string} service - Selected service
 * @param {string} date - Selected date
 */
function showFormSuccess(name, service, date) {
  const serviceNames = {
    "real-estate": "Real Estate Assistance",
    notary: "Notary Services",
    "loan-signing": "Loan Signing Services",
  };

  const formattedDate = new Date(date).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  formNotice.innerHTML = `
        ✅ Thank you, ${name}! Your appointment request for ${serviceNames[service]} on ${formattedDate} has been received. 
        We'll contact you shortly to confirm.
    `;
  formNotice.style.color = "#27ae60";
  formNotice.classList.add("show");

  // Hide message after 6 seconds
  setTimeout(() => {
    formNotice.classList.remove("show");
  }, 6000);
}

// ==========================================
// FORM EVENT LISTENERS
// ==========================================

/**
 * Remove error messages when user starts typing
 */
const formInputs = bookingForm.querySelectorAll("input, select, textarea");
formInputs.forEach((input) => {
  input.addEventListener("focus", () => {
    formNotice.classList.remove("show");
  });
});

/**
 * Form submission handler
 */
bookingForm.addEventListener("submit", handleBookingSubmit);

// ==========================================
// SET MINIMUM DATE IN DATE PICKER
// ==========================================

/**
 * Set the minimum date for the date picker to today
 */
function setMinimumDate() {
  const dateInput = document.getElementById("date");
  const today = new Date().toISOString().split("T")[0];
  dateInput.setAttribute("min", today);
}

// Call on page load
document.addEventListener("DOMContentLoaded", setMinimumDate);

// ==========================================
// SCROLL ANIMATIONS - REVEAL ON SCROLL
// ==========================================

/**
 * Reveal elements as they come into view
 */
function observeElements() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -80px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate-in");
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe service cards, testimonial cards, and contact items
  const elementsToObserve = document.querySelectorAll(
    ".service-card, .testimonial-card, .contact-item, .booking-form, .section-title",
  );

  elementsToObserve.forEach((element) => {
    observer.observe(element);
  });
}

// Call on page load
document.addEventListener("DOMContentLoaded", observeElements);

// ==========================================
// ACTIVE SECTION HIGHLIGHTING (Nav Links)
// ==========================================

/**
 * Update active navigation link based on scroll position
 */
window.addEventListener("scroll", () => {
  let current = "";

  // Get all sections
  const sections = document.querySelectorAll("section");

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;

    if (scrollY >= sectionTop - 200) {
      current = section.getAttribute("id");
    }
  });

  // Update nav links
  navLink.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href").includes(current)) {
      link.style.color = "var(--secondary-color)";
    } else {
      link.style.color = "var(--primary-color)";
    }
  });
});

// ==========================================
// SMOOTH SCROLL OFFSET FOR STICKY NAV
// ==========================================

/**
 * Adjust scroll position to account for sticky navbar
 */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");
    if (href !== "#") {
      e.preventDefault();

      const target = document.querySelector(href);
      if (target) {
        const navbar = document.querySelector(".navbar");
        const navbarHeight = navbar.offsetHeight;
        const targetPosition = target.offsetTop - navbarHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });
      }
    }
  });
});

// ==========================================
// SCROLL PROGRESS INDICATOR
// ==========================================

/**
 * Add a subtle scroll progress indicator at the top
 */
function createScrollProgressBar() {
  const progressBar = document.createElement("div");
  progressBar.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    height: 3px;
    background: linear-gradient(90deg, var(--secondary-color), #e8c547);
    width: 0%;
    z-index: 9999;
    transition: width 0.1s ease-out;
  `;
  document.body.appendChild(progressBar);

  window.addEventListener("scroll", () => {
    const windowHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    progressBar.style.width = scrolled + "%";
  });
}

// Call on page load
document.addEventListener("DOMContentLoaded", createScrollProgressBar);

// ==========================================
// PARALLAX SCROLL EFFECT
// ==========================================

/**
 * Add subtle parallax effect to hero section and other elements
 */
function addParallaxEffect() {
  const heroSection = document.querySelector(".hero");

  if (!heroSection) return;

  window.addEventListener("scroll", () => {
    const scrollPosition = window.scrollY;
    const parallaxSpeed = 0.5;
    heroSection.style.transform = `translateY(${scrollPosition * parallaxSpeed}px)`;
  });
}

// Call on page load
document.addEventListener("DOMContentLoaded", addParallaxEffect);

// ==========================================
// ENHANCED SCROLL ANIMATIONS
// ==========================================

/**
 * Add staggered animation delays to elements
 */
function addStaggeredAnimations() {
  const serviceCards = document.querySelectorAll(".service-card");
  const testimonialCards = document.querySelectorAll(".testimonial-card");

  serviceCards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
  });

  testimonialCards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.15}s`;
  });
}

// Call on page load
document.addEventListener("DOMContentLoaded", addStaggeredAnimations);

// ==========================================
// NAVBAR BLUR EFFECT ON SCROLL
// ==========================================

/**
 * Add blur effect to navbar when user scrolls
 */
function enhanceNavbarOnScroll() {
  const navbar = document.querySelector(".navbar");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.style.backdropFilter = "blur(12px)";
      navbar.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.1)";
    } else {
      navbar.style.backdropFilter = "blur(8px)";
      navbar.style.boxShadow = "var(--shadow-sm)";
    }
  });
}

// Call on page load
document.addEventListener("DOMContentLoaded", enhanceNavbarOnScroll);

// ==========================================
// UTILITY: LOG SUCCESSFUL PAGE LOAD
// ==========================================

console.log(
  "✅ Julie Rockingham – Real Estate & Notary Services Website Loaded Successfully!",
);
console.log("🎨 Premium Features enabled:");
console.log("  • Smooth scrolling navigation with blur effect");
console.log("  • Mobile responsive menu");
console.log("  • Advanced form validation");
console.log("  • Scroll progress indicator");
console.log("  • Parallax scroll effects");
console.log("  • Staggered scroll animations");
console.log("  • Modern button micro-interactions");
console.log("  • Responsive design (mobile, tablet, desktop)");
console.log("  • Premium typography hierarchy");
console.log("  • Date picker validation");
