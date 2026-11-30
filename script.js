// Guardo el formulario en una variable
const formulario = document.getElementById("controles");

// Guardo el menú de cantidad para saber cuántos colores quiere el usuario
const selectCantidad = document.getElementById("cantidad");

// Guardo la lista donde se van a mostrar los colores
const listaPaleta = document.getElementById("paleta");

// Devuelve un número entero al azar entre 0 y 255
function numeroAleatorio() {
  return Math.floor(Math.random() * 256);
}

// Cuando se envie el formulario, ejecuto esta funcion
formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();

  // Leo cuántos colores eligió (viene como texto, "6", y lo paso a número)
  const cantidad = Number(selectCantidad.value);

  // Vacío la lista para que no se sumen los colores de antes
  listaPaleta.innerHTML = "";

  // Repito tantas veces como colores eligió el usuario
  for (let i = 0; i < cantidad; i++) {
    // Creo un color nuevo y lo guardo para usarlos veces
    const color = colorHex();

    // Creo un <li> nuevo (todavia no esta en la pagina)
    const item = document.createElement("li");

    // le escribo el codigo del color, por ejemplo "#3fa2c1"
    item.textContent = color;

    // Pinto el fondo del <li> con ese mismo color
    item.style.backgroundColor = color;

    // lo meto dentro de la lista para que aparezca en la pagina
    listaPaleta.appendChild(item);
  }
});

// Convierte un numero de 0 a 255 en dos caracteres hexadecimales
function aHex(numero) {
  return numero.toString(16).padStart(2, "0");
}

// Devuelve un color completo, por ejemplo "#3fa2c1"
function colorHex() {
  const rojo = numeroAleatorio();
  const verde = numeroAleatorio();
  const azul = numeroAleatorio();
  return "#" + aHex(rojo) + aHex(verde) + aHex(azul);
}
