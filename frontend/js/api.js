/* ===============================================
   GLOBAL API HELPER
   Handles all backend HTTP requests
   =============================================== */

const API_BASE = "http://localhost:5000/api";

/* -----------------------------------------------
   Token Management
----------------------------------------------- */

function getToken() {
    return localStorage.getItem("token");
}

function setToken(token) {
    localStorage.setItem("token", token);
}

function clearToken() {
    localStorage.removeItem("token");
}

/* -----------------------------------------------
   Generic Request Wrapper
----------------------------------------------- */

async function apiRequest(endpoint, method = "GET", body = null, auth = false) {
    const options = {
        method,
        headers: {
            "Content-Type": "application/json"
        }
    };

    if (auth && getToken()) {
        options.headers["Authorization"] = `Bearer ${getToken()}`;
    }

    if (body) {
        options.body = JSON.stringify(body);
    }

    const res = await fetch(`${API_BASE}${endpoint}`, options);

    if (!res.ok) {
        const error = await res.json().catch(() => ({ message: "Request failed" }));
        throw new Error(error.message || "API Error");
    }

    return res.json();
}

/* ===============================================
   AUTH API
=============================================== */

const AuthAPI = {
    login: (payload) => apiRequest("/auth/login", "POST", payload),
    register: (payload) => apiRequest("/auth/register", "POST", payload),
    verifyStudentId: (schoolId) => apiRequest(`/auth/verify-student/${schoolId}`, "GET")
};

/* ===============================================
   STUDENT API
=============================================== */

const StudentAPI = {
    getDashboard: () => apiRequest("/students/dashboard", "GET", null, true),
    getMyAppointments: () => apiRequest("/appointments/my", "GET", null, true),
    bookAppointment: (payload) =>
        apiRequest("/appointments/book", "POST", payload, true)
};

/* ===============================================
   TEACHER API
=============================================== */

const TeacherAPI = {
    getDashboard: () => apiRequest("/teachers/dashboard", "GET", null, true),
    getTeacherAppointments: () =>
        apiRequest("/teachers/appointments", "GET", null, true),
    updateAppointmentStatus: (id, status) =>
        apiRequest(`/teachers/appointments/${id}`, "PUT", { status }, true),
    updateScheduleAvailability: (payload) =>
        apiRequest("/teachers/schedule/update", "PUT", payload, true)
};

/* ===============================================
   ADMIN API
=============================================== */

const AdminAPI = {
    getDashboard: () => apiRequest("/admin/dashboard", "GET", null, true),

    /* Subjects */
    getSubjects: () => apiRequest("/subjects", "GET", null, true),
    addSubject: (name) => apiRequest("/subjects", "POST", { name }, true),
    deleteSubject: (id) => apiRequest(`/subjects/${id}`, "DELETE", null, true),

    /* Teachers */
    getTeachers: () => apiRequest("/teachers", "GET", null, true),
    addTeacher: (payload) =>
        apiRequest("/teachers", "POST", payload, true),
    deleteTeacher: (id) =>
        apiRequest(`/teachers/${id}`, "DELETE", null, true),

    /* Appointments */
    getAllAppointments: () =>
        apiRequest("/appointments/all", "GET", null, true),
    updateAppointment: (id, status) =>
        apiRequest(`/appointments/update/${id}`, "PUT", { status }, true)
};

/* ===============================================
   SUBJECTS & SCHEDULES (Public)
=============================================== */

const SubjectAPI = {
    list: () => apiRequest("/subjects", "GET", null, true)
};

const ScheduleAPI = {
    getTeacherSchedule: (teacherId) =>
        apiRequest(`/schedules/${teacherId}`, "GET", null, true)
};

/* ===============================================
   EXPORT (GLOBAL ACCESS)
=============================================== */
window.API = {
    AuthAPI,
    StudentAPI,
    TeacherAPI,
    AdminAPI,
    SubjectAPI,
    ScheduleAPI,
    setToken,
    clearToken
};