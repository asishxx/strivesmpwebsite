const API_URL = "https://strivesmpwebsite-production.up.railway.app/api/vote";

const token = localStorage.getItem("token");

let sites = [];

let filteredSites = [];

//
// ==========================================
// LOAD VOTE SITES
// ==========================================
//

async function loadSites() {

    try {

        const response = await fetch(API_URL, {

            headers: {

                Authorization: `Bearer ${token}`

            }

        });

        if (!response.ok) {

            throw new Error("Unable to load vote sites.");

        }

        sites = await response.json();

        filteredSites = [...sites];

        renderSites();

        updateStats();

    }

    catch (err) {

        console.error(err);

        alert("Unable to load vote sites.");

    }

}

//
// ==========================================
// RENDER TABLE
// ==========================================
//

function renderSites() {

    const tbody = document.querySelector("#voteTable tbody");

    tbody.innerHTML = "";

    filteredSites.forEach(site => {

        tbody.innerHTML += `

        <tr>

            <td>${site.id}</td>

            <td>

                <img
                    src="${site.logo || "../assets/images/defaultnews.png"}"
                    style="
                        width:60px;
                        height:60px;
                        object-fit:contain;
                        border-radius:10px;
                        background:#20273a;
                        padding:5px;
                    ">

            </td>

            <td>

                ${site.name}

            </td>

            <td>

                ${site.reward || "-"}

            </td>

            <td>

                ${site.featured ? "⭐ Yes" : "-"}

            </td>

            <td>

                ${site.visible ? "👁 Visible" : "🚫 Hidden"}

            </td>

            <td>

                <button onclick="editSite(${site.id})">

                    Edit

                </button>

                <button
                    style="background:#ff4d4d;margin-left:8px;"
                    onclick="deleteSite(${site.id})">

                    Delete

                </button>

            </td>

        </tr>

        `;

    });

}

//
// ==========================================
// DASHBOARD STATS
// ==========================================
//

function updateStats() {

    document.getElementById("totalSites").innerText =
        sites.length;

    document.getElementById("featuredSites").innerText =
        sites.filter(site => site.featured).length;

    document.getElementById("visibleSites").innerText =
        sites.filter(site => site.visible).length;

}
//
// ==========================================
// SEARCH VOTE SITES
// ==========================================
//

document.getElementById("search").addEventListener("input", function () {

    const value = this.value.toLowerCase();

    filteredSites = sites.filter(site =>

        site.name.toLowerCase().includes(value) ||

        (site.reward || "").toLowerCase().includes(value)

    );

    renderSites();

});

//
// ==========================================
// OPEN ADD MODAL
// ==========================================
//

function openAddModal() {

    document.getElementById("modalTitle").innerText =
        "Add Vote Site";

    document.getElementById("siteId").value = "";

    document.getElementById("name").value = "";

    document.getElementById("description").value = "";

    document.getElementById("logo").value = "";

    document.getElementById("vote_link").value = "";

    document.getElementById("reward").value = "";

    document.getElementById("display_order").value = 0;

    document.getElementById("featured").checked = false;

    document.getElementById("visible").checked = true;

    document.getElementById("logoPreview").style.display = "none";

    document.getElementById("logoPreview").src = "";

    document.getElementById("voteModal").style.display = "flex";

}

//
// ==========================================
// CLOSE MODAL
// ==========================================
//

function closeModal() {

    document.getElementById("voteModal").style.display = "none";

}

//
// ==========================================
// EDIT VOTE SITE
// ==========================================
//

function editSite(id) {

    const site = sites.find(s => s.id === id);

    if (!site) return;

    document.getElementById("modalTitle").innerText =
        "Edit Vote Site";

    document.getElementById("siteId").value =
        site.id;

    document.getElementById("name").value =
        site.name;

    document.getElementById("description").value =
        site.description || "";

    document.getElementById("logo").value =
        site.logo || "";

    document.getElementById("vote_link").value =
        site.vote_link || "";

    document.getElementById("reward").value =
        site.reward || "";

    document.getElementById("display_order").value =
        site.display_order || 0;

    document.getElementById("featured").checked =
        site.featured;

    document.getElementById("visible").checked =
        site.visible;

    if (site.logo) {

        document.getElementById("logoPreview").src =
            site.logo;

        document.getElementById("logoPreview").style.display =
            "block";

    } else {

        document.getElementById("logoPreview").style.display =
            "none";

        document.getElementById("logoPreview").src = "";

    }

    document.getElementById("voteModal").style.display =
        "flex";

}
//
// ==========================================
// SAVE VOTE SITE
// ==========================================
//

async function saveSite() {

    const id = document.getElementById("siteId").value;

    const site = {

        name: document.getElementById("name").value,

        description: document.getElementById("description").value,

        logo: document.getElementById("logo").value,

        vote_link: document.getElementById("vote_link").value,

        reward: document.getElementById("reward").value,

        featured: document.getElementById("featured").checked,

        visible: document.getElementById("visible").checked,

        display_order:
            parseInt(document.getElementById("display_order").value) || 0

    };

    if (!site.name || !site.vote_link) {

        alert("Please fill all required fields.");

        return;

    }

    try {

        const url = id
            ? `${API_URL}/${id}`
            : API_URL;

        const method = id
            ? "PUT"
            : "POST";

        const response = await fetch(url, {

            method,

            headers: {

                "Content-Type": "application/json",

                Authorization: `Bearer ${token}`

            },

            body: JSON.stringify(site)

        });

        const data = await response.json();

        if (!response.ok) {

            throw new Error(data.message);

        }

        closeModal();

        loadSites();

        alert(

            id

                ? "Vote site updated successfully."

                : "Vote site added successfully."

        );

    }

    catch (err) {

        console.error(err);

        alert(err.message);

    }

}
//
// ==========================================
// DELETE VOTE SITE
// ==========================================
//

async function deleteSite(id) {

    if (!confirm("Are you sure you want to delete this vote site?")) {

        return;

    }

    try {

        const response = await fetch(`${API_URL}/${id}`, {

            method: "DELETE",

            headers: {

                Authorization: `Bearer ${token}`

            }

        });

        const data = await response.json();

        if (!response.ok) {

            throw new Error(data.message);

        }

        loadSites();

    }

    catch (err) {

        console.error(err);

        alert(err.message);

    }

}

//
// ==========================================
// LOGO PREVIEW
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
// CLOSE MODAL WHEN CLICKING OUTSIDE
// ==========================================
//

window.onclick = function (event) {

    const modal = document.getElementById("voteModal");

    if (event.target === modal) {

        closeModal();

    }

};

//
// ==========================================
// ESC KEY CLOSES MODAL
// ==========================================
//

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        closeModal();

    }

});

//
// ==========================================
// INITIAL LOAD
// ==========================================
//

loadSites();