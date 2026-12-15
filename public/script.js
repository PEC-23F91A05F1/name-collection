const form = document.getElementById("nameForm");
const message = document.getElementById("message");

form.addEventListener("submit", async function(event) {

    event.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();

    if (fullName.length < 2) {
        message.textContent = "Please enter your full name.";
        return;
    }

    try {
        const response = await fetch("/api/people", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ fullName })
        });

        const result = await response.json();

        message.textContent = result.message;

        if (response.ok) {
            form.reset();
        }

    } catch (error) {
        message.textContent = "Unable to connect to the server.";
    }

});