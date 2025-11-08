let students = JSON.parse(localStorage.getItem("students")) || [];
const addBtn = document.getElementById("addBtn");
const tableBody = document.querySelector("#studentTable tbody");
const countDisplay = document.getElementById("count");
const searchInput = document.getElementById("search");
const exportBtn = document.getElementById("exportBtn");

function displayStudents(filtered = students) {
  tableBody.innerHTML = "";
  filtered.forEach((student, index) => {
    const row = `
      <tr>
        <td>${student.name}</td>
        <td>${student.roll}</td>
        <td>${student.class}</td>
        <td>${student.email}</td>
        <td>
          <button class="action-btn edit" onclick="editStudent(${index})">Edit</button>
          <button class="action-btn delete" onclick="deleteStudent(${index})">Delete</button>
        </td>
      </tr>
    `;
    tableBody.innerHTML += row;
  });
  countDisplay.textContent = filtered.length;
}

function addStudent() {
  const name = document.getElementById("name").value.trim();
  const roll = document.getElementById("roll").value.trim();
  const sclass = document.getElementById("class").value.trim();
  const email = document.getElementById("email").value.trim();

  if (!name || !roll || !sclass || !email) {
    alert("⚠️ Please fill all fields!");
    return;
  }

  if (students.some(stu => stu.roll === roll)) {
    alert("⚠️ A student with this Roll No already exists!");
    return;
  }

  students.push({ name, roll, class: sclass, email });
  localStorage.setItem("students", JSON.stringify(students));
  displayStudents();
  clearForm();
}

function editStudent(index) {
  const student = students[index];
  document.getElementById("name").value = student.name;
  document.getElementById("roll").value = student.roll;
  document.getElementById("class").value = student.class;
  document.getElementById("email").value = student.email;
  deleteStudent(index);
}

function deleteStudent(index) {
  students.splice(index, 1);
  localStorage.setItem("students", JSON.stringify(students));
  displayStudents();
}

function clearForm() {
  document.getElementById("name").value = "";
  document.getElementById("roll").value = "";
  document.getElementById("class").value = "";
  document.getElementById("email").value = "";
}

function searchStudents() {
  const keyword = searchInput.value.toLowerCase();
  const filtered = students.filter(stu =>
    stu.name.toLowerCase().includes(keyword) ||
    stu.roll.toLowerCase().includes(keyword)
  );
  displayStudents(filtered);
}

function exportCSV() {
  if (students.length === 0) {
    alert("No students to export!");
    return;
  }
  let csv = "Name,Roll No,Class,Email\n";
  students.forEach(s => {
    csv += `${s.name},${s.roll},${s.class},${s.email}\n`;
  });
  const blob = new Blob([csv], { type: "text/csv" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "students.csv";
  link.click();
}

addBtn.addEventListener("click", addStudent);
searchInput.addEventListener("input", searchStudents);
exportBtn.addEventListener("click", exportCSV);
window.onload = displayStudents;
