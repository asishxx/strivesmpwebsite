const API = "https://strivesmpwebsite-production.up.railway.app/api/dashboard";

const token = localStorage.getItem("token");

// ==========================================
// CHECK LOGIN
// ==========================================

if (!token) {

    alert("Please login first.");

    window.location.href = "login.html";

}

// ==========================================
// LOAD DASHBOARD
// ==========================================

async function loadDashboard() {

    try {

        const response = await fetch(API, {

            headers: {

                Authorization: `Bearer ${token}`

            }

        });

        // Unauthorized
        if (response.status === 401 || response.status === 403) {

            localStorage.removeItem("token");

            alert("Session expired. Please login again.");

            window.location.href = "login.html";

            return;

        }

        if (!response.ok) {

            throw new Error("Unable to load dashboard.");

        }

        const data = await response.json();

        document.getElementById("totalPlayers").textContent =
            data.totalPlayers ?? 0;

        document.getElementById("totalKills").textContent =
            data.totalKills ?? 0;

        document.getElementById("totalDeaths").textContent =
            data.totalDeaths ?? 0;

        document.getElementById("totalPlaytime").textContent =
            data.totalPlaytime ?? 0;

        document.getElementById("totalStaff").textContent =
            data.totalStaff ?? 0;

        document.getElementById("totalAnnouncements").textContent =
            data.totalAnnouncements ?? 0;

        document.getElementById("totalProducts").textContent =
            data.totalProducts ?? 0;

        document.getElementById("totalVoteSites").textContent =
            data.totalVoteSites ?? 0;

        document.getElementById("totalMessages").textContent =
            data.totalMessages ?? 0;

    }

    catch (err) {

        console.error(err);

        alert("Failed to load dashboard.");

    }

}

// ==========================================
// LOGOUT
// ==========================================

function logout() {

    if (!confirm("Logout from admin panel?")) return;

    localStorage.removeItem("token");

    window.location.href = "login.html";

}

// ==========================================
// PAGE LOAD
// ==========================================

document.addEventListener("DOMContentLoaded", loadDashboard);