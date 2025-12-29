const form = document.querySelector("form");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const passwordInput = document.getElementById("password");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const phoneError = document.getElementById("phoneError");
const passwordError = document.getElementById("passwordError");

/* ---------- VALIDATION FUNCTIONS ---------- */

function validateName() {
    const nameRegex = /^[A-Za-z ]{3,}$/;
    if (!nameRegex.test(nameInput.value.trim())) {
        nameError.textContent = "Name must contain at least 3 letters only";
        return false;
    }
    nameError.textContent = "";
    return true;
}

function validateEmail() {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value.trim())) {
        emailError.textContent = "Enter a valid email address";
        return false;
    }
    emailError.textContent = "";
    return true;
}

function validatePhone() {
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(phoneInput.value.trim())) {
        phoneError.textContent = "Phone number must be 10 digits";
        return false;
    }
    phoneError.textContent = "";
    return true;
}

function validatePassword() {
    const passwordRegex = /^(?=.*[A-Z])(?=.*[0-9]).{8,}$/;
    if (!passwordRegex.test(passwordInput.value)) {
        passwordError.textContent =
            "Password must be 8+ chars, 1 uppercase & 1 number";
        return false;
    }
    passwordError.textContent = "";
    return true;
}

/* ---------- REAL-TIME VALIDATION ---------- */

nameInput.addEventListener("input", validateName);
emailInput.addEventListener("input", validateEmail);
phoneInput.addEventListener("input", validatePhone);
passwordInput.addEventListener("input", validatePassword);

/* ---------- FORM SUBMIT ---------- */

form.addEventListener("submit", function (e) {
    const isValid =
        validateName() &&
        validateEmail() &&
        validatePhone() &&
        validatePassword();

    if (!isValid) {
        e.preventDefault(); // STOP submission
    }
});
