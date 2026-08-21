const signupForm = document.getElementById("studentSignupForm");

if (signupForm) {

    signupForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const studentId = document.getElementById("signupStudentId").value.trim();
        const email = document.getElementById("signupEmail").value.trim();
        const password = document.getElementById("signupPassword").value.trim();
        const confirmPassword = document.getElementById("signupConfirmPassword").value.trim();
        const message = document.getElementById("signupMessage");

        if (!studentId || !email || !password || !confirmPassword) {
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

        fetch("/api/student-signup/", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                student_id: studentId,
                email: email,
                password: password
            })
        })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    showMsg(message, "Account created! Redirecting to login...", "green");
                    setTimeout(function () {
                        window.location.href = "/student/";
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

const showSignupPassword = document.getElementById("showSignupPassword");
const signupPasswordInput = document.getElementById("signupPassword");

if (showSignupPassword && signupPasswordInput) {
    showSignupPassword.addEventListener("click", function () {
        if (signupPasswordInput.type === "password") {
            signupPasswordInput.type = "text";
            showSignupPassword.textContent = "🙈";
        } else {
            signupPasswordInput.type = "password";
            showSignupPassword.textContent = "👁";
        }
    });
}

function showMsg(element, text, color) {
    if (!element) return;
    element.textContent = text;
    element.style.color = color;
}