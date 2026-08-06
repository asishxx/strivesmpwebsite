const API = "https://strivesmpwebsite-production.up.railway.app/api/messages";

const form = document.getElementById("contactForm");

const status = document.getElementById("contactStatus");

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const data = {

        name: document.getElementById("name").value,

        email: document.getElementById("email").value,

        minecraft_username: document.getElementById("minecraft_username").value,

        subject: document.getElementById("subject").value,

        message: document.getElementById("message").value

    };

    try {

        const response = await fetch(API, {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(data)

        });

        if (!response.ok) {

            throw new Error();

        }

        status.style.color = "#00ff88";
        status.innerHTML = "✅ Message sent successfully!";

        form.reset();

    }

    catch (err) {

        console.error(err);

        status.style.color = "#ff5555";
        status.innerHTML = "❌ Failed to send message.";

    }

});