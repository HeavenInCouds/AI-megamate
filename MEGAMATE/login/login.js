const loginForm = document.getElementById("admin-login-form");
const usernameInput = document.getElementById("admin-username");
const passwordInput = document.getElementById("admin-password");
const statusEl = document.getElementById("admin-status");

loginForm.addEventListener("submit", (e) => {
  e.preventDefault();

  // Starter placeholder check—we'll connect real auth/dashboard later
  if (usernameInput.value.trim() === "admin" && passwordInput.value === "admin123") {
    statusEl.textContent = "Login successful! Redirecting...";
    statusEl.classList.add("success");
    setTimeout(() => {
      window.location.href = "../index.html";
    }, 800);
  } else {
    statusEl.textContent = "Invalid credentials. Try admin / admin123.";
    statusEl.classList.remove("success");
  }
});
