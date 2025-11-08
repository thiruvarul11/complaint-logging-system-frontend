const form = document.getElementById("complaintForm");
const complaintsList = document.getElementById("complaintsList");
const API_URL = "http://localhost:5000/complaints";

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = {
    name: form.name.value,
    email: form.email.value,
    type: form.type.value,
    description: form.description.value
  };

  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  if (res.ok) {
    alert("Complaint submitted!");
    form.reset();
    loadComplaints();
  } else {
    alert("Error submitting complaint!");
  }
});

async function loadComplaints() {
  const res = await fetch(API_URL);
  const complaints = await res.json();

  complaintsList.innerHTML = complaints.map(c => `
    <div style="background:#fff;padding:10px;margin:10px;border-radius:8px;">
      <strong>${c.name}</strong> (${c.email})<br>
      <em>${c.type}</em><br>
      <p>${c.description}</p>
      <small>${new Date(c.date).toLocaleString()}</small>
    </div>
  `).join("");
}

loadComplaints();
