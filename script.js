// Toggle menu hamburger
const hamb = document.getElementById("hamb");
const navLinks = document.getElementById("navlinks");

hamb.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});
