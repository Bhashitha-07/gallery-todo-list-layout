document.querySelector("form").addEventListener("submit", function(event) {
  // Get form values
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let message = document.getElementById("message").value.trim();

  // Email validation pattern
  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

  // Validation checks
  if (name === "" || email === "" || message === "") {
    alert("All fields are required!");
    event.preventDefault(); // Stop form submission
  } 
  else if (!email.match(emailPattern)) {
    alert("Please enter a valid email address!");
    event.preventDefault();
  }
  else {
    alert("Form submitted successfully ✅");
  }
});
