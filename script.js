
const gift = document.getElementById("gift");
const giftArea = document.getElementById("giftArea");
const letter = document.getElementById("letter");

let opened = false;

// OPEN GIFT

giftArea.addEventListener("click", () => {

    if (opened) return;

    opened = true;

    gift.classList.add("opened");

    gift.querySelector(".gift-lid").style.transform =
        "translateY(-100px) rotate(-25deg)";

    gift.querySelector(".bow").style.transform =
        "translateY(-100px)";

    createHearts();

    setTimeout(() => {

        letter.style.display = "block";

        letter.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    }, 1400);

});

// FLOATING HEARTS

function createHearts() {

    for (let i = 0; i < 35; i++) {

        setTimeout(() => {

            const heart = document.createElement("div");

            heart.innerHTML = ["❤️", "💗", "💕", "✨"][
                Math.floor(Math.random() * 4)
            ];

            heart.style.position = "fixed";
            heart.style.left = Math.random() * 100 + "vw";
            heart.style.bottom = "-30px";
            heart.style.fontSize = 15 + Math.random() * 20 + "px";
            heart.style.zIndex = "10";
            heart.style.pointerEvents = "none";
            heart.style.transition =
                "transform 5s linear, opacity 5s";

            document.body.appendChild(heart);

            requestAnimationFrame(() => {

                heart.style.transform =
                    `translateY(-${window.innerHeight + 100}px) rotate(360deg)`;

                heart.style.opacity = "0";

            });

            setTimeout(() => heart.remove(), 5000);

        }, i * 100);

    }
}

// SNOWFALL

const canvas = document.getElementById("snow");
const ctx = canvas.getContext("2d");

let flakes = [];

function resize() {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

}

resize();

window.addEventListener("resize", resize);

for (let i = 0; i < 120; i++) {

    flakes.push({

        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: Math.random() * 3 + 1,
        speed: Math.random() * 1.5 + .5

    });

}

function snow() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "white";

    flakes.forEach(f => {

        ctx.beginPath();

        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);

        ctx.fill();

        f.y += f.speed;
        f.x += Math.sin(f.y / 30) * .4;

        if (f.y > canvas.height) {

            f.y = -5;
            f.x = Math.random() * canvas.width;

        }

    });

    requestAnimationFrame(snow);

}

snow();
