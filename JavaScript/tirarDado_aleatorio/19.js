/* Completa un simulador de un dado de seis caras sin pedir datos por teclado.
1- Declara una variable numérica para el resultado e inicialízala con 0.
2- Genera un entero aleatorio entre 1 y 6 mediante Math.random y Math.floor.
3- Muestra el resultado dentro del div de la página.
4- Enlaza el archivo JavaScript y verifica que cada recarga produce un nuevo lanzamiento.
 */

// Variables
let resultado = 0;

// constantes

// constantes al DOM
const nodoSalida = document.querySelector("#salida");

// entradas

// procesamiento
resultado = Math.floor(Math.random() * 6) + 1;

// salidas al DOM
nodoSalida.textContent = "Lanzamiento: " + resultado;
