// API Base URL Resolution
const API_BASE =
  (typeof process !== "undefined" && process.env && (process.env.API_BASE_URL || process.env.REACT_APP_API_BASE_URL)) ||
  (typeof import.meta !== "undefined" && import.meta.env && import.meta.env.VITE_API_BASE_URL) ||
  (typeof window !== "undefined" && window.CONFIG && window.CONFIG.API_BASE) ||
  "https://wecare-hospital-1.onrender.com";

const bookingForm = document.getElementById("bookingForm");
if (bookingForm) {
  bookingForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const form = this;
    const successMsg = document.getElementById("successMessage");
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch(`${API_BASE}/api/appointments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Failed to submit booking");
      }

      form.style.display = "none";
      if (successMsg) successMsg.classList.remove("hidden");
    } catch (err) {
      alert("Submission error: " + err.message);
    }
  });
}

// Simple Navbar Scroll Effect
window.addEventListener("scroll", function () {
  const nav = document.querySelector(".navbar");
  if (nav) {
    if (window.scrollY > 50) {
      nav.style.padding = "10px 10%";
      nav.style.background = "#fff";
    } else {
      nav.style.padding = "20px 10%";
    }
  }
});