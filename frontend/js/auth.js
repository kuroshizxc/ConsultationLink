/* STUDENT REGISTER */
async function registerStudent() {
  const studentId = document.getElementById("studentId").value.trim();
  const name = document.getElementById("studentName").value.trim();

  if (!studentId || !name) return alert("Please fill all fields");

  const result = await api.request("/auth/register", "POST", {
    studentId, name
  });

  if (result.success) {
    alert("Registered successfully!");
    window.location.href = "login.html";
  } else {
    alert(result.message);
  }
}

/* LOGIN */
async function loginUser() {
  const type = document.getElementById("userType").value;

  if (!type) return alert("Please select a user type");

  if (type === "student") {
    const studentId = document.getElementById("studentId").value.trim();
    const name = document.getElementById("studentName").value.trim();

    const result = await api.request("/auth/login", "POST", {
      userType: "student",
      studentId,
      name
    });

    if (result.success) {
      localStorage.setItem("token", result.token);
      localStorage.setItem("studentId", result.user.studentId);
      window.location.href = "student-dashboard.html";
    } else alert(result.message);

  } else if (type === "teacher") {
    const name = document.getElementById("teacherName").value.trim();
    const password = document.getElementById("teacherPassword").value.trim();

    const result = await api.request("/auth/login", "POST", {
      userType: "teacher",
      name,
      password
    });

    if (result.success) {
      localStorage.setItem("token", result.token);
      localStorage.setItem("teacherId", result.user._id);
      window.location.href = "teacher-dashboard.html";
    } else alert(result.message);
  }
}

/* LOGOUT */
function logout() {
  localStorage.clear();
  window.location.href = "login.html";
}

window.auth = {
  registerStudent,
  loginUser,
  logout
};