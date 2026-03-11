const whatsappNumber = "5555999999999";

const orderButtons = document.querySelectorAll(".wa-order");
orderButtons.forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    const customMessage = button.dataset.message || "Olá! Quero fazer um pedido na Santa Burguer.";
    const link = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(customMessage)}`;
    window.open(link, "_blank", "noopener");
  });
});

function smoothScrollTo(targetY, duration = 1400) {
  const startY = window.scrollY;
  const distance = targetY - startY;
  const startTime = performance.now();

  function easeInOutCubic(t) {
    return t < 0.5
      ? 4 * t * t * t
      : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function step(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = easeInOutCubic(progress);
    window.scrollTo(0, startY + distance * eased);

    if (progress < 1) {
      requestAnimationFrame(step);
    }
  }

  requestAnimationFrame(step);
}

const anchorLinks = document.querySelectorAll('a[href^="#"]');
anchorLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");
    if (!targetId || targetId === "#") {
      return;
    }

    const target = document.querySelector(targetId);
    if (!target) {
      return;
    }

    event.preventDefault();
    const header = document.querySelector(".topbar");
    const headerOffset = header ? header.offsetHeight : 0;
    const targetY = target.getBoundingClientRect().top + window.scrollY - headerOffset;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.scrollTo(0, targetY);
    } else {
      smoothScrollTo(targetY, 1400);
    }

    history.pushState(null, "", targetId);
  });
});

const revealElements = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.2,
  }
);

revealElements.forEach((el) => observer.observe(el));

const highlightCard = document.querySelector(".promo-card.highlight");
if (highlightCard) {
  setInterval(() => {
    highlightCard.classList.toggle("active-highlight");
  }, 2200);
}
