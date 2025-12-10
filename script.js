// Variables
const allInputs = document.querySelectorAll(".form__input");
const firstName = document.getElementById("first-name");
const lastName = document.getElementById("last-name");
const email = document.getElementById("email");
const password = document.getElementById("password");
const errorMessage = document.querySelectorAll(".form__error-message");
const form = document.querySelector(".form");

// Regex
const nameRegex = /^[A-Za-z][A-Za-z\s'-]*$/;
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;

// Validation Function
function validateForm() {
  const firstNameValue = firstName.value.trim();
  const isFirstNameValid = nameRegex.test(firstNameValue);
  const lastNameValue = lastName.value.trim();
  const isLastNameValid = nameRegex.test(lastNameValue);
  const emailValue = email.value.trim();
  const isEmailValid = emailRegex.test(emailValue);
  const passwordValue = password.value.trim();
  const isPasswordValid = passwordRegex.test(passwordValue);

  return {
    "first-name": isFirstNameValid,
    "last-name": isLastNameValid,
    email: isEmailValid,
    password: isPasswordValid,
  };
}

email.addEventListener("change", () => {
  const isValid = validateForm()[email.id];

  // Change Event For Email Placeholder
  if (!isValid) {
    email.placeholder = "email@example/com";
    email.classList.add("error-placeholder");
  }
});

// Change Event Listener For Input Fields
allInputs.forEach((input, index) => {
  input.addEventListener("change", () => {
    const isValid = validateForm()[input.id];

    if (!isValid) {
      input.classList.add("form__error");
      errorMessage[index].style.display = "block";
      input.value = "";
      input.setAttribute("aria-invalid", "true");
    } else {
      input.classList.remove("form__error");
      errorMessage[index].style.display = "none";
      input.style.borderColor = "hsl(154, 59%, 51%)";
      input.removeAttribute("aria-invalid");
    }
  });
});

// Form Submit Event
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const validationResults = validateForm();
  let allValid = true;

  allInputs.forEach((input, index) => {
    if (!validationResults[input.id]) {
      input.classList.add("form__error");
      input.placeholder = "";
      errorMessage[index].style.display = "block";
      email.placeholder = "email@example/com";
      email.classList.add("error-placeholder");
      allValid = false;
      input.setAttribute("aria-invalid", "true");
    } else {
      input.classList.remove("form__error");
      errorMessage[index].style.display = "none";
      input.style.borderColor = "hsl(154, 59%, 51%)";
      input.removeAttribute("aria-invalid");
    }
  });
});
