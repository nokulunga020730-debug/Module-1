function toggleNav() {
    document.getElementById("side-nav").classList.toggle("open");
}

// Approve / Decline buttons
document.addEventListener("click", function (e) {
    if (e.target.classList.contains("approve")) {
        let status = e.target.closest("tr").querySelector(".status");
        status.textContent = "Approved";
        status.className = "status approved";
    }

    if (e.target.classList.contains("decline")) {
        let status = e.target.closest("tr").querySelector(".status");
        status.textContent = "Declined";
        status.className = "status declined";
    }
});

// Filtering
const departmentFilter = document.getElementById("departmentFilter");
const statusFilter = document.getElementById("statusFilter");

function filterTable() {
    const deptValue = departmentFilter.value;
    const statusValue = statusFilter.value;

    document.querySelectorAll("#timeOffTable tbody tr").forEach(row => {
        const dept = row.children[1].textContent.trim();
        const status = row.children[4].textContent.trim();

        const matchesDept = deptValue === "All" || dept === deptValue;
        const matchesStatus = statusValue === "All" || status === statusValue;

        row.style.display = matchesDept && matchesStatus ? "" : "none";
    });
}

departmentFilter.addEventListener("change", filterTable);
statusFilter.addEventListener("change", filterTable);
