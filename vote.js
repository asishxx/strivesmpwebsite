const API = "https://strivesmpwebsite-production.up.railway.app/api/vote/public";

async function loadVoteSites() {

    try {

        const response = await fetch(API);

        const sites = await response.json();

        const container = document.getElementById("voteContainer");

        container.innerHTML = "";

        sites.forEach(site => {

            container.innerHTML += `

            <div class="vote-card">

                <img
                    src="${site.logo || "assets/images/defaultvote.png"}"
                    alt="${site.name}"
                    class="vote-logo"
                >

                <h3>${site.name}</h3>

                <p>${site.description}</p>

                <div class="reward">

                    🎁 ${site.reward}

                </div>

                <a
                    href="${site.vote_link}"
                    target="_blank"
                    class="vote-btn"
                >

                    Vote Now

                </a>

            </div>

            `;

        });

    }

    catch (err) {

        console.error(err);

    }

}

loadVoteSites();