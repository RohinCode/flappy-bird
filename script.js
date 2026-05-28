var cvs = document.getElementById("mycanvas");
var ctx = cvs.getContext("2d");
var overlay = document.getElementById("overlay");
var myname = document.getElementById("myname");
function darkMode() {
    let isNight = document.body.classList.toggle("night-mode");

    if (isNight) {
        document.body.style.backgroundColor = "#000";
        overlay.style.backgroundColor = "rgba(0, 0, 30, 0.4)";
        cvs.style.transition = "background 2s ease";
        cvs.style.background = "linear-gradient(to bottom, #001, #112)";
        myname.style.color = "white";
    } else {
        document.body.style.backgroundColor = "#fff";
        overlay.style.backgroundColor = "rgba(255,255,255,0)";
        cvs.style.background = "linear-gradient(to bottom, #42c0f1, #87CEEB)";
        myname.style.color = "black";
    }
}

var digree = Math.PI / 480;
var frames = 0;

var sprite = new Image();
sprite.src = "images/sprite.jpg";

var myBird = new Image();
sprite.src = "images/clumsy.png";

var bgi = new Image();
bgi.src = "images/background.png";
var pip = new Image();
pip.src = "images/BackgroundEraser_۲۰۲۶۰۳۰۶_۱۶۵۹۰۴۷۰۰.png";
var get = new Image();
get.src = "images/BackgroundEraser_۲۰۲۶۰۳۰۶_۱۷۱۸۳۰۴۰۹.png";
var birds = new Image();
get.birds = "images/BackgroundEraser_۲۰۲۶۰۳۰۶_۱۷۲۳۴۷۶۸۹.png";

var died = new Audio("musics/PUNCH.mp3");
var fall = new Audio("musics/Falling Sound Effects 1.mp3");
var scoree = new Audio("musics/successbell-6776.mp3");
var flapp = new Audio("musics/flap.mp3");

var state = {
    current: 0,
    getReady: 0,
    game: 1,
    over: 2,
};

function clickHandeler() {
    switch (state.current) {
        case state.getReady:
            state.current = state.game;
            break;
        case state.game:
            flapp.play();
            bird.flap();
            break;
        default:
            bird.speed = 0;
            bird.rotation = 0;
            pipes.position = [];
            score.value = 0;
            state.current = state.getReady;
            break;
    }
}

document.getElementById("mycanvas").addEventListener("click", clickHandeler);
document.addEventListener("keydown", function (e) {
    if (e.which == 32) {
        clickHandeler();
    }
});

var pipes = {
    top: {
        sX: 1538,
        sY: 900,
    },
    bottom: {
        sX: 1267,
        sY: 0,
    },
    w: 280,
    wd: 85,
    h: 1273,
    hd: 350,
    dx: 2,
    gap: 110,
    position: [],
    maxYpos: -150,
    draw: function () {
        for (let i = 0; i < this.position.length; i++) {
            let p = this.position[i];
            let topYPos = p.y;

            let bottomYPos = p.y + this.hd + this.gap;

            ctx.drawImage(
                pip,
                this.top.sX,
                this.top.sY,
                this.w,
                this.h,
                p.x,
                topYPos,
                this.wd,
                this.hd,
            );
            ctx.drawImage(
                pip,
                this.bottom.sX,
                this.bottom.sY,
                this.w,
                this.h,
                p.x,
                bottomYPos,
                this.wd,
                this.hd,
            );
        }
    },
    update: function () {
        if (state.current != state.game) return;
        if (frames % 100 == 0) {
            this.position.push({
                x: cvs.width,
                y: this.maxYpos * (Math.random() + 1),
            });
        }

        for (let i = 0; i < this.position.length; i++) {
            let p = this.position[i];
            p.x -= this.dx;

            let bottomPipesPos = p.y + this.hd + this.gap;
            if (
                bird.x + bird.radius > p.x &&
                bird.x - bird.radius < p.x + this.wd &&
                bird.y + bird.radius > p.y &&
                bird.y - bird.radius < p.y + this.hd
            ) {
                died.play();
                state.current = state.over;
            }
            if (
                bird.x + bird.radius > p.x &&
                bird.x - bird.radius < p.x + this.wd &&
                bird.y + bird.radius > bottomPipesPos &&
                bird.y - bird.radius < bottomPipesPos + this.hd
            ) {
                died.play();
                state.current = state.over;
            }

            if (p.x + this.wd < 0) {
                this.position.shift();
                scoree.play();
                score.value += 1;
                score.best = Math.max(score.value, score.best);
                localStorage.setItem("best", score.best);
            }
        }

        if (score.value == 50) {
            this.gap = 100;
        }
        if (score.value == 90) {
            this.gap = 80;
        }
        if (score.value == 140) {
            this.gap = 120;
        }
        if (state.current == state.over) {
            this.gap = 120;
        }
    },
};

var bg = {
    sX: 0,
    sY: 200,
    w: 1400,
    wd: 800,
    h: 1000,
    hd: 500,
    x: 0,
    y: 0,
    draw: function () {
        ctx.drawImage(
            bgi,
            this.sX,
            this.sY,
            this.w,
            this.h,
            this.x,
            this.y,
            this.wd,
            this.hd,
        );
    },
};

var fg = {
    sX: 105,
    sY: 80,
    w: 900,
    h: 200,
    wd: 350,
    hd: 100,
    x: 0,
    dx: 2,
    y: cvs.height - 100,
    draw: function () {
        ctx.drawImage(
            pip,
            this.sX,
            this.sY,
            this.w,
            this.h,
            this.x,
            this.y,
            this.wd,
            this.hd,
        );
        ctx.drawImage(
            pip,
            this.sX,
            this.sY,
            this.w,
            this.h,
            this.x + this.wd,
            this.y,
            this.wd,
            this.hd,
        );
    },
    update: function () {
        if (state.current == state.game) {
            this.x = (this.x - this.dx) % (this.wd / 2);
        }
    },
};

var getReady = {
    sX: 38,
    sY: 0,
    w: 799,
    wd: 200,
    h: 1500,
    hd: 400,
    x: cvs.width / 2 - 200 / 2,
    y: 80,
    draw: function () {
        if (state.current == state.getReady)
            ctx.drawImage(
                get,
                this.sX,
                this.sY,
                this.w,
                this.h,
                this.x,
                this.y,
                this.wd,
                this.hd,
            );
    },
};

var gameOver = {
    sX: 800,
    sY: 200,
    w: 1100,
    wd: 220,
    h: 680,
    hd: 190,
    x: cvs.width / 2 - 220 / 2,
    y: 80,
    draw: function () {
        if (state.current == state.over)
            ctx.drawImage(
                get,
                this.sX,
                this.sY,
                this.w,
                this.h,
                this.x,
                this.y,
                this.wd,
                this.hd,
            );
    },
};

var bird = {
    animatation: [
        { sX: 3, sY: 0 },
        { sX: 88, sY: 0 },
        { sX: 173, sY: 0 },
        { sX: 88, sY: 0 },
    ],
    w: 79,
    wd: 55,
    h: 60,
    hd: 45,
    x: 50,
    y: 150,
    speed: 0,
    gravity: 0.25,
    jump: 4.6,
    radius: 12,

    animatationIndex: 0,
    rotation: 0,
    draw: function () {
        let bird = this.animatation[this.animatationIndex];
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.drawImage(
            sprite,
            bird.sX,
            bird.sY,
            this.w,
            this.h,
            -this.w / 2,
            -this.h / 2,
            this.wd,
            this.hd,
        );
        ctx.restore();
    },
    update: function () {
        let period = state.current == state.getReady ? 15 : 5;
        this.animatationIndex += frames % period == 0 ? 15 : 0;
        this.animatationIndex = this.animatationIndex % this.animatation.length;
        if (state.current == state.getReady) {
            this.y = 150;
        } else {
            this.speed += this.gravity;
            this.y += this.speed;
            if (this.speed < this.jump) {
                this.rotation = -25 * digree;
            } else {
                this.rotation = 70 * digree;
            }
        }
        if (this.y + this.hd / 2 >= cvs.height - fg.hd) {
            this.y = cvs.height - fg.hd - this.hd / 2;
            this.animatationIndex = 1;
            if (state.current == state.game) {
                fall.play();
                state.current = state.over;
            }
        }
        if (
            this.y - this.h / 2 < 0 ||
            this.x + this.w / 2 > cvs.width ||
            this.x - this.w / 2 < 0
        ) {
            if (state.current == state.game) {
                state.current = state.over;
            }
        }
    },
    flap: function () {
        this.speed = -this.jump;
    },
};

var score = {
    best: parseInt(localStorage.getItem("best")) || 0,
    value: 0,
    draw: function () {
        ctx.fillStyle = "#FFF";
        ctx.strokeStyle = "#000";
        if (state.current == state.game) {
            ((ctx.lineWidth = 2), (ctx.font = "35px  IMPACT"));

            ctx.fillText(this.value, cvs.width / 2, 50);
            ctx.strokeText(this.value, cvs.width / 2, 50);
        } else if (state.current == state.over) {
            ((ctx.lineWidth = 2), (ctx.font = "35px  IMPACT"));

            ctx.fillText(this.value, 200, 155);
            ctx.strokeText(this.value, 200, 155);

            ctx.fillText(this.best, 87, 155);
            ctx.strokeText(this.best, 87, 155);
        }
    },
};

function update() {
    bird.update();
    fg.update();
    // بررسی کن که آیا زمان تغییر آسمون رسیده است
    if (frames % 3000 === 0) {
        // اگر اولین ۱۰۰ فریم است، شب کن
        if (frames === 3000) {
            darkMode(); // فرض می‌کنیم تابع darkMode() وظیفه تغییر به حالت شب را انجام می‌دهد
        }
        // اگر دومین ۱۰۰ فریم است (مجموعاً ۲۰۰ فریم)، روز کن
        else if (frames === 6000) {
            darkMode(); // دوباره صدا بزن تا به حالت روز برگردد
        }
        // بعد از ۲۰۰ فریم، چرخه تکرار می‌شود
        else if (frames > 6000) {
            // برای اینکه متناوب شود، می‌توانیم از عملگر باقی‌مانده استفاده کنیم
            // اگر frames مضرب فرد ۱۰۰ باشد (بعد از ۱۰۰ فریم اول)، شب است
            // اگر frames مضرب زوج ۱۰۰ باشد (بعد از ۲۰۰ فریم اول)، روز است
            if (Math.floor(frames / 3000) % 2 !== 0) {
                darkMode(); // شب
            } else {
                darkMode(); // روز
            }
        }
    }
    pipes.update();
}

function draw() {
    ctx.fillStyle = "#42c0f1";
    ctx.fillRect(0, 0, cvs.width, cvs.height);
    bg.draw();
    pipes.draw();
    fg.draw();
    bird.draw();
    getReady.draw();
    gameOver.draw();
    score.draw();
}

function animate() {
    update();
    draw();
    frames++;
    requestAnimationFrame(animate);
}
function smoothSkyTransition(fromColor, toColor, duration) {
    let start = null;
    function step(timestamp) {
        if (!start) start = timestamp;
        let progress = (timestamp - start) / duration;
        if (progress > 1) progress = 1;

        // محاسبه‌ی مقدار درهم ترکیب رنگ‌ها
        let from = hexToRgb(fromColor);
        let to = hexToRgb(toColor);
        let r = Math.round(from.r + (to.r - from.r) * progress);
        let g = Math.round(from.g + (to.g - from.g) * progress);
        let b = Math.round(from.b + (to.b - from.b) * progress);
        ctx.fillStyle = `rgb(${r},${g},${b})`;
        ctx.fillRect(0, 0, cvs.width, cvs.height);

        if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
}

function hexToRgb(hex) {
    let bigint = parseInt(hex.replace("#", ""), 16);
    return {
        r: (bigint >> 16) & 255,
        g: (bigint >> 8) & 255,
        b: bigint & 255,
    };
}

animate();
