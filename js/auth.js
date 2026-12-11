document.addEventListener("DOMContentLoaded", function () {

    // =========================
    // SIGN UP
    // =========================

    const signupForm = document.getElementById("signup-form");

    if (signupForm) {

        signupForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = document.getElementById("signup-name").value.trim();
            const email = document.getElementById("signup-email").value.trim().toLowerCase();
            const mobile = document.getElementById("signup-mobile").value.trim();
            const password = document.getElementById("signup-password").value;
            const confirmPassword = document.getElementById("confirm-password").value;

            // Check password match
            if (password !== confirmPassword) {
                alert("Passwords do not match!");
                return;
            }

            // Get existing user
            const existingUser = JSON.parse(
                localStorage.getItem("rentkartUser")
            );

            // Check if account already exists
            if (existingUser && existingUser.email === email) {
                alert("Account already exists. Please Login.");
                return;
            }

            // Save new user
            const user = {
                name: name,
                email: email,
                mobile: mobile,
                password: password
            };

            localStorage.setItem(
                "rentkartUser",
                JSON.stringify(user)
            );

            alert("Account created successfully!");

            window.location.href = "login.html";

        });

    }


    // =========================
    // LOGIN
    // =========================

    const loginForm = document.getElementById("login-form");

    if (loginForm) {

        loginForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const email = document.getElementById("login-email").value.trim().toLowerCase();
            const password = document.getElementById("login-password").value;

            const savedUser = JSON.parse(
                localStorage.getItem("rentkartUser")
            );

            if (!savedUser) {
                alert("No account found. Please Sign Up first.");
                return;
            }

            if (
                savedUser.email === email &&
                savedUser.password === password
            ) {

                alert("Login successful! Welcome " + savedUser.name);

                localStorage.setItem("rentkartLoggedIn", "true");

                window.location.href = "index.html";

            } else {

                alert("Invalid email or password!");

            }

        });

    }

});


// =========================
// SHOW / HIDE PASSWORD
// =========================

function togglePassword(inputId, button) {

    const passwordInput = document.getElementById(inputId);

    if (passwordInput.type === "password") {

        passwordInput.type = "text";
        button.textContent = "🙈";
        button.setAttribute("aria-label", "Hide password");

    } else {

        passwordInput.type = "password";
        button.textContent = "👁";
        button.setAttribute("aria-label", "Show password");

    }

}