const form = document.getElementById("signupForm");

const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const email = document.getElementById("email");
const password = document.getElementById("password");

const firstNameError = document.getElementById("firstNameError");
const lastNameError = document.getElementById("lastNameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");

form.addEventListener("submit", (event) => {
  if (firstName.value === "") {
    event.preventDefault();
    firstNameError.textContent = "First Name cannot be empty";
    firstNameError.style.display = "flex";
    firstNameError.style.color = "red";
    firstNameError.style.fontSize = "11px";
    firstNameError.style.textAlign = "center";
    firstNameError.style.marginLeft = "200px";
    firstNameError.style.marginTop = "5px";
    firstName.placeholder = "";
    firstName.style.borderColor = "red";
  } else {
    firstNameError.style.display = "none";
    firstName.style.borderColor = "";
  }

  if (lastName.value === "") {
    event.preventDefault();
    lastNameError.textContent = "Last Name cannot be empty";
    lastNameError.style.display = "flex";
    lastNameError.style.color = "red";
    lastNameError.style.fontSize = "11px";
    lastNameError.style.textAlign = "center";
    lastNameError.style.marginLeft = "200px";
    lastNameError.style.marginTop = "5px";
    lastName.placeholder = "";
    lastName.style.borderColor = "red";
  } else {
    lastNameError.style.display = "none";
    lastName.style.borderColor = "";
  }

  if (email.value === "") {
    event.preventDefault();
    emailError.textContent = "Looks like this is not an email";
    emailError.style.display = "flex";
    emailError.style.color = "red";
    emailError.style.fontSize = "11px";
    emailError.style.textAlign = "center";
    emailError.style.marginLeft = "200px";
    emailError.style.marginTop = "5px";
    email.placeholder = "email@example/com";
    email.style.borderColor = "red";
  } else {
    emailError.style.display = "none";
    email.style.borderColor = "";
  }

  if (password.value === "") {
    event.preventDefault();
    passwordError.textContent = "Password cannot be empty";
    passwordError.style.display = "flex";
    passwordError.style.color = "red";
    passwordError.style.fontSize = "11px";
    passwordError.style.textAlign = "center";
    passwordError.style.marginLeft = "200px";
    passwordError.style.marginTop = "5px";
    password.placeholder = "";
    password.style.borderColor = "red";
  } else {
    passwordError.style.display = "none";
    password.style.borderColor = "";
  }
});