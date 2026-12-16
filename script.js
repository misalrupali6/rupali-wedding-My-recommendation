function startFlowerAnimation() {
    const flowers = ["🌸", "🌷", "🌺", "💮", "🌹", "💕", "✨"];

    setInterval(() => {
        const flower = document.createElement("span");

        flower.className = "flower-particle";
        flower.textContent =
            flowers[Math.floor(Math.random() * flowers.length)];

        flower.style.left = Math.random() * 100 + "vw";
        flower.style.fontSize = (20 + Math.random() * 25) + "px";
        flower.style.animationDuration = (7 + Math.random() * 5) + "s";

        document.body.appendChild(flower);

        setTimeout(() => {
            flower.remove();
        }, 13000);

    }, 300);
}
