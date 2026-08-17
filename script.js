const button = document.getElementById("changeColorBtn");

button.addEventListener("click", function () {
    document.body.style.backgroundColor = "#dbeafe";
});


// Task 5 - API Integration

const postsContainer = document.getElementById("posts-container");

fetch("https://jsonplaceholder.typicode.com/posts?_limit=5")
    .then(response => response.json())
    .then(posts => {

        postsContainer.innerHTML = "";

        posts.forEach(post => {

            const postCard = document.createElement("div");

            postCard.classList.add("post-card");

            postCard.innerHTML = `
                <h3>${post.title}</h3>
                <p>${post.body}</p>
            `;

            postsContainer.appendChild(postCard);
        });

    })
    .catch(error => {

        postsContainer.innerHTML =
            "<p>Failed to load posts.</p>";

        console.error("Error:", error);
    });

    // Task 6 - Form Validation

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const messageError = document.getElementById("messageError");
    const successMessage = document.getElementById("successMessage");

    // Clear previous messages
    nameError.textContent = "";
    emailError.textContent = "";
    messageError.textContent = "";
    successMessage.textContent = "";

    let isValid = true;

    // Name validation
    if (name === "") {
        nameError.textContent = "Please enter your name.";
        isValid = false;
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
        emailError.textContent = "Please enter your email.";
        isValid = false;
    } else if (!emailPattern.test(email)) {
        emailError.textContent = "Please enter a valid email.";
        isValid = false;
    }

    // Message validation
    if (message === "") {
        messageError.textContent = "Please enter your message.";
        isValid = false;
    } else if (message.length < 10) {
        messageError.textContent =
            "Message must contain at least 10 characters.";
        isValid = false;
    }

    // Successful submission
    if (isValid) {

        successMessage.textContent =
            "Thank you! Your message has been submitted successfully.";

        contactForm.reset();
    }
});