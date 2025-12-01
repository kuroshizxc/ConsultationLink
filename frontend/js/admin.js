async function loadAdminDashboard() {
  const token = localStorage.getItem("token");

  const stats = await api.request("/admin/stats", "GET", null, token);

  document.getElementById("totalStudents").innerText = stats.students;
  document.getElementById("totalTeachers").innerText = stats.teachers;
  document.getElementById("totalAppointments").innerText = stats.appointments;
}

/* Admin: Load all appointments */
async function loadAdminAppointments() {
  const token = localStorage.getItem("token");

  const data = await api.request("/appointment/all", "GET", null, token);

  const container = document.getElementById("adminAppointments");
  container.innerHTML = "";

  data.appointments.forEach(a => {
    container.innerHTML += `
      <div class="appointment-card">
        <p>${a.student.name} → ${a.teacher.name}</p>
        <p>${a.subject.name} | ${a.date} | ${a.timeSlot}</p>
      </div>
    `;
  });
}

window.admin = {
  loadAdminDashboard,
  loadAdminAppointments
};
//------------------------------------------------------
// PART 14: LOAD APPOINTMENT HISTORY
//------------------------------------------------------
async function loadAppointmentHistory() {
    const token = localStorage.getItem("adminToken");
    if (!token) return window.location.href = "login.html";

    try {
        const res = await api.get("/admin/appointment/history", {
            headers: { Authorization: `Bearer ${token}` }
        });

        const tbody = document.getElementById("historyTable");
        tbody.innerHTML = "";

        res.data.forEach(row => {
            tbody.innerHTML += `
                <tr>
                    <td>${row.studentName}</td>
                    <td>${row.teacherName}</td>
                    <td>${row.subjectName}</td>
                    <td>${row.date}</td>
                    <td>${row.time}</td>
                    <td class="status-${row.status}">
                        ${row.status.toUpperCase()}
                    </td>
                </tr>
            `;
        });

    } catch (err) {
        console.log(err);
        alert("Failed to load appointment history.");
    }
}

// Auto-load on page open
if (window.location.pathname.includes("admin-appointment-history.html")) {
    loadAppointmentHistory();
}
//------------------------------------------------------
// PART 15: LOAD SUBJECT LIST
//------------------------------------------------------
async function loadSubjects() {
    const token = localStorage.getItem("adminToken");
    if (!token) return window.location.href = "login.html";

    try {
        const res = await api.get("/subject", {
            headers: { Authorization: `Bearer ${token}` }
        });

        const tbody = document.getElementById("subjectTable");
        tbody.innerHTML = "";

        res.data.forEach(s => {
            tbody.innerHTML += `
                <tr>
                    <td>${s.name}</td>
                    <td>${s.teacher?.name || "Unassigned"}</td>
                    <td>
                        <button onclick="openEditSubject('${s._id}', '${s.name}', '${s.teacher?._id || ""}')">Edit</button>
                        <button class="delete-btn" onclick="deleteSubject('${s._id}')">Delete</button>
                    </td>
                </tr>
            `;
        });

    } catch (err) {
        alert("Failed to load subjects.");
    }
}

// Auto-load when opening page
if (window.location.pathname.includes("admin-subjects.html")) {
    loadSubjects();
    loadTeachersForDropdowns();
}

//------------------------------------------------------
// LOAD TEACHERS FOR DROPDOWN
//------------------------------------------------------
async function loadTeachersForDropdowns() {
    const token = localStorage.getItem("adminToken");
    const res = await api.get("/teacher", { headers: { Authorization: `Bearer ${token}` } });

    const addSelect = document.getElementById("newSubjectTeacher");
    const editSelect = document.getElementById("editSubjectTeacher");

    res.data.forEach(t => {
        addSelect.innerHTML += `<option value="${t._id}">${t.name}</option>`;
        editSelect.innerHTML += `<option value="${t._id}">${t.name}</option>`;
    });
}

//------------------------------------------------------
// ADD SUBJECT
//------------------------------------------------------
function openAddSubject() {
    document.getElementById("addSubjectModal").style.display = "block";
}
function closeAddSubject() {
    document.getElementById("addSubjectModal").style.display = "none";
}

async function submitAddSubject() {
    const name = document.getElementById("newSubjectName").value;
    const teacher = document.getElementById("newSubjectTeacher").value;

    if (!name) return alert("Subject name required");

    const token = localStorage.getItem("adminToken");

    await api.post("/subject", { name, teacher }, {
        headers: { Authorization: `Bearer ${token}` }
    });

    closeAddSubject();
    loadSubjects();
}

//------------------------------------------------------
// EDIT SUBJECT
//------------------------------------------------------
function openEditSubject(id, name, teacherId) {
    document.getElementById("editSubjectModal").style.display = "block";
    document.getElementById("editSubjectId").value = id;
    document.getElementById("editSubjectName").value = name;
    document.getElementById("editSubjectTeacher").value = teacherId;
}
function closeEditSubject() {
    document.getElementById("editSubjectModal").style.display = "none";
}

async function submitEditSubject() {
    const id = document.getElementById("editSubjectId").value;
    const name = document.getElementById("editSubjectName").value;
    const teacher = document.getElementById("editSubjectTeacher").value;

    const token = localStorage.getItem("adminToken");

    await api.put(`/subject/${id}`, { name, teacher }, {
        headers: { Authorization: `Bearer ${token}` }
    });

    closeEditSubject();
    loadSubjects();
}

//------------------------------------------------------
// DELETE SUBJECT
//------------------------------------------------------
async function deleteSubject(id) {
    if (!confirm("Delete this subject?")) return;

    const token = localStorage.getItem("adminToken");

    await api.delete(`/subject/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
    });

    loadSubjects();
}
//------------------------------------------------------
// PART 16: LOAD TEACHERS
//------------------------------------------------------
async function loadTeachers() {
    if (!window.location.pathname.includes("admin-teachers.html")) return;

    const token = localStorage.getItem("adminToken");

    try {
        const res = await api.get("/teacher", {
            headers: { Authorization: `Bearer ${token}` }
        });

        const tbody = document.getElementById("teacherTable");
        tbody.innerHTML = "";

        res.data.forEach(t => {
            tbody.innerHTML += `
                <tr>
                    <td>${t.name}</td>
                    <td>${t.teacherID}</td>
                    <td>${t.email}</td>
                    <td>
                        <button onclick="openEditTeacher('${t._id}', '${t.name}', '${t.teacherID}', '${t.email}')">Edit</button>
                        <button class="delete-btn" onclick="deleteTeacher('${t._id}')">Delete</button>
                    </td>
                </tr>
            `;
        });

    } catch (err) {
        console.error(err);
        alert("Failed to load teachers");
    }
}

loadTeachers();

//------------------------------------------------------
// ADD TEACHER
//------------------------------------------------------
function openAddTeacher() {
    document.getElementById("addTeacherModal").style.display = "block";
}
function closeAddTeacher() {
    document.getElementById("addTeacherModal").style.display = "none";
}

async function submitAddTeacher() {
    const name = document.getElementById("addTeacherName").value;
    const teacherID = document.getElementById("addTeacherID").value;
    const email = document.getElementById("addTeacherEmail").value;
    const password = document.getElementById("addTeacherPassword").value;

    if (!name || !email || !password) return alert("All fields required");

    const token = localStorage.getItem("adminToken");

    await api.post("/teacher", {
        name, teacherID, email, password
    }, {
        headers: { Authorization: `Bearer ${token}` }
    });

    closeAddTeacher();
    loadTeachers();
}

//------------------------------------------------------
// EDIT TEACHER
//------------------------------------------------------
function openEditTeacher(id, name, teacherID, email) {
    document.getElementById("editTeacherModal").style.display = "block";

    document.getElementById("editTeacherId").value = id;
    document.getElementById("editTeacherName").value = name;
    document.getElementById("editTeacherIDInput").value = teacherID;
    document.getElementById("editTeacherEmail").value = email;
}

function closeEditTeacher() {
    document.getElementById("editTeacherModal").style.display = "none";
}

async function submitEditTeacher() {
    const id = document.getElementById("editTeacherId").value;
    const name = document.getElementById("editTeacherName").value;
    const teacherID = document.getElementById("editTeacherIDInput").value;
    const email = document.getElementById("editTeacherEmail").value;

    const token = localStorage.getItem("adminToken");

    await api.put(`/teacher/${id}`, {
        name, teacherID, email
    }, {
        headers: { Authorization: `Bearer ${token}` }
    });

    closeEditTeacher();
    loadTeachers();
}

//------------------------------------------------------
// DELETE TEACHER
//------------------------------------------------------
async function deleteTeacher(id) {
    if (!confirm("Delete this teacher?")) return;

    const token = localStorage.getItem("adminToken");

    await api.delete(`/teacher/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
    });

    loadTeachers();
}
socket.on("teacher:online", loadDashboardStats);
socket.on("teacher:offline", loadDashboardStats);
socket.on("appointment:new", loadDashboardStats);
socket.on("appointment:update", loadDashboardStats);