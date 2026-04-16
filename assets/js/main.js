const body = document.body;
const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const navToggle = document.querySelector("[data-nav-toggle]");
const counters = document.querySelectorAll("[data-count]");
const revealItems = document.querySelectorAll(".reveal");
const testimonial = document.querySelector("[data-testimonial]");
const feedback = document.querySelector("[data-feedback]");

const testimonials = [
  {
    text: "Eu já treinava e não saía do lugar. Depois do acompanhamento, minha evolução ficou muito mais clara.",
    name: "Rafael M.",
    goal: "Hipertrofia e constância",
  },
  {
    text: "O diferencial foi ter um plano pensado para minha rotina. Parei de improvisar e comecei a seguir um processo.",
    name: "Camila R.",
    goal: "Emagrecimento estratégico",
  },
  {
    text: "Parei de treinar sem direção e comecei a ter resultado de verdade. O acompanhamento mudou minha disciplina.",
    name: "Bruno A.",
    goal: "Performance e condicionamento",
  },
];

let testimonialIndex = 0;
let countersStarted = false;

body.classList.add("is-loading");

window.addEventListener("load", () => {
  window.setTimeout(() => body.classList.remove("is-loading"), 650);
});

function handleHeader() {
  header.classList.toggle("is-scrolled", window.scrollY > 20);
}

function closeNav() {
  nav.classList.remove("is-open");
  body.classList.remove("nav-open");
  navToggle.setAttribute("aria-expanded", "false");
}

navToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("is-open");
  body.classList.toggle("nav-open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeNav);
});

window.addEventListener("scroll", handleHeader, { passive: true });
handleHeader();

function animateCounters() {
  counters.forEach((counter) => {
    const target = Number(counter.dataset.count);
    const duration = 1300;
    const start = performance.now();

    function update(now) {
      const progress = Math.min((now - start) / duration, 1);
      const value = Math.floor(progress * target);
      counter.textContent = target === 500 ? `${value}+` : value;

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        counter.textContent = target === 500 ? "500+" : target;
      }
    }

    requestAnimationFrame(update);
  });
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");

        if (!countersStarted && entry.target.querySelector("[data-count]")) {
          countersStarted = true;
          animateCounters();
        }
      }
    });
  },
  { threshold: 0.16 }
);

revealItems.forEach((item) => observer.observe(item));

function renderTestimonial() {
  const current = testimonials[testimonialIndex];
  testimonial.querySelector("p").textContent = `“${current.text}”`;
  testimonial.querySelector("strong").textContent = current.name;
  testimonial.querySelector("span").textContent = current.goal;
}

document.querySelector("[data-next]").addEventListener("click", () => {
  testimonialIndex = (testimonialIndex + 1) % testimonials.length;
  renderTestimonial();
});

document.querySelector("[data-prev]").addEventListener("click", () => {
  testimonialIndex = (testimonialIndex - 1 + testimonials.length) % testimonials.length;
  renderTestimonial();
});

window.setInterval(() => {
  testimonialIndex = (testimonialIndex + 1) % testimonials.length;
  renderTestimonial();
}, 5200);

renderTestimonial();

document.querySelector("[data-form]").addEventListener("submit", (event) => {
  event.preventDefault();
  feedback.textContent = "Recebido. Um especialista vai chamar você para a avaliação.";
  event.currentTarget.reset();
});
