document.getElementById("bookingForm").addEventListener("submit", function (e) {
  e.preventDefault();

  // In a real project, you would send this data to a server
  // For now, we will simulate a successful booking

  const form = this;
  const successMsg = document.getElementById("successMessage");

  // Hide the form and show success message
  form.style.display = "none";
  successMsg.classList.remove("hidden");

  // Log data to console just to see it works
  console.log("Appointment Booked!");
});

// Simple Navbar Scroll Effect
window.addEventListener("scroll", function () {
  const nav = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    nav.style.padding = "10px 10%";
    nav.style.background = "#fff";
  } else {
    nav.style.padding = "20px 10%";
  }
});
