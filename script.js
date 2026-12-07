
// CAMPUS COURTS - RESERVATION FORM

const form = document.getElementById("reservationForm");
const feedback = document.getElementById("feedback");
const dateInput = document.getElementById("date");

// Set the minimum reservation date to today.
const today = new Date();
const localToday = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
].join("-");

dateInput.min = localToday;

// Listen for form submission.
form.addEventListener("submit", function(event) {

    // Prevent the page from reloading.
    event.preventDefault();

    // Read the values entered by the user.
    const fullName = document.getElementById("fullName").value.trim();
    const userId = document.getElementById("userId").value.trim();
    const email = document.getElementById("email").value.trim();
    const facility = document.getElementById("facility").value;
    const date = dateInput.value;
    const time = document.getElementById("time").value;
    const duration = document.getElementById("duration").value;
    const participants = Number(
        document.getElementById("participants").value
    );
    const purpose = document.getElementById("purpose").value.trim();
    const agreement = document.getElementById("agreement").checked;

    // Hide previous feedback.
    feedback.hidden = true;
    feedback.className = "";
    feedback.innerHTML = "";

    // Check required fields.
    if (
        !fullName || !userId || !email || !facility ||
        !date || !time || !duration || !participants ||
        !purpose || !agreement
    ) {
        showError("Please complete all required fields and agree to the campus rules.");
        return;
    }

    // PROJECT-SPECIFIC VALIDATION RULE 1:
    // A maximum of 30 participants is allowed.
    if (participants < 1 || participants > 30) {
        showError(
            "Invalid number of participants. Please enter a number between 1 and 30."
        );
        return;
    }

    // PROJECT-SPECIFIC VALIDATION RULE 2:
    // Reservations cannot exceed 3 hours.
    if (duration === "4 hours") {
        showError(
            "Reservation limit exceeded! The maximum reservation duration is 3 hours. Please select 1, 2, or 3 hours."
        );
        return;
    }

    // PROJECT-SPECIFIC VALIDATION RULE 3:
    // The reservation date cannot be in the past.
    if (date < localToday) {
        showError(
            "Invalid reservation date. Please choose today or a future date."
        );
        return;
    }

    // All validation checks passed.
    // Show the confirmation summary.
    feedback.className = "success";
    feedback.hidden = false;

    // Use textContent-based elements to safely display user input.
    const heading = document.createElement("h3");
    heading.textContent = "✓ Reservation Request Submitted!";

    const message = document.createElement("p");
    message.textContent =
        "Thank you, " + fullName + "! Your reservation request has been recorded.";

    const details = [
        ["Full Name", fullName],
        ["ID Number", userId],
        ["Email", email],
        ["Facility", facility],
        ["Date", date],
        ["Starting Time", time],
        ["Duration", duration],
        ["Participants", String(participants)],
        ["Purpose", purpose]
    ];

    feedback.appendChild(heading);
    feedback.appendChild(message);

    details.forEach(function(item) {
        const paragraph = document.createElement("p");
        const strong = document.createElement("strong");

        strong.textContent = item[0] + ": ";
        paragraph.appendChild(strong);
        paragraph.appendChild(document.createTextNode(item[1]));

        feedback.appendChild(paragraph);
    });

    const note = document.createElement("p");
    note.textContent =
        "Status: Pending campus administration approval.";

    feedback.appendChild(note);

    // Bring the confirmation into view.
    feedback.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});

// Function for displaying error messages.
function showError(message) {

    feedback.hidden = false;
    feedback.className = "error";

    const heading = document.createElement("h3");
    heading.textContent = "⚠ Reservation Error";

    const paragraph = document.createElement("p");
    paragraph.textContent = message;

    feedback.appendChild(heading);
    feedback.appendChild(paragraph);

    feedback.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}
