const API = "https://strivesmpwebsite-production.up.railway.app/api/staff";

const token = localStorage.getItem("token");

if (!token) {

    window.location = "login.html";

}

const tbody = document.querySelector("#staffTable tbody");

const modal = document.getElementById("staffModal");

const form = document.getElementById("staffForm");

const title = document.getElementById("staffModalTitle");

//
// LOAD STAFF
//

async function loadStaff() {

    try {

        const response = await fetch(API, {

            headers: {

                Authorization: `Bearer ${token}`

            }

        });

        if (!response.ok) {

            throw new Error();

        }

        const staff = await response.json();

        tbody.innerHTML = "";

        staff.forEach(member => {

            tbody.innerHTML += `

            <tr>

                <td>${member.id}</td>

                <td>${member.username}</td>

                <td>${member.role}</td>

                <td>

                    ${member.created_at
                        ? new Date(member.created_at).toLocaleDateString()
                        : "-"}

                </td>

                <td>

                    <button onclick="editStaff(${member.id})">

                        ✏ Edit

                    </button>

                    <button onclick="deleteStaff(${member.id})">

                        ❌ Delete

                    </button>

                </td>

            </tr>

            `;

        });

    }

    catch(err){

        console.error(err);

        alert("Unable to load staff.");

    }

}

//
// SEARCH
//

document.getElementById("search").addEventListener(

    "keyup",

    function(){

        const value = this.value.toLowerCase();

        document.querySelectorAll("#staffTable tbody tr")

        .forEach(row=>{

            row.style.display =

                row.innerText.toLowerCase().includes(value)

                ? ""

                : "none";

        });

    }

);

//
// OPEN ADD MODAL
//

function showAddStaffForm(){

    title.innerText = "Add Staff";

    form.reset();

    document.getElementById("staffId").value = "";

    modal.style.display = "flex";

}

//
// CLOSE MODAL
//

function closeStaffModal(){

    modal.style.display = "none";

}

window.showAddStaffForm = showAddStaffForm;

window.closeStaffModal = closeStaffModal;
//
// ===========================
// EDIT STAFF
// ===========================
//

async function editStaff(id){

    try{

        const response = await fetch(

            API + "/" + id,

            {

                headers:{

                    Authorization:`Bearer ${token}`

                }

            }

        );

        if(!response.ok){

            throw new Error();

        }

        const member = await response.json();

        title.innerText = "Edit Staff";

        document.getElementById("staffId").value = member.id;

        document.getElementById("staffUsername").value = member.username || "";

        document.getElementById("staffPassword").value = "";

        document.getElementById("staffRole").value = member.role || "Helper";

        modal.style.display = "flex";

    }

    catch(err){

        console.error(err);

        alert("Unable to load staff member.");

    }

}

window.editStaff = editStaff;

//
// ===========================
// SAVE STAFF
// ===========================
//

form.addEventListener(

    "submit",

    async function(e){

        e.preventDefault();

        const id = document.getElementById("staffId").value;

        const body = {

            username:

                document.getElementById("staffUsername").value,

            role:

                document.getElementById("staffRole").value,

            avatar: "",

            description: "",

            discord: "",

            display_order: 0

        };

        if(!id){

            body.password =

                document.getElementById("staffPassword").value;

        }

        try{

            const response = await fetch(

                id ? API + "/" + id : API,

                {

                    method: id ? "PUT" : "POST",

                    headers:{

                        "Content-Type":"application/json",

                        Authorization:`Bearer ${token}`

                    },

                    body: JSON.stringify(body)

                }

            );

            if(!response.ok){

                throw new Error();

            }

            closeStaffModal();

            loadStaff();

        }

        catch(err){

            console.error(err);

            alert("Unable to save staff.");

        }

    }

);
//
// ===========================
// DELETE STAFF
// ===========================
//

async function deleteStaff(id){

    if(!confirm("Delete this staff member?")){

        return;

    }

    try{

        const response = await fetch(

            API + "/" + id,

            {

                method: "DELETE",

                headers:{

                    Authorization:`Bearer ${token}`

                }

            }

        );

        if(!response.ok){

            throw new Error();

        }

        loadStaff();

    }

    catch(err){

        console.error(err);

        alert("Unable to delete staff.");

    }

}

window.deleteStaff = deleteStaff;

//
// ===========================
// CLOSE MODAL WHEN CLICKING
// OUTSIDE OF IT
// ===========================
//

window.onclick = function(event){

    if(event.target === modal){

        closeStaffModal();

    }

};

//
// ===========================
// ESC KEY CLOSES MODAL
// ===========================
//

document.addEventListener("keydown", function(event){

    if(event.key === "Escape"){

        closeStaffModal();

    }

});

//
// ===========================
// INITIAL LOAD
// ===========================
//

loadStaff();