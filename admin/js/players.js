const API = "https://strivesmpwebsite-production.up.railway.app/api/players";

const token = localStorage.getItem("token");

if (!token) {

    window.location = "login.html";

}

const modal = document.getElementById("playerModal");

const form = document.getElementById("playerForm");

const modalTitle = document.getElementById("modalTitle");

loadPlayers();

//
// ===========================
// LOAD PLAYERS
// ===========================
//

async function loadPlayers() {

    try {

        const response = await fetch(API, {

            headers: {

                Authorization: `Bearer ${token}`

            }

        });

        const players = await response.json();

        const tbody = document.querySelector("#playersTable tbody");

        tbody.innerHTML = "";

        players.forEach(player => {

            tbody.innerHTML += `

            <tr>

                <td>${player.id}</td>

                <td>

                    <img
                        src="${player.avatar || 'assets/images/defaultavatar.png'}"
                        width="45"
                        height="45"
                        style="border-radius:50%;object-fit:cover;">

                </td>

                <td>${player.username}</td>

                <td>${player.rank}</td>

                <td>${player.kills}</td>

                <td>${player.deaths}</td>

                <td>${player.playtime}</td>

                <td>${player.display_order ?? 0}</td>

                <td>

                    <button onclick="editPlayer(${player.id})">

                        ✏ Edit

                    </button>

                    <button onclick="deletePlayer(${player.id})">

                        ❌ Delete

                    </button>

                </td>

            </tr>

            `;

        });

    }

    catch (err) {

        console.error(err);

        alert("Unable to load players.");

    }

}

//
// ===========================
// SEARCH
// ===========================
//

document.getElementById("search").addEventListener("keyup", function () {

    const value = this.value.toLowerCase();

    document.querySelectorAll("#playersTable tbody tr").forEach(row => {

        row.style.display = row.innerText.toLowerCase().includes(value)

            ? ""

            : "none";

    });

});

//
// ===========================
// OPEN ADD MODAL
// ===========================
//

function showAddForm() {

    modalTitle.innerText = "Add Player";

    form.reset();

    document.getElementById("playerId").value = "";

    modal.style.display = "flex";

}

//
// ===========================
// CLOSE MODAL
// ===========================
//

function closeModal() {

    modal.style.display = "none";

}

//
// ===========================
// EDIT PLAYER
// ===========================
//

async function editPlayer(id) {

    try {

        const response = await fetch(API + "/" + id, {

            headers: {

                Authorization: `Bearer ${token}`

            }

        });

        const player = await response.json();

        modalTitle.innerText = "Edit Player";

        document.getElementById("playerId").value = player.id;

        document.getElementById("username").value = player.username || "";

        document.getElementById("kills").value = player.kills || 0;

        document.getElementById("deaths").value = player.deaths || 0;

        document.getElementById("playtime").value = player.playtime || 0;

        document.getElementById("rank").value = player.rank || "";

        document.getElementById("avatar").value =player.avatar || "";

        document.getElementById("description").value =player.description || "";

        document.getElementById("namemc").value =player.namemc || "";

        document.getElementById("display_order").value = player.display_order || 0;

        modal.style.display = "flex";

    }

    catch (err) {

        console.error(err);

        alert("Unable to load player.");

    }

}

//
// ===========================
// SAVE PLAYER
// ===========================
//

form.addEventListener("submit", async function (e) {

    e.preventDefault();

    const id = document.getElementById("playerId").value;

    const body = {

        username: document.getElementById("username").value,

        kills: Number(document.getElementById("kills").value),

        deaths: Number(document.getElementById("deaths").value),

        playtime: Number(document.getElementById("playtime").value),

        rank: document.getElementById("rank").value,

        avatar: document.getElementById("avatar").value,

        description: document.getElementById("description").value,

        namemc_profile: document.getElementById("namemc").value,

        display_order: Number(document.getElementById("display_order").value)

    };

    try {

        const response = await fetch(

            id ? API + "/" + id : API,

            {

                method: id ? "PUT" : "POST",

                headers: {

                    "Content-Type": "application/json",

                    Authorization: `Bearer ${token}`

                },

                body: JSON.stringify(body)

            }

        );

        if (!response.ok) {

            throw new Error();

        }

        closeModal();

        loadPlayers();

    }

    catch (err) {

        console.error(err);

        alert("Unable to save player.");

    }

});

//
// ===========================
// DELETE PLAYER
// ===========================
//

async function deletePlayer(id) {

    if (!confirm("Delete this player?")) return;

    try {

        const response = await fetch(API + "/" + id, {

            method: "DELETE",

            headers: {

                Authorization: `Bearer ${token}`

            }

        });

        if (!response.ok) {

            throw new Error();

        }

        loadPlayers();

    }

    catch (err) {

        console.error(err);

        alert("Delete failed.");

    }

}

//
// ===========================
// CLOSE WHEN CLICKING OUTSIDE
// ===========================
//

window.onclick = function (event) {

    if (event.target === modal) {

        closeModal();

    }

};