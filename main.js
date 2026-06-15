document.addEventListener("DOMContentLoaded", function () {

  const loader = document.getElementById("loader");

  window.addEventListener("load", function () {
    setTimeout(() => {
      if (loader) {
        loader.classList.add("fade-out");
        setTimeout(() => loader.remove(), 500);
      }
    }, 600);
  });

  const loginForm = document.querySelector("#login-form");
  const username = document.querySelector("#uname");
  const password = document.querySelector("#pwd");

  const modal = document.querySelector(".modal");
  const modalBtn = document.querySelector(".modal button");

  const USER = "admin";
  const PASS = "1234";

  if (modal) modal.style.display = "none";

  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();

      if (username.value === USER && password.value === PASS) {

        localStorage.setItem("loggedIn", "true");

        document.body.style.opacity = "0";

        setTimeout(() => {
          window.location.href = "index.html";
        }, 400);

      } else {
        modal.style.display = "block";
      }
    });
  }

  if (modalBtn) {
    modalBtn.addEventListener("click", function () {
      modal.style.display = "none";
    });
  }

  if (document.body.classList.contains("home-body")) {
    const loggedIn = localStorage.getItem("loggedIn");

    if (loggedIn !== "true") {
      window.location.href = "login.html";
    }
  }
});

function toggleNav() {
  const sidebar = document.querySelector(".nav-sidebar");
  const btn = document.querySelector(".btn-toggle-nav");

  sidebar.classList.toggle("open");
  btn.classList.toggle("rotated");
}

function logout() {
  document.body.style.opacity = "0";

  setTimeout(() => {
    localStorage.removeItem("loggedIn");
    window.location.href = "login.html";
  }, 400);
}