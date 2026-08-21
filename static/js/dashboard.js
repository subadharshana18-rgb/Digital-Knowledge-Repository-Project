document.addEventListener("DOMContentLoaded", function () {
    const isStudentPage = window.location.pathname.includes("student");
    const sessionKey = isStudentPage ? "studentLoggedIn" : "staffLoggedIn";
    const emailKey = isStudentPage ? "studentEmail" : "staffEmail";
    const redirectTarget = isStudentPage ? "/student/" : "/staff/";

    if (sessionStorage.getItem(sessionKey) !== "true") {
        window.location.href = redirectTarget;
        return;
    }

    const userEmail = sessionStorage.getItem(emailKey);
    const nameDisplay = document.getElementById(isStudentPage ? "studentName" : "staffName");
    const welcomeDisplay = document.getElementById(isStudentPage ? "welcomeStudentName" : "welcomeStaffName");

    if (userEmail) {
        const username = userEmail.split("@")[0];
        if (nameDisplay) nameDisplay.textContent = username;
        if (welcomeDisplay) welcomeDisplay.textContent = username;
    }

    const logoutBtn = document.getElementById(isStudentPage ? "studentLogoutBtn" : "staffLogoutBtn");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", function () {
            if (confirm("Are you sure you want to log out?")) {
                sessionStorage.removeItem(sessionKey);
                sessionStorage.removeItem(emailKey);
                window.location.href = redirectTarget;
            }
        });
    }

    const uploadForm = document.getElementById("uploadForm");
    if (uploadForm) {
        uploadForm.addEventListener("submit", handleUploadSubmit);
    }

    // Load real resources from backend on page load
    if (document.getElementById("resourceTable")) {
        loadResources();
    }
});

// Section Toggles
function showUpload() {
    toggleSection("uploadSection", "searchSection");
}

function showSearchSection() {
    toggleSection("searchSection", "uploadSection");
}

function toggleSection(showId, hideId) {
    const showEl = document.getElementById(showId);
    const hideEl = document.getElementById(hideId);

    if (showEl) {
        showEl.classList.remove("hidden");
        showEl.scrollIntoView({ behavior: "smooth" });
    }
    if (hideEl) {
        hideEl.classList.add("hidden");
    }
}

// Client-Side Search
function searchResources() {
    const searchInput = document.getElementById("searchInput");
    if (!searchInput) return;

    const searchText = searchInput.value.toLowerCase();
    const rows = document.querySelectorAll("#resourceTable tr");

    rows.forEach(function (row) {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(searchText) ? "" : "none";
    });
}

// Load resources from backend
function loadResources() {
    fetch("/api/resources/list/")
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                renderResourceTable(data.resources);
            }
        })
        .catch(err => console.error("Failed to load resources:", err));
}

function renderResourceTable(resources) {
    const table = document.getElementById("resourceTable");
    if (!table) return;

    table.innerHTML = "";

    resources.forEach(function (r) {
        const row = document.createElement("tr");
        row.dataset.id = r.id;
        row.innerHTML = `
            <td>
                <strong>${escapeHTML(r.title)}</strong><br>
                <small>PDF Document</small>
            </td>
            <td>${escapeHTML(r.subject)}</td>
            <td>${escapeHTML(r.category)}</td>
            <td>
                <button class="view-btn" onclick="viewResource('${r.url}')">View</button>
                <button class="edit-btn" onclick="editResource(${r.id}, this)">Edit</button>
                <button class="delete-btn" onclick="deleteResource(${r.id}, this)">Delete</button>
            </td>
        `;
        table.appendChild(row);
    });

    const totalEl = document.getElementById("totalResources");
    if (totalEl) totalEl.textContent = resources.length;
}

// Real Upload Handler (sends file to Django backend)
function handleUploadSubmit(event) {
    event.preventDefault();

    const titleInput = document.getElementById("resourceTitle");
    const subjectInput = document.getElementById("resourceSubject");
    const categoryInput = document.getElementById("resourceCategory");
    const fileInput = document.getElementById("pdfFile");
    const message = document.getElementById("uploadMessage");

    const file = fileInput ? fileInput.files[0] : null;

    if (!file) {
        showStatusMessage(message, "Please select a PDF file.", "red");
        return;
    }

    if (file.type !== "application/pdf") {
        showStatusMessage(message, "Only PDF files are allowed.", "red");
        return;
    }

    const formData = new FormData();
    formData.append("title", titleInput.value);
    formData.append("subject", subjectInput.value);
    formData.append("category", categoryInput.value);
    formData.append("pdf_file", file);

    showStatusMessage(message, "Uploading...", "gray");

    fetch("/api/resources/upload/", {
        method: "POST",
        body: formData
    })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                showStatusMessage(message, "PDF uploaded successfully!", "green");
                event.target.reset();
                loadResources();
            } else {
                showStatusMessage(message, data.message || "Upload failed.", "red");
            }
        })
        .catch(err => {
            console.error(err);
            showStatusMessage(message, "Upload failed. Please try again.", "red");
        });
}

// Table CRUD Operations
function viewResource(url) {
    window.open(url, "_blank");
}

function editResource(id, button) {
    const row = button.closest("tr");
    const currentTitle = row.cells[0].querySelector("strong")?.textContent || row.cells[0].textContent.trim();
    const newTitle = prompt("Enter new resource title:", currentTitle);

    if (newTitle !== null && newTitle.trim() !== "") {
        const formData = new FormData();
        formData.append("title", newTitle.trim());

        fetch(`/api/resources/edit/${id}/`, {
            method: "POST",
            body: formData
        })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    const strongTag = row.cells[0].querySelector("strong");
                    if (strongTag) strongTag.textContent = newTitle.trim();
                    alert("Resource updated successfully.");
                } else {
                    alert(data.message || "Update failed.");
                }
            })
            .catch(err => console.error(err));
    }
}

function deleteResource(id, button) {
    if (confirm("Are you sure you want to delete this resource?")) {
        fetch(`/api/resources/delete/${id}/`, {
            method: "POST"
        })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    button.closest("tr")?.remove();
                    const totalEl = document.getElementById("totalResources");
                    if (totalEl) totalEl.textContent = Math.max(0, parseInt(totalEl.textContent) - 1);
                } else {
                    alert(data.message || "Delete failed.");
                }
            })
            .catch(err => console.error(err));
    }
}

// Helpers
function showStatusMessage(element, text, color) {
    if (!element) return;
    element.textContent = text;
    element.style.color = color;
}

function escapeHTML(str) {
    return str.replace(/[&<>'"]/g,
        tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
    );
}