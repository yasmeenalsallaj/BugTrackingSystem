// =====================================
// 1. SAMPLE BUG DATA
// =====================================

// Store bug information in objects
const bugDetails = {

    "BUG-248": {
        title: "Card payment charged twice after retry",
        priority: "Critical",
        status: "Open",
        assignee: "Unassigned",
        reporter: "Sara Khalil",
        date: "Dec 17, 2026"
    },

    "BUG-247": {
        title: "Refund total ignores partial discounts",
        priority: "High",
        status: "In progress",
        assignee: "Omar Nasser",
        reporter: "Sara Khalil",
        date: "Dec 17, 2026"
    },

    "BUG-246": {
        title: "Session expires during 3-D Secure step",
        priority: "Critical",
        status: "In progress",
        assignee: "Lina Haddad",
        reporter: "Sara Khalil",
        date: "Dec 16, 2026"
    },

    "BUG-245": {
        title: "CSV export drops Arabic characters",
        priority: "Medium",
        status: "Open",
        assignee: "Sara Khalil",
        reporter: "Lina Haddad",
        date: "Dec 15, 2026"
    },

    "BUG-244": {
        title: "Webhook retries stop after one failure",
        priority: "High",
        status: "Resolved",
        assignee: "Yazan Ali",
        reporter: "Omar Nasser",
        date: "Dec 14, 2026"
    },

    "BUG-243": {
        title: "Invoice date uses the wrong time zone",
        priority: "Medium",
        status: "Resolved",
        assignee: "Omar Nasser",
        reporter: "Sara Khalil",
        date: "Dec 13, 2026"
    },

    "BUG-242": {
        title: "Tooltip overlaps the Pay button on mobile",
        priority: "Low",
        status: "Open",
        assignee: "Sara Khalil",
        reporter: "Lina Haddad",
        date: "Dec 11, 2026"
    }

};


// =====================================
// 2. READ BUG ID FROM URL
// =====================================

// Get URL parameters
const params = new URLSearchParams(window.location.search);

// Read the ID parameter
const selectedBugId = params.get("id");

// Find the selected bug
const selectedBug = bugDetails[selectedBugId];


// =====================================
// 3. GET HTML ELEMENTS
// =====================================

const issueId = document.getElementById("issueId");

const issueTitle = document.getElementById("issueTitle");

const detailStatus = document.getElementById("detailStatus");

const detailPriority = document.getElementById("detailPriority");

const detailAssignee = document.getElementById("detailAssignee");

const detailDate = document.getElementById("detailDate");

const detailReporter = document.querySelector(".property-item:nth-of-type(4) div");


// =====================================
// 4. DISPLAY SELECTED BUG
// =====================================

if (selectedBug) {

    // Display bug ID
    issueId.textContent = selectedBugId;

    // Display bug title
    issueTitle.textContent = selectedBug.title;

    // Display status
    detailStatus.innerHTML = `
        <span class="status ${selectedBug.status.toLowerCase().replace(" ", "-")}">
            ${selectedBug.status}
        </span>
    `;

    // Display priority
    detailPriority.innerHTML = `
        <span class="priority ${selectedBug.priority.toLowerCase()}">
            ${selectedBug.priority}
        </span>
    `;

    // Display assignee
    detailAssignee.textContent = selectedBug.assignee;

    // Display reporter
    detailReporter.textContent = selectedBug.reporter;

    // Display date
    detailDate.textContent = selectedBug.date;

    // Display last updated date
    document.getElementById("detailUpdated").textContent =
        selectedBug.date;

} else {

    // Display message if the bug does not exist
    issueTitle.textContent = "Issue not found";

    issueId.textContent = "Unknown ID";

    detailStatus.textContent = "Not available";

    detailPriority.textContent = "Not available";

    detailAssignee.textContent = "Not available";

    detailDate.textContent = "Not available";

}


// =====================================
// 5. ADD NEW COMMENT
// =====================================

// Get comment elements
const commentInput = document.getElementById("commentInput");

const addCommentBtn = document.getElementById("addCommentBtn");

const newComments = document.getElementById("newComments");


// When the user clicks Add Comment
addCommentBtn.addEventListener("click", function() {

    // Get the written comment
    const commentText = commentInput.value.trim();

    // Check if the comment is empty
    if (commentText === "") {

        alert("Please write a comment first.");

        return;

    }

    // Create a new comment container
    const commentItem = document.createElement("div");

    commentItem.className = "comment-item";


    // Create the avatar
    const avatar = document.createElement("div");

    avatar.className = "comment-avatar";

    avatar.textContent = "L";


    // Create the comment content container
    const content = document.createElement("div");


    // Create the user information
    const userInfo = document.createElement("p");

    userInfo.innerHTML = "<strong>Lina Haddad</strong> <small>Just now</small>";


    // Create the comment text
    const comment = document.createElement("div");

    comment.className = "comment-text";

    comment.textContent = commentText;


    // Add elements to the content container
    content.appendChild(userInfo);

    content.appendChild(comment);


    // Add avatar and content to the comment container
    commentItem.appendChild(avatar);

    commentItem.appendChild(content);


    // Add the new comment to the page
    newComments.appendChild(commentItem);


    // Clear the text area
    commentInput.value = "";

});