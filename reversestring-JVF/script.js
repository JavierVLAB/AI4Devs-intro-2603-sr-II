/**
 * @file script.js
 * @description Script para invertir una cadena de texto en tiempo real.
 *              Este script interactúa con el elemento de entrada de texto
 *              en el index.html y actualiza un div con el resultado invertido
 *              al instante. Utiliza Vanilla JavaScript puro.
 */

// --- Configuración Inicial ---

// Obtiene una referencia al elemento de input de texto en el HTML.
// Este es el cuadro donde el usuario escribe.
const inputTextElement = document.getElementById('inputText');

// Obtiene una referencia al elemento div donde se mostrará el resultado.
// Este es el área debajo del input.
const outputResultElement = document.getElementById('outputResult');

// --- Funciones ---

/**
 * Invierte una cadena de texto dada.
 * Ejemplo: "Hola" se convierte en "aloH".
 * @param {string} str La cadena de texto a invertir.
 * @returns {string} La cadena de texto invertida.
 */
function reverseString(str) {
    // 1. Convertir la cadena en un array de caracteres.
    //    Ejemplo: "Hola" -> ['H', 'o', 'l', 'a']
    const splitString = str.split('');

    // 2. Invertir el orden de los elementos en el array.
    //    Ejemplo: ['H', 'o', 'l', 'a'] -> ['a', 'l', 'o', 'H']
    const reverseArray = splitString.reverse();

    // 3. Unir los elementos del array invertido para formar una nueva cadena.
    //    Ejemplo: ['a', 'l', 'o', 'H'] -> "aloH"
    const joinArray = reverseArray.join('');

    // Devuelve la cadena resultante.
    return joinArray;
}

/**
 * Maneja el evento de entrada del usuario.
 * Se ejecuta cada vez que el texto en el input cambia.
 * Actualiza el resultado invertido en tiempo real.
 */
function handleInput() {
    // Obtiene el valor actual del input de texto.
    const originalText = inputTextElement.value;

    // Llama a la función reverseString para obtener el texto invertido.
    const reversedText = reverseString(originalText);

    // Actualiza el contenido del div de resultado con el texto invertido.
    outputResultElement.textContent = reversedText;
}

// --- Lógica Principal ---

// Añade un "escuchador de eventos" al elemento de input de texto.
// Este escuchador se activa cada vez que ocurre un evento 'input' (cuando el usuario escribe).
// Cuando ocurre el evento, se llama a la función handleInput.
inputTextElement.addEventListener('input', handleInput);

// --- Documentación Adicional ---
/*
    El diseño y la funcionalidad de esta página web están pensados para ser
    minimalistas y modernos, siguiendo las pautas de "Material Design" pero
    implementados de forma limpia con Vanilla JavaScript y CSS incrustado.

    - Título Centrado: El `<h1>` principal está centrado y utiliza un color llamativo.
    - Caja de Texto: Un `<input type="text">` permite la entrada del usuario.
      Tiene un `placeholder` e `maxlength` para limitar caracteres.
    - Resultado en Tiempo Real: El `div` con `id="outputResult"` se actualiza
      inmediatamente gracias al evento 'input' y la función `handleInput`.
    - Descripción Clara: Un párrafo explica brevemente el propósito de la web.
    - Título de Pestaña: Se ha establecido en `<title>Reverse String Web</title>`.
    - Footer: Incluye el nombre y la fecha como se solicitó.
    - Modo Oscuro y Tipografía: Se utiliza CSS interno (`<style>`) para definir
      un tema oscuro, colores inspirados en Material Design y la fuente 'Montserrat'.
    - Sin CSS Externo Adicional: Todo el estilo CSS está dentro de la etiqueta
      `<style>` en el `index.html`, y las interacciones son 100% Vanilla JS.

    Para ejecutar esta web:
    1. Guarda el primer bloque de código como `index.html`.
    2. Guarda el segundo bloque de código como `script.js` en la MISMA carpeta
       donde guardaste `index.html`.
    3. Abre el archivo `index.html` en tu navegador web.
*/