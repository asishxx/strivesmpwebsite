const API = "https://strivesmpwebsite-production.up.railway.app/api/messages";

const token = localStorage.getItem("token");

if (!token) {

    window.location = "login.html";

}

let currentMessage = null;

async function loadMessages() {

    try {

        const response = await fetch(API, {

            headers: {

                Authorization: `Bearer ${token}`

            }

        });

        if (!response.ok) {

            throw new Error("Unable to load messages.");

        }

        const messages = await response.json();

        const tbody = document.querySelector("#messagesTable tbody");

        tbody.innerHTML = "";

        messages.forEach(message => {

            tbody.innerHTML += `

            <tr>

                <td>${message.id}</td>

                <td>${message.name}</td>

                <td>${message.email}</td>

                <td>${message.subject}</td>

                <td>${message.status}</td>

                <td>${message.is_important ? "⭐" : "-"}</td>

                <td>

                    ${new Date(message.created_at).toLocaleDateString()}

                </td>

                <td>

                    <button onclick="viewMessage(${message.id})">

                        👁 View

                    </button>

                    <button onclick="deleteMessage(${message.id})">

                        🗑 Delete

                    </button>

                </td>

            </tr>

            `;

        });

    }

    catch(err){

        console.error(err);

        alert("Unable to load messages.");

    }

}

loadMessages();
// ==========================
// SEARCH
// ==========================

document.getElementById("search").addEventListener("keyup", function () {

    const value = this.value.toLowerCase();

    document.querySelectorAll("#messagesTable tbody tr").forEach(row => {

        row.style.display = row.innerText.toLowerCase().includes(value)
            ? ""
            : "none";

    });

});

// ==========================
// VIEW MESSAGE
// ==========================

async function viewMessage(id) {

    try {

        const response = await fetch(API, {

            headers: {

                Authorization: `Bearer ${token}`

            }

        });

        const messages = await response.json();

        currentMessage = messages.find(m => m.id == id);

        if (!currentMessage) return;

        document.getElementById("modalName").innerText =
            currentMessage.name;

        document.getElementById("modalEmail").innerText =
            currentMessage.email;

        document.getElementById("modalMinecraft").innerText =
            currentMessage.minecraft_username || "-";

        document.getElementById("modalSubject").innerText =
            currentMessage.subject;

        document.getElementById("modalStatus").innerText =
            currentMessage.status;

        document.getElementById("modalImportant").innerText =
            currentMessage.is_important ? "Yes" : "No";

        document.getElementById("modalMessage").innerText =
            currentMessage.message;

        document.getElementById("messageModal").style.display = "flex";

    }

    catch (err) {

        console.error(err);

    }

}

// ==========================
// CLOSE MODAL
// ==========================

function closeModal() {

    document.getElementById("messageModal").style.display = "none";

}
// ==========================
// MARK AS READ
// ==========================

async function markAsRead() {

    if (!currentMessage) return;

    try {

        const response = await fetch(API + "/" + currentMessage.id, {

            method: "PUT",

            headers: {

                "Content-Type": "application/json",

                Authorization: `Bearer ${token}`

            },

            body: JSON.stringify({

                status: "Read",

                is_important: currentMessage.is_important

            })

        });

        if (!response.ok) {

            throw new Error();

        }

        closeModal();

        loadMessages();

    }

    catch (err) {

        console.error(err);

        alert("Unable to update message.");

    }

}

// ==========================
// TOGGLE IMPORTANT
// ==========================

async function toggleImportant() {

    if (!currentMessage) return;

    try {

        const response = await fetch(API + "/" + currentMessage.id, {

            method: "PUT",

            headers: {

                "Content-Type": "application/json",

                Authorization: `Bearer ${token}`

            },

            body: JSON.stringify({

                status: currentMessage.status,

                is_important: !currentMessage.is_important

            })

        });

        if (!response.ok) {

            throw new Error();

        }

        closeModal();

        loadMessages();

    }

    catch (err) {

        console.error(err);

        alert("Unable to update message.");

    }

}

// ==========================
// DELETE MESSAGE
// ==========================

async function deleteMessage(id) {

    if (!confirm("Delete this message?")) return;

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

        loadMessages();

    }

    catch (err) {

        console.error(err);

        alert("Unable to delete message.");

    }

}

// ==========================
// CLOSE MODAL ON OUTSIDE CLICK
// ==========================

window.onclick = function (event) {

    const modal = document.getElementById("messageModal");

    if (event.target === modal) {

        closeModal();

    }

};