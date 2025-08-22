export default class FormHandler {
  constructor(formId, alertContainerId) {
    this.form = document.getElementById(formId);
    this.alertContainer = document.getElementById(alertContainerId);
  }

  validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }

  validateName(name) {
   
    return /^[A-Za-z][A-Za-z\s]*$/.test(name);
  }

  validateForm(data) {
    const { fullName, email, password } = data;
    let errors = [];

    if (!fullName || !this.validateName(fullName)) {
      errors.push("Full Name must start with a letter and contain only letters and spaces.");
    }
    if (!email || !this.validateEmail(email)) {
      errors.push("Email is not valid.");
    }
    if (!password) {
      errors.push("Password is required.");
    }

    return errors;
  }

  saveToLocalStorage(data) {
    let stored = JSON.parse(localStorage.getItem("formData")) || [];
    stored.push(data);
    localStorage.setItem("formData", JSON.stringify(stored));
  }

  getFormData() {
    const data = JSON.parse(localStorage.getItem("formData")) || [];
    console.log("Stored form data: " + JSON.stringify(data));
    return data;
  }

  showAlert(message, type = "success") {
    this.alertContainer.innerHTML = 
      '<div class="alert alert-' + type + ' alert-dismissible fade show" role="alert">' +
      message +
      '<button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>' +
      '</div>';
  }
}
