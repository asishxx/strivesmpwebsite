console.log("Server status loaded");

const serverIP = "keep-ii.gl.joinmc.link";

async function getServerStatus() {

    console.log("Checking server...");

    try {

        const response = await fetch(
        `https://api.mcstatus.io/v2/status/java/${serverIP}`
        );

        console.log("Response:", response);

        const data = await response.json();

        console.log("Data:", data);

        const card = document.querySelector(".status-card");

        if (card) {
            card.classList.remove("hidden");
        }

        if (data.online) {

            const statusDot = document.querySelector(".status-dot");

            statusDot.classList.remove("offline");
            document.getElementById("serverState").textContent = "Online";

            document.getElementById("serverVersion").innerHTML =
                data.version?.name_clean || data.version?.name || "Unknown";

            document.getElementById("onlinePlayers").innerHTML =
                `${data.players.online}/${data.players.max}`;

            document.getElementById("serverPing").innerHTML =
                data.latency ?? "--";

            document.getElementById("serverIP").value = serverIP;

        } else {

            const statusDot = document.querySelector(".status-dot");

            statusDot.classList.add("offline");
            document.getElementById("serverState").textContent = "Offline";

            document.getElementById("serverVersion").innerHTML = "--";

            document.getElementById("onlinePlayers").innerHTML = "0/0";

            document.getElementById("serverPing").innerHTML = "--";

            document.getElementById("serverIP").value = serverIP;

        }

    } catch (error) {

        console.error(error);

        const card = document.querySelector(".status-card");

        if (card) {
            card.classList.remove("hidden");
        }

        document.getElementById("serverState").innerHTML = "⚠ Error";

        document.getElementById("serverVersion").innerHTML = "--";

        document.getElementById("onlinePlayers").innerHTML = "--";

        document.getElementById("serverPing").innerHTML = "--";

        document.getElementById("serverIP").value = serverIP;

    }

}

getServerStatus();
setInterval(getServerStatus, 30000);