/* Load student name on dashboard */
async function loadStudentDashboard() {
  const token = localStorage.getItem("token");
  const studentId = localStorage.getItem("studentId");

  if (!token) return (window.location.href = "login.html");

  document.getElementById("studentIdDisplay").innerText = studentId;
}

/* Load subjects for booking */
async function loadSubjects() {
  const result = await api.request("/subject/all", "GET");
  const select = document.getElementById("subjectSelect");

  result.subjects.forEach(sub => {
    const option = document.createElement("option");
    option.value = sub._id;
    option.textContent = sub.name;
    select.appendChild(option);
  });
}

/* Load teacher list for selected subject */
async function loadTeachersBySubject() {
  const subjectId = document.getElementById("subjectSelect").value;
  const result = await api.request(`/teacher/by-subject/${subjectId}`, "GET");

  const teacherSelect = document.getElementById("teacherSelect");
  teacherSelect.innerHTML = "";

  result.teachers.forEach(t => {
    const opt = document.createElement("option");
    opt.value = t._id;
    opt.textContent = t.name;
    teacherSelect.appendChild(opt);
  });
}

/* Load available time slots */
async function loadTimeSlots() {
  const teacherId = document.getElementById("teacherSelect").value;
  const date = document.getElementById("appointmentDate").value;

  const result = await api.request(
    `/schedule/available/${teacherId}?date=${date}`,
    "GET"
  );

  const slotSelect = document.getElementById("timeSlotSelect");
  slotSelect.innerHTML = "";

  result.slots.forEach(s => {
    const opt = document.createElement("option");
    opt.value = s;
    opt.textContent = s;
    slotSelect.appendChild(opt);
  });
}

/* Submit appointment */
async function submitAppointment() {
  const token = localStorage.getItem("token");
  const studentId = localStorage.getItem("studentId");

  const payload = {
    studentId,
    subjectId: document.getElementById("subjectSelect").value,
    teacherId: document.getElementById("teacherSelect").value,
    date: document.getElementById("appointmentDate").value,
    timeSlot: document.getElementById("timeSlotSelect").value
  };

  const result = await api.request("/appointment/book", "POST", payload, token);

  if (result.success) {
    alert("Appointment booked!");
    window.location.href = "student-dashboard.html";
  } else {
    alert(result.message);
  }
}

/* Load student's appointments */
async function loadMyAppointments() {
  const token = localStorage.getItem("token");
  const studentId = localStorage.getItem("studentId");

  const result = await api.request(
    `/appointment/student/${studentId}`,
    "GET",
    null,
    token
  );

  const container = document.getElementById("myAppointments");

  container.innerHTML = "";

  result.appointments.forEach(a => {
    container.innerHTML += `
      <div class="appointment-card">
        <p><strong>Subject:</strong> ${a.subject.name}</p>
        <p><strong>Teacher:</strong> ${a.teacher.name}</p>
        <p><strong>Date:</strong> ${a.date}</p>
        <p><strong>Time:</strong> ${a.timeSlot}</p>
      </div>
    `;
  });
}

window.student = {
  loadStudentDashboard,
  loadSubjects,
  loadTeachersBySubject,
  loadTimeSlots,
  submitAppointment,
  loadMyAppointments
};
// Load navbar (reusable component)
async function loadNavbar() {
    const nav = await fetch("student-navbar.html")
        .then(res => res.text());
    document.getElementById("navbar").innerHTML = nav;
}

loadNavbar();

// Logout functionality
document.addEventListener("click", (e) => {
    if (e.target.id === "logoutBtn") {
        localStorage.removeItem("token");
        localStorage.removeItem("studentId");
        window.location.href = "login.html";
    }
});
socket.on("notification:new", (data) => {
    alert("🔔 New Notification: " + data.title);
});
socket.on("appointment:update", (data) => {
    updateAppointmentUI(data);
});
socket.on("teacher:online", (data) => {
    showTeacherOnline(data.teacherId);
});

socket.on("teacher:offline", (data) => {
    showTeacherOffline(data.teacherId);
});