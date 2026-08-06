async function login() {

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    const error = document.getElementById("error");
    error.textContent = "";

    try {

        const response = await fetch("http://localhost:3000/api/staff/login", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                username,
                password
            })

        });

        const data = await response.json();

        console.log("Status:", response.status);
        console.log("Response:", data);

        if (response.ok && data.success) {

            localStorage.setItem("token", data.token);

            window.location.href = "dashboard.html";

        } else {

            error.textContent = data.message || "Invalid Login";

        }

    } catch (err) {

        console.error(err);

        error.textContent = "Cannot connect to server.";

    }

}