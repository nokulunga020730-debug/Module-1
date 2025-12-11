// Load JSON data
fetch('employee_info.json')
    .then(response => response.json())
    .then(data => {
        const employees = data.employeeInformation;
        const tableBody = document.querySelector('#employeeTable tbody');
        const departmentFilter = document.getElementById('departmentFilter');

        // Get unique departments
        const departments = ["All", ...new Set(employees.map(emp => emp.department))];
        departments.forEach(dep => {
            const option = document.createElement('option');
            option.value = dep;
            option.textContent = dep;
            departmentFilter.appendChild(option);
        });

        // Function to display employees
        function displayEmployees(filteredEmployees) {
            tableBody.innerHTML = '';
            filteredEmployees.forEach(emp => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${emp.employeeId}</td>
                    <td>${emp.name}</td>
                    <td>${emp.position}</td>
                    <td>${emp.department}</td>
                    <td>${emp.salary.toLocaleString()}</td>
                    <td>${emp.employmentHistory}</td>
                    <td>${emp.contact}</td>
                `;
                tableBody.appendChild(row);
            });
        }

        // Initial display
        displayEmployees(employees);

        // Filter by department
        departmentFilter.addEventListener('change', () => {
            const selected = departmentFilter.value;
            if (selected === "All") {
                displayEmployees(employees);
            } else {
                displayEmployees(employees.filter(emp => emp.department === selected));
            }
        });
    })
    .catch(error => console.error('Error loading employee data:', error));

    // Load JSON data
fetch('employee_info.json')
    .then(response => response.json())
    .then(data => {
        const employees = data.employeeInformation;
        const tableBody = document.querySelector('#employeeTable tbody');
        const departmentFilter = document.getElementById('departmentFilter');

        // Get unique departments
        const departments = ["All", ...new Set(employees.map(emp => emp.department))];
        departments.forEach(dep => {
            const option = document.createElement('option');
            option.value = dep;
            option.textContent = dep;
            departmentFilter.appendChild(option);
        });

        // Function to display employees
        function displayEmployees(filteredEmployees) {
            tableBody.innerHTML = '';
            filteredEmployees.forEach(emp => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${emp.employeeId}</td>
                    <td>${emp.name}</td>
                    <td>${emp.position}</td>
                    <td>${emp.department}</td>
                    <td>${emp.salary.toLocaleString()}</td>
                    <td>${emp.employmentHistory}</td>
                    <td>${emp.contact}</td>
                `;
                tableBody.appendChild(row);
            });
        }

        // Initial display
        displayEmployees(employees);

        // Filter by department
        departmentFilter.addEventListener('change', () => {
            const selected = departmentFilter.value;
            if (selected === "All") {
                displayEmployees(employees);
            } else {
                displayEmployees(employees.filter(emp => emp.department === selected));
            }
        });
    })
    .catch(error => console.error('Error loading employee data:', error));

    function toggleNav() {
        document.getElementById("side-nav").classList.toggle("open");
        document.body.classList.toggle("nav-open");
    }

    protectPage();
    document.getElementById('logoutBtn').addEventListener('click', logout);
    document.getElementById('welcomeUser').textContent = 'Signed in as: ' + (sessionStorage.getItem('username') || 'demo');
    const employees = window.DATA.employeeInformation || [];
    const payroll = window.DATA.payrollData || [];
    // Summary cards
    document.getElementById('totalEmployees').textContent = employees.length;
    const departments = [...new Set(employees.map(e => e.department))];
    document.getElementById('totalDepartments').textContent = departments.length;
    // total payroll sum from payrollData finalSalary
    const totalPayroll = payroll.reduce((s, p) => s + Number(p.finalSalary || 0), 0);
    document.getElementById('totalPayroll').textContent = 'R ' + totalPayroll.toLocaleString();
    // Fill recent table (use employee list)
    const tbody = document.querySelector('#recentTable tbody');
    employees.forEach(e => {
      const tr = document.createElement('tr');
      tr.innerHTML = `<td>${e.employeeId}</td>
                      <td><a href="employee.html?id=${e.employeeId}">${e.name}</a></td>
                      <td>${e.position}</td>
                      <td>${e.department}</td>`;
      tbody.appendChild(tr);
    });
    // Chart: salary distribution by department (use payroll finalSalary joined to employee dept)
    const deptSums = {};
    payroll.forEach(p => {
      const emp = employees.find(e => Number(e.employeeId) === Number(p.employeeId));
      const dept = emp ? emp.department : 'Unknown';
      deptSums[dept] = (deptSums[dept] || 0) + Number(p.finalSalary || 0);
    });
    const chartLabels = Object.keys(deptSums);
    const chartData = Object.values(deptSums);
    const ctx = document.getElementById('salaryChart').getContext('2d');
    new Chart(ctx, {
      type: 'bar',
      data: {
        labels: chartLabels,
        datasets: [{
          label: 'Total Final Salary (R)',
          data: chartData
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: { y: { beginAtZero: true } }
      }
    });
