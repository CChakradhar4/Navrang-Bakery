
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        alert("Thank you for contacting Navrang Bakery! We will get back to you soon.");

        contactForm.reset();
    });
}
