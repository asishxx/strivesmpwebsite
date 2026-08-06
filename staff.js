async function loadStaff() {

    try {

        const response = await fetch(
            "https://strivesmpwebsite-production.up.railway.app/api/staff/public"
        );

        if (!response.ok) {

            throw new Error("Unable to load staff.");

        }

        const staff = await response.json();

        const container = document.getElementById("staffContainer");

        if (!container) return;

        container.innerHTML = "";

        staff.forEach(member => {

            const image = getStaffAvatar(member.role);

            container.innerHTML += `

                <div class="staff-card ${member.role.toLowerCase()}">

                    <img
                        src="${image}"
                        alt="${member.username}">

                    <h3>

                        ${member.username}

                    </h3>

                    <span>

                        ${member.role}

                    </span>

                    <p>

                        ${member.description || "Strive SMP Staff Member"}

                    </p>

                </div>

            `;

        });

    }

    catch (err) {

        console.error(err);

        const container =
            document.getElementById("staffContainer");

        if (container) {

            container.innerHTML = `

                <div class="staff-card">

                    <h3>

                        Unable to load staff.

                    </h3>

                </div>

            `;

        }

    }

}

function getStaffAvatar(role) {

    switch (role.toLowerCase()) {

        case "owner":
            return "assets/images/staff/owner.jpg";

        case "admin":
            return "assets/images/staff/admin.jpg";

        case "developer":
            return "assets/images/staff/developer.png";

        case "manager":
            return "assets/images/staff/manager.png";

        case "moderator":
            return "assets/images/staff/moderator.png";

        case "helper":
            return "assets/images/staff/helper.png";

        default:
            return "assets/images/staff/defaultstaff.png";

    }

}

document.addEventListener(

    "DOMContentLoaded",

    loadStaff

);