// =====================================
// 1. GET FORM ELEMENTS
// =====================================

// Get the report form
const reportForm = document.getElementById("reportBugForm");

// Get the message area
const formMessage = document.getElementById("formMessage");

// Get the attachment input
const attachmentInput = document.getElementById("bugAttachment");


// =====================================
// 2. HANDLE FORM SUBMISSION
// =====================================

// Listen for form submission
reportForm.addEventListener("submit", function(event) {

    // Prevent the browser from refreshing the page
    event.preventDefault();


    // =================================
    // 3. GET USER INPUT
    // =================================

    const title = document.getElementById("bugTitle").value.trim();

    const description = document.getElementById("bugDescription").value.trim();

    const steps = document.getElementById("bugSteps").value.trim();

    const priority = document.getElementById("bugPriority").value;

    const assignee = document.getElementById("bugAssignee").value;


    // =================================
    // 4. CHECK FORM DATA
    // =================================

    if (
        title === "" ||
        description === "" ||
        steps === "" ||
        priority === "" ||
        assignee === ""
    ) {

        formMessage.className = "alert alert-danger";

        formMessage.textContent =
            "Please complete all required fields.";

        return;

    }


    // =================================
    // 5. GET ATTACHMENT
    // =================================

    const attachment = attachmentInput.files[0];


    // =================================
    // 6. DISPLAY SUCCESS MESSAGE
    // =================================

    formMessage.className = "alert alert-success";

    formMessage.textContent =
        "Bug report submitted successfully! " +
        "This is a frontend demo; the data was not saved.";


    // Display the submitted information in the console
    console.log("New Bug Report:");

    console.log("Title:", title);

    console.log("Description:", description);

    console.log("Steps:", steps);

    console.log("Priority:", priority);

    console.log("Assignee:", assignee);

    console.log(
        "Attachment:",
        attachment ? attachment.name : "No attachment"
    );


    // =================================
    // 7. RESET FORM
    // =================================

    reportForm.reset();

});