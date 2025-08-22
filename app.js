import FormHandler from "./formHandler.js";

const formHandler = new FormHandler("registrationForm", "alert-container");

const form = document.getElementById("registrationForm");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const formData = {
    fullName: document.getElementById("fullName").value.trim(),
    email: document.getElementById("email").value.trim(),
    password: document.getElementById("password").value.trim(),
  };

  const errors = formHandler.validateForm(formData);

  if (errors.length > 0) {
    formHandler.showAlert(errors.join("<br>"), "danger");
  } else {
    formHandler.saveToLocalStorage(formData);
    formHandler.showAlert("Form submitted successfully!", "success");
    form.reset();
    formHandler.getFormData();
  }
});
