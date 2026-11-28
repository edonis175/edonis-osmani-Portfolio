// Enhanced Portfolio with Modern Animations
document.addEventListener("DOMContentLoaded", function () {
  // Initialize all features
  initTheme();
  initNavbarScroll();
  initMobileMenu();
  initSmoothScrolling();
  initFormValidation();
  initSkillBars();
  initProjectCards();
  initScrollToTop();
  initScrollIndicator();
  initIntersectionObserver();
  initLoadMore();

  // ===== THEME MANAGEMENT =====
  function initTheme() {
    const themeToggle = document.getElementById("theme-toggle");
    const themeToggleMobile = document.getElementById("theme-toggle-mobile");
    const html = document.documentElement;

    // Sync mobile label with current state (theme applied pre-paint)
    updateThemeText(html.classList.contains("light"));

    function toggleTheme() {
      html.classList.toggle("light");
      const isLight = html.classList.contains("light");
      localStorage.setItem("theme", isLight ? "light" : "dark");
      updateThemeText(isLight);
    }

    function updateThemeText(isLight) {
      const themeText = document.querySelector(".theme-text");
      if (themeText) {
        themeText.textContent = isLight ? "Dark Mode" : "Light Mode";
      }
    }

    if (themeToggle) themeToggle.addEventListener("click", toggleTheme);
    if (themeToggleMobile) {
      themeToggleMobile.addEventListener("click", function () {
        toggleTheme();
        closeMobileMenu();
      });
    }
  }

  // ===== NAVBAR SCROLL BEHAVIOR =====
  function initNavbarScroll() {
    const navbar = document.querySelector(".navbar");
    if (!navbar) return;

    let ticking = false;

    function handleScroll() {
      if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }
      ticking = false;
    }

    window.addEventListener("scroll", function () {
      if (!ticking) {
        window.requestAnimationFrame(handleScroll);
        ticking = true;
      }
    }, { passive: true });

    // Trigger initial check
    handleScroll();
  }

  // ===== MOBILE MENU =====
  function initMobileMenu() {
    const menuToggle = document.getElementById("menu-toggle");
    const mobileMenu = document.getElementById("mobile-menu");

    if (menuToggle && mobileMenu) {
      menuToggle.addEventListener("click", function () {
        const isOpen = mobileMenu.classList.toggle("open");
        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");

        // Animate icon
        const icon = menuToggle.querySelector("i");
        if (icon) {
          if (isOpen) {
            icon.classList.remove("fa-bars");
            icon.classList.add("fa-times");
          } else {
            icon.classList.remove("fa-times");
            icon.classList.add("fa-bars");
          }
        }
      });

      // Close menu when clicking links
      const navLinks = document.querySelectorAll("#mobile-menu a");
      navLinks.forEach((link) => {
        link.addEventListener("click", closeMobileMenu);
      });

      // Close on escape key
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && mobileMenu.classList.contains("open")) {
          closeMobileMenu();
        }
      });

      // Close on overlay click
      mobileMenu.addEventListener("click", function (e) {
        if (e.target === mobileMenu) closeMobileMenu();
      });
    }

    function closeMobileMenu() {
      const mobileMenu = document.getElementById("mobile-menu");
      const menuToggle = document.getElementById("menu-toggle");
      if (mobileMenu && mobileMenu.classList.contains("open")) {
        mobileMenu.classList.remove("open");
        if (menuToggle) {
          menuToggle.setAttribute("aria-expanded", "false");
          menuToggle.setAttribute("aria-label", "Open menu");
          const icon = menuToggle.querySelector("i");
          if (icon) {
            icon.classList.remove("fa-times");
            icon.classList.add("fa-bars");
          }
        }
      }
    }
  }

  // ===== SMOOTH SCROLLING =====
  function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", function (e) {
        const targetId = this.getAttribute("href");
        if (targetId === "#") return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          const headerHeight = document.querySelector(".navbar").offsetHeight;
          const targetPosition = targetElement.offsetTop - headerHeight;

          window.scrollTo({
            top: targetPosition,
            behavior: "smooth",
          });

          // Update active nav link
          document.querySelectorAll(".nav-link, .mobile-nav-link").forEach((link) => {
            link.classList.remove("active");
            if (link.getAttribute("href") === targetId) {
              link.classList.add("active");
            }
          });
        }
      });
    });
  }

  // ===== FORM VALIDATION =====
  function initFormValidation() {
    const contactForm = document.querySelector(".contact-form");
    if (contactForm) {
      contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const formData = new FormData(contactForm);
        const name = formData.get("name");
        const email = formData.get("email");
        const message = formData.get("message");

        // Check if all fields are filled
        if (!name || !email || !message) {
          showNotification("Please fill all the fields", "error");
          return;
        }

        // Trim whitespace
        const trimmedName = name.trim();
        const trimmedEmail = email.trim();
        const trimmedMessage = message.trim();

        if (!trimmedName || !trimmedEmail || !trimmedMessage) {
          showNotification("Please fill all the fields", "error");
          return;
        }

        // Email validation
        if (!validateEmail(trimmedEmail)) {
          showNotification("Please enter a valid email address", "error");
          return;
        }

        // Success
        showNotification("Sending your message...", "info");
        setTimeout(() => {
          showNotification(
            "Message sent successfully! I'll get back to you soon.",
            "success"
          );
          contactForm.reset();
        }, 1500);
      });
    }
  }

  function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  // ===== NOTIFICATIONS =====
  function showNotification(message, type = "info") {
    const existingNotification = document.querySelector(".notification");
    if (existingNotification) {
      existingNotification.remove();
    }

    const notification = document.createElement("div");
    notification.className = `notification ${type}`;
    notification.textContent = message;

    document.body.appendChild(notification);

    // Animate in
    requestAnimationFrame(() => {
      notification.classList.add("show");
    });

    // Remove after 4 seconds
    setTimeout(() => {
      notification.classList.remove("show");
      setTimeout(() => notification.remove(), 400);
    }, 4000);
  }

  // ===== SKILL BARS =====
  function initSkillBars() {
    const skillBars = document.querySelectorAll(".skill-bar-fill");

    const observer = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const bar = entry.target;
            const percent = bar.getAttribute("data-level");
            bar.style.width = percent + "%";
            observer.unobserve(bar);
          }
        });
      },
      { threshold: 0.3, rootMargin: "0px 0px -50px 0px" }
    );

    skillBars.forEach((bar) => {
      bar.style.width = "0%";
      observer.observe(bar);
    });
  }

  // ===== PROJECT CARDS REVEAL =====
  function initProjectCards() {
    const projectCards = document.querySelectorAll(".project-card");

    const observer = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add("visible");
            }, index * 100);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    projectCards.forEach((card) => observer.observe(card));
  }

  // ===== SCROLL TO TOP =====
  function initScrollToTop() {
    const scrollToTopBtn = document.querySelector(".scroll-top");
    if (!scrollToTopBtn) return;

    scrollToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    let ticking = false;
    window.addEventListener("scroll", function () {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (window.scrollY > 500) {
            scrollToTopBtn.classList.add("visible");
          } else {
            scrollToTopBtn.classList.remove("visible");
          }
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  // ===== SCROLL INDICATOR =====
  function initScrollIndicator() {
    const indicator = document.querySelector(".scroll-indicator");
    if (!indicator) return;

    window.addEventListener("scroll", function () {
      if (window.scrollY > 100) {
        indicator.style.opacity = "0";
        indicator.style.pointerEvents = "none";
      } else {
        indicator.style.opacity = "1";
        indicator.style.pointerEvents = "auto";
      }
    }, { passive: true });
  }

  // ===== INTERSECTION OBSERVER FOR GENERAL ANIMATIONS =====
  function initIntersectionObserver() {
    // Fade in elements
    const fadeElements = document.querySelectorAll(".fade-in");

    const fadeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("opacity-100", "translate-y-0");
            entry.target.classList.remove("opacity-0", "translate-y-8");
          }
        });
      },
      { threshold: 0.1 }
    );

    fadeElements.forEach((element) => {
      element.classList.add(
        "opacity-0",
        "translate-y-8",
        "transition-all",
        "duration-700"
      );
      fadeObserver.observe(element);
    });

    // Scale in elements
    const scaleElements = document.querySelectorAll(".scale-in");

    const scaleObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("scale-100", "opacity-100");
            entry.target.classList.remove("scale-75", "opacity-0");
          }
        });
      },
      { threshold: 0.1 }
    );

    scaleElements.forEach((element) => {
      element.classList.add(
        "scale-75",
        "opacity-0",
        "transition-all",
        "duration-700"
      );
      scaleObserver.observe(element);
    });

    // Skill items staggered reveal
    const skillItems = document.querySelectorAll(".skill-item");

    const skillObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add("visible");
            }, index * 80);
            skillObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2, rootMargin: "0px 0px -50px 0px" }
    );

    skillItems.forEach((item) => skillObserver.observe(item));

    // About stats counter animation
    const statValues = document.querySelectorAll(".stat-value");

    const statsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            statsObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    statValues.forEach((stat) => statsObserver.observe(stat));
  }

  function animateCounter(element) {
    const target = element.textContent;
    const isPlus = target.includes("+");
    const isPercent = target.includes("%");
    const num = parseInt(target.replace(/\D/g, ""), 10);

    if (isNaN(num)) return;

    let current = 0;
    const duration = 1500;
    const increment = num / (duration / 16);

    const timer = setInterval(() => {
      current += increment;
      if (current >= num) {
        current = num;
        clearInterval(timer);
      }
      element.textContent = Math.floor(current) + (isPlus ? "+" : "") + (isPercent ? "%" : "");
    }, 16);
  }

  // ===== ACTIVE NAV LINK ON SCROLL =====
  function initActiveNavOnScroll() {
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-link, .mobile-nav-link");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-50% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
  }

  // ===== LOAD MORE PROJECTS =====
  function initLoadMore() {
    const loadMoreBtn = document.getElementById("load-more-btn");
    const hiddenProjects = document.querySelectorAll(".hidden-project");

    if (!loadMoreBtn || hiddenProjects.length === 0) return;

    let revealedCount = 0;
    const projectsPerLoad = 6;

    loadMoreBtn.addEventListener("click", function () {
      // Reveal next batch of projects
      const projectsToReveal = Array.from(hiddenProjects).slice(revealedCount, revealedCount + projectsPerLoad);

      projectsToReveal.forEach((project, index) => {
        project.classList.remove("hidden-project");
        // Staggered animation
        setTimeout(() => {
          project.classList.add("visible");
        }, index * 100);
      });

      revealedCount += projectsToReveal.length;

      // Hide button if all projects are revealed
      if (revealedCount >= hiddenProjects.length) {
        loadMoreBtn.style.display = "none";
      }
    });
  }

  initActiveNavOnScroll();
});