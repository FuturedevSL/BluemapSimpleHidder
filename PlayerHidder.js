// PlayerHidder.js

// Localizaión del div que contiene los iconos de los jugadores
const selector = '#map-container > div > div:nth-child(2)';

// Oculta el div que contiene los iconos de los jugadores
function hideDiv() {
    const targetDiv = document.querySelector(selector); // Selecciona el div usando el selector CSS
    if (targetDiv) { // Verifica si el div existe
        targetDiv.style.display = 'none'; // Cambia el estilo de display a 'none' para ocultarlo
    }
}

// Muestra el div que contiene los iconos de los jugadores
function showDiv() {
    const targetDiv = document.querySelector(selector); // Selecciona el div usando el selector CSS
    if (targetDiv) { // Verifica si el div existe
        targetDiv.style.display = ''; // Cambia el estilo de display a '' para mostrarlo
    }
}

// Inicializa el script ocultando el div
hideDiv();

// Exponer las funciones para que puedan ser llamadas desde el contexto global
window['abrete_sesamo'] = showDiv;
window['cierrate_sesamo'] = hideDiv;