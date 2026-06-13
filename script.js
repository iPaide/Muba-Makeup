const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const drawer = document.querySelector(".mobile-drawer");
const drawerBackdrop = document.querySelector(".drawer-backdrop");
const drawerCloseItems = document.querySelectorAll("[data-drawer-close], [data-drawer-link]");

window.addEventListener("scroll", () => {
  const raised = window.scrollY > 24;
  header.style.boxShadow = raised ? "0 10px 35px rgba(42, 24, 23, 0.08)" : "none";
});

function setDrawer(open) {
  document.body.classList.toggle("drawer-open", open);
  drawer.classList.toggle("is-open", open);
  drawerBackdrop.classList.toggle("is-open", open);
  drawer.hidden = false;
  drawerBackdrop.hidden = false;
  drawer.setAttribute("aria-hidden", String(!open));
  menuToggle.setAttribute("aria-expanded", String(open));

  if (!open) {
    setTimeout(() => {
      drawer.hidden = true;
      drawerBackdrop.hidden = true;
    }, 220);
  }
}

menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") !== "true";
  setDrawer(open);
});

drawerCloseItems.forEach((item) => {
  item.addEventListener("click", () => setDrawer(false));
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setDrawer(false);
  }
});
