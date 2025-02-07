document.addEventListener("DOMContentLoaded", () => {
    const dropdownBtn = document.getElementById("hamburger");
    const dropdownContent = document.getElementById("dropdown");
    const dropdownLinks = document.querySelectorAll(".dd-navlinks a");

    dropdownBtn.addEventListener("click", () => {
        dropdownContent.classList.toggle("open");
        document.body.classList.toggle("no-scroll");
    });

    dropdownLinks.forEach((link) => {
        link.addEventListener("click", () => {
            dropdownContent.classList.remove("open");
            document.body.classList.remove("no-scroll");
        });
    });

    // Add resize event listener
    window.addEventListener("resize", () => {
        if (window.innerWidth > 767) {
            dropdownContent.classList.remove("open");
            document.body.classList.remove("no-scroll");
        }
    });

    // Initial check in case the page is loaded in a large screen
    if (window.innerWidth > 767) {
        dropdownContent.classList.remove("open");
        document.body.classList.remove("no-scroll");
    }
});



document.addEventListener("DOMContentLoaded", function () {
    const emailInput = document.getElementById("emailInput");
    const subscribeButton = document.getElementById("submit");
    const responseMessage = document.getElementById("responseMessage");

    subscribeButton.addEventListener("click", function () {
        const email = emailInput.value.trim();

        if (email === "") {
            showResponseMessage("Please enter your email address.");
            return;
        }

        // Email validation regex
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            showResponseMessage("Please enter a valid email address.");
            return;
        }

        // Simulate subscription process (replace this with actual subscription logic)
        setTimeout(function () {
            showResponseMessage("Thank you for subscribing!");
            emailInput.value = ""; // Clear the input field
        }, 1000);
    });

    function showResponseMessage(message) {
        responseMessage.textContent = message;
        setTimeout(function () {
            responseMessage.textContent = "";
        }, 3000);
    }


    const contactFormSubmit = document.getElementById('submit1');
    const responseMessage2 = document.getElementById('responseMessage2');

    contactFormSubmit.addEventListener('click', function() {
        event.preventDefault(); // Prevent the default form submission

        // Retrieve form values
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const message = document.getElementById('message').value.trim();
        const acceptTerms = document.getElementById('accept-terms').checked;

        // Validate form inputs
        if (name === '' || email === '' || phone === '' || message === '' || !acceptTerms) {
            showResponseMessage2('Please fill out all fields and accept the terms.');
            return;
        }

        // Simulate form submission process (replace this with actual form submission logic)
        setTimeout(function() {
            showResponseMessage2('Thank you for contacting us!');
            contactForm.reset(); // Reset the form fields
        }, 1000);
    });

    function showResponseMessage2(message2) {
        responseMessage2.textContent = message2;
        setTimeout(function() {
            responseMessage2.textContent = '';
        }, 3000);
    }
});
