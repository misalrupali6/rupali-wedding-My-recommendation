const welcome = document.getElementById("welcome");
const invite = document.getElementById("invite");
const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");
const shareBtn = document.getElementById("shareBtn");

// Floating flowers
function createFlowers() {
    const flowers = ["🌸", "🌺", "🌷", "💮", "🌹", "💕"];

    setInterval(() => {
        const flower = document.createElement("div");

        flower.className = "floating-item";
        flower.textContent =
            flowers[Math.floor(Math.random() * flowers.length)];

        flower.style.left = Math.random() * 100 + "vw";
        flower.style.fontSize = (20 + Math.random() * 20) + "px";
        flower.style.animationDuration = (6 + Math.random() * 5) + "s";

        document.body.appendChild(flower);

        setTimeout(() => flower.remove(), 11000);
    }, 350);
}

// Open invitation automatically
function openInvitation() {
    welcome.style.display = "none";

    invite.classList.remove("hidden");
    invite.classList.add("opened");

    document.querySelectorAll("#invite .reveal").forEach(section => {
        section.classList.add("show");
    });

    window.scrollTo(0, 0);

    createFlowers();

    // Browser may block automatic music playback
    music.play().then(() => {
        musicBtn.textContent = "♫ संगीत बंद करा";
    }).catch(() => {
        musicBtn.textContent = "♫ संगीत सुरू करा";
    });
}

// Automatically open after 3 seconds
window.addEventListener("load", () => {
    setTimeout(openInvitation, 3000);
});

// Music button
musicBtn.addEventListener("click", async () => {
    if (music.paused) {
        try {
            await music.play();
            musicBtn.textContent = "♫ संगीत बंद करा";
        } catch {
            alert("संगीत सुरू झाले नाही. MP3 फाइल तपासा.");
        }
    } else {
        music.pause();
        musicBtn.textContent = "♫ संगीत सुरू करा";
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
