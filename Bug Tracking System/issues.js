// =====================================
// 1. SAMPLE ISSUES DATA
// =====================================

// Array containing hard-coded bug information
const issues = [

    {
        id: "BUG-248",
        title: "Card payment charged twice after retry",
        priority: "Critical",
        status: "Open",
        assignee: "Unassigned",
        date: "Dec 17"
    },

    {
        id: "BUG-247",
        title: "Refund total ignores partial discounts",
        priority: "High",
        status: "In progress",
        assignee: "Omar Nasser",
        date: "Dec 17"
    },

    {
        id: "BUG-246",
        title: "Session expires during 3-D Secure step",
        priority: "Critical",
        status: "In progress",
        assignee: "Lina Haddad",
        date: "Dec 16"
    },

    {
        id: "BUG-245",
        title: "CSV export drops Arabic characters",
        priority: "Medium",
        status: "Open",
        assignee: "Sara Khalil",
        date: "Dec 15"
    },

    {
        id: "BUG-244",
        title: "Webhook retries stop after one failure",
        priority: "High",
        status: "Resolved",
        assignee: "Yazan Ali",
        date: "Dec 14"
    },

    {
        id: "BUG-243",
        title: "Invoice date uses the wrong time zone",
        priority: "Medium",
        status: "Resolved",
        assignee: "Omar Nasser",
        date: "Dec 13"
    },

    {
        id: "BUG-242",
        title: "Tooltip overlaps the Pay button on mobile",
        priority: "Low",
        status: "Open",
        assignee: "Sara Khalil",
        date: "Dec 11"
    },

    {
        id: "BUG-241",
        title: "Login button stops responding",
        priority: "High",
        status: "Open",
        assignee: "Lina Haddad",
        date: "Dec 10"
    },

    {
        id: "BUG-240",
        title: "Profile image does not update",
        priority: "Low",
        status: "Resolved",
        assignee: "Lina Haddad",
        date: "Dec 9"
    },

    {
        id: "BUG-239",
        title: "Payment confirmation email is delayed",
        priority: "Critical",
        status: "In progress",
        assignee: "Omar Nasser",
        date: "Dec 8"
    }

];


// =====================================
// 2. GET HTML ELEMENTS
// =====================================

// Get the table body
const tableBody = document.getElementById("issuesTableBody");

// Get both tabs
const allTab = document.getElementById("allTab");
const mineTab = document.getElementById("mineTab");

// Get the filters
const statusFilter = document.getElementById("statusFilter");
const priorityFilter = document.getElementById("priorityFilter");

// Get the search input
const searchInput = document.getElementById("searchInput");

// Get pagination buttons
const previousBtn = document.getElementById("previousBtn");
const nextBtn = document.getElementById("nextBtn");

// Get pagination information
const pageInfo = document.getElementById("pageInfo");
const currentPageText = document.getElementById("currentPage");


// =====================================
// 3. VARIABLES
// =====================================

// Start with All Issues selected
let currentTab = "all";

// Start from page 1
let currentPage = 1;

// Show 5 issues on each page
const rowsPerPage = 5;


// =====================================
// 4. DISPLAY ISSUES
// =====================================

function displayIssues() {

    // Read the selected filter values
    const selectedStatus = statusFilter.value;
    const selectedPriority = priorityFilter.value;
    const searchText = searchInput.value.toLowerCase();

    // Filter the issues
    let filteredIssues = issues.filter(function(issue) {

        // Check if the issue belongs to Lina
        const assignedToLina =
            issue.assignee === "Lina Haddad";

        // Check the selected tab
        const matchesTab =
            currentTab === "all" || assignedToLina;

        // Check the selected status
        const matchesStatus =
            selectedStatus === "All" ||
            issue.status === selectedStatus;

        // Check the selected priority
        const matchesPriority =
            selectedPriority === "All" ||
            issue.priority === selectedPriority;

        // Search by bug ID or title
        const matchesSearch =
            issue.id.toLowerCase().includes(searchText) ||
            issue.title.toLowerCase().includes(searchText);

        // Return true only when all conditions match
        return matchesTab &&
            matchesStatus &&
            matchesPriority &&
            matchesSearch;

    });


    // =================================
    // 5. PAGINATION CALCULATIONS
    // =================================

    // Calculate the total number of pages
    const totalPages = Math.ceil(
        filteredIssues.length / rowsPerPage
    );

    // Make sure the current page is valid
    if (currentPage > totalPages) {
        currentPage = Math.max(1, totalPages);
    }

    // Calculate where the displayed rows start
    const startIndex = (currentPage - 1) * rowsPerPage;

    // Get only the issues for the current page
    const pageIssues = filteredIssues.slice(
        startIndex,
        startIndex + rowsPerPage
    );


    // =================================
    // 6. CLEAR OLD TABLE ROWS
    // =================================

    tableBody.innerHTML = "";


    // =================================
    // 7. ADD ISSUES TO THE TABLE
    // =================================

    pageIssues.forEach(function(issue) {

        // Create a new table row
        const row = document.createElement("tr");

        // Create the HTML inside the row
        row.innerHTML = `

            <td>
                <a href="issue-details.html?id=${issue.id}">
                    ${issue.id}
                </a>
            </td>

            <td>${issue.title}</td>

            <td>
                <span class="priority ${issue.priority.toLowerCase()}">
                    ${issue.priority}
                </span>
            </td>

            <td>
                <span class="status ${issue.status.toLowerCase().replace(" ", "-")}">
                    ${issue.status}
                </span>
            </td>

            <td>${issue.assignee}</td>

            <td>${issue.date}</td>

        `;

        // Add the row to the table
        tableBody.appendChild(row);

    });


    // =================================
    // 8. UPDATE PAGINATION
    // =================================

    const startNumber =
        filteredIssues.length === 0 ? 0 : startIndex + 1;

    const endNumber = Math.min(
        startIndex + rowsPerPage,
        filteredIssues.length
    );

    pageInfo.textContent =
        `Showing ${startNumber}-${endNumber} of ${filteredIssues.length} issues`;

    currentPageText.textContent = currentPage;

    // Disable Previous on the first page
    previousBtn.disabled = currentPage === 1;

    // Disable Next on the last page
    nextBtn.disabled =
        currentPage >= totalPages || totalPages === 0;


    // Show a message when there are no matching issues
    if (filteredIssues.length === 0) {

        tableBody.innerHTML = `
            <tr>
                <td colspan="6" class="text-center text-muted py-4">
                    No issues found.
                </td>
            </tr>
        `;

    }

}


// =====================================
// 9. ALL ISSUES TAB
// =====================================

allTab.addEventListener("click", function() {

    currentTab = "all";

    currentPage = 1;

    allTab.classList.add("active");

    mineTab.classList.remove("active");

    displayIssues();

});


// =====================================
// 10. MY ASSIGNED ISSUES TAB
// =====================================

mineTab.addEventListener("click", function() {

    currentTab = "mine";

    currentPage = 1;

    mineTab.classList.add("active");

    allTab.classList.remove("active");

    displayIssues();

});


// =====================================
// 11. STATUS AND PRIORITY FILTERS
// =====================================

statusFilter.addEventListener("change", function() {

    currentPage = 1;

    displayIssues();

});


priorityFilter.addEventListener("change", function() {

    currentPage = 1;

    displayIssues();

});


// =====================================
// 12. SEARCH
// =====================================

searchInput.addEventListener("input", function() {

    currentPage = 1;

    displayIssues();

});


// =====================================
// 13. NEXT PAGE
// =====================================

nextBtn.addEventListener("click", function() {

    currentPage++;

    displayIssues();

});


// =====================================
// 14. PREVIOUS PAGE
// =====================================

previousBtn.addEventListener("click", function() {

    currentPage--;

    displayIssues();

});


// =====================================
// 15. CHECK URL PARAMETERS
// =====================================

// Read the URL
const urlParams = new URLSearchParams(window.location.search);

// Check if the user selected My Assigned Issues
if (urlParams.get("filter") === "mine") {

    currentTab = "mine";

    mineTab.classList.add("active");

    allTab.classList.remove("active");

}


// =====================================
// 16. DISPLAY INITIAL DATA
// =====================================

displayIssues();