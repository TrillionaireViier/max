// Smooth scrolling for navigation links
document.addEventListener("DOMContentLoaded", () => {
  // Smooth scrolling for anchor links
  const navLinks = document.querySelectorAll('a[href^="#"]')

  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault()

      const targetId = this.getAttribute("href")
      const targetSection = document.querySelector(targetId)

      if (targetSection) {
        const headerHeight = document.querySelector(".header").offsetHeight
        const targetPosition = targetSection.offsetTop - headerHeight

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        })
      }
    })
  })

  // Mobile menu functionality (if needed for future expansion)
  const mobileMenuBtn = document.getElementById("mobileMenuBtn")

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener("click", () => {
      // Add mobile menu functionality here if needed
      console.log("Mobile menu clicked")
    })
  }

  // Add scroll effect to header
  let lastScrollTop = 0
  const header = document.querySelector(".header")

  window.addEventListener("scroll", () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop

    if (scrollTop > lastScrollTop && scrollTop > 100) {
      // Scrolling down
      header.style.transform = "translateY(-100%)"
    } else {
      // Scrolling up
      header.style.transform = "translateY(0)"
    }

    lastScrollTop = scrollTop
  })

  // Add transition to header
  header.style.transition = "transform 0.3s ease-in-out"

  // Button click handlers
  const buttons = document.querySelectorAll(".btn")

  buttons.forEach((button) => {
    button.addEventListener("click", function (e) {
      // Add click animation
      this.style.transform = "scale(0.95)"
      setTimeout(() => {
        this.style.transform = "scale(1)"
      }, 150)

      // Handle specific button actions
      const buttonText = this.textContent.trim()

      if (buttonText.includes("Get") && buttonText.includes("Estimate")) {
        // Handle estimate request
        alert("Thank you for your interest! Please call (555) 123-4567 or email us to get your free estimate.")
      } else if (buttonText.includes("Call")) {
        // Handle phone call
        window.location.href = "tel:+15551234567"
      } else if (buttonText.includes("View Our Work")) {
        // Handle portfolio view
        alert("Portfolio coming soon! Please contact us to see examples of our recent projects.")
      }
    })
  })

  // Add entrance animations on scroll
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1"
        entry.target.style.transform = "translateY(0)"
      }
    })
  }, observerOptions)

  // Observe elements for animation
  const animatedElements = document.querySelectorAll(".card, .process-step, .testimonial-card")

  animatedElements.forEach((el) => {
    el.style.opacity = "0"
    el.style.transform = "translateY(20px)"
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease"
    observer.observe(el)
  })
})
