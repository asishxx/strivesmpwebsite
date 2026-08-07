async function login() {

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    const error = document.getElementById("error");
    error.textContent = "";

    try {

        const response = await fetch("https://strivesmpwebsite-production.up.railway.app/api/staff/login", {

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
    localStorage.setItem("staff", JSON.stringify(data.staff));

    // Save logged in user
    localStorage.setItem("staff", JSON.stringify(data.staff));

    window.location.href = "dashboard.html";

} else {

            error.textContent = data.message || "Invalid Login";

        }

    } catch (err) {

        console.error(err);

        error.textContent = "Cannot connect to server.";

    }

}