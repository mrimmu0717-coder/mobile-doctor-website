
// Welcome Message
window.addEventListener("load", function() {
    alert("Welcome to Mobile Doctor Website!");
});

// Automatic Year
document.getElementById("year").textContent =
    new Date().getFullYear();

// Form Submission
document.getElementById("studentForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;

    let result = document.getElementById("result");

    result.textContent =
        "Thank you " + name +
        "! Your form was submitted successfully.";

    console.log("Student Name:", name);
    console.log("Age:", age);

    this.reset();
});

// Back to Top Button
let topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }

});

topBtn.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// Console
console.log("Mobile Doctor Website Loaded Successfully!");
