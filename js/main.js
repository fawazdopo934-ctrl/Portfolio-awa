// ===== MAIN JAVASCRIPT CORRIGÉ =====

// Wait for DOM to load
document.addEventListener("DOMContentLoaded", () => {
  initLoader(); // Décommenté et corrigé
  initParticles();
  initTyping();
  initScrollAnimations();
  initNavbar();
  initThemeToggle();
  initBackToTop();
  initContactForm();
  initProjects();
  initBlog();
  initDownloadCV();
  initRadarChart(); // Nouvelle fonction pour le graphique radar
});

// ===== LOADER CORRIGÉ =====
function initLoader() {
  const loader = document.querySelector(".loader-wrapper");
  if (!loader) return;

  window.addEventListener("load", () => {
    setTimeout(() => {
      loader.classList.add("hidden");
    }, 2000);
  });
}

// ===== PARTICLES BACKGROUND =====
function initParticles() {
  if (typeof particlesJS !== "undefined") {
    particlesJS("particles-js", {
      particles: {
        number: {
          value: 80,
          density: {
            enable: true,
            value_area: 800,
          },
        },
        color: {
          value: ["#00fff9", "#0066ff", "#9d00ff", "#00ff88"],
        },
        shape: {
          type: "circle",
        },
        opacity: {
          value: 0.5,
          random: true,
          anim: {
            enable: true,
            speed: 1,
            opacity_min: 0.1,
          },
        },
        size: {
          value: 3,
          random: true,
          anim: {
            enable: true,
            speed: 2,
            size_min: 0.1,
          },
        },
        line_linked: {
          enable: true,
          distance: 150,
          color: "#00fff9",
          opacity: 0.2,
          width: 1,
        },
        move: {
          enable: true,
          speed: 2,
          direction: "none",
          random: true,
          straight: false,
          out_mode: "out",
          bounce: false,
        },
      },
      interactivity: {
        detect_on: "canvas",
        events: {
          onhover: {
            enable: true,
            mode: "grab",
          },
          onclick: {
            enable: true,
            mode: "push",
          },
          resize: true,
        },
        modes: {
          grab: {
            distance: 200,
            line_linked: {
              opacity: 0.5,
            },
          },
          push: {
            particles_nb: 4,
          },
        },
      },
      retina_detect: true,
    });
  }
}

// ===== TYPING EFFECT =====
function initTyping() {
  const typingElement = document.getElementById("typing");
  if (!typingElement) return;

  const phrases = [
    "Cybersecurity Specialist",
    "Web Developer",
    "Security Analyst",
    "Python Developer",
    "Ethical Hacker",
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function type() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
      isDeleting = true;
      setTimeout(type, 2000);
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      setTimeout(type, 500);
    } else {
      setTimeout(type, isDeleting ? 50 : 100);
    }
  }

  type();
}

// ===== SCROLL ANIMATIONS =====
function initScrollAnimations() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  const observerOptions = {
    threshold: 0.3,
    rootMargin: "0px",
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Update active nav link
        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${id}`) {
            link.classList.add("active");
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach((section) => {
    sectionObserver.observe(section);
  });

  // Animate skill bars on scroll
  const skillBars = document.querySelectorAll(".skills-section .progress");
  const skillObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const progressBar = entry.target;
          const percentage = progressBar.getAttribute("data-progress");
          progressBar.style.width = percentage + "%";
        }
      });
    },
    { threshold: 0.5 },
  );

  skillBars.forEach((bar) => skillObserver.observe(bar));
}

// ===== NAVBAR =====
function initNavbar() {
  const navbar = document.getElementById("navbar");
  const menuToggle = document.getElementById("menu-toggle");
  const navMenu = document.querySelector(".nav-menu");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      navMenu.classList.toggle("active");
      menuToggle.innerHTML = navMenu.classList.contains("active")
        ? '<i class="fas fa-times"></i>'
        : '<i class="fas fa-bars"></i>';
    });
  }

  // Close menu on link click
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active");
      if (menuToggle) {
        menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
      }
    });
  });
}

// ===== THEME TOGGLE =====
function initThemeToggle() {
  const themeToggle = document.getElementById("theme-toggle");
  if (!themeToggle) return;

  const icon = themeToggle.querySelector("i");

  // Check for saved theme
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "light") {
    document.body.setAttribute("data-theme", "light");
    icon.classList.remove("fa-moon");
    icon.classList.add("fa-sun");
  }

  themeToggle.addEventListener("click", () => {
    if (document.body.hasAttribute("data-theme")) {
      document.body.removeAttribute("data-theme");
      localStorage.setItem("theme", "dark");
      icon.classList.remove("fa-sun");
      icon.classList.add("fa-moon");
    } else {
      document.body.setAttribute("data-theme", "light");
      localStorage.setItem("theme", "light");
      icon.classList.remove("fa-moon");
      icon.classList.add("fa-sun");
    }
  });
}

// ===== BACK TO TOP =====
function initBackToTop() {
  const backToTop = document.getElementById("back-to-top");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 500) {
      backToTop.classList.add("show");
    } else {
      backToTop.classList.remove("show");
    }
  });

  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

// ===== CONTACT FORM =====
function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const subjectInput = document.getElementById("subject");
  const messageInput = document.getElementById("message");
  const spamInput = document.getElementById("spam-check");
  const submitBtn = document.getElementById("submit-btn");
  const formMessage = document.querySelector(".form-message");

  // Real-time validation
  if (nameInput) {
    nameInput.addEventListener("input", () =>
      validateField(nameInput, (value) => value.length >= 2),
    );
  }

  if (emailInput) {
    emailInput.addEventListener("input", () =>
      validateField(emailInput, (value) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
      ),
    );
  }

  if (subjectInput) {
    subjectInput.addEventListener("input", () =>
      validateField(subjectInput, (value) => value.length >= 5),
    );
  }

  if (messageInput) {
    messageInput.addEventListener("input", () =>
      validateField(messageInput, (value) => value.length >= 10),
    );
  }

  function validateField(field, validationFn) {
    const formGroup = field.closest(".form-group");
    const errorMessage = formGroup.querySelector(".error-message");

    if (validationFn(field.value)) {
      formGroup.classList.remove("error");
      if (errorMessage) errorMessage.textContent = "";
      return true;
    } else {
      formGroup.classList.add("error");
      if (errorMessage)
        errorMessage.textContent = "Veuillez entrer une valeur valide";
      return false;
    }
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Validate all fields
    const isNameValid = nameInput
      ? validateField(nameInput, (value) => value.length >= 2)
      : true;
    const isEmailValid = emailInput
      ? validateField(emailInput, (value) =>
          /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
        )
      : true;
    const isSubjectValid = subjectInput
      ? validateField(subjectInput, (value) => value.length >= 5)
      : true;
    const isMessageValid = messageInput
      ? validateField(messageInput, (value) => value.length >= 10)
      : true;
    const isSpamValid = spamInput ? spamInput.value === "8" : true;

    if (spamInput && !isSpamValid) {
      const spamGroup = spamInput.closest(".form-group");
      spamGroup.classList.add("error");
      let errorMessage = spamGroup.querySelector(".error-message");
      if (!errorMessage) {
        errorMessage = document.createElement("span");
        errorMessage.className = "error-message";
        spamGroup.appendChild(errorMessage);
      }
      errorMessage.textContent = "Réponse incorrecte";
    }

    if (
      isNameValid &&
      isEmailValid &&
      isSubjectValid &&
      isMessageValid &&
      isSpamValid
    ) {
      // Simulate form submission
      submitBtn.disabled = true;
      submitBtn.innerHTML =
        '<span>Envoi en cours...</span> <i class="fas fa-spinner fa-spin"></i>';

      setTimeout(() => {
        formMessage.className = "form-message success";
        formMessage.textContent =
          "Message envoyé avec succès ! Je vous répondrai dans les plus brefs délais.";
        form.reset();

        submitBtn.disabled = false;
        submitBtn.innerHTML =
          '<span>Envoyer le message</span> <i class="fas fa-paper-plane"></i>';

        // Clear success message after 5 seconds
        setTimeout(() => {
          formMessage.textContent = "";
          formMessage.className = "form-message";
        }, 5000);
      }, 2000);
    } else {
      // Shake form on error
      form.classList.add("shake");
      setTimeout(() => form.classList.remove("shake"), 500);
    }
  });
}

// ===== RADAR CHART =====
function initRadarChart() {
  const canvas = document.getElementById("skillsRadar");
  if (!canvas || typeof Chart === "undefined") return;

  const ctx = canvas.getContext("2d");

  new Chart(ctx, {
    type: "radar",
    data: {
      labels: [
        "Sécurité réseau",
        "Tests intrusion",
        "Cryptographie",
        "Java",
        "JavaScript",
        "Python",
        "HTML/CSS",
      ],
      datasets: [
        {
          label: "Niveau de compétence",
          data: [90, 85, 82, 85, 90, 88, 95],
          backgroundColor: "rgba(0, 255, 249, 0.2)",
          borderColor: "#00fff9",
          pointBackgroundColor: "#00fff9",
          pointBorderColor: "#fff",
          pointHoverBackgroundColor: "#fff",
          pointHoverBorderColor: "#00fff9",
        },
      ],
    },
    options: {
      scales: {
        r: {
          beginAtZero: true,
          max: 100,
          ticks: {
            stepSize: 20,
            color: "#fff",
          },
          grid: {
            color: "rgba(255, 255, 255, 0.1)",
          },
          pointLabels: {
            color: "#fff",
          },
        },
      },
      plugins: {
        legend: {
          labels: {
            color: "#fff",
          },
        },
      },
    },
  });
}

// ===== PROJECTS CORRIGÉ =====
function initProjects() {
  const projectsGrid = document.getElementById("projects-grid");
  const filterContainer = document.querySelector(".projects-filter");

  if (!projectsGrid) return;

  // Sample projects data avec placeholders
  const projects = [
    {
      title: "Système de Détection d'Intrusion",
      category: "cybersecurity",
      description:
        "IDS basé sur l'apprentissage automatique pour détecter les anomalies réseau",
      image:
        "https://via.placeholder.com/300x200/0066ff/ffffff?text=IDS+Project",
      github: "https://github.com/awa-boube/ids-project",
      demo: "https://demo.awa-boube.com/ids",
    },
    {
      title: "Portfolio Cybersécurité",
      category: "web",
      description: "Site web moderne avec animations et design cyberpunk",
      image: "images/portfolio.jpg",
      github: "https://github.com/awa-boube/portfolio",
      demo: "https://awa-boube.com",
    },
    {
      title: "Analyse de Données avec R",
      category: "data",
      description: "Analyse statistique des vulnérabilités système",
      image:
        "https://via.placeholder.com/300x200/9d00ff/ffffff?text=R+Analysis",
      github: "https://github.com/awa-boube/r-analysis",
      demo: "https://demo.awa-boube.com/r",
    },
    {
      title: "Scanner de Vulnérabilités",
      category: "python",
      description: "Outil Python pour scanner les ports et services",
      image:
        "https://via.placeholder.com/300x200/00fff9/000000?text=Python+Scanner",
      github: "https://github.com/awa-boube/vuln-scanner",
      demo: "https://demo.awa-boube.com/scanner",
    },
  ];

  // Display projects
  function displayProjects(projectsToShow) {
    projectsGrid.innerHTML = "";

    projectsToShow.forEach((project) => {
      const projectCard = document.createElement("div");
      projectCard.className = "project-card fade-in";
      projectCard.innerHTML = `
        <div class="project-image">
          <img 
            src="${project.image}" 
            alt="${project.title}" 
            loading="lazy"
          >
          <div class="project-overlay">
            <a href="${project.github}" target="_blank" class="project-link" title="Voir sur GitHub">
              <i class="fab fa-github"></i>
            </a>
            <a href="${project.demo}" target="_blank" class="project-link" title="Voir la démo">
              <i class="fas fa-external-link-alt"></i>
            </a>
          </div>
        </div>
        <div class="project-info">
          <h3>${project.title}</h3>
          <p>${project.description}</p>
          <span class="project-category">${getCategoryLabel(project.category)}</span>
        </div>
      `;
      projectsGrid.appendChild(projectCard);
    });
  }

  function getCategoryLabel(category) {
    const labels = {
      cybersecurity: "🔐 Cybersécurité",
      web: "🌐 Site Web",
      data: "📊 Data R",
      python: "🐍 Python",
    };
    return labels[category] || category;
  }

  // Initial display
  displayProjects(projects);

  // Filter functionality - CORRIGÉ
  if (filterContainer) {
    const filterBtns = filterContainer.querySelectorAll(".filter-btn");

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        // Remove active class from all buttons
        filterBtns.forEach((b) => b.classList.remove("active"));
        // Add active class to clicked button
        btn.classList.add("active");

        const filter = btn.getAttribute("data-filter");
        if (filter === "all") {
          displayProjects(projects);
        } else {
          const filtered = projects.filter((p) => p.category === filter);
          displayProjects(filtered);
        }
      });
    });
  }

  // Load projects from localStorage if available (for admin)
  loadProjectsFromStorage();
}

// ===== BLOG CORRIGÉ =====
function initBlog() {
  const blogGrid = document.getElementById("blog-grid");
  const blogFilters = document.querySelector(".blog-filters");
  const searchInput = document.getElementById("blog-search");

  if (!blogGrid) return;

  // Sample blog posts avec placeholders
  const posts = [
    {
      title: "Comprendre les attaques XSS",
      category: "web-security",
      excerpt:
        "Les attaques Cross-Site Scripting (XSS) sont parmi les plus courantes sur le web. Découvrez comment les prévenir...",
      date: "2024-01-15",
      image: "portfolio.jpg",
      readTime: "5 min",
    },
    {
      title: "Bonnes pratiques de chiffrement",
      category: "crypto",
      excerpt:
        "Découvrez les meilleures pratiques pour implémenter le chiffrement dans vos applications...",
      date: "2024-01-10",
      image:
        "https://via.placeholder.com/350x200/00ff00/000000?text=Cryptography",
      readTime: "7 min",
    },
    {
      title: "Prévention des injections SQL",
      category: "attacks",
      excerpt:
        "Comment protéger vos applications contre les injections SQL et sécuriser vos bases de données...",
      date: "2024-01-05",
      image:
        "https://via.placeholder.com/350x200/0000ff/ffffff?text=SQL+Injection",
      readTime: "6 min",
    },
    {
      title: "Sécuriser une API REST",
      category: "web-security",
      excerpt:
        "Les bonnes pratiques pour sécuriser vos APIs REST contre les attaques courantes...",
      date: "2024-01-01",
      image:
        "https://via.placeholder.com/350x200/ff00ff/ffffff?text=API+Security",
      readTime: "8 min",
    },
  ];

  // Display posts
  function displayPosts(postsToShow) {
    blogGrid.innerHTML = "";

    postsToShow.forEach((post) => {
      const postCard = document.createElement("article");
      postCard.className = "blog-card fade-in";
      postCard.innerHTML = `
        <div class="blog-image">
          <img 
            src="${post.image}" 
            alt="${post.title}" 
            loading="lazy"
          >
        </div>
        <div class="blog-content">
          <div class="blog-meta">
            <span><i class="far fa-calendar"></i> ${formatDate(post.date)}</span>
            <span><i class="far fa-clock"></i> ${post.readTime}</span>
          </div>
          <h3>${post.title}</h3>
          <p>${post.excerpt}</p>
          <a href="#" class="read-more" onclick="event.preventDefault()">Lire la suite <i class="fas fa-arrow-right"></i></a>
        </div>
      `;
      blogGrid.appendChild(postCard);
    });
  }

  function formatDate(dateString) {
    const options = { year: "numeric", month: "long", day: "numeric" };
    return new Date(dateString).toLocaleDateString("fr-FR", options);
  }

  // Initial display
  displayPosts(posts);

  // Search functionality - CORRIGÉ
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      const searchTerm = e.target.value.toLowerCase();
      const filtered = posts.filter(
        (post) =>
          post.title.toLowerCase().includes(searchTerm) ||
          post.excerpt.toLowerCase().includes(searchTerm),
      );
      displayPosts(filtered);
    });
  }

  // Filter by category - CORRIGÉ
  if (blogFilters) {
    const filterBtns = blogFilters.querySelectorAll(".filter-btn");

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        const category = btn.getAttribute("data-category");
        if (category === "all") {
          displayPosts(posts);
        } else {
          const filtered = posts.filter((p) => p.category === category);
          displayPosts(filtered);
        }
      });
    });
  }
}

// ===== DOWNLOAD CV =====
function initDownloadCV() {
  const downloadBtn = document.getElementById("download-cv");
  if (!downloadBtn) return;

  downloadBtn.addEventListener("click", (e) => {
    e.preventDefault();

    // Show loading state
    const originalText = downloadBtn.innerHTML;
    downloadBtn.innerHTML =
      '<i class="fas fa-spinner fa-spin"></i> Préparation...';

    // Simulate CV generation/download
    setTimeout(() => {
      // Create a text file as example (replace with actual CV PDF)
      const content = `CV - Awa Boube
Spécialiste en Cybersécurité & Développeuse Web

Contact:
- Email: awa.boube@email.com
- Téléphone: +228 97 85 97 76
- Localisation: Lomé, Togo

Compétences:
- Cybersécurité: Sécurité réseau, Tests d'intrusion, Cryptographie
- Développement: Java, JavaScript, Python, HTML/CSS

Formation:
- Licence en Cybersécurité - UCAO (2023-présent)
- Baccalauréat Scientifique - Lycée de Tchamba (2023)`;

      const blob = new Blob([content], { type: "text/plain" });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "CV_Awa_Boube.txt";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      // Reset button
      downloadBtn.innerHTML = originalText;
    }, 1500);
  });
}

// ===== LOAD PROJECTS FROM STORAGE =====
function loadProjectsFromStorage() {
  const storedProjects = localStorage.getItem("projects");
  if (storedProjects) {
    try {
      const projects = JSON.parse(storedProjects);
      console.log("Loaded projects from storage:", projects);
    } catch (e) {
      console.error("Error loading projects from storage:", e);
    }
  }
}
