// Load pending appointments
document.addEventListener("DOMContentLoaded", loadPending);

async function loadPending() {
    try {
        const res = await fetch("http://localhost:5000/admin/appointments/pending", {
            credentials: "include"
        });

        const data = await res.json();
        const table = document.querySelector("#pendingTable tbody");
        table.innerHTML = "";

        if (!data.length) {
            table.innerHTML = `<tr><td colspan="7">No pending appointments</td></tr>`;
            return;
        }

        data.forEach(a => {
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${a.student_name}</td>
                <td>${a.subject}</td>
                <td>${a.date}</td>
                <td>${a.time}</td>
                <td>${a.reason}</td>
                <td>${a.status}</td>
                <td>
                    <button class="approve-btn" onclick="updateStatus('${a.id}', 'approved')">Approve</button>
                    <button class="deny-btn" onclick="updateStatus('${a.id}', 'denied')">Deny</button>
                </td>
            `;
            table.appendChild(row);
        });
    } catch (error) {
        console.error("Error loading pending:", error);
    }
}

// Approve or Deny
async function updateStatus(id, status) {
    try {
        await fetch(`http://localhost:5000/admin/appointments/update/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({ status })
        });

        loadPending();
    } catch (error) {
        console.error("Error updating:", error);
    }
}