// Guardo el formulario en una variable
const formulario = document.getElementById("controles");

// Guardo el menú de cantidad para saber cuántos colores quiere el usuario
const selectCantidad = document.getElementById("cantidad");

// Guardo el menú de formato para saber si quiere HEX o HSL
const selectFormato = document.getElementById("formato");

// Guardo la lista donde se van a mostrar los colores
const listaPaleta = document.getElementById("paleta");

// Guardo la caja del aviso (toast) que aparece al generar la paleta
const toast = document.getElementById("toast");

// Aquí guardo el temporizador del aviso, para poder cancelarlo si hace falta
let temporizadorToast;

// Aquí guardo los colores de la paleta actual, para recordarlos entre clics
let colores = [];

// Devuelve un número entero al azar entre 0 y 255
function numeroAleatorio() {
  return Math.floor(Math.random() * 256);
}

// Cuando se envíe el formulario, ejecuto esta función
formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();

  // Leo cuántos colores eligió (viene como texto, "6", y lo paso a número)
  const cantidad = Number(selectCantidad.value);

  // Leo qué formato eligió: "hex" o "hsl"
  const formato = selectFormato.value;

  // Empiezo con la lista de colores vacía
  let colores = [];

  // Creo tantos colores como eligió el usuario y los guardo en la lista
  for (let i = 0; i < cantidad; i++) {
    // Elijo qué tipo de color crear según el formato
    let color;
    if (formato === "hsl") {
      color = colorHsl();
    } else {
      color = colorHex();
    }

    // Lo añado al final de la lista
    colores.push(color);
  }

  // Pinto en la página los colores que acabo de guardar
  pintarPaleta();

  // Muestro el aviso con cuántos colores se generaron
  mostrarAviso("¡Paleta de " + cantidad + " colores generada!");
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

// Devuelve un color completo en formato HSL, por ejemplo "hsl(200, 70%, 50%)"
function colorHsl() {
  // Tono: cualquier punto de la rueda de colores (0 a 359)
  const tono = Math.floor(Math.random() * 360);

  // Saturación: entre 40% y 90%, para que no salgan grises apagados
  const saturacion = Math.floor(Math.random() * 51) + 40;

  // Luminosidad: entre 30% y 80%, para que no salgan casi negros ni casi blancos
  const luminosidad = Math.floor(Math.random() * 51) + 30;

  return "hsl(" + tono + ", " + saturacion + "%, " + luminosidad + "%)";
}

// Muestra un aviso (toast) con el mensaje que le pase, y lo quita a los tres segundos
function mostrarAviso(mensaje) {
  //escribo el mensaje en la caja del aviso
  toast.textContent = mensaje;

  // Si habia un temporizador de un aviso anterior, lo cancelo
  clearTimeout(temporizadorToast);

  // A los 3 segundos, borro el texto para que el aviso desaparezca
  temporizadorToast = setTimeout(function () {
    toast.textContent = "";
  }, 3000);
}
// Pintar en la pagina una tarjeta por cada color guardado en "colores"
function pintarPaleta() {
  // Vacio las listas para no repetir tarjetas
  listaPaleta.innerHTML = "";

  // Recorro los colores guardados, uno por uno
  for (let i = 0; i < colores.length; i++) {
    //tomo el color de esta posicion
    const color = colores[i];

    // Creo un <li> nuevo (todacia no esta en la pagina)
    const item = document.createElement("li");

    // Creo un boton con el codigo del color, por ejemplo "#3fa2c1"
    const botonCopiar = document.createElement("button");
    botonCopiar.type = "button";
    botonCopiar.textContent = color;

    // para el lector de pantalla: dice que hace el boton, no solo el codigo
    botonCopiar.setAttribute("aria-label", "Copiar " + color);

    //Al pulsar el boton, copio el codigo del color al portapapeles
    botonCopiar.addEventListener("click", function () {
      navigator.clipboard
        .writeText(color)
        .then(function () {
          mostrarAviso("¡" + color + " copiado!");
        })
        .catch(function () {
          mostrarAviso("No se pudo copiar el color");
        });
    });

    // Meto el boton dentro de la tarjeta
    item.appendChild(botonCopiar);

    //Pinto el fondo del <li> con el mismo color
    item.style.backgroundColor = color;

    //Meto la tarjeta dentro de la lista para que aparezca en la pagina
    listaPaleta.appendChild(item);
  }
}
