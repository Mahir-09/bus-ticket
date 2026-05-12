// Toggle mobile nav
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("main-nav");
if (hamburger) {
  hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("open");
  });
}

// Update footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Seat selection demo
// Add this to your book.html script or main.js
document.querySelectorAll('.seat:not(.booked)').forEach(seat => {
    seat.addEventListener('click', () => {
        // Remove 'selected' from any other seat
        document.querySelectorAll('.seat').forEach(s => s.classList.remove('selected'));
        // Add 'selected' to the clicked seat
        seat.classList.add('selected');
    });
});

// Toggle Login/Register
const loginCard = document.getElementById("login-card");
const registerCard = document.getElementById("register-card");
const showRegister = document.getElementById("show-register");
const showLogin = document.getElementById("show-login");

if (showRegister && showLogin) {
  showRegister.addEventListener("click", (e) => {
    e.preventDefault();
    loginCard.classList.remove("active");
    registerCard.classList.add("active");
  });

  showLogin.addEventListener("click", (e) => {
    e.preventDefault();
    registerCard.classList.remove("active");
    loginCard.classList.add("active");
  });
}
const cors = require('cors');
app.use(cors()); // This allows your HTML on port 5500 to talk to your Server on port 3000
