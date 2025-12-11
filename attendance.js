fetch('attendance.json')
    .then(res => res.json())
    .then(data => {
        const employees = data.attendanceAndLeave;
        const tableBody = document.querySelector('#attendanceTable tbody');
        const employeeFilter = document.getElementById('employeeFilter');

        // Populate employee filter
        const employeeNames = ["All", ...employees.map(emp => emp.name)];
        employeeNames.forEach(name => {
            const option = document.createElement('option');
            option.value = name;
            option.textContent = name;
            employeeFilter.appendChild(option);
        });

        // Function to display attendance
        function displayAttendance(filteredEmployees) {
            tableBody.innerHTML = '';
            filteredEmployees.forEach(emp => {
                emp.attendance.forEach(att => {
                    const row = document.createElement('tr');

                    // Leave requests for this date
                    const leaves = emp.leaveRequests
                        .filter(l => l.date === att.date)
                        .map(l => `<span class="leave-${l.status.toLowerCase()}">${l.reason} (${l.status})</span>`)
                        .join('<br>') || '-';

                    row.innerHTML = `
                        <td>${emp.name}</td>
                        <td>${att.date}</td>
                        <td>${att.status}</td>
                        <td>${leaves}</td>
                    `;
                    tableBody.appendChild(row);
                });
            });
        }

        // Initial display
        displayAttendance(employees);

        // Filter change
        employeeFilter.addEventListener('change', () => {
            const selected = employeeFilter.value;
            if (selected === "All") {
                displayAttendance(employees);
            } else {
                displayAttendance(employees.filter(emp => emp.name === selected));
            }
        });
    })
    .catch(err => console.error("Error loading attendance data:", err));
function toggleNav() {
        document.getElementById("side-nav").classList.toggle("open");
        document.body.classList.toggle("nav-open");
    }
