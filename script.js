const header = document.querySelector(".site-header");

window.addEventListener("scroll", () => {
  const raised = window.scrollY > 24;
  header.style.boxShadow = raised ? "0 10px 35px rgba(42, 24, 23, 0.08)" : "none";
});
