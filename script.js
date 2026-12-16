const openBtn = document.getElementById("openBtn");
const welcome = document.getElementById("welcome");
const invite = document.getElementById("invite");

const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");
const shareBtn = document.getElementById("shareBtn");

let musicPlaying = false;
let animationStarted = false;

// Create floating hearts and petals
function createFloatingItems() {
    const items = ["💗", "💕", "🌸", "✨", "💖", "🌷"];

    setInterval(() => {
        const item = document.createElement("span");

        item.className = "floating-item";
        item.innerHTML = items[
            Math.floor(Math.random() * items.length)
        ];

        item.style.left = Math.random() * 100 + "vw";
        item.style.fontSize = (16 + Math.random() * 20) + "px";
        item.style.animationDuration = (5 + Math.random() * 5) + "s";

        document.body.appendChild(item);

        setTimeout(() => item.remove(), 10000);

    }, 450);
}

// Reveal invitation sections
function revealSections() {
    const sections = document.querySelectorAll("#invite .reveal");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    }, {
        threshold: 0.15
    });

    sections.forEach(section => observer.observe(section));
}

// Open invitation
openBtn.addEventListener("click", async () => {

    welcome.style.display = "none";

    invite.classList.remove("hidden");
    invite.classList.add("opened");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

    createFloatingItems();

    if (!animationStarted) {
        revealSections();
        animationStarted = true;
    }

    // Start music after user click
    try {
        await music.play();
        musicPlaying = true;
        musicBtn.innerHTML = "♫ संगीत बंद करा";
    } catch (error) {
        musicBtn.innerHTML = "♫ संगीत सुरू करा";
    }
});

// Music toggle
musicBtn.addEventListener("click", async () => {

    if (musicPlaying) {
        music.pause();
        musicPlaying = false;
        musicBtn.innerHTML = "♫ संगीत सुरू करा";
    } else {
        try {
            await music.play();
            musicPlaying = true;
            musicBtn.innerHTML = "♫ संगीत बंद करा";
        } catch (error) {
            alert("संगीत सुरू झाले नाही. MP3 फाइल तपासा.");
        }
    }
});

// WhatsApp sharing
shareBtn.addEventListener("click", () => {

    const message =
        "💗 रुपाली ♥ सूरज 💗\n\n" +
        "आमच्या शुभविवाहाचे सस्नेह निमंत्रण!\n" +
        "दिनांक: १ जानेवारी २०२७\n" +
        "स्थळ: साई लॉन्स, शेवगाव\n\n" +
        window.location.href;

    const whatsappURL =
        "https://wa.me/?text=" + encodeURIComponent(message);

    window.open(whatsappURL, "_blank");
});
