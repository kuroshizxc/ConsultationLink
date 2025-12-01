/* Shared utility for date inputs */
function setMinDateToday(id) {
  const input = document.getElementById(id);
  const today = new Date().toISOString().split("T")[0];
  input.min = today;
}

window.sharedAppointment = {
  setMinDateToday
};
const API_URL = "http://localhost:5000/api";

// Load subjects for dropdown
async function loadSubjects() {
    const res = await fetch(`${API_URL}/subjects`);
    const data = await res.json();

    const subjectSelect = document.getElementById("subjectSelect");
    subjectSelect.innerHTML = `<option value="">Select Subject</option>`;

    data.forEach(sub => {
        const opt = document.createElement("option");
        opt.value = sub._id;
        opt.textContent = sub.name;
        subjectSelect.appendChild(opt);
    });
}

// Load available time slots & teachers
async function loadTimeSlots() {
    const subjectId = document.getElementById("subjectSelect").value;

    if (!subjectId) return;

    const res = await fetch(`${API_URL}/appointments/slots/${subjectId}`);
    const data = await res.json();

    const slotList = document.getElementById("slotList");
    slotList.innerHTML = "";

    data.forEach(slot => {
        slotList.innerHTML += `
            <div class="slot-card">
                <p><b>Teacher:</b> ${slot.teacherName}</p>
                <p><b>Time:</b> ${slot.time}</p>
                <button onclick="bookNow('${slot.teacherId}', '${slot.time}', '${subjectId}')">
                    Book Now
                </button>
            </div>
        `;
    });
}

// Book Appointment
async function bookNow(teacherId, time, subjectId) {
    const studentId = localStorage.getItem("studentId");

    const res = await fetch(`${API_URL}/appointments/book`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ studentId, teacherId, time, subjectId })
    });

    const data = await res.json();

    alert(data.message);
    if (data.success) window.location.href = "student-appointments.html";
}
