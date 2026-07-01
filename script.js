const revealItems = document.querySelectorAll("[data-reveal]");
const parallaxItems = document.querySelectorAll("[data-parallax]");
const timeEl = document.querySelector("#dubai-time");
const form = document.querySelector(".contact-form");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

revealItems.forEach((item) => revealObserver.observe(item));

function moveParallax() {
  const viewport = window.innerHeight;
  parallaxItems.forEach((item) => {
    const speed = Number(item.dataset.parallax || 0);
    const rect = item.getBoundingClientRect();
    const midpoint = rect.top + rect.height / 2 - viewport / 2;
    const offset = midpoint * speed;
    item.style.transform = `translate3d(0, ${offset}px, 0) scale(1.04)`;
  });
}

function setDubaiTime() {
  if (!timeEl) return;

  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Dubai",
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });

  const now = new Date();
  timeEl.textContent = formatter.format(now);
  timeEl.dateTime = now.toISOString();
}

let ticking = false;
window.addEventListener(
  "scroll",
  () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        moveParallax();
        ticking = false;
      });
      ticking = true;
    }
  },
  { passive: true }
);

window.addEventListener("resize", moveParallax);

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const button = form.querySelector("button");
    button.textContent = "Request received";
    button.disabled = true;
  });
}

moveParallax();
setDubaiTime();
window.setInterval(setDubaiTime, 1000);
