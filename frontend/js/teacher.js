/*
    teacher.js
    Handles teacher dashboard + teacher appointment list
*/

// -----------------------------
// Load teacher profile
// -----------------------------
async function loadTeacherProfile() {
    try {
        const res = await api.get("/teacher/profile");

        if (!res.success) {
            console.error("Failed to load profile");
            return;
        }

        document.getElementById("teacherName").textContent = res.teacher.name;

    } catch (err) {
        console.error("Error loading teacher profile:", err);
    }
}

// -----------------------------
// Load teacher dashboard stats
// -----------------------------
async function loadTeacherDashboardStats() {
    try {
        const res = await api.get("/teacher/appointments");

        if (!res.success || !res.appointments) return;

        const all = res.appointments.length;
        const pending = res.appointments.filter(a => a.status === "pending").length;
        const completed = res.appointments.filter(a => a.status === "completed").length;

        if (document.getElementById("totalAppointments"))
            document.getElementById("totalAppointments").textContent = all;

        if (document.getElementById("pendingAppointments"))
            document.getElementById("pendingAppointments").textContent = pending;

        if (document.getElementById("completedAppointments"))
            document.getElementById("completedAppointments").textContent = completed;

    } catch (err) {
        console.error("Dashboard stats error:", err);
    }
}

// -----------------------------
// Load teacher appointment table
// -----------------------------
async function loadTeacherAppointmentsTable() {
    try {
        const res = await api.get("/teacher/appointments");

        if (!res.success || !res.appointments) return;

        const list = document.getElementById("teacherAppointmentsList");
        list.innerHTML = "";

        if (res.appointments.length === 0) {
            list.innerHTML = `
                <tr>
                    <td colspan="6" style="text-align:center; padding:20px;">
                        No appointments found
                    </td>
                </tr>
            `;
            return;
        }

        res.appointments.forEach(app => {
            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${app.studentName}</td>
                <td>${app.studentId}</td>
                <td>${app.subject}</td>
                <td>${app.date}</td>
                <td>${app.timeSlot}</td>
                <td class="${app.status}">${app.status.toUpperCase()}</td>
            `;

            list.appendChild(row);
        });

    } catch (err) {
        console.error("Error loading appointments:", err);
    }
}

// -----------------------------
// Logout
// -----------------------------
const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
        localStorage.removeItem("token");
        window.location.href = "login.html";
    });
}

// -----------------------------
// Auto-load depending on page
// -----------------------------
document.addEventListener("DOMContentLoaded", () => {
    const page = window.location.pathname;

    if (page.includes("teacher-dashboard.html")) {
        loadTeacherProfile();
        loadTeacherDashboardStats();
    }

    if (page.includes("teacher-appointments.html")) {
        loadTeacherProfile();
        loadTeacherAppointmentsTable();
    }
});
socket.on("appointment:new", (data) => {
    loadTeacherAppointments(); // auto refresh
});