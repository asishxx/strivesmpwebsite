/*=========================================================
                STRIVE SMP WEBSITE
                SCRIPT.JS (PART 1)
=========================================================*/

/*=========================================================
                    CONFIGURATION
=========================================================*/

const SERVER_IP = "keep-ii.gl.joinmc.link";

/*=========================================================
                    PAGE LOADER
=========================================================*/

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    if (!loader) return;

    loader.style.opacity = "0";
    loader.style.visibility = "hidden";

    setTimeout(() => {

        loader.style.display = "none";

    }, 600);

});

/*=========================================================
                    COPY SERVER IP
=========================================================*/

function copyIP() {

    const ip = document.getElementById("server-ip").textContent;

    navigator.clipboard.writeText(ip);

    const button = document.getElementById("copyIPButton");

    button.innerHTML = `
        <i class="fa-solid fa-check"></i>
        <span>Copied!</span>
    `;

    setTimeout(() => {

        button.innerHTML = `
            <i class="fa-solid fa-copy"></i>
            <span>Copy IP</span>
        `;

    }, 2000);

}

/*=========================================================
                    COPY BUTTONS
=========================================================*/

document.addEventListener("DOMContentLoaded", () => {

    const copyBtn = document.getElementById("copyBtn");

    if (copyBtn) {

        copyBtn.addEventListener("click", copyIP);

    }

    const copyBtn2 = document.getElementById("copyIPButton");

    if (copyBtn2) {

        copyBtn2.addEventListener("click", copyIP);

    }

    const footerBtn = document.getElementById("footer-copy-ip");

    if (footerBtn) {

        footerBtn.addEventListener("click", copyIP);

    }

});

/*=========================================================
                    NAVBAR EFFECT
=========================================================*/

document.addEventListener("DOMContentLoaded", () => {

    const navbar = document.querySelector("nav");

    if (!navbar) return;

    window.addEventListener("scroll", () => {

        if (window.scrollY > 70) {

            navbar.classList.add("nav-scroll");

        }

        else {

            navbar.classList.remove("nav-scroll");

        }

    });

});

/*=========================================================
                    SMOOTH SCROLL
=========================================================*/

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", e => {

        const target = document.querySelector(link.getAttribute("href"));

        if (!target) return;

        e.preventDefault();

        target.scrollIntoView({

            behavior: "smooth"

        });

    });

});

/*=========================================================
                    FAQ
=========================================================*/

document.addEventListener("DOMContentLoaded", () => {

    document.querySelectorAll(".faq-item").forEach(item => {

        const button = item.querySelector(".faq-question");

        if (!button) return;

        button.addEventListener("click", () => {

            item.classList.toggle("active");

        });

    });

});

/*=========================================================
                    MOBILE MENU
=========================================================*/

document.addEventListener("DOMContentLoaded", () => {

    const menu = document.querySelector(".menu-toggle");

    const nav = document.querySelector(".nav-links");

    if (!menu || !nav) return;

    menu.onclick = () => {

        menu.classList.toggle("active");

        nav.classList.toggle("active");

    };

});

/*=========================================================
                    BACK TO TOP
=========================================================*/

document.addEventListener("DOMContentLoaded", () => {

    const button = document.getElementById("backToTop");

    if (!button) return;

    window.addEventListener("scroll", () => {

        if (window.scrollY > 400) {

            button.classList.add("show-top");

        }

        else {

            button.classList.remove("show-top");

        }

    });

    button.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

});

console.log("✅ Strive SMP Script Loaded");
/*=========================================================
                    CURSOR GLOW
=========================================================*/

document.addEventListener("DOMContentLoaded", () => {

    const glow = document.getElementById("cursor-glow");

    if (!glow) return;

    window.addEventListener("mousemove", (e) => {

        glow.style.left = e.clientX + "px";
        glow.style.top = e.clientY + "px";

    });

});

/*=========================================================
                    HERO IMAGE TILT
=========================================================*/

document.addEventListener("DOMContentLoaded", () => {

    const hero = document.querySelector(".hero-image");

    if (!hero) return;

    hero.addEventListener("mousemove", (e) => {

        const rect = hero.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const rotateY = ((x / rect.width) - 0.5) * 15;
        const rotateX = ((y / rect.height) - 0.5) * -15;

        hero.style.transform =
            `perspective(1200px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)`;

    });

    hero.addEventListener("mouseleave", () => {

        hero.style.transform =
            "perspective(1200px) rotateX(0deg) rotateY(0deg)";

    });

});

/*=========================================================
                    SCROLL REVEAL
=========================================================*/

document.addEventListener("DOMContentLoaded", () => {

    const items = document.querySelectorAll(

        ".feature-card, .gallery-item, .news-card, .faq-item, .status-card"

    );

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    }, {

        threshold: 0.15

    });

    items.forEach(item => {

        item.classList.add("show");

        observer.observe(item);

    });

});

/*=========================================================
                    RIPPLE EFFECT
=========================================================*/

document.addEventListener("DOMContentLoaded", () => {

    document.querySelectorAll("button").forEach(button => {

        button.addEventListener("click", function (e) {

            const ripple = document.createElement("span");

            ripple.className = "ripple";

            const rect = this.getBoundingClientRect();

            ripple.style.left =
                (e.clientX - rect.left) + "px";

            ripple.style.top =
                (e.clientY - rect.top) + "px";

            this.appendChild(ripple);

            setTimeout(() => {

                ripple.remove();

            }, 600);

        });

    });

});

/*=========================================================
                LIVE SERVER STATUS
=========================================================*/

async function updateServerStatus() {

    try {

        const response = await fetch(

            `https://api.mcsrvstat.us/3/${SERVER_IP}`

        );

        const data = await response.json();

        const state =
            document.getElementById("serverState");

        const players =
            document.getElementById("onlinePlayers");

        const version =
            document.getElementById("serverVersion");

        const ping =
            document.getElementById("serverPing");

        const heroPlayers =
            document.getElementById("heroPlayers");

        if (!data.online) {

            if (state) state.textContent = "OFFLINE";

            if (players) players.textContent = "0";

            if (heroPlayers) heroPlayers.textContent = "0/0";

            if (version) version.textContent = "Unknown";

            if (ping) ping.textContent = "--";

            return;

        }

        if (state)
            state.textContent = "ONLINE";

        if (players)
            players.textContent = data.players?.online ?? 0;

        if (heroPlayers)
            heroPlayers.textContent =
                `${data.players?.online ?? 0}/${data.players?.max ?? 0}`;

        if (version)
            version.textContent = data.version ?? "Unknown";

        if (ping)
            ping.textContent =
                (data.debug?.ping ?? "--") + " ms";

    }

    catch (err) {

        console.error(err);

    }

}

document.addEventListener("DOMContentLoaded", () => {

    updateServerStatus();

    setInterval(updateServerStatus, 60000);

});

/*=========================================================
                    PAGE INITIALIZATION
=========================================================*/

document.addEventListener("DOMContentLoaded", () => {

    console.log("==================================");

    console.log("🚀 Strive SMP Website Loaded");

    console.log("==================================");

});
/*=========================================================
                    LOAD WEBSITE SETTINGS
=========================================================*/

async function loadWebsiteSettings() {

    try {

        const response = await fetch(
            "https://strivesmpwebsite-production.up.railway.app/api/settings"
        );

        if (!response.ok) {

            throw new Error("Failed to load settings");

        }

        const data = await response.json();

        console.log("Website Settings:", data);

        // Server Name
        const serverName = document.getElementById("server-name");

        if (serverName) {

            serverName.textContent = data.server_name;

        }

        // Server IP
        const serverIP = document.getElementById("server-ip");

        if (serverIP) {

            serverIP.textContent = data.server_ip;

        }

        // Discord Link
        const discordLink = document.getElementById("discord-link");

        if (discordLink) {

            discordLink.href = data.discord_link;

        }
        // Logo
        const logo = document.getElementById("site-logo");

        if (logo && data.logo) {

        logo.src = data.logo;

        }

        // Footer Logo
        const footerLogo = document.getElementById("footer-logo");

        if (footerLogo && data.logo) {

        footerLogo.src = data.logo;

        }

    }

    catch (err) {

        console.error("Settings Error:", err);

    }

}

document.addEventListener(
    "DOMContentLoaded",
    loadWebsiteSettings
);