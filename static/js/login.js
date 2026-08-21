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
        // VALIDATION
        // -------------------------------

        if (email === "") {

            message.textContent = "Please enter your email.";
            message.style.color = "red";
            return;
        }

        if (password === "") {

            message.textContent = "Please enter your password.";
            message.style.color = "red";
            return;
        }


        // -------------------------------
        // EMAIL VALIDATION
        // -------------------------------

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            message.textContent =
                "Please enter a valid email.";

            message.style.color = "red";
            return;
        }


        // -------------------------------
        // STAFF CREDENTIALS
        // -------------------------------

        const correctEmail = "suba@gmail.com";
        const correctPassword = "123456";


        // -------------------------------
        // LOGIN CHECK
        // -------------------------------

        if (
            email === correctEmail &&
            password === correctPassword
        ) {

            message.textContent =
                "Login successful!";

            message.style.color = "green";


            sessionStorage.setItem(
                "staffLoggedIn",
                "true"
            );

            sessionStorage.setItem(
                "staffEmail",
                email
            );

            sessionStorage.setItem(
                "staffName",
                "Staff"
            );


            // Open staff dashboard

            setTimeout(function () {

                window.location.href =
                    "/staff-dashboard/";

            }, 500);

        }

        else {

            message.textContent =
                "Invalid email or password.";

            message.style.color = "red";
        }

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
            // VALIDATION
            // -------------------------------

            if (email === "") {

                message.textContent =
                    "Please enter your email.";

                message.style.color = "red";

                return;
            }


            if (password === "") {

                message.textContent =
                    "Please enter your password.";

                message.style.color = "red";

                return;
            }


            // -------------------------------
            // EMAIL VALIDATION
            // -------------------------------

            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


            if (!emailPattern.test(email)) {

                message.textContent =
                    "Please enter a valid email.";

                message.style.color = "red";

                return;
            }


            // -------------------------------
            // STUDENT CREDENTIALS
            // -------------------------------

            const correctStudentEmail =
                "student@gmail.com";

            const correctStudentPassword =
                "123456";


            // -------------------------------
            // LOGIN CHECK
            // -------------------------------

            if (
                email === correctStudentEmail &&
                password === correctStudentPassword
            ) {

                message.textContent =
                    "Login successful!";

                message.style.color =
                    "green";


                // Save student login

                sessionStorage.setItem(
                    "studentLoggedIn",
                    "true"
                );

                sessionStorage.setItem(
                    "studentEmail",
                    email
                );

                sessionStorage.setItem(
                    "studentName",
                    "Student"
                );


                // Open student dashboard

                setTimeout(function () {

                    window.location.href =
                        "/student-dashboard/";

                }, 500);

            }

            else {

                message.textContent =
                    "Invalid email or password.";

                message.style.color =
                    "red";
            }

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