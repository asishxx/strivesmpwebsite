const API = "https://strivesmpwebsite-production.up.railway.app/api/announcements";

const token = localStorage.getItem("token");

let announcements = [];

let editingId = null;

if (!token) {

    window.location = "login.html";

}

async function loadAnnouncements() {

    try {

        const response = await fetch(API, {

            headers: {

                Authorization: `Bearer ${token}`

            }

        });

        if (!response.ok) {

            throw new Error("Unable to load announcements.");

        }

        announcements = await response.json();

        renderTable();

        updateStats();

    }

    catch(err){

        console.error(err);

        alert("Unable to load announcements.");

    }

}

function updateStats(){

    document.getElementById("totalAnnouncements").innerText =
        announcements.length;

    document.getElementById("publishedAnnouncements").innerText =
        announcements.filter(a => a.status === "Published").length;

    document.getElementById("draftAnnouncements").innerText =
        announcements.filter(a => a.status === "Draft").length;

}

function renderTable(){

    const tbody = document.querySelector(
        "#announcementsTable tbody"
    );

    tbody.innerHTML = "";

    announcements.forEach(a=>{

        tbody.innerHTML += `

<tr>

<td>${a.id}</td>

<td>

<img
src="${a.image || "../assets/images/defaultnews.png"}"
style="
width:80px;
height:45px;
object-fit:cover;
border-radius:8px;
">

</td>

<td>

${a.title}

</td>

<td>

${a.category}

</td>

<td>

${a.status}

</td>

<td>

${a.pinned ? "📌" : ""}

</td>

<td>

${a.featured ? "⭐" : ""}

</td>

<td>

${a.display_order}

</td>

<td>

${new Date(a.created_at).toLocaleDateString()}

</td>

<td>

<button onclick="editAnnouncement(${a.id})">

✏ Edit

</button>

<button onclick="deleteAnnouncement(${a.id})">

🗑 Delete

</button>

</td>

</tr>

`;

    });

}

loadAnnouncements();
//
// ==============================
// SEARCH
// ==============================
//

document.getElementById("search").addEventListener("keyup", function () {

    const value = this.value.toLowerCase();

    document.querySelectorAll("#announcementsTable tbody tr").forEach(row => {

        row.style.display = row.innerText.toLowerCase().includes(value)
            ? ""
            : "none";

    });

});

//
// ==============================
// MODAL
// ==============================
//

function showAddForm() {

    editingId = null;

    document.getElementById("modalTitle").innerText =
        "Add Announcement";

    document.getElementById("announcementId").value = "";

    document.getElementById("title").value = "";

    document.getElementById("shortDescription").value = "";

    document.getElementById("content").value = "";

    document.getElementById("image").value = "";

    document.getElementById("category").value = "News";

    document.getElementById("status").value = "Published";

    document.getElementById("displayOrder").value = 0;

    document.getElementById("pinned").checked = false;

    document.getElementById("featured").checked = false;

    document.getElementById("imagePreview").style.display = "none";

    document.getElementById("announcementModal").style.display = "flex";

}

function closeModal() {

    document.getElementById("announcementModal").style.display = "none";

}
//
// ==============================
// EDIT ANNOUNCEMENT
// ==============================
//

function editAnnouncement(id) {

    const announcement = announcements.find(a => a.id === id);

    if (!announcement) return;

    editingId = id;

    document.getElementById("modalTitle").innerText =
        "Edit Announcement";

    document.getElementById("announcementId").value =
        announcement.id;

    document.getElementById("title").value =
        announcement.title || "";

    document.getElementById("shortDescription").value =
        announcement.short_description || "";

    document.getElementById("content").value =
        announcement.content || "";

    document.getElementById("image").value =
        announcement.image || "";

    document.getElementById("category").value =
        announcement.category || "News";

    document.getElementById("status").value =
        announcement.status || "Published";

    document.getElementById("displayOrder").value =
        announcement.display_order || 0;

    document.getElementById("pinned").checked =
        announcement.pinned;

    document.getElementById("featured").checked =
        announcement.featured;

    const preview = document.getElementById("imagePreview");

    if (announcement.image) {

        preview.src = announcement.image;

        preview.style.display = "block";

    }

    else {

        preview.src = "";

        preview.style.display = "none";

    }

    document.getElementById("announcementModal").style.display =
        "flex";

}

//
// ==============================
// LIVE IMAGE PREVIEW
// ==============================
//

document.getElementById("image").addEventListener("input", function () {

    const preview = document.getElementById("imagePreview");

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
// ==============================
// SAVE ANNOUNCEMENT
// ==============================
//

async function saveAnnouncement() {

    const data = {

        title: document.getElementById("title").value.trim(),

        short_description: document.getElementById("shortDescription").value.trim(),

        content: document.getElementById("content").value.trim(),

        image: document.getElementById("image").value.trim(),

        category: document.getElementById("category").value,

        status: document.getElementById("status").value,

        display_order: Number(
            document.getElementById("displayOrder").value
        ),

        pinned: document.getElementById("pinned").checked,

        featured: document.getElementById("featured").checked

    };

    if (!data.title || !data.content) {

        alert("Title and Content are required.");

        return;

    }

    try {

        let response;

        if (editingId) {

            response = await fetch(API + "/" + editingId, {

                method: "PUT",

                headers: {

                    "Content-Type": "application/json",

                    Authorization: `Bearer ${token}`

                },

                body: JSON.stringify(data)

            });

        }

        else {

            response = await fetch(API, {

                method: "POST",

                headers: {

                    "Content-Type": "application/json",

                    Authorization: `Bearer ${token}`

                },

                body: JSON.stringify(data)

            });

        }

        if (!response.ok) {

            throw new Error();

        }

        closeModal();

        loadAnnouncements();

    }

    catch(err){

        console.error(err);

        alert("Unable to save announcement.");

    }

}
//
// ==============================
// DELETE ANNOUNCEMENT
// ==============================
//

async function deleteAnnouncement(id) {

    if (!confirm("Are you sure you want to delete this announcement?")) {

        return;

    }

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

        loadAnnouncements();

    }

    catch(err){

        console.error(err);

        alert("Unable to delete announcement.");

    }

}

//
// ==============================
// CLOSE MODAL WHEN CLICKING OUTSIDE
// ==============================
//

window.onclick = function(event){

    const modal = document.getElementById("announcementModal");

    if(event.target === modal){

        closeModal();

    }

};

//
// ==============================
// ESC KEY CLOSES MODAL
// ==============================
//

document.addEventListener("keydown", function(event){

    if(event.key === "Escape"){

        closeModal();

    }

});