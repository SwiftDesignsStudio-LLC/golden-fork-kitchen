/* Smooth scrolling */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href"))
            .scrollIntoView({ behavior: "smooth" });
    });
});

/* Reservation Form */
const reservationForm = document.getElementById("reservation-form");

if (reservationForm) {

    reservationForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = reservationForm.querySelector('input[type="text"]').value;
        const button = reservationForm.querySelector("button");

        button.innerText = "Booking...";
        button.disabled = true;

        setTimeout(() => {
            reservationForm.innerHTML = `
            <div style="
            background:#fff;
            border:2px solid #22c55e;
            padding:30px;
            border-radius:12px;">
            <h2>Reservation Requested!</h2>
            <p>Thank you ${name} 🍽</p>
            <p>We will confirm your reservation shortly.</p>
            <p>📞 For immediate help call (619) 555-0177</p>
            </div>
            `;
        }, 1400);

    });
}