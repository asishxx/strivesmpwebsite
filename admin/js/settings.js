const API_URL = "https://strivesmpwebsite-production.up.railway.app/api/settings";

const token = localStorage.getItem("token");

//
// ==========================================
// LOAD SETTINGS
// ==========================================
//

async function loadSettings() {

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {

            throw new Error("Unable to load settings.");

        }

        const settings = await response.json();

        document.getElementById("server_name").value =
            settings.server_name || "";

        document.getElementById("server_ip").value =
            settings.server_ip || "";

        document.getElementById("discord_link").value =
            settings.discord_link || "";

        document.getElementById("youtube_link").value =
            settings.youtube_link || "";

        document.getElementById("logo").value =
            settings.logo || "";

        if (settings.logo) {

            document.getElementById("logoPreview").src =
                settings.logo;

            document.getElementById("logoPreview").style.display =
                "block";

        }

    }

    catch (err) {

        console.error(err);

        alert("Unable to load settings.");

    }

}

//
// ==========================================
// SAVE SETTINGS
// ==========================================
//

async function saveSettings() {

    const settings = {

        server_name:
            document.getElementById("server_name").value,

        server_ip:
            document.getElementById("server_ip").value,

        discord_link:
            document.getElementById("discord_link").value,

        youtube_link:
            document.getElementById("youtube_link").value,

        logo:
            document.getElementById("logo").value

    };
    try {

        const response = await fetch(API_URL, {

            method: "PUT",

            headers: {

                "Content-Type": "application/json",

                Authorization: `Bearer ${token}`

            },

            body: JSON.stringify(settings)

        });

        const data = await response.json();

        if (!response.ok) {

            throw new Error(data.message);

        }

        alert("Settings updated successfully.");

        loadSettings();

    }

    catch (err) {

        console.error(err);

        alert(err.message);

    }

}

//
// ==========================================
// LIVE LOGO PREVIEW
// ==========================================
//

document.getElementById("logo").addEventListener("input", function () {

    const preview = document.getElementById("logoPreview");

    if (this.value.trim() !== "") {

        preview.src = this.value;

        preview.style.display = "block";

    }

    else {

        preview.src = "";

        preview.style.display = "none";

    }

});

//
// ==========================================
// LOAD SETTINGS ON PAGE LOAD
// ==========================================
//

loadSettings();