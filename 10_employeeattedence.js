let employees = JSON.parse(localStorage.getItem('employees')) || [];

// Populate department filter
function populateDeptFilter() {
  const deptFilter = document.getElementById('deptFilter');
  deptFilter.innerHTML = '<option value="">All</option>';
  const depts = [...new Set(employees.map(emp => emp.department))];
  depts.forEach(dept => {
    const option = document.createElement('option');
    option.value = dept;
    option.textContent = dept;
    deptFilter.appendChild(option);
  });
}

// Add employee
function addEmployee() {
  const name = document.getElementById('empName').value.trim();
  const id = document.getElementById('empID').value.trim();
  const department = document.getElementById('empDept').value.trim();

  if (!name || !id || !department) {
    alert('Please fill all fields.');
    return;
  }

  employees.push({ name, id, department, attendanceCount: 0, status: 'Absent' });
  saveAndDisplay();
  clearInputs();
}

// Mark attendance
function markAttendance(index, status) {
  employees[index].status = status;
  if(status === 'Present') employees[index].attendanceCount += 1;
  saveAndDisplay();
}

// Display employees
function displayEmployees() {
  const tbody = document.querySelector('#employeeTable tbody');
  tbody.innerHTML = '';

  const deptFilter = document.getElementById('deptFilter').value;
  const statusFilter = document.getElementById('statusFilter').value;
  const sortFilter = document.getElementById('sortFilter').value;

  let filtered = employees.slice();

  if(deptFilter) filtered = filtered.filter(emp => emp.department === deptFilter);
  if(statusFilter) filtered = filtered.filter(emp => emp.status === statusFilter);

  if(sortFilter === 'name') {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  } else if(sortFilter === 'attendance') {
    filtered.sort((a, b) => b.attendanceCount - a.attendanceCount);
  }

  filtered.forEach((emp, index) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${emp.name}</td>
      <td>${emp.id}</td>
      <td>${emp.department}</td>
      <td>${emp.attendanceCount}</td>
      <td>${emp.status}</td>
      <td>
        <button class="action-btn" onclick="markAttendance(${index}, 'Present')">Present</button>
        <button class="absent-btn" onclick="markAttendance(${index}, 'Absent')">Absent</button>
      </td>
    `;
    tbody.appendChild(row);
  });

  populateDeptFilter();
}

// Save to LocalStorage and display
function saveAndDisplay() {
  localStorage.setItem('employees', JSON.stringify(employees));
  displayEmployees();
}

// Clear input fields
function clearInputs() {
  document.getElementById('empName').value = '';
  document.getElementById('empID').value = '';
  document.getElementById('empDept').value = '';
}

// Initial display
displayEmployees();