// Opens and closes the mobile menu when the hamburger button is clicked
const menuButton = document.querySelector(".hamburger");
const navList = document.querySelector("#main-nav");

if (menuButton && navList) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";

    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Open menu" : "Close menu");
    navList.classList.toggle("is-open", !isOpen);
  });

  // Close the mobile menu when a link is clicked
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navList.classList.contains("is-open")) {
      menuButton.click();
      menuButton.focus();
    }
  });
}
