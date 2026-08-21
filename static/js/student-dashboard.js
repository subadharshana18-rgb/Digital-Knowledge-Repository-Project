// =====================================================
// STUDENT DASHBOARD JAVASCRIPT
// =====================================================


// =====================================================
// CHECK STUDENT LOGIN
// =====================================================

const studentLoggedIn =
    sessionStorage.getItem("studentLoggedIn");


if (studentLoggedIn !== "true") {

    // Student is not logged in
    window.location.href =
        "student-login.html";

}



// =====================================================
// DISPLAY STUDENT NAME
// =====================================================

const studentName =
    sessionStorage.getItem("studentName");


const studentNameElement =
    document.getElementById("studentName");


const welcomeStudentName =
    document.getElementById(
        "welcomeStudentName"
    );


if (studentName) {

    if (studentNameElement) {

        studentNameElement.textContent =
            studentName;

    }


    if (welcomeStudentName) {

        welcomeStudentName.textContent =
            studentName;

    }

}



// =====================================================
// LOGOUT
// =====================================================

const logoutButton =
    document.getElementById(
        "studentLogoutBtn"
    );


if (logoutButton) {

    logoutButton.addEventListener(
        "click",
        function () {

            // Remove student login data

            sessionStorage.removeItem(
                "studentLoggedIn"
            );

            sessionStorage.removeItem(
                "studentEmail"
            );

            sessionStorage.removeItem(
                "studentName"
            );


            // Go back to login page

            window.location.href =
                "student-login.html";

        }
    );

}



// =====================================================
// SCROLL TO RESOURCES
// =====================================================

function scrollToResources() {

    const resources =
        document.getElementById(
            "studentResources"
        );


    if (resources) {

        resources.scrollIntoView({
            behavior: "smooth"
        });

    }

}



// =====================================================
// FOCUS SEARCH
// =====================================================

function focusStudentSearch() {

    const search =
        document.getElementById(
            "studentSearch"
        );


    if (search) {

        search.focus();

        search.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }

}



// =====================================================
// SEARCH RESOURCES
// =====================================================

const searchInput =
    document.getElementById(
        "studentSearch"
    );


const resourceTable =
    document.getElementById(
        "studentResourceTable"
    );


const searchMessage =
    document.getElementById(
        "searchMessage"
    );


if (searchInput && resourceTable) {

    searchInput.addEventListener(
        "input",
        function () {

            const searchText =
                searchInput.value
                    .toLowerCase()
                    .trim();


            const rows =
                resourceTable.querySelectorAll(
                    "tr"
                );


            let visibleCount = 0;


            rows.forEach(function (row) {

                const rowText =
                    row.textContent.toLowerCase();


                if (
                    rowText.includes(searchText)
                ) {

                    row.style.display = "";

                    visibleCount++;

                }

                else {

                    row.style.display =
                        "none";

                }

            });


            // Search message

            if (searchText === "") {

                searchMessage.textContent = "";

            }

            else if (visibleCount === 0) {

                searchMessage.textContent =
                    "No resources found.";

            }

            else {

                searchMessage.textContent =
                    visibleCount +
                    " resource(s) found.";

            }

        }
    );

}



// =====================================================
// VIEW RESOURCE
// =====================================================

function viewResource(resourceName) {

    alert(
        "Opening resource:\n\n" +
        resourceName
    );

}



// =====================================================
// DOWNLOAD RESOURCE
// =====================================================

function downloadResource(resourceName) {

    alert(
        "Download selected:\n\n" +
        resourceName +
        "\n\nPDF download will be connected later."
    );

}



// =====================================================
// PRINT RESOURCE
// =====================================================

function printResource(resourceName) {

    const printWindow =
        window.open(
            "",
            "_blank",
            "width=800,height=600"
        );


    if (!printWindow) {

        alert(
            "Please allow pop-ups to print the resource."
        );

        return;
    }


    printWindow.document.write(`

        <!DOCTYPE html>

        <html>

        <head>

            <title>
                ${resourceName}
            </title>

            <style>

                body {

                    font-family:
                        Arial,
                        sans-serif;

                    padding: 50px;

                    text-align: center;

                }

                h1 {

                    margin-bottom: 20px;

                }

                p {

                    color: #555;

                }

            </style>

        </head>


        <body>

            <h1>
                ${resourceName}
            </h1>

            <p>
                Digital Knowledge Repository
            </p>

            <p>
                Academic Resource
            </p>

        </body>

        </html>

    `);


    printWindow.document.close();


    printWindow.focus();


    setTimeout(function () {

        printWindow.print();

        printWindow.close();

    }, 300);

}