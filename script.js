const welcome = document.getElementById("welcome");
const invite = document.getElementById("invite");
const music = document.getElementById("music");
const shareBtn = document.getElementById("shareBtn");

let flowersStarted = false;
let musicStopped = false;


/* Falling flowers */

function startFlowerAnimation() {

    if (flowersStarted) return;

    flowersStarted = true;

    const flowers = [
        "🌸",
        "🌷",
        "🌺",
        "🌹",
        "💮",
        "💕",
        "✨"
    ];

    setInterval(() => {

        const flower = document.createElement("span");

        flower.className = "flower-particle";

        flower.textContent =
            flowers[Math.floor(Math.random() * flowers.length)];

        flower.style.left =
            Math.random() * 100 + "vw";

        flower.style.fontSize =
            (20 + Math.random() * 20) + "px";

        flower.style.animationDuration =
            (6 + Math.random() * 4) + "s";

        document.body.appendChild(flower);

        setTimeout(() => {
            flower.remove();
        }, 11000);

    }, 400);

}


/* Background music */

function playWeddingMusic() {

    if (musicStopped || !music) return;

    music.play().catch(() => {

        // Browser autoplay may be blocked.
        // Music can start after visitor interaction.

    });

}


/* Open invitation */

function openInvitation() {

    if (!welcome || !invite) return;

    welcome.style.display = "none";

    invite.classList.remove("hidden");

    startFlowerAnimation();

    window.scrollTo(0, 0);

    const sections = invite.querySelectorAll(".reveal");

    sections.forEach((section, index) => {

        setTimeout(() => {

            section.classList.add("show");

        }, index * 350);

    });

    playWeddingMusic();

}


/* Automatically open after 3 seconds */

window.addEventListener("load", () => {

    setTimeout(openInvitation, 3000);

});


/* Retry music after visitor interaction */

document.addEventListener("click", () => {

    playWeddingMusic();

}, { once: true });


/* Stop music automatically on scrolling */

window.addEventListener("scroll", () => {

    if (!musicStopped && window.scrollY > 50) {

        music.pause();

        musicStopped = true;

    }

}, { passive: true });


/* WhatsApp sharing */

if (shareBtn) {

    shareBtn.addEventListener("click", () => {

        const message =
            "॥ श्री गणेशाय नमः ॥\n\n" +
            "रुपाली ♥ सूरज शुभविवाह निमंत्रण\n\n" +
            "साखरपुडा: ३१ डिसेंबर २०२६, दुपारी २:०० वा.\n" +
            "हळदी: ३१ डिसेंबर २०२६, सायंकाळी ६:०० वा.\n" +
            "शुभविवाह: १ जानेवारी २०२७, सायंकाळी ७:१५ वा.\n\n" +
            "स्थळ: साई लॉन्स, शेवगाव, अहिल्यानगर.\n\n" +
            window.location.href;

        const whatsappURL =
            "https://wa.me/?text=" +
            encodeURIComponent(message);

        window.open(
            whatsappURL,
            "_blank",
            "noopener,noreferrer"
        );

    });

}
