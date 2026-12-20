
document.addEventListener("DOMContentLoaded", function () {

    const contactForm = document.getElementById("contactForm");

    if (!contactForm) return;

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        const formData = new FormData(contactForm);

        const fullName = formData.get("fullName").trim();
        const email = formData.get("email").trim();
        const service = formData.get("service");
        const platform = formData.get("platform") || "Not specified";
        const website = formData.get("website") || "Not provided";
        const message = formData.get("message").trim();

        const subject = encodeURIComponent(
            "New Project Enquiry - " + service
        );

        const body = encodeURIComponent(
`PROJECT ENQUIRY

Name: ${fullName}
Email: ${email}

Service Required: ${service}
Ecommerce Platform: ${platform}
Existing Website: ${website}

PROJECT DETAILS:
${message}`
        );

        const mailtoLink =
            `mailto:hello@qevantacommerce.com?subject=${subject}&body=${body}`;

        window.location.href = mailtoLink;

    });

});
