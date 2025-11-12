let students = JSON.parse(localStorage.getItem('students')) || [];
let editIndex = -1;

// Display students on page load
displayStudents();

function addOrUpdateStudent() {
  const name = document.getElementById('name').value.trim();
  const age = document.getElementById('age').value.trim();
  const studentClass = document.getElementById('class').value.trim();
  const grade = document.getElementById('grade').value.trim();

  if (!name || !age || !studentClass || !grade) {
    alert('Please fill all fields.');
    return;
  }

  const student = { name, age, class: studentClass, grade };

  if (editIndex === -1) {
    // Add new student
    students.push(student);
  } else {
    // Update existing student
    students[editIndex] = student;
    editIndex = -1;
    document.querySelector('button').innerText = 'Add Student';
  }

  saveAndDisplay();
  clearInputs();
}

function editStudent(index) {
  const student = students[index];
  document.getElementById('name').value = student.name;
  document.getElementById('age').value = student.age;
  document.getElementById('class').value = student.class;
  document.getElementById('grade').value = student.grade;
  editIndex = index;
  document.querySelector('button').innerText = 'Update Student';
}

function deleteStudent(index) {
  if (confirm('Are you sure you want to delete this student?')) {
    students.splice(index, 1);
    saveAndDisplay();
  }
}

function searchStudent() {
  const query = document.getElementById('search').value.toLowerCase();
  const filteredStudents = students.filter(s => s.name.toLowerCase().includes(query));
  displayStudents(filteredStudents);
}

function saveAndDisplay() {
  localStorage.setItem('students', JSON.stringify(students));
  displayStudents();
}

function displayStudents(list = students) {
  const tbody = document.querySelector('#studentTable tbody');
  tbody.innerHTML = '';
  list.forEach((student, index) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${student.name}</td>
      <td>${student.age}</td>
      <td>${student.class}</td>
      <td>${student.grade}</td>
      <td>
        <button class="action-btn" onclick="editStudent(${index})">Edit</button>
        <button class="delete-btn" onclick="deleteStudent(${index})">Delete</button>
      </td>
    `;
    tbody.appendChild(row);
  });
}

function clearInputs() {
  document.getElementById('name').value = '';
  document.getElementById('age').value = '';
  document.getElementById('class').value = '';
  document.getElementById('grade').value = '';
}