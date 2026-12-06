
const API_URL = "https://hospital-management-backend-lt51.onrender.com/api/v1/patients";

let patients = [];
let selectedPatientId = null;

const doctors = [
    { name: "Dr. Rajesh Kumar", specialization: "General Physician" },
    { name: "Dr. Priya Sharma", specialization: "Dermatologist" },
    { name: "Dr. Anil Kumar", specialization: "Neurologist" },
    { name: "Dr. Sneha Rao", specialization: "Pediatrician" },
    { name: "Dr. Vikram", specialization: "Cardiologist" },
    { name: "Dr. Meera", specialization: "Gynecologist" },
    { name: "Dr. Arun", specialization: "Orthopedic" },
    { name: "Dr. Kavitha", specialization: "ENT Specialist" },
    { name: "Dr. Sanjay", specialization: "Psychiatrist" },
    { name: "Dr. Divya", specialization: "Ophthalmologist" }
];

const diseaseList = [
    "Fever", "Common Cold", "Flu", "COVID-19",
    "Malaria", "Dengue", "Typhoid", "Tuberculosis",
    "Pneumonia", "Asthma", "Bronchitis", "Diabetes",
    "Hypertension", "Heart Disease", "Heart Attack",
    "Anemia", "Migraine", "Epilepsy", "Stroke",
    "Kidney Stones", "Chronic Kidney Disease",
    "Urinary Tract Infection", "Gastritis", "Acidity",
    "Ulcer", "Diarrhea", "Constipation", "Jaundice",
    "Hepatitis", "Arthritis", "Back Pain", "Osteoporosis",
    "Skin Allergy", "Eczema", "Psoriasis",
    "Eye Infection", "Conjunctivitis", "Depression",
    "Anxiety", "Thyroid Disorder", "Cancer", "Other"
];

/* DATE AND TIME */

function setCurrentDateTime() {

    const now = new Date();

    const dateField = document.getElementById("admissionDate");
    const timeField = document.getElementById("admissionTime");

    const localDate = [
        now.getFullYear(),
        String(now.getMonth() + 1).padStart(2, "0"),
        String(now.getDate()).padStart(2, "0")
    ].join("-");

    const localTime = [
        String(now.getHours()).padStart(2, "0"),
        String(now.getMinutes()).padStart(2, "0")
    ].join(":");

    if (dateField && !dateField.value) {
        dateField.value = localDate;
    }

    if (timeField) {
        timeField.value = localTime;
    }
}

/* NAVIGATION */

function showPage(pageId) {

    const pageIds = [
        "dashboardPage",
        "registrationPage",
        "reportsPage",
        "doctorCountPage",
        "recordsPage"
    ];

    pageIds.forEach(id => {
        const page = document.getElementById(id);
        if (page) page.hidden = true;
    });

    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        selectedPage.hidden = false;
    }

    const navigation = {
        homeButton: "dashboardPage",
        navRegistration: "registrationPage",
        navReports: "reportsPage",
        navDoctorCount: "doctorCountPage",
        navRecords: "recordsPage"
    };

    Object.entries(navigation).forEach(([buttonId, targetPage]) => {

        const button = document.getElementById(buttonId);

        if (button) {
            button.classList.toggle("active", targetPage === pageId);
        }
    });

    if (pageId === "registrationPage") {

        setCurrentDateTime();

        const hiddenId = document.getElementById("patientId");

        if (hiddenId && !hiddenId.value) {
            loadNextPatientId();
        }
    }

    if (pageId === "recordsPage") {
        loadPatients();
    }

    if (pageId === "doctorCountPage") {
        loadDoctorCounts();
    }
}

function setupNavigation() {

    const navigation = {
        homeButton: "dashboardPage",
        navRegistration: "registrationPage",
        navReports: "reportsPage",
        navDoctorCount: "doctorCountPage",
        navRecords: "recordsPage"
    };

    Object.entries(navigation).forEach(([buttonId, pageId]) => {

        const button = document.getElementById(buttonId);

        if (button) {
            button.addEventListener("click", () => showPage(pageId));
        }
    });

    document.querySelectorAll(".dashboard-card").forEach(card => {

        card.addEventListener("click", () => {

            if (card.dataset.page) {
                showPage(card.dataset.page);
            }
        });
    });

    document.querySelectorAll(".back-button").forEach(button => {

        button.addEventListener("click", () => {
            showPage("dashboardPage");
        });
    });
}

/* NOTIFICATION */

function showNotification(message, type = "success") {

    let notification = document.getElementById("notification");

    if (!notification) {

        notification = document.createElement("div");
        notification.id = "notification";
        notification.className = "notification";

        document.body.appendChild(notification);
    }

    notification.textContent = message;
    notification.style.position = "fixed";
    notification.style.top = "20px";
    notification.style.right = "20px";
    notification.style.zIndex = "9999";
    notification.style.padding = "15px 22px";
    notification.style.borderRadius = "8px";
    notification.style.color = "white";
    notification.style.background =
        type === "error" ? "#dc5353" : "#176b87";
    notification.style.display = "block";

    setTimeout(() => {
        notification.style.display = "none";
    }, 3000);
}

/* DOCTOR DROPDOWN */

function loadDoctors() {

    const doctorSelect = document.getElementById("assignedDoctor");
    const reportDoctor = document.getElementById("reportDoctor");

    if (doctorSelect) {

        doctorSelect.innerHTML =
            '<option value="">Select Doctor</option>';

        doctors.forEach(doctor => {

            const option = document.createElement("option");

            option.value = doctor.name;

            option.textContent =
                doctor.name + " - " + doctor.specialization;

            doctorSelect.appendChild(option);
        });
    }

    if (reportDoctor) {

        reportDoctor.innerHTML =
            '<option value="">All Doctors</option>';

        doctors.forEach(doctor => {

            const option = document.createElement("option");

            option.value = doctor.name;

            option.textContent =
                doctor.name + " - " + doctor.specialization;

            reportDoctor.appendChild(option);
        });
    }
}

/* DISEASE DROPDOWN */

function setupDiseaseDropdown() {

    const search = document.getElementById("ailmentSearch");
    const other = document.getElementById("otherAilment");
    const ailment = document.getElementById("ailment");

    if (!search || !other || !ailment) return;

    function updateDisease() {

        if (search.value === "Other") {

            other.style.display = "block";
            other.required = true;

            ailment.value = other.value.trim();

        } else {

            other.style.display = "none";
            other.required = false;
            other.value = "";

            ailment.value = search.value.trim();
        }
    }

    search.addEventListener("change", updateDisease);

    other.addEventListener("input", () => {
        ailment.value = other.value.trim();
    });
}

/* LOAD NEXT PATIENT ID */

async function loadNextPatientId() {

    const display = document.getElementById("patientIdDisplay");
    const hiddenId = document.getElementById("patientId");

    if (!display || !hiddenId) return;

    // Do not change ID while editing
    if (hiddenId.value) return;

    display.value = "Loading...";

    try {

        const response = await fetch(`${API_URL}/next-id`);

        if (!response.ok) {
            throw new Error("Unable to fetch next Patient ID");
        }

        const nextId = await response.json();

        // Make sure the user has not started editing
        if (!hiddenId.value) {
            display.value = nextId;
        }

    } catch (error) {

        console.error(error);

        display.value = "Unable to load ID";

        showNotification(
            "Unable to load next Patient ID",
            "error"
        );
    }
}

/* RESET REGISTRATION FORM */

function resetPatientForm() {

    const form = document.getElementById("patientForm");

    if (!form) return;

    form.reset();

    document.getElementById("patientId").value = "";

    const patientIdDisplay =
        document.getElementById("patientIdDisplay");

    if (patientIdDisplay) {
        patientIdDisplay.value = "Loading...";
    }

    const search = document.getElementById("ailmentSearch");
    const other = document.getElementById("otherAilment");
    const ailment = document.getElementById("ailment");

    if (search) search.value = "";

    if (other) {
        other.value = "";
        other.style.display = "none";
        other.required = false;
    }

    if (ailment) ailment.value = "";

    const saveButton = document.getElementById("saveButton");

    if (saveButton) {
        saveButton.innerHTML =
            '<i class="bi bi-save"></i> Save Patient';
    }

    setCurrentDateTime();

    loadNextPatientId();
}

/* HTML SAFETY */

function escapeHTML(value) {

    return String(value ?? "").replace(/[&<>"']/g, character => ({

        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"

    })[character]);
}

/* LOAD PATIENTS */

async function loadPatients() {

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to load patients");
        }

        patients = await response.json();

        displayPatients(patients);

    } catch (error) {

        console.error(error);

        showNotification(
            "Unable to load patients",
            "error"
        );
    }
}

/* DISPLAY PATIENTS */

function displayPatients(patientList) {

    const tbody = document.getElementById("patientTableBody");

    if (!tbody) return;

    tbody.innerHTML = "";

    if (!patientList || patientList.length === 0) {

        tbody.innerHTML = `
            <tr>
                <td colspan="8" style="text-align:center;">
                    No patient records found
                </td>
            </tr>`;

        return;
    }

    patientList.forEach(patient => {

        const id = patient.patientID ?? patient.patientId;

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${escapeHTML(id)}</td>
            <td>${escapeHTML(patient.patientName)}</td>
            <td>${escapeHTML(patient.age)}</td>
            <td>${escapeHTML(patient.gender)}</td>
            <td>${escapeHTML(patient.admissionDate)}</td>
            <td>${escapeHTML(patient.ailment)}</td>
            <td>${escapeHTML(patient.assignedDoctor)}</td>
            <td>
                <button class="edit-button"
                    data-action="edit"
                    data-id="${escapeHTML(id)}">
                    Edit
                </button>

                <button class="delete-button"
                    data-action="delete"
                    data-id="${escapeHTML(id)}">
                    Delete
                </button>
            </td>`;

        tbody.appendChild(row);
    });
}

/* TABLE ACTIONS */

function setupPatientTableActions() {

    const tbody = document.getElementById("patientTableBody");

    if (!tbody) return;

    tbody.addEventListener("click", event => {

        const button = event.target.closest("button[data-action]");

        if (!button) return;

        if (button.dataset.action === "edit") {
            editPatient(button.dataset.id);
        }

        if (button.dataset.action === "delete") {
            deletePatient(button.dataset.id);
        }
    });
}

/* REGISTER / UPDATE PATIENT */

function setupPatientForm() {

    const form = document.getElementById("patientForm");

    if (!form) return;

    form.addEventListener("submit", async event => {

        event.preventDefault();

        const id = document.getElementById("patientId").value;

        const patientName =
            document.getElementById("patientName").value.trim();

        const age =
            Number(document.getElementById("age").value);

        const gender = document.querySelector('input[name="gender"]:checked')?.value;
        
        const admissionDate =
            document.getElementById("admissionDate").value;

        const ailment =
            document.getElementById("ailment").value.trim();

        const assignedDoctor =
            document.getElementById("assignedDoctor").value;

        if (!patientName || !gender || !admissionDate ||
            !ailment || !assignedDoctor) {

            showNotification(
                "Please fill all required fields",
                "error"
            );

            return;
        }

        if (!Number.isInteger(age) || age < 0 || age > 120) {

            showNotification(
                "Enter a valid age between 0 and 120",
                "error"
            );

            return;
        }

        const patient = {
            patientName,
            age,
            gender,
            admissionDate,
            ailment,
            assignedDoctor
        };

        try {

            const response = await fetch(
                id ? `${API_URL}/${id}` : API_URL,
                {
                    method: id ? "PUT" : "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(patient)
                }
            );

            if (!response.ok) {

                const message = await response.text();

                throw new Error(
                    message || "Unable to save patient"
                );
            }

            // Backend returns the saved patient object
            const savedPatient = await response.json();

            const savedId =
                savedPatient.patientID ?? savedPatient.patientId;

            if (id) {

                showNotification(
                    `Patient ID ${savedId} updated successfully`
                );

            } else {

                showNotification(
                    `Patient registered successfully! Patient ID: ${savedId}`
                );
            }

            resetPatientForm();

            await loadPatients();

        } catch (error) {

            console.error(error);

            showNotification(
                error.message || "Something went wrong",
                "error"
            );
        }
    });

    /* FORM RESET EVENT */

    form.addEventListener("reset", () => {

        setTimeout(() => {

            document.getElementById("patientId").value = "";

            const patientIdDisplay =
                document.getElementById("patientIdDisplay");

            if (patientIdDisplay) {
                patientIdDisplay.value = "Loading...";
            }

            const search =
                document.getElementById("ailmentSearch");

            const other =
                document.getElementById("otherAilment");

            const ailment =
                document.getElementById("ailment");

            if (search) search.value = "";

            if (other) {
                other.value = "";
                other.style.display = "none";
                other.required = false;
            }

            if (ailment) ailment.value = "";

            const saveButton =
                document.getElementById("saveButton");

            if (saveButton) {
                saveButton.innerHTML =
                    '<i class="bi bi-save"></i> Save Patient';
            }

            setCurrentDateTime();

            loadNextPatientId();

        }, 0);
    });
}

/* EDIT PATIENT */

function editPatient(id) {

    const patient = patients.find(item =>
        String(item.patientID ?? item.patientId) === String(id)
    );

    if (!patient) {

        showNotification(
            "Patient not found",
            "error"
        );

        return;
    }

    // Set the existing ID before opening the form
    document.getElementById("patientId").value =
        patient.patientID ?? patient.patientId;

    const patientIdDisplay =
        document.getElementById("patientIdDisplay");

    if (patientIdDisplay) {
        patientIdDisplay.value =
            patient.patientID ?? patient.patientId;
    }

    showPage("registrationPage");

    document.getElementById("patientName").value =
        patient.patientName ?? "";

    document.getElementById("age").value =
        patient.age ?? "";

    document.getElementById("gender").value =
        patient.gender ?? "";

    document.getElementById("admissionDate").value =
        patient.admissionDate ?? "";

    const disease = patient.ailment ?? "";

    const search =
        document.getElementById("ailmentSearch");

    const other =
        document.getElementById("otherAilment");

    const knownDisease = diseaseList.some(item =>
        item.toLowerCase() === disease.toLowerCase() &&
        item !== "Other"
    );

    if (knownDisease) {

        search.value = disease;

        other.value = "";
        other.style.display = "none";
        other.required = false;

    } else {

        search.value = "Other";

        other.value = disease;
        other.style.display = "block";
        other.required = true;
    }

    document.getElementById("ailment").value = disease;

    document.getElementById("assignedDoctor").value =
        patient.assignedDoctor ?? "";

    document.getElementById("saveButton").textContent =
        "Update Patient";
}

/* DELETE PATIENT */

function deletePatient(id) {

    selectedPatientId = id;

    const modal = document.getElementById("deleteModal");

    if (modal) {
        modal.style.display = "block";
    }
}

async function confirmDeletePatient() {

    if (!selectedPatientId) return;

    try {

        const response = await fetch(
            `${API_URL}/${selectedPatientId}`,
            {
                method: "DELETE"
            }
        );

        if (!response.ok && response.status !== 204) {
            throw new Error("Unable to delete patient");
        }

        selectedPatientId = null;

        document.getElementById("deleteModal").style.display =
            "none";

        showNotification("Patient deleted successfully");

        await loadPatients();

    } catch (error) {

        console.error(error);

        showNotification(
            "Unable to delete patient",
            "error"
        );
    }
}

function setupDeleteModal() {

    const button =
        document.getElementById("confirmDeleteButton");

    if (button) {
        button.addEventListener(
            "click",
            confirmDeletePatient
        );
    }
}

/* PATIENT REPORTS */

/* LOAD REPORT DROPDOWN OPTIONS */

function loadReportDropdowns() {

    const reportAilment =
        document.getElementById("reportAilment");

    const reportDoctor =
        document.getElementById("reportDoctor");

    if (reportAilment) {

        reportAilment.innerHTML =
            '<option value="">All Diseases</option>';

        diseaseList.forEach(disease => {

            const option = document.createElement("option");

            option.value = disease;
            option.textContent = disease;

            reportAilment.appendChild(option);
        });
    }

    if (reportDoctor) {

        reportDoctor.innerHTML =
            '<option value="">All Doctors</option>';

        doctors.forEach(doctor => {

            const option = document.createElement("option");

            option.value = doctor.name;

            option.textContent =
                doctor.name + " - " + doctor.specialization;

            reportDoctor.appendChild(option);
        });
    }
}

/* DISPLAY REPORT RESULTS */

function displayReportPatients(patientList) {

    const tbody = document.getElementById("reportTableBody");

    if (!tbody) return;

    tbody.innerHTML = "";

    if (!patientList || patientList.length === 0) {

        tbody.innerHTML = `
            <tr>
                <td colspan="7" style="text-align:center;">
                    No patient records found
                </td>
            </tr>`;

        return;
    }

    patientList.forEach(patient => {

        const id = patient.patientID ?? patient.patientId;

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${escapeHTML(id)}</td>
            <td>${escapeHTML(patient.patientName)}</td>
            <td>${escapeHTML(patient.age)}</td>
            <td>${escapeHTML(patient.gender)}</td>
            <td>${escapeHTML(patient.admissionDate)}</td>
            <td>${escapeHTML(patient.ailment)}</td>
            <td>${escapeHTML(patient.assignedDoctor)}</td>`;

        tbody.appendChild(row);
    });
}

/* SETUP REPORT BUTTONS */

function setupReports() {

    loadReportDropdowns();

    document.getElementById("searchReportButton")
        ?.addEventListener("click", searchPatientReports);

    document.getElementById("showAllButton")
        ?.addEventListener("click", showAllReportPatients);
}

/* SEARCH PATIENT REPORTS */

async function searchPatientReports() {

    const startDate =
        document.getElementById("startDate").value;

    const endDate =
        document.getElementById("endDate").value;

    const ailment =
        document.getElementById("reportAilment")
            .value.trim().toLowerCase();

    const doctor =
        document.getElementById("reportDoctor")
            .value.trim().toLowerCase();

    if (startDate && endDate && startDate > endDate) {

        showNotification(
            "Start date cannot be after end date",
            "error"
        );

        return;
    }

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to load report data");
        }

        patients = await response.json();

        const filtered = patients.filter(patient => {

            const date = patient.admissionDate ?? "";

            const patientDisease =
                (patient.ailment ?? "").toLowerCase();

            const patientDoctor =
                (patient.assignedDoctor ?? "").toLowerCase();

            return (!startDate || date >= startDate) &&
                (!endDate || date <= endDate) &&
                (!ailment || patientDisease === ailment) &&
                (!doctor || patientDoctor === doctor);
        });

        displayReportPatients(filtered);

        showNotification(
            `${filtered.length} patient record(s) found`
        );

    } catch (error) {

        console.error(error);

        showNotification(
            "Unable to search reports",
            "error"
        );
    }
}

/* SHOW ALL REPORT PATIENTS */

async function showAllReportPatients() {

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to load patient records");
        }

        patients = await response.json();

        document.getElementById("startDate").value = "";
        document.getElementById("endDate").value = "";
        document.getElementById("reportAilment").value = "";
        document.getElementById("reportDoctor").value = "";

        displayReportPatients(patients);

        showNotification(
            `${patients.length} patient record(s) found`
        );

    } catch (error) {

        console.error(error);

        showNotification(
            "Unable to load patient reports",
            "error"
        );
    }
}

/* DOCTOR COUNT */

async function loadDoctorCounts() {

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to load doctor information");
        }

        patients = await response.json();

        displayDoctorCounts();

    } catch (error) {

        console.error(error);

        showNotification(
            "Unable to load doctor counts",
            "error"
        );
    }
}

function displayDoctorCounts() {

    const tbody =
        document.getElementById("doctorCountTableBody");

    if (!tbody) return;

    tbody.innerHTML = "";

    const counts = {};

    patients.forEach(patient => {

        const doctor =
            patient.assignedDoctor || "Not Assigned";

        counts[doctor] = (counts[doctor] || 0) + 1;
    });

    Object.entries(counts).forEach(([doctor, count]) => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${escapeHTML(doctor)}</td>
            <td>${count}</td>`;

        tbody.appendChild(row);
    });

    if (Object.keys(counts).length === 0) {

        tbody.innerHTML = `
            <tr>
                <td colspan="2" style="text-align:center;">
                    No doctor records found
                </td>
            </tr>`;
    }
}

/* INITIALIZATION */

document.addEventListener("DOMContentLoaded", () => {

    setupNavigation();

    loadDoctors();

    setupDiseaseDropdown();

    setupPatientForm();

    setupPatientTableActions();

    setupDeleteModal();

    setupReports();

    setCurrentDateTime();

    loadPatients();

    document.getElementById("doctorCountButton")
        ?.addEventListener("click", loadDoctorCounts);

});
