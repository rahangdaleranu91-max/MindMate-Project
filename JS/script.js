// login wali js
const loginForm=document.getElementById("loginForm");
const loginEmailError = document.getElementById("loginEmailError");
const loginPasswordError = document.getElementById("loginPasswordError");

if(loginForm){

  loginForm.addEventListener("submit",function(event){
    event.preventDefault();
    const email=document.getElementById("loginEmail").value.trim();
    const password=document.getElementById("loginPassword").value.trim();

    
    loginEmailError.textContent = "";
    loginPasswordError.textContent = "";

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
        loginEmailError.textContent = "Please enter your email address.";
    }
    else if (!emailPattern.test(email)) {
        loginEmailError.textContent = "Please enter a valid email address.";
    }

    if (password === "") {
        loginPasswordError.textContent = "Please enter your password.";
    }

    if (emailPattern.test(email) && password !== "") {
        window.location.href = "dashboard.html";
    }

});


loginEmail.addEventListener("input", function() {
    loginEmailError.textContent = "";
});

loginPassword.addEventListener("input", function() {
    loginPasswordError.textContent = "";
});


}





// register wali js

// Register Form Validation


const registerForm = document.getElementById("registerForm");

if (registerForm) {

    // Input Elements
    const fullNameInput = document.getElementById("fullName");
    const registerEmailInput = document.getElementById("registerEmail");
    const registerPasswordInput = document.getElementById("registerPassword");
    const confirmPasswordInput = document.getElementById("confirmPassword");

    // Error Elements
    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const passwordError = document.getElementById("passwordError");
    const confirmPasswordError = document.getElementById("confirmPasswordError");

    // Patterns
    const namePattern = /^[A-Za-z\s]+$/;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


    // NAME INPUT VALIDATION
    fullNameInput.addEventListener("input", function() {
    this.value = this.value.replace(/[^a-zA-Z\s]/g, "");
    nameError.textContent = "";
});


   // EMAIL INPUT VALIDATION
registerEmailInput.addEventListener("input", function() {
    emailError.textContent = "";
});


    // PASSWORD INPUT VALIDATION
registerPasswordInput.addEventListener("input", function() {
    passwordError.textContent = "";
});


    // CONFIRM PASSWORD INPUT VALIDATION
confirmPasswordInput.addEventListener("input", function() {
    confirmPasswordError.textContent = "";
});


    // FORM SUBMIT
    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = fullNameInput.value.trim();
        const email = registerEmailInput.value.trim();
        const password = registerPasswordInput.value;
        const confirmPassword = confirmPasswordInput.value;

        // Clear old errors
        nameError.textContent = "";
        emailError.textContent = "";
        passwordError.textContent = "";
        confirmPasswordError.textContent = "";

        let isValid = true;


        // Name Validation
        if (name === "") {
            nameError.textContent = "Please enter your name.";
            isValid = false;
        }
        else if (!namePattern.test(name)) {
            nameError.textContent = "Name should contain only letters.";
            isValid = false;
        }


        // Email Validation
        if (email === "") {
            emailError.textContent = "Please enter your email.";
            isValid = false;
        }
        else if (!emailPattern.test(email)) {
            emailError.textContent = "Please enter a valid email address.";
            isValid = false;
        }


        // Password Validation
        if (password === "") {
            passwordError.textContent = "Please enter your password.";
            isValid = false;
        }
        else if (password.length < 8) {
            passwordError.textContent = "Password must be at least 8 characters.";
            isValid = false;
        }


        // Confirm Password Validation
        if (confirmPassword === "") {
            confirmPasswordError.textContent = "Please confirm your password.";
            isValid = false;
        }
        else if (password !== confirmPassword) {
            confirmPasswordError.textContent = "Passwords do not match.";
            isValid = false;
        }


        // Successful Registration
        if (isValid) {
            window.location.href = "login.html";
        }

    });

}
