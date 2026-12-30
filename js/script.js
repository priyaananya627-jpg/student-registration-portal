const form = document.getElementById("registrationForm");
const successMessage = document.getElementById("successMessage");
const registrationSection = document.getElementById("registration");
const studentDetails = document.getElementById("studentDetails");

const homeLink = document.querySelector('.navbar a[href="#home"]');
const registrationLink = document.querySelector('.navbar a[href="#registration"]');
const instructionsLink = document.querySelector('.navbar a[href="#instructions"]');
const startButton = document.querySelector('.hero .primary-btn');
const newRegistrationButton = document.getElementById("newRegistration");

const dobInput = document.getElementById("dob");

dobInput.max = new Date().toISOString().split("T")[0];

// Open registration section
function openRegistration(target = "registration") {
    registrationSection.classList.add("show-registration");

    document.getElementById(target).scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

// Home page button
startButton.addEventListener("click", function(event) {
    event.preventDefault();
    openRegistration();
});

// Registration navigation
registrationLink.addEventListener("click", function(event) {
    event.preventDefault();
    openRegistration();
});

// Instructions navigation
instructionsLink.addEventListener("click", function(event) {
    event.preventDefault();
    openRegistration("instructions");
});

// Home navigation
homeLink.addEventListener("click", function(event) {
    event.preventDefault();

    registrationSection.classList.remove("show-registration");

    document.getElementById("home").scrollIntoView({
        behavior: "smooth"
    });
});

// Display student details
function displayStudentDetails() {

    const hobbies = Array.from(
        document.querySelectorAll('input[name="hobbies"]:checked')
    ).map(item => item.value).join(", ");

    const gender = document.querySelector(
        'input[name="gender"]:checked'
    );

    const details = [
        ["Full Name", document.getElementById("fullName").value],
        ["Email Address", document.getElementById("email").value],
        ["Mobile Number", document.getElementById("mobile").value],
        ["Date of Birth", document.getElementById("dob").value],
        ["Gender", gender ? gender.value : "Not specified"],
        ["Hobbies", hobbies || "Not specified"],
        ["Previous Qualification", document.getElementById("qualification").value],
        ["Institution Name", document.getElementById("institution").value],
        ["Course", document.getElementById("course").selectedOptions[0].text],
        ["Branch", document.getElementById("branch").value],
        ["Year of Study", document.getElementById("year").value],
        ["City", document.getElementById("city").value],
        ["District", document.getElementById("district").value],
        ["State", document.getElementById("state").value],
        ["PIN Code", document.getElementById("pincode").value],
        ["Complete Address", document.getElementById("address").value]
    ];

    studentDetails.innerHTML = "";

    details.forEach(function(detail) {

        const row = document.createElement("div");
        row.className = "detail-row";

        const label = document.createElement("strong");
        label.textContent = detail[0];

        const value = document.createElement("span");
        value.textContent = detail[1] || "Not specified";

        row.appendChild(label);
        row.appendChild(value);

        studentDetails.appendChild(row);
    });
}

// Form submission
form.addEventListener("submit", function(event) {

    event.preventDefault();

    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    // Display the entered student details
    displayStudentDetails();

    // Hide form and display success page
    form.style.display = "none";
    successMessage.style.display = "block";

    successMessage.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});

// Reset form
form.addEventListener("reset", function() {

    setTimeout(function() {
        dobInput.max = new Date().toISOString().split("T")[0];
    }, 0);

});

// Register another student
newRegistrationButton.addEventListener("click", function() {

    form.reset();

    form.style.display = "grid";
    successMessage.style.display = "none";

    openRegistration();

});
