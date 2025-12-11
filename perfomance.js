
        // Performance Review Data
        const performanceData = [
            {"employeeId": 1,"name": "Sibongile Nkosi","department": "HR","rating": 4,"comments": "Excellent teamwork and communication","reviewDate": "2025-11-01"},
            {"employeeId": 2,"name": "Lungile Moyo","department": "Finance","rating": 3,"comments": "Meets expectations but needs improvement on deadlines","reviewDate": "2025-11-03"},
            {"employeeId": 3,"name": "Thabo Molefe","department": "IT","rating": 5,"comments": "Outstanding technical skills","reviewDate": "2025-10-25"},
            {"employeeId": 4,"name": "Keshav Naidoo","department": "Sales","rating": 2,"comments": "Needs improvement on customer interaction","reviewDate": "2025-09-20"},
            {"employeeId": 5,"name": "Zanele Khumalo","department": "Marketing","rating": 4,"comments": "Creative and proactive in campaigns","reviewDate": "2025-11-02"},
            {"employeeId": 6,"name": "Sipho Zulu","department": "IT","rating": 3,"comments": "Reliable but requires guidance on complex tasks","reviewDate": "2025-10-28"},
            {"employeeId": 7,"name": "Naledi Moeketsi","department": "Finance","rating": 5,"comments": "Excellent accuracy and reporting","reviewDate": "2025-11-04"},
            {"employeeId": 8,"name": "Farai Gumbo","department": "HR","rating": 3,"comments": "Good with employee relations but needs confidence in meetings","reviewDate": "2025-10-30"},
            {"employeeId": 9,"name": "Karabo Dlamini","department": "Marketing","rating": 4,"comments": "Strong social media management skills","reviewDate": "2025-10-22"},
            {"employeeId": 10,"name": "Fatima Patel","department": "Sales","rating": 5,"comments": "Top performer in client acquisition","reviewDate": "2025-11-05"}
        ];

        const departmentFilter = document.getElementById('departmentFilter');
        const ratingFilter = document.getElementById('ratingFilter');

        // Populate Department Dropdown
        const departments = [...new Set(performanceData.map(item => item.department))];
        departments.forEach(dept => {
            let option = document.createElement("option");
            option.value = dept;
            option.textContent = dept;
            departmentFilter.appendChild(option);
        });

        // Populate Table
        function loadTable(data) {
            const tbody = document.querySelector("#performanceTable tbody");
            tbody.innerHTML = "";

            data.forEach(emp => {
                const row = `
                    <tr>
                        <td>${emp.employeeId}</td>
                        <td>${emp.name}</td>
                        <td>${emp.department}</td>
                        <td>${emp.rating}</td>
                        <td>${emp.comments}</td>
                        <td>${emp.reviewDate}</td>
                    </tr>
                `;
                tbody.innerHTML += row;
            });
        }

        loadTable(performanceData);

        // Filter Function
        function applyFilters() {
            const selectedDept = departmentFilter.value;
            const selectedRating = ratingFilter.value;

            const filtered = performanceData.filter(emp => {
                const deptMatch = selectedDept === "All" || emp.department === selectedDept;
                const ratingMatch = selectedRating === "All" || emp.rating == selectedRating;
                return deptMatch && ratingMatch;
            });

            loadTable(filtered);
        }

        departmentFilter.addEventListener("change", applyFilters);
        ratingFilter.addEventListener("change", applyFilters);

        // Sidebar Toggle
        function toggleNav() {
            const nav = document.getElementById("side-nav");
            nav.classList.toggle("open");
        }

