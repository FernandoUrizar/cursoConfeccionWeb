/**
 * ENUNCIADO:
 * Ejercicio: Captura el valor en tiempo real con el evento 'input' y 'e.target.value'.
 *
 * El evento 'input' se dispara inmediatamente cada vez que el usuario teclea,
 * borra o pega texto en un campo.
 * Gracias a 'e.target.value', podemos acceder directamente al contenido del input
 * sin necesidad de volver a buscarlo en el DOM con document.querySelector().
 *
 * Al escribir en el campo #campoTexto:
 * 1. Leeremos el valor que tiene el input en ese instante con e.target.value.
 * 2. Calcularemos el número total de caracteres (e.target.value.length).
 * 3. Si la longitud es 0:
 *    Mostraremos: 'Esperando a que escribas algo...'
 * 4. Si la longitud es mayor que 0:
 *    Mostraremos: 'Caracteres: [longitud] | En mayúsculas: [texto en mayúsculas]'
 *
 * EJEMPLO DE FUNCIONAMIENTO:
 * - Si el campo está vacío:
 *   Se muestra: 'Esperando a que escribas algo...'
 * - Si se escribe 'hola':
 *   Se muestra: 'Caracteres: 4 | En mayúsculas: HOLA'
 *
 * OBJETO EVENT A UTILIZAR:
 * - Evento 'input' sobre el campo #campoTexto.
 * - e.target: el elemento <input> que originó el evento.
 * - e.target.value: el texto actual dentro del input.
 *
 * PASOS A REALIZAR:
 * - 1 PASO: Crear constantes al DOM para el input (#campoTexto) y el div (#resultado).
 * - 2 PASO: Escuchar el evento 'input' en el input pasando (e).
 * - 3 PASO: Leer e.target.value y guardar su longitud (length).
 * - 4 PASO: Evaluar con un 'if' si la longitud es igual a 0.
 * - 5 PASO: Componer el mensaje y mostrarlo en #resultado.
 */

// estructura del programa principal

// declaracion de variables y constantes globales
let mensaje = "";

// constantes al DOM que queremos escuchar
// apuntar al input #campoTexto
const inputCampoTexto = document.querySelector('#campoTexto');
// apuntar al div #resultado
const divResultado = document.querySelector('#resultado');

// colocar escuchadores de eventos
// escuchar el evento 'input' en el campo de texto pasando (e)
function escucharInput(e) {

    // estructura del programa dentro de la función

    // entradas
    // obtener el valor directamente con e.target.value
    const valorInput = e.target.value;
    const valorInputMayusculas = valorInput.toUpperCase();
    // obtener la longitud del texto
    const longitudInput = e.target.value.length;

    // procesamiento
    // comprobar con un 'if' si la longitud es 0 o mayor que 0
    if (longitudInput === 0) {
        mensaje = `Esperando a que escribas algo...`;
    } else {
        mensaje = `Caracteres: ${longitudInput}. En mayusculas: ${valorInputMayusculas}`;
    }

    // salidas
    // mostrar la información en #resultado
    divResultado.textContent = mensaje;
}

inputCampoTexto.addEventListener("input", escucharInput);

