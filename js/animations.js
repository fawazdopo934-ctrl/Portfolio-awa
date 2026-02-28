// ===== ANIMATIONS JAVASCRIPT =====

// Intersection Observer for scroll animations
const observerOptions = {
  threshold: 0.2,
  rootMargin: "0px",
};

const animationObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in-view");

      // Add random delay to child elements
      const children = entry.target.children;
      Array.from(children).forEach((child, index) => {
        child.style.animationDelay = `${index * 0.1}s`;
      });
    }
  });
}, observerOptions);

// Observe all sections
document.querySelectorAll(".section").forEach((section) => {
  animationObserver.observe(section);
});

// ===== MATRIX RAIN EFFECT =====
class MatrixRain {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.characters =
      "01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン";
    this.fontSize = 14;
    this.columns = 0;
    this.drops = [];

    this.init();
  }

  init() {
    this.columns = this.canvas.width / this.fontSize;
    this.drops = [];

    for (let i = 0; i < this.columns; i++) {
      this.drops[i] = Math.floor(Math.random() * -100);
    }
  }

  draw() {
    this.ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    this.ctx.fillStyle = "#0f0";
    this.ctx.font = this.fontSize + "px monospace";

    for (let i = 0; i < this.drops.length; i++) {
      const text = this.characters.charAt(
        Math.floor(Math.random() * this.characters.length),
      );
      this.ctx.fillText(text, i * this.fontSize, this.drops[i] * this.fontSize);

      if (
        this.drops[i] * this.fontSize > this.canvas.height &&
        Math.random() > 0.975
      ) {
        this.drops[i] = 0;
      }

      this.drops[i]++;
    }
  }
}

// ===== 3D TILT EFFECT =====
class TiltEffect {
  constructor(element) {
    this.element = element;
    this.init();
  }

  init() {
    this.element.addEventListener("mousemove", this.handleMouseMove.bind(this));
    this.element.addEventListener(
      "mouseleave",
      this.handleMouseLeave.bind(this),
    );
  }

  handleMouseMove(e) {
    const rect = this.element.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;

    this.element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  }

  handleMouseLeave() {
    this.element.style.transform = "perspective(1000px) rotateX(0) rotateY(0)";
  }
}

// ===== PARALLAX EFFECT =====
class ParallaxEffect {
  constructor() {
    window.addEventListener("scroll", this.handleScroll.bind(this));
  }

  handleScroll() {
    const scrolled = window.pageYOffset;

    document.querySelectorAll("[data-parallax]").forEach((element) => {
      const speed = element.getAttribute("data-parallax") || 0.5;
      const yPos = -(scrolled * speed);
      element.style.transform = `translateY(${yPos}px)`;
    });
  }
}

// ===== TEXT REVEAL EFFECT =====
class TextReveal {
  constructor(element) {
    this.element = element;
    this.text = element.textContent;
    this.init();
  }

  init() {
    this.element.innerHTML = "";

    this.text.split("").forEach((char, index) => {
      const span = document.createElement("span");
      span.textContent = char;
      span.style.animation = `reveal 0.5s forwards`;
      span.style.animationDelay = `${index * 0.05}s`;
      span.style.opacity = "0";
      this.element.appendChild(span);
    });
  }
}

// ===== COUNTING NUMBERS =====
class NumberCounter {
  constructor(element) {
    this.element = element;
    this.target = parseInt(element.getAttribute("data-target")) || 0;
    this.current = 0;
    this.increment = this.target / 100;

    this.init();
  }

  init() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          this.startCounting();
        }
      });
    });

    observer.observe(this.element);
  }

  startCounting() {
    const interval = setInterval(() => {
      this.current += this.increment;

      if (this.current >= this.target) {
        this.current = this.target;
        clearInterval(interval);
      }

      this.element.textContent = Math.round(this.current);
    }, 20);
  }
}

// ===== CURSOR EFFECT =====
class CustomCursor {
  constructor() {
    this.cursor = document.createElement("div");
    this.cursor.className = "custom-cursor";
    document.body.appendChild(this.cursor);

    this.init();
  }

  init() {
    document.addEventListener("mousemove", this.handleMouseMove.bind(this));
    document.addEventListener("mouseenter", this.handleMouseEnter.bind(this));
    document.addEventListener("mouseleave", this.handleMouseLeave.bind(this));

    // Add hover effect on interactive elements
    document.querySelectorAll("a, button, .btn").forEach((el) => {
      el.addEventListener("mouseenter", () =>
        this.cursor.classList.add("hover"),
      );
      el.addEventListener("mouseleave", () =>
        this.cursor.classList.remove("hover"),
      );
    });
  }

  handleMouseMove(e) {
    this.cursor.style.left = e.clientX + "px";
    this.cursor.style.top = e.clientY + "px";
  }

  handleMouseEnter() {
    this.cursor.classList.add("active");
  }

  handleMouseLeave() {
    this.cursor.classList.remove("active");
  }
}

// ===== INITIALIZE ANIMATIONS =====
document.addEventListener("DOMContentLoaded", () => {
  // Initialize matrix rain on canvas if exists
  const matrixCanvas = document.getElementById("matrix-canvas");
  if (matrixCanvas) {
    const matrix = new MatrixRain(matrixCanvas);
    setInterval(() => matrix.draw(), 33);
  }

  // Initialize tilt effect on cards
  document.querySelectorAll(".project-card, .service-card").forEach((card) => {
    new TiltEffect(card);
  });

  // Initialize parallax
  new ParallaxEffect();

  // Initialize text reveal on section titles
  document.querySelectorAll(".section-title").forEach((title) => {
    new TextReveal(title);
  });

  // Initialize number counters
  document.querySelectorAll("[data-counter]").forEach((counter) => {
    new NumberCounter(counter);
  });

  // Initialize custom cursor (optional)
  if (!("ontouchstart" in window)) {
    // Disable on touch devices
    new CustomCursor();
  }
});

// ===== ADD CSS FOR CUSTOM CURSOR =====
const cursorStyle = document.createElement("style");
cursorStyle.textContent = `
    .custom-cursor {
        width: 20px;
        height: 20px;
        border: 2px solid var(--accent-cyan);
        border-radius: 50%;
        position: fixed;
        pointer-events: none;
        z-index: 9999;
        transition: transform 0.1s, width 0.2s, height 0.2s;
        transform: translate(-50%, -50%);
        box-shadow: 0 0 10px var(--accent-cyan);
    }
    
    .custom-cursor.hover {
        width: 40px;
        height: 40px;
        background: rgba(0, 255, 249, 0.1);
        border-color: var(--accent-purple);
    }
    
    .custom-cursor.active {
        transform: translate(-50%, -50%) scale(0.8);
    }
    
    @keyframes reveal {
        0% {
            opacity: 0;
            transform: translateY(20px);
        }
        100% {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;

document.head.appendChild(cursorStyle);
