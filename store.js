/*=========================================================
                    LOAD STORE ITEMS
=========================================================*/

const STORE_API = "https://strivesmpwebsite-production.up.railway.app/api/store/public";

async function loadStore() {

    try {

        const response = await fetch(STORE_API);

        if (!response.ok) {

            throw new Error("Unable to load store.");

        }

        const items = await response.json();

        const rankContainer =
            document.getElementById("rankContainer");

        const productContainer =
            document.getElementById("products");

        if (!rankContainer || !productContainer) return;

        rankContainer.innerHTML = "";

        productContainer.innerHTML = "";

        items.forEach(item => {

            const image =
                item.image && item.image.trim() !== ""
                    ? item.image
                    : "assets/images/defaultstore.jpg";

            const button = `
                <a
                    href="${item.buy_link}"
                    target="_blank"
                    class="buy-btn">
                        Buy Now
                </a>
            `;
            if (item.category === "Rank") {

                rankContainer.innerHTML += `

                    <div class="rank-card">

                        <img
                            src="${image}"
                            alt="${item.name}"
                            class="store-image">

                        <h3>

                            ${item.name}

                        </h3>

                        <h1>

                            $${Number(item.price).toFixed(2)}

                        </h1>

                        <p>

                            ${item.description}

                        </p>

                        ${button}

                    </div>

                `;

            }

            else {

                productContainer.innerHTML += `

                    <div class="store-card">

                        <img
                            src="${image}"
                            alt="${item.name}"
                            class="store-image">

                        <h3>

                            ${item.name}

                        </h3>

                        <h2>

                            $${Number(item.price).toFixed(2)}

                        </h2>

                        <p>

                            ${item.description}

                        </p>

                        ${button}

                    </div>

                `;

            }

        });
    }

    catch (err) {

        console.error(err);

        const rankContainer =
            document.getElementById("rankContainer");

        const productContainer =
            document.getElementById("products");

        if (rankContainer) {

            rankContainer.innerHTML = `

                <div class="rank-card">

                    <h3>

                        Failed to load ranks.

                    </h3>

                </div>

            `;

        }

        if (productContainer) {

            productContainer.innerHTML = `

                <div class="store-card">

                    <h3>

                        Failed to load store items.

                    </h3>

                </div>

            `;

        }

    }

}

/*=========================================================
                    PAGE LOAD
=========================================================*/

document.addEventListener(

    "DOMContentLoaded",

    loadStore

);