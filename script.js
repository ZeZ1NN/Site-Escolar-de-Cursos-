const targets = document.querySelectorAll("[data-animate]");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

targets.forEach((target) => observer.observe(target));

const nav = document.querySelector(".top");
window.addEventListener("scroll", () => {
  nav.style.boxShadow = window.scrollY > 10 ? "0 12px 30px rgba(13, 92, 99, 0.12)" : "none";
});

const heroSlides = document.querySelectorAll(".hero-carousel .hero-slide");
let currentSlide = 0;

if (heroSlides.length > 1) {
  setInterval(() => {
    heroSlides[currentSlide].classList.remove("is-active");
    currentSlide = (currentSlide + 1) % heroSlides.length;
    heroSlides[currentSlide].classList.add("is-active");
  }, 3000);
}

const form = document.querySelector(".form");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = form.querySelector("input[name='nome']")?.value.trim() || "Aluno(a)";
  const course = form.querySelector("select[name='curso']")?.value.trim() || "Curso";
  const message = encodeURIComponent(`Olá, meu nome é ${name} e tenho interesse no curso: ${course}.`);
  const url = `https://wa.me/5500000000000?text=${message}`;
  window.open(url, "_blank");
  form.reset();
});
