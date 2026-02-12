const canvas = document.querySelector("canvas")

const ctx = canvas.getContext("2d")

let particleArr = []

canvas.width = innerWidth;
canvas.height = innerHeight

let mouse = {
    x: null,
    y: null,
    radius: 50
}

window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
})

ctx.fillStyle = 'white'
ctx.font = "30px Verdana";
ctx.fillText('A', 0, 40);
const data = ctx.getImageData(0, 0, 100, 100)

class Particle {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = 3;
        this.baseX = this.x;
        this.baseY = this.y;
        this.density = Math.random() * 40 + 5
    }

    draw() {
        ctx.fillStyle = "white";
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.closePath()
        ctx.fill()
    }

    update() {
        let dx = mouse.x - this.x;
        let dy = mouse.y - this.y;

        let dist = Math.sqrt(dx * dx + dy * dy);

        let forcedDirectionX = dx / dist;
        let forcedDirectionY = dy / dist

        let maxDist = mouse.radius
        let force = (maxDist - dist) / maxDist

        let directionX = forcedDirectionX * force * this.density
        let directionY = forcedDirectionY * force * this.density

        if(dist < mouse.radius) {
            this.x -= directionX
            this.y -= directionY
        }else {
            this.size = 3
        }


    }
}

function init() {
    particleArr = [];

    for (let i = 0; i < 1000; i++) {
        let x = Math.random() * canvas.width;
        let y = Math.random() * canvas.height;
        particleArr.push(new Particle(x, y))
    }
}

init()

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    for (let i = 0; i < particleArr.length; i++) {
        particleArr[i].draw()
        particleArr[i].update()
    }

    requestAnimationFrame(animate)
}

animate()

window.onresize = () => {
    canvas.width = innerWidth;
    canvas.height = innerHeight

    init()
}