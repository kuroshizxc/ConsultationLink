// frontend/js/auth.js

/* ============================
   STUDENT REGISTER
============================ */
async function registerStudent() {
  const studentId = document.getElementById("studentId").value.trim();
  const name = document.getElementById("name").value.trim();
  const pass1 = document.getElementById("pass1").value.trim();
  const pass2 = document.getElementById("pass2").value.trim();

  const idFormat = /^\d{2}-\d{4}-\d{3}$/;

  if (!idFormat.test(studentId))
    return alert("Invalid format. Example: 24-0329-818");

  if (!name) return alert("Please enter your full name");
  if (!pass1 || !pass2) return alert("Please fill both password fields");
  if (pass1 !== pass2) return alert("Passwords do not match");

  const result = await api.request("/auth/register", "POST", {
    studentId,
    name,
    password: pass1,
    role: "student"
  });

  if (result.success) {
    alert("Registration successful!");
    window.location.href = "login.html";
  } else {
    alert(result.message || "Registration failed.");
  }
}

/* ============================
   LOGIN HANDLER
============================ */
async function loginUser() {
  const type = document.getElementById("userType").value;

  if (!type) return alert("Please select a user type");

  if (type === "student") {
    // Student Login
    const studentId = document.getElementById("studentId").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!studentId || !password)
      return alert("Please fill in all student login fields");

    const result = await api.request("/auth/login", "POST", {
      userType: "student",
      studentId,
      password
    });

    if (result.success) {
      localStorage.setItem("token", result.token);
      localStorage.setItem("studentId", result.user.studentId);
      window.location.href = "student-dashboard.html";
    } else {
      alert(result.message);
    }

  } else if (type === "teacher") {
    // Teacher Login
    const name = document.getElementById("teacherName").value.trim();
    const password = document.getElementById("teacherPassword").value.trim();

    if (!name || !password)
      return alert("Please fill in all teacher login fields");

    const result = await api.request("/auth/login", "POST", {
      userType: "teacher",
      name,
      password
    });

    if (result.success) {
      localStorage.setItem("token", result.token);
      localStorage.setItem("teacherId", result.user._id);
      window.location.href = "teacher-dashboard.html";
    } else {
      alert(result.message);
    }
  }
}

/* ================================
   LOGOUT
================================ */
function logout() {
  localStorage.clear();
  window.location.href = "login.html";
}

/* Expose to HTML */
window.auth = {
  registerStudent,
  loginUser,
  logout
};
