const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const detailOutput = document.querySelector(".detail-output");
const form = document.querySelector(".contact-form");
const formNote = document.querySelector(".form-note");
const year = document.querySelector("#year");

year.textContent = new Date().getFullYear();

navToggle.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "關閉選單" : "開啟選單");
});

siteNav.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    siteNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "開啟選單");
  }
});

document.querySelectorAll("[data-detail]").forEach((button) => {
  button.addEventListener("click", () => {
    detailOutput.textContent = button.dataset.detail;
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  formNote.textContent = "表單目前是前端示範版，之後可以接上 Email、Google Form 或其他後端服務。";
  form.reset();
});
