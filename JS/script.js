
// CONTACT FORM - WHATSAPP

// CONTACT FORM
const contactForm = document.getElementById("contactForm");

if (contactForm) {

    function getContactDetails() {
        if (!contactForm.reportValidity()) {
            return null;
        }

        return {
            name: document.getElementById("name").value.trim(),
            email: document.getElementById("email").value.trim(),
            message: document.getElementById("message").value.trim()
        };
    }

    // WHATSAPP OPTION
    document.getElementById("sendWhatsApp").addEventListener("click", function() {

        const data = getContactDetails();
        if (!data) return;

        const message =
            "Hello Gisubizo Honorine!\n" +
            "Name: " + data.name + "\n" +
            "Email: " + data.email + "\n" +
            "Message: " + data.message;

        window.open(
            "https://wa.me/250798974031?text=" +
            encodeURIComponent(message),
            "_blank"
        );
    });

    // EMAIL OPTION
    document.getElementById("sendEmail").addEventListener("click", function() {

        const data = getContactDetails();
        if (!data) return;

        const subject = "New Portfolio Message";

        const body =
            "Name: " + data.name + "\n" +
            "Email: " + data.email + "\n\n" +
            "Message:\n" + data.message;

        
const gmailURL =
    "https://mail.google.com/mail/?view=cm&fs=1" +
    "&to=gisubizohonorine421@gmail.com" +
    "&su=" + encodeURIComponent(subject) +
    "&body=" + encodeURIComponent(body);

window.open(gmailURL, "_blank");

    });
}