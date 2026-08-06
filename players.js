const container = document.getElementById("playersContainer");

async function loadPlayers() {

    try {

        const response = await fetch(
            "https://strivesmpwebsite-production.up.railway.app/api/players/public"
        );

        const players = await response.json();

        container.innerHTML = "";

        if (players.length === 0) {

            container.innerHTML = "<p>No players found.</p>";
            return;

        }

        players.forEach(player => {

            container.innerHTML += `
                <div class="player-card">

                    <img src="https://mc-heads.net/avatar/${player.username}">

                    <h3>${player.username}</h3>

                    <p>Playtime: ${player.playtime} Hours</p>

                    <p>Kills: ${player.kills}</p>

                    <span>${player.rank}</span>

                </div>
            `;

        });

    } catch (err) {

        console.error(err);

        container.innerHTML = "<p>Unable to load players.</p>";

    }

}

loadPlayers();