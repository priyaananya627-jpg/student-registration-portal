const form = document.getElementById("registrationForm");
const successMessage = document.getElementById("successMessage");
const registrationSection = document.getElementById("registration");

const homeLink = document.querySelector('.navbar a[href="#home"]');
const registrationLink = document.querySelector('.navbar a[href="#registration"]');
const instructionsLink = document.querySelector('.navbar a[href="#instructions"]');
const startButton = document.querySelector('.hero .primary-btn');
const newRegistrationButton = document.getElementById("newRegistration");

const dobInput = document.getElementById("dob");

dobInput.max = new Date().toISOString().split("T")[0];


// Show registration page
function openRegistration(target = "registration") {

    registrationSection.classList.add("show-registration");

    document.getElementById(target).scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


// Start Registration button
startButton.addEventListener("click", function(event) {

    event.preventDefault();
    openRegistration();

});


// Navigation: Registration
registrationLink.addEventListener("click", function(event) {

    event.preventDefault();
    openRegistration();

});


// Navigation: Instructions
instructionsLink.addEventListener("click", function(event) {

    event.preventDefault();
    openRegistration("instructions");

});


// Navigation: Home
homeLink.addEventListener("click", function(event) {

    event.preventDefault();

    registrationSection.classList.remove("show-registration");

    document.getElementById("home").scrollIntoView({
        behavior: "smooth"
    });

});


// Submit Registration
form.addEventListener("submit", function(event) {

    event.preventDefault();

    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    form.style.display = "none";
    successMessage.style.display = "block";

    successMessage.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});


// Reset button
form.addEventListener("reset", function() {

    setTimeout(function() {
        dobInput.max = new Date().toISOString().split("T")[0];
    }, 0);

});


// Register another student
newRegistrationButton.addEventListener("click", function() {

    form.reset();

    form.style.display = "block";
    successMessage.style.display = "none";

    openRegistration();

});