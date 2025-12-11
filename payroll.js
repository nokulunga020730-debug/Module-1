// Load Payroll Data
fetch('payroll_data.json')
    .then(res => res.json())
    .then(data => {
        const payroll = data.payrollData;
        const tableBody = document.querySelector('#payrollTable tbody');
        const payrollFilter = document.getElementById('payrollFilter');

        // Populate filter with Employee IDs
        const ids = ["All", ...new Set(payroll.map(p => p.employeeId))];
        ids.forEach(id => {
            const option = document.createElement('option');
            option.value = id;
            option.textContent = id;
            payrollFilter.appendChild(option);
        });

        // Function to display payroll rows
        function displayPayroll(list) {
            tableBody.innerHTML = '';
            list.forEach(p => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${p.employeeId}</td>
                    <td>${p.hoursWorked}</td>
                    <td>${p.leaveDeductions}</td>
                    <td>R ${p.finalSalary.toLocaleString()}</td>
                `;
                tableBody.appendChild(row);
            });
        }

        // Initial load
        displayPayroll(payroll);

        // Filter by Employee ID
        payrollFilter.addEventListener('change', () => {
            const selected = payrollFilter.value;
            if (selected === "All") {
                displayPayroll(payroll);
            } else {
                displayPayroll(payroll.filter(p => p.employeeId === Number(selected)));
            }
        });

        // Payroll Calculator
        const form = document.getElementById('payrollCalcForm');
        const result = document.getElementById('calcResult');

        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const hours = Number(document.getElementById('calcHours').value);
            const leave = Number(document.getElementById('calcLeave').value);
            const rate = Number(document.getElementById('calcRate').value);

            const finalSalary = (hours - leave) * rate;
            result.textContent = `Final Salary: R${finalSalary.toLocaleString()}`;
        });
    })
    .catch(err => console.error('Error loading payroll data:', err));

    // Fill payslip with calculated employee data
function generatePayslip(id, name, salary, hours, totalPay) {
    document.getElementById("slipEmployeeID").innerText = id;
    document.getElementById("slipName").innerText = name;
    document.getElementById("slipBasic").innerText = salary;
    document.getElementById("slipHours").innerText = hours;
    document.getElementById("slipTotal").innerText = totalPay;
}

// Print only the payroll slip
function printPayslip() {
    const payslipContent = document.getElementById("payslip").innerHTML;

    const originalPage = document.body.innerHTML;

    // Replace page with payslip only
    document.body.innerHTML = `
        <html>
        <head><title>Payslip</title></head>
        <body>${payslipContent}</body>
        </html>
    `;

    window.print(); // Open print dialog

    // Restore original page
    document.body.innerHTML = originalPage;
}

// Load payroll JSON
fetch("payroll_data.json")
    .then(response => response.json())
    .then(data => {
        const payrollData = data.payrollData;

        const select = document.getElementById("selectEmployee");
        const slipOutput = document.getElementById("slipOutput");

        // Populate dropdown
        payrollData.forEach(entry => {
            let opt = document.createElement("option");
            opt.value = entry.employeeId;
            opt.textContent = "Employee " + entry.employeeId;
            select.appendChild(opt);
        });

        // When employee is selected
        select.addEventListener("change", () => {
            const id = parseInt(select.value);

            const employee = payrollData.find(e => e.employeeId === id);

            if (!employee) {
                slipOutput.innerHTML = "";
                return;
            }

            // Reactive Slip Content
            slipOutput.innerHTML = `
                <h3>Payroll Slip</h3>
                <p><strong>Employee ID:</strong> ${employee.employeeId}</p>
                <p><strong>Hours Worked:</strong> ${employee.hoursWorked}</p>
                <p><strong>Leave Deductions:</strong> ${employee.leaveDeductions}</p>
                <p><strong>Final Salary:</strong> R${employee.finalSalary}</p>
            `;
        });

    });

// Print Slip
function printSlip() {
    window.print();
}


    function toggleNav() {
        document.getElementById("side-nav").classList.toggle("open");
        document.body.classList.toggle("nav-open");
    }
