/*=========================================================
                    LOAD ANNOUNCEMENTS
=========================================================*/

async function loadNews() {

    try {

        const response = await fetch(
            "https://strivesmpwebsite-production.up.railway.app/api/announcements/public"
        );

        if (!response.ok) {

            throw new Error("Unable to load announcements.");

        }

        const announcements = await response.json();

        const container = document.getElementById("newsContainer");

        if (!container) return;

        container.innerHTML = "";

        if (announcements.length === 0) {

            container.innerHTML = `
                <p class="no-news">
                    No announcements available.
                </p>
            `;

            return;

        }

        announcements.forEach(news => {

            const date = new Date(news.created_at);

            const formattedDate = date.toLocaleDateString(
                "en-IN",
                {
                    day: "numeric",
                    month: "short",
                    year: "numeric"
                }
            );

            container.innerHTML += `
                <div class="news-card">

                    <div class="news-date">
                        ${formattedDate}
                    </div>

                    <h3>
                        ${news.title}
                    </h3>

                    <p>
                        ${news.content}
                    </p>

                </div>
            `;

        });

    }

    catch (err) {

        console.error(err);

    }

}

document.addEventListener(
    "DOMContentLoaded",
    loadNews
);