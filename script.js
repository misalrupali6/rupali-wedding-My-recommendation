const welcome = document.getElementById("welcome");
const invite = document.getElementById("invite");
const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");
const shareBtn = document.getElementById("shareBtn");

let flowersStarted = false;

// Flower animation
function startFlowerAnimation() {
    if (flowersStarted) return;
    flowersStarted = true;

    const flowers = ["🌸", "🌷", "🌺", "🌹", "💮", "💕"];

    setInterval(() => {
        const flower = document.createElement("span");

        flower.className = "flower-particle";
        flower.innerText =
            flowers[Math.floor(Math.random() * flowers.length)];

        flower.style.left = Math.random() * 100 + "vw";
        flower.style.fontSize = (20 + Math.random() * 20) + "px";
        flower.style.animationDuration = (6 + Math.random() * 4) + "s";

        document.body.appendChild(flower);

        setTimeout(() => flower.remove(), 11000);

    }, 400);
}

// Reveal invitation
function openInvitation() {
    welcome.style.display = "none";
    invite.classList.remove("hidden");
    invite.classList.add("opened");

    startFlowerAnimation();

    document.querySelectorAll("#invite .reveal")
        .forEach((section, index) => {
            setTimeout(() => {
                section.classList.add("show");
            }, index * 500);
        });

    window.scrollTo(0, 0);

    music.play().then(() => {
        musicBtn.innerText = "♫ संगीत बंद करा";
    }).catch(() => {
        musicBtn.innerText = "♫ संगीत सुरू करा";
    });
}

// Automatically open after 3 seconds
window.addEventListener("load", () => {
    setTimeout(openInvitation, 3000);
});

// Music control
musicBtn.addEventListener("click", async () => {
    if (music.paused) {
        try {
            await music.play();
            musicBtn.innerText = "♫ संगीत बंद करा";
        } catch {
            alert("MP3 फाइल तपासा.");
        }
    } else {
        music.pause();
        musicBtn.innerText = "♫ संगीत सुरू करा";
    }
});

// WhatsApp share
shareBtn.addEventListener("click", () => {
    const message =
        "रुपाली ♥ सूरज शुभविवाह निमंत्रण 💗\n" +
        window.location.href;

    window.open(
        "https://wa.me/?text=" + encodeURIComponent(message),
        "_blank"
    );
});
