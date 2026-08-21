const staffSignupForm = document.getElementById("staffSignupForm");

if (staffSignupForm) {

    staffSignupForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const staffId = document.getElementById("signupStaffId").value.trim();
        const email = document.getElementById("signupStaffEmail").value.trim();
        const password = document.getElementById("signupStaffPassword").value.trim();
        const confirmPassword = document.getElementById("signupStaffConfirmPassword").value.trim();
        const message = document.getElementById("staffSignupMessage");

        if (!staffId || !email || !password || !confirmPassword) {
            showMsg(message, "All fields are required.", "red");
            return;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            showMsg(message, "Please enter a valid email.", "red");
            return;
        }

        if (password.length < 6) {
            showMsg(message, "Password must be at least 6 characters.", "red");
            return;
        }

        if (password !== confirmPassword) {
            showMsg(message, "Passwords do not match.", "red");
            return;
        }

        showMsg(message, "Creating account...", "gray");

        fetch("/api/staff-signup/", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                staff_id: staffId,
                email: email,
                password: password
            })
        })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    showMsg(message, "Account created! Redirecting to login...", "green");
                    setTimeout(function () {
                        window.location.href = "/staff/";
                    }, 1000);
                } else {
                    showMsg(message, data.message || "Signup failed.", "red");
                }
            })
            .catch(err => {
                console.error(err);
                showMsg(message, "Signup failed. Please try again.", "red");
            });
    });
}

const showStaffSignupPassword = document.getElementById("showStaffSignupPassword");
const staffSignupPasswordInput = document.getElementById("signupStaffPassword");

if (showStaffSignupPassword && staffSignupPasswordInput) {
    showStaffSignupPassword.addEventListener("click", function () {
        if (staffSignupPasswordInput.type === "password") {
            staffSignupPasswordInput.type = "text";
            showStaffSignupPassword.textContent = "🙈";
        } else {
            staffSignupPasswordInput.type = "password";
            showStaffSignupPassword.textContent = "👁";
        }
    });
}

function showMsg(element, text, color) {
    if (!element) return;
    element.textContent = text;
    element.style.color = color;
}