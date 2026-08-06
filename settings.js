const API_URL = "https://strivesmpwebsite-production.up.railway.app/api/settings";

async function loadSettings() {

    try {

        const response = await fetch(API_URL);

        if (!response.ok) throw new Error();

        const settings = await response.json();

        document.title = settings.server_name;

        document.getElementById("server-name").textContent =
            settings.server_name;

        document.getElementById("server-ip").textContent =
            settings.server_ip;

        document.getElementById("discord-link").href =
            settings.discord_link;

        if (settings.logo) {

            document.getElementById("site-logo").src =
                settings.logo;

        }

    } catch (err) {

        console.error(err);

    }

}

loadSettings();