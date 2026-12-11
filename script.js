document.addEventListener("DOMContentLoaded", function () {
  const menuButton = document.querySelector(
    ".menu-toggle, .hamburger, #menu-toggle"
  );

  const navigation = document.querySelector(
    ".nav-menu, .nav-links, #nav-menu"
  );

  if (menuButton && navigation) {
    menuButton.addEventListener("click", function () {
      navigation.classList.toggle("active");
    });
  }
});
