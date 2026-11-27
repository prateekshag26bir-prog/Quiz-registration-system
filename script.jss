// script.js - Quiz Registration System

let users = JSON.parse(localStorage.getItem("quizUsers")) || [];

const form = document.getElementById("quizForm");
const userList = document.getElementById("userList");
const count = document.getElementById("count");
const searchInput = document.getElementById("search");
const clearBtn = document.getElementById("clearAll");
const successMsg = document.getElementById("successMsg");

// Show all users in table
function renderUsers(filter = "") {
  userList.innerHTML = "";

  let filtered = users.filter(u =>
    u.name.toLowerCase().includes(filter.toLowerCase()) ||
    u.category.toLowerCase().includes(filter.toLowerCase()) ||
    u.email.toLowerCase().includes(filter.toLowerCase())
  );

  count.textContent = users.length;

  if (filtered.length === 0) {
    userList.innerHTML = `<tr><td colspan="4" style="text-align:center">No registrations yet</td></tr>`;
    return;
  }

  filtered.forEach((u, index) => {
    userList.innerHTML += `
      <tr>
        <td><b>${u.name}</b><br><small>${u.email}</small><br><small>${u.phone}</small></td>
        <td>${u.category}</td>
        <td>${u.date}</td>
        <td><button class="delete" onclick="deleteUser(${index})">Delete</button></td>
      </tr>`;
  });
}

// Form Submit
form.addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let phone = document.getElementById("phone").value.trim();
  let category = document.getElementById("category").value;
  let date = document.getElementById("date").value;

  let nameError = document.getElementById("nameError");
  let phoneError = document.getElementById("phoneError");

  // Name validation
  if (name.length < 3) {
    nameError.style.display = "block";
    return;
  } else {
    nameError.style.display = "none";
  }

  // Phone validation - 10 digits only
  if (!/^[0-9]{10}$/.test(phone)) {
    phoneError.style.display = "block";
    return;
  } else {
    phoneError.style.display = "none";
  }

  // Duplicate email check
  if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
    alert("This email is already registered!");
    return;
  }

  // Save user
  users.push({ name, email, phone, category, date });
  localStorage.setItem("quizUsers", JSON.stringify(users));

  renderUsers();
  form.reset();

  // Show success message
  successMsg.style.display = "block";
  setTimeout(() => successMsg.style.display = "none", 2500);
});

// Delete single user
function deleteUser(index) {
  if (confirm("Delete this registration?")) {
    users.splice(index, 1);
    localStorage.setItem("quizUsers", JSON.stringify(users));
    renderUsers(searchInput.value);
  }
}

// Search filter
searchInput.addEventListener("input", (e) => {
  renderUsers(e.target.value);
});

// Clear all
clearBtn.addEventListener("click", () => {
  if (confirm("Clear all registrations?")) {
    users = [];
    localStorage.removeItem("quizUsers");
    renderUsers();
  }
});

// Load on page open
renderUsers();
