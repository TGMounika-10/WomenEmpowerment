// Modal
function openModal(service) {
  document.getElementById("appointmentModal").style.display = "flex";
}

function closeModal() {
  document.getElementById("appointmentModal").style.display = "none";
}

// Email Integration
document.getElementById("appointmentForm").addEventListener("submit", function(e){
  e.preventDefault();

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let message = document.getElementById("message").value;

  window.location.href = 
    `mailto:sherise@gmail.com?subject=Appointment Booking&body=
    Name: ${name}%0A
    Email: ${email}%0A
    Concern: ${message}`;
});

// Testimonial Slider
let index = 0;
const testimonials = document.querySelectorAll(".testimonial");

setInterval(() => {
  testimonials[index].classList.remove("active");
  index = (index + 1) % testimonials.length;
  testimonials[index].classList.add("active");
}, 3000);