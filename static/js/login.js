// =====================================================
// LOGIN.JS
// STAFF LOGIN + STUDENT LOGIN
// =====================================================


// =====================================================
// STAFF LOGIN
// =====================================================

const staffForm = document.getElementById("staffLoginForm");

if (staffForm) {

    staffForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const email =
            document.getElementById("staffId").value.trim();

        const password =
            document.getElementById("staffPassword").value.trim();

        const message =
            document.getElementById("staffLoginMessage");


        // -------------------------------
        // VALIDATION (empty fields only —
        // no format check, since Staff ID
        // or Email are both allowed)
        // -------------------------------

        if (email === "") {
            message.textContent = "Please enter your Staff ID or Email.";
            message.style.color = "red";
            return;
        }

        if (password === "") {
            message.textContent = "Please enter your password.";
            message.style.color = "red";
            return;
        }


        // -------------------------------
        // REAL LOGIN CHECK (calls backend)
        // -------------------------------

        message.textContent = "Logging in...";
        message.style.color = "gray";

        fetch("/api/staff-login/", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                email: email,
                password: password
            })
        })
            .then(response => response.json())
            .then(data => {
                if (data.success) {

                    message.textContent = "Login successful!";
                    message.style.color = "green";

                    sessionStorage.setItem("staffLoggedIn", "true");
                    sessionStorage.setItem("staffEmail", data.staff.email);
                    sessionStorage.setItem("staffName", data.staff.name);

                    setTimeout(function () {
                        window.location.href = "/staff-dashboard/";
                    }, 500);

                } else {
                    message.textContent = data.message || "Invalid Staff ID/email or password.";
                    message.style.color = "red";
                }
            })
            .catch(err => {
                console.error(err);
                message.textContent = "Login failed. Please try again.";
                message.style.color = "red";
            });

    });
}



// =====================================================
// STAFF PASSWORD SHOW / HIDE
// =====================================================

const showStaffPassword =
    document.getElementById("showStaffPassword");

const staffPasswordInput =
    document.getElementById("staffPassword");


if (
    showStaffPassword &&
    staffPasswordInput
) {

    showStaffPassword.addEventListener(
        "click",
        function () {

            if (
                staffPasswordInput.type ===
                "password"
            ) {

                staffPasswordInput.type = "text";

                showStaffPassword.textContent =
                    "🙈";

            }

            else {

                staffPasswordInput.type =
                    "password";

                showStaffPassword.textContent =
                    "👁";
            }

        }
    );
}



// =====================================================
// STUDENT LOGIN
// =====================================================

const studentForm =
    document.getElementById("studentLoginForm");


if (studentForm) {

    studentForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const email =
                document
                    .getElementById("studentId")
                    .value
                    .trim();


            const password =
                document
                    .getElementById("studentPassword")
                    .value
                    .trim();


            const message =
                document.getElementById(
                    "studentLoginMessage"
                );


            // -------------------------------
            // VALIDATION (empty fields only —
            // no format check, since Student ID
            // or Email are both allowed)
            // -------------------------------

            if (email === "") {
                message.textContent = "Please enter your Student ID or Email.";
                message.style.color = "red";
                return;
            }


            if (password === "") {
                message.textContent = "Please enter your password.";
                message.style.color = "red";
                return;
            }


            // -------------------------------
            // REAL LOGIN CHECK (calls backend)
            // -------------------------------

            message.textContent = "Logging in...";
            message.style.color = "gray";

            fetch("/api/student-login/", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    email: email,
                    password: password
                })
            })
                .then(response => response.json())
                .then(data => {
                    if (data.success) {

                        message.textContent = "Login successful!";
                        message.style.color = "green";

                        sessionStorage.setItem("studentLoggedIn", "true");
                        sessionStorage.setItem("studentEmail", data.student.email);
                        sessionStorage.setItem("studentName", data.student.name);

                        setTimeout(function () {
                            window.location.href = "/student-dashboard/";
                        }, 500);

                    } else {
                        message.textContent = data.message || "Invalid Student ID/email or password.";
                        message.style.color = "red";
                    }
                })
                .catch(err => {
                    console.error(err);
                    message.textContent = "Login failed. Please try again.";
                    message.style.color = "red";
                });

        }
    );
}



// =====================================================
// STUDENT PASSWORD SHOW / HIDE
// =====================================================

const showStudentPassword =
    document.getElementById(
        "showStudentPassword"
    );

const studentPasswordInput =
    document.getElementById(
        "studentPassword"
    );


if (
    showStudentPassword &&
    studentPasswordInput
) {

    showStudentPassword.addEventListener(
        "click",
        function () {

            if (
                studentPasswordInput.type ===
                "password"
            ) {

                studentPasswordInput.type =
                    "text";

                showStudentPassword.textContent =
                    "🙈";

            }

            else {

                studentPasswordInput.type =
                    "password";

                showStudentPassword.textContent =
                    "👁";
            }

        }
    );
}