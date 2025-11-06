console.log("%cVULTERRY was never a brand. It was a mirror.", "color:#00ffc8; font-family:monospace; font-size:14px");

// Custom cursor
const cursor = document.getElementById('cursor');
document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX - 10 + 'px';
    cursor.style.top = e.clientY - 10 + 'px';
});

document.addEventListener('mousedown', () => cursor.classList.add('active'));
document.addEventListener('mouseup', () => cursor.classList.remove('active'));

const container = document.getElementById('container');
let currentPhase = 0;
let questionIndex = 0;

const questions = [
    {
        q: "¿Cuándo fue la última vez que sentiste que eras real?",
        r: "interesante_"
    },
    {
        q: "¿Qué parte de ti tuviste que matar para encajar?",
        r: "muchos fingen estar despiertos, tú solo finges dormir_"
    },
    {
        q: "Si pudieras olvidar una verdad, ¿cuál sería?",
        r: "olvidarla sería recordarla de nuevo_"
    },
    {
        q: "¿Estás corriendo o ya te detuviste?",
        r: "ese fragmento aún respira en el limbo_"
    }
];

const fragments = [
    "El ruido que odias también es parte de tu canción.",
    "Tu reflejo está cansado de fingir ser tú.",
    "La duda fue el primer lenguaje de los dioses.",
    "El caos también es una forma de amor.",
    "Tu miedo es solo una puerta que olvidaste abrir.",
    "Has estado despierto todo este tiempo.",
    "Tu error te salvó.",
    "El tiempo te teme.",
    "La verdad siempre estuvo en el vacío.",
    "Tu sombra conoce tu nombre real.",
    "El silencio te entiende mejor que las palabras.",
    "Naciste en el lugar equivocado del universo correcto.",
    "Tu ausencia es presencia en otro lugar.",
    "Lo que buscas ya te encontró.",
    "El olvido también es una forma de amor."
];

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function typeText(text, element, speed = 30) {
    element.classList.add('show');
    for (let char of text) {
        element.textContent += char;
        await sleep(speed);
    }
}

function createLine(text = '') {
    const line = document.createElement('div');
    line.className = 'line';
    line.textContent = text;
    container.appendChild(line);
    return line;
}

async function phase1() {
    await sleep(1000);
    
    const lines = [
        "archivo: VULTERGRK.exe",
        "estado: CORRUPTO_",
        "restaurando fragmentos de conciencia...",
        "conexión establecida_",
        "hola, desconocido_",
        "hace cuánto no hablas contigo mismo?",
        "",
        "ejecuta [Y] para continuar"
    ];

    for (let text of lines) {
        const line = createLine();
        await typeText(text, line, text === "" ? 0 : 40);
        await sleep(text === "" ? 200 : 400);
    }

    const continueHandler = (e) => {
        if (e.key?.toLowerCase() === 'y' || e.type === 'click') {
            document.removeEventListener('keydown', continueHandler);
            document.removeEventListener('click', continueHandler);
            container.innerHTML = '';
            phase2();
        }
    };

    document.addEventListener('keydown', continueHandler);
    document.addEventListener('click', continueHandler);
}

async function phase2() {
    await sleep(500);
    
    if (questionIndex < questions.length) {
        const q = questions[questionIndex];
        
        const line = createLine();
        await typeText(q.q, line, 35);
        await sleep(300);
        
        const input = document.createElement('input');
        input.type = 'text';
        input.placeholder = 'escribe aquí_';
        container.appendChild(input);
        input.focus();

        input.addEventListener('keydown', async (e) => {
            if (e.key === 'Enter' && input.value.trim()) {
                input.disabled = true;
                await sleep(800);
                
                const response = createLine();
                await typeText(q.r, response, 35);
                await sleep(1500);
                
                questionIndex++;
                container.innerHTML = '';
                
                if (questionIndex < questions.length) {
                    phase2();
                } else {
                    phase3();
                }
            }
        });
    }
}

async function phase3() {
    await sleep(1000);
    
    container.classList.add('screen-glitch');
    
    const glitchLines = [
        "error__",
        "el sujeto está desbordando patrones_",
        "reiniciando conciencia_"
    ];

    for (let text of glitchLines) {
        const line = createLine();
        line.classList.add('glitch');
        await typeText(text, line, 30);
        await sleep(600);
    }

    await sleep(1500);
    container.classList.remove('screen-glitch');
    container.innerHTML = '';
    phase4();
}

async function phase4() {
    await sleep(1000);
    
    const line1 = createLine();
    await typeText("has atravesado tu limbo_", line1, 35);
    await sleep(800);
    
    const line2 = createLine();
    await typeText("tu fragmento es:", line2, 35);
    await sleep(1000);

    const fragmentText = fragments[Math.floor(Math.random() * fragments.length)];
    const fragmentDiv = document.createElement('div');
    fragmentDiv.className = 'fragment';
    container.appendChild(fragmentDiv);
    
    await sleep(500);
    await typeText(fragmentText, fragmentDiv, 40);
    await sleep(2000);

    const line3 = createLine();
    await typeText("coordenadas transferidas_", line3, 35);
    await sleep(800);

    const line4 = createLine();
    await typeText("busca a KDA_", line4, 35);
    await sleep(800);

    const line5 = createLine();
    await typeText("él tiene tu fragmento físico_", line5, 35);
}

// Start experience
phase1();