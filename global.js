document.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) {
    return;
  }

  const button = event.target.closest(".module-toggle");
  if (!button) {
    return;
  }

  const submenu = document.getElementById(button.getAttribute("aria-controls"));
  if (!submenu) {
    return;
  }

  const isExpanded = button.getAttribute("aria-expanded") === "true";
  button.setAttribute("aria-expanded", String(!isExpanded));
  button.setAttribute(
    "aria-label",
    `${isExpanded ? "Show" : "Hide"} ${button.previousElementSibling.textContent} links`,
  );
  submenu.hidden = isExpanded;
});