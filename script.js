const form = document.querySelector("#login-form");
const passwordInput = document.querySelector("#password");
const passwordToggle = document.querySelector("#toggle-password");
const message = document.querySelector("#form-message");

passwordToggle.addEventListener("click", () => {
  const isVisible = passwordInput.type === "text";
  passwordInput.type = isVisible ? "password" : "text";
  passwordToggle.setAttribute("aria-pressed", String(!isVisible));
  passwordToggle.setAttribute(
    "aria-label",
    isVisible ? "Show password" : "Hide password",
  );
});

document.querySelector("#forgot-password").addEventListener("click", () => {
  message.dataset.state = "info";
  message.textContent =
    "Password recovery is not connected yet. Please get in touch for help.";
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  message.dataset.state = "info";
  message.textContent =
    "This sign-in form is a front-end demo and is not connected to an account.";
});

document.querySelector("#current-year").textContent = String(
  new Date().getFullYear(),
);
