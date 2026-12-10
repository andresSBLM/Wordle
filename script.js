const NUMERO_INTENTOS = 6;
const TABLERO = document.getElementById("tablero");
const ENTRADA = document.getElementById("entrada");
const BOTON = document.getElementById("btn-probar");
var palabra_adivinar;
var array_partida = [];
var intento = 0;
var palabra_actual = [];

const TEXTO_CELDA = "___";

function obtener_palabra() {
    const NUMERO_RANDOM = Math.floor(Math.random() * palabras.length);
    palabra_adivinar = palabras[NUMERO_RANDOM].toUpperCase();
}

function construir_tablero() {
    var num_fila = 0;
    for (let fila = 0; fila < NUMERO_INTENTOS; fila++) {
        const FILA = document.createElement("div");
        FILA.classList.add("fila");
        var array_fila = [];
        var num_celda = 0;
        for (let col = 0; col < palabra_adivinar.length; col++) {
            const CELDA = document.createElement("div");
            CELDA.dataset.ejex = num_celda;
            CELDA.dataset.ejey = num_fila;
            CELDA.classList.add("celda");
            CELDA.textContent = TEXTO_CELDA;
            FILA.appendChild(CELDA);
            array_fila.push(TEXTO_CELDA);
            num_celda++;
        }
        num_fila++;
        TABLERO.appendChild(FILA);
        array_partida.push(array_fila);
    }
    TABLERO.style.gridTemplateRows = `repeat(${NUMERO_INTENTOS}, 1fr)`;
    ENTRADA.placeholder = `${palabra_adivinar.length} Letras`;
    ENTRADA.maxLength = palabra_adivinar.length;
}

document.getElementById("entrada").addEventListener("input", function () {
    for (let i = 0; i < palabra_adivinar.length; i++) {
        const CELDA = document.querySelector(`.celda[data-ejex="${i}"][data-ejey="${intento}"]`);
        CELDA.textContent = TEXTO_CELDA;
        array_partida[intento][i] = TEXTO_CELDA;
    }

    const TEXTO = this.value;
    for (let i = 0; i < TEXTO.length; i++) { 
        const LETRA = TEXTO[i].toUpperCase();
        array_partida[intento][i] = LETRA;
        const ELEMENTO = document.querySelector(`.celda[data-ejex="${i}"][data-ejey="${intento}"]`);
        if (ELEMENTO) {
            ELEMENTO.textContent = LETRA;
        }
    }

    if (TEXTO.length === palabra_adivinar.length) {
        const BOTON = document.getElementById("btn-probar");
        BOTON.classList.add("activo");
        BOTON.classList.remove("inactivo");
    } else {
        const BOTON = document.getElementById("btn-probar");
        BOTON.classList.remove("activo");
        BOTON.classList.add("inactivo");
    }
});

BOTON.addEventListener("click", function () {
    if (ENTRADA.value.length === palabra_adivinar.length) {
        const TEXTO = ENTRADA.value.toUpperCase();
        const PALABRA_INTENTO = TEXTO;
        comprobar_respuesta(PALABRA_INTENTO, palabra_adivinar);
        ENTRADA.value = "";
        BOTON.classList.remove("activo");
        BOTON.classList.add("inactivo");
    }
});

obtener_palabra();
construir_tablero();