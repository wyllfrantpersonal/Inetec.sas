const canvas = document.getElementById('canvas-estela');
const ctx = canvas.getContext('2d');

let mouse = { x: undefined, y: undefined };
let cuadritos = [];

// Ajustar el tamaño del lienzo al tamaño de la ventana
function ajustarPantalla() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', ajustarPantalla);
ajustarPantalla();

// Detectar movimiento del mouse
window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    // Crea rastro
    for(let i = 0; i < 2; i++) {
        cuadritos.push(new Cuadrito());
    }
});

class Cuadrito {
    constructor() {
        this.x = mouse.x;
        this.y = mouse.y;
        this.size = Math.random() * 7 + 3; // Tamaño de los cuadros
        this.speedX = Math.random() * 1 - 0.5;
        this.speedY = Math.random() * 1 - 0.5;
        this.opacity = 1;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.opacity -= 0.015; // Velocidad de desvanecimiento
    }

    draw() {
        // Color azul con la opacidad actual
        ctx.fillStyle = `rgba(0, 123, 255, ${this.opacity})`;
        ctx.strokeStyle = `rgba(0, 200, 255, ${this.opacity})`;
        ctx.lineWidth = 1;
        
        ctx.fillRect(this.x, this.y, this.size, this.size);
        ctx.strokeRect(this.x, this.y, this.size, this.size); // El borde azul que pediste
    }
}

function animar() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < cuadritos.length; i++) {
        cuadritos[i].update();
        cuadritos[i].draw();
        
        // Borrar cuadros invisibles para no saturar la memoria
        if (cuadritos[i].opacity <= 0) {
            cuadritos.splice(i, 1);
            i--;
        }
    }
    requestAnimationFrame(animar);
}
animar();