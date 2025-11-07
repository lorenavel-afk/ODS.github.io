const preguntas = [
    {
        pregunta: "¿Qué porcentaje de la superficie terrestre está actualmente protegida según los logros del ODS 15?",
        opciones: ["5%", "10%", "15%", "20%"],
        respuestaCorrecta: 2
    },
    {
        pregunta: "¿Cuál es uno de los principales problemas que aborda el ODS 15?",
        opciones: ["Contaminación de los océanos", "Deforestación", "Escasez de agua potable", "Energías no renovables"],
        respuestaCorrecta: 1
    },
    {
        pregunta: "¿Por qué es especialmente importante proteger los ecosistemas terrestres en Colombia?",
        opciones: [
            "Por su industria tecnológica", 
            "Por ser un país megadiverso", 
            "Por su alta población", 
            "Por su producción de petróleo"
        ],
        respuestaCorrecta: 1
    },
    {
        pregunta: "¿Cuál de estas acciones NO ayuda a cumplir el ODS 15 en la vida cotidiana?",
        opciones: [
            "Consumir productos de fuentes sostenibles", 
            "Participar en actividades de reforestación", 
            "Utilizar más plásticos de un solo uso", 
            "Crear jardines con especies nativas"
        ],
        respuestaCorrecta: 2
    },
    {
        pregunta: "¿Qué propuesta innovadora se menciona para Colombia en relación al ODS 15?",
        opciones: [
            "Construir más carreteras", 
            "Crear corredores biológicos inteligentes", 
            "Aumentar la producción minera", 
            "Expandir la agricultura industrial"
        ],
        respuestaCorrecta: 1
    }
];

let preguntaActual = 0;
let puntuacion = 0;
let opcionSeleccionada = null;
let juegoTerminado = false;

const numeroPreguntaElement = document.getElementById('numero-pregunta');
const puntuacionElement = document.getElementById('puntuacion');
const textoPreguntaElement = document.getElementById('texto-pregunta');
const opcionesElement = document.getElementById('opciones');
const siguienteBtn = document.getElementById('siguiente-btn');
const arbolElement = document.getElementById('arbol');
const mensajeArbolElement = document.getElementById('mensaje-arbol');

function inicializarJuego() {
    mostrarPregunta();
    dibujarArbol(0);
}

function mostrarPregunta() {
    const pregunta = preguntas[preguntaActual];
    
    numeroPreguntaElement.textContent = preguntaActual + 1;
    textoPreguntaElement.textContent = pregunta.pregunta;
    
    opcionesElement.innerHTML = '';
    
    pregunta.opciones.forEach((opcion, index) => {
        const botonOpcion = document.createElement('div');
        botonOpcion.className = 'opcion';
        botonOpcion.textContent = opcion;
        botonOpcion.addEventListener('click', () => seleccionarOpcion(index));
        opcionesElement.appendChild(botonOpcion);
    });
    
    siguienteBtn.disabled = true;
    opcionSeleccionada = null;
}

function seleccionarOpcion(indice) {
    if (juegoTerminado) return;
    
    const opciones = document.querySelectorAll('.opcion');
    opciones.forEach(opcion => opcion.classList.remove('seleccionada'));
    
    opciones[indice].classList.add('seleccionada');
    opcionSeleccionada = indice;
    
    siguienteBtn.disabled = false;
}

siguienteBtn.addEventListener('click', () => {
    if (opcionSeleccionada === null) return;
    
    const pregunta = preguntas[preguntaActual];
    const opciones = document.querySelectorAll('.opcion');
    
    opciones[pregunta.respuestaCorrecta].classList.add('correcta');
    if (opcionSeleccionada !== pregunta.respuestaCorrecta) {
        opciones[opcionSeleccionada].classList.add('incorrecta');
    } else {
        puntuacion++;
        puntuacionElement.textContent = puntuacion;
    }
    
    opciones.forEach(opcion => {
        opcion.style.pointerEvents = 'none';
    });
    
    dibujarArbol(puntuacion);
    
    setTimeout(() => {
        preguntaActual++;
        
        if (preguntaActual < preguntas.length) {
            mostrarPregunta();
        } else {
            finalizarJuego();
        }
    }, 1500);
});

function finalizarJuego() {
    juegoTerminado = true;
    textoPreguntaElement.textContent = `¡Juego terminado! Obtuviste ${puntuacion} de ${preguntas.length} puntos.`;
    opcionesElement.innerHTML = '';
    siguienteBtn.textContent = 'Reiniciar Juego';
    siguienteBtn.disabled = false;
    
    if (puntuacion === preguntas.length) {
        mensajeArbolElement.textContent = '¡Excelente! Tu árbol está completamente crecido.';
    } else if (puntuacion >= preguntas.length / 2) {
        mensajeArbolElement.textContent = '¡Buen trabajo! Tu árbol está creciendo bien.';
    } else {
        mensajeArbolElement.textContent = 'Sigue aprendiendo para ayudar a que tu árbol crezca más.';
    }
    
    siguienteBtn.addEventListener('click', reiniciarJuego, { once: true });
}

function reiniciarJuego() {
    preguntaActual = 0;
    puntuacion = 0;
    juegoTerminado = false;
    puntuacionElement.textContent = puntuacion;
    siguienteBtn.textContent = 'Siguiente pregunta';
    siguienteBtn.removeEventListener('click', reiniciarJuego);
    inicializarJuego();
}

function dibujarArbol(puntos) {
    arbolElement.innerHTML = '';
    
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("width", "100%");
    svg.setAttribute("height", "100%");
    svg.setAttribute("viewBox", "0 0 200 300");
    
    const tronco = document.createElementNS(svgNS, "rect");
    tronco.setAttribute("x", "90");
    tronco.setAttribute("y", "200");
    tronco.setAttribute("width", "20");
    tronco.setAttribute("height", "80");
    tronco.setAttribute("fill", "#8B4513");
    svg.appendChild(tronco);

    if (puntos >= 1) {
        const capa1 = document.createElementNS(svgNS, "circle");
        capa1.setAttribute("cx", "100");
        capa1.setAttribute("cy", "180");
        capa1.setAttribute("r", "30");
        capa1.setAttribute("fill", "#2E8B57");
        svg.appendChild(capa1);
    }
    
    if (puntos >= 2) {
        const capa2 = document.createElementNS(svgNS, "circle");
        capa2.setAttribute("cx", "100");
        capa2.setAttribute("cy", "150");
        capa2.setAttribute("r", "35");
        capa2.setAttribute("fill", "#3CB371");
        svg.appendChild(capa2);
    }
    
    if (puntos >= 3) {
        const capa3 = document.createElementNS(svgNS, "circle");
        capa3.setAttribute("cx", "100");
        capa3.setAttribute("cy", "120");
        capa3.setAttribute("r", "30");
        capa3.setAttribute("fill", "#228B22");
        svg.appendChild(capa3);
    }
    
    if (puntos >= 4) {
        const capa4 = document.createElementNS(svgNS, "circle");
        capa4.setAttribute("cx", "100");
        capa4.setAttribute("cy", "90");
        capa4.setAttribute("r", "25");
        capa4.setAttribute("fill", "#006400");
        svg.appendChild(capa4);
    }
    
    if (puntos >= 5) {
        const capa5 = document.createElementNS(svgNS, "circle");
        capa5.setAttribute("cx", "100");
        capa5.setAttribute("cy", "70");
        capa5.setAttribute("r", "20");
        capa5.setAttribute("fill", "#004d00");
        svg.appendChild(capa5);
    
        for (let i = 0; i < 5; i++) {
            const detalle = document.createElementNS(svgNS, "circle");
            const angulo = (i / 5) * 2 * Math.PI;
            const radio = 15;
            const cx = 100 + radio * Math.cos(angulo);
            const cy = 70 + radio * Math.sin(angulo);
            detalle.setAttribute("cx", cx);
            detalle.setAttribute("cy", cy);
            detalle.setAttribute("r", "5");
            detalle.setAttribute("fill", "#90EE90");
            svg.appendChild(detalle);
        }
    }
    
    arbolElement.appendChild(svg);
    
    if (puntos === 0) {
        mensajeArbolElement.textContent = "¡Responde correctamente para hacer crecer tu árbol!";
    } else if (puntos < 3) {
        mensajeArbolElement.textContent = "¡Tu árbol está comenzando a crecer! Sigue así.";
    } else if (puntos < 5) {
        mensajeArbolElement.textContent = "¡Tu árbol está creciendo bien! Continúa aprendiendo.";
    } else {
        mensajeArbolElement.textContent = "¡Felicidades! Tu árbol está completamente crecido.";
    }
}

document.addEventListener('DOMContentLoaded', inicializarJuego);