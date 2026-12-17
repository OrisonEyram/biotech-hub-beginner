// Find the menu button and navigation list.
const menuButton = document.getElementById("menu-button");
const navList = document.getElementById("nav-list");

// Show or hide the navigation links when the button is clicked.
if (menuButton && navList) {
  menuButton.addEventListener("click", function() {
    navList.classList.toggle("show");
  });
}

// Display the current year in the footer.
const year = document.getElementById("year");
if (year) {
  year.textContent = new Date().getFullYear();
}

// Check the contact form when it is submitted.
const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    const formMessage = document.getElementById("form-message");

    if (name === "" || email === "" || message === "") {
      formMessage.textContent = "Please fill in all the fields.";
      formMessage.style.color = "red";
    } else if (!email.includes("@") || !email.includes(".")) {
      formMessage.textContent = "Please enter a valid email address.";
      formMessage.style.color = "red";
    } else {
      formMessage.textContent = "Thank you! The form has been completed successfully.";
      formMessage.style.color = "green";
      contactForm.reset();
    }
  });
}
