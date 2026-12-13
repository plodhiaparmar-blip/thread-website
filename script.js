const button = document.querySelector(".theme-toggle");
const savedTheme = localStorage.getItem("thread-theme");

if (savedTheme === "dark") document.body.classList.add("dark");
button.setAttribute("aria-label", document.body.classList.contains("dark") ? "Switch to light theme" : "Switch to dark theme");

button.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  localStorage.setItem("thread-theme", isDark ? "dark" : "light");
  button.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
});

document.querySelector("#year").textContent = new Date().getFullYear();
