// Guardo el formulario en una variable
const formulario = document.getElementById("controles");

// Guardo todos los botones de cantidad y de formato
const botonesCantidad = document.querySelectorAll(".boton-cantidad");
const botonesFormato = document.querySelectorAll(".boton-formato");

// Lo que eligio el usuario (al empezar: 6 colores en Hex)
let cantidadElegida = 6;
let formatoElegido = "hex";

// Al pulsar un boton cantidad: quito "activo" a todos, se lo pongo al pulsado y guardo el numero
botonesCantidad.forEach(function (boton) {
  boton.addEventListener("click", function () {
    botonesCantidad.forEach(function (otro) {
      otro.classList.remove("activo");
    });
    boton.classList.add("activo");
    cantidadElegida = Number(boton.getAttribute("data-cantidad"));
  });
});

// Al pulsar un boton formato: quito "activo" a todos, se lo pongo al pulsado y guardo el formato
botonesFormato.forEach(function (boton) {
  boton.addEventListener("click", function () {
    botonesFormato.forEach(function (otro) {
      otro.classList.remove("activo");
    });
    boton.classList.add("activo");
    formatoElegido = boton.getAttribute("data-formato");
  });
});

// Guardo la lista donde se van a mostrar los colores
const listaPaleta = document.getElementById("paleta");

// Guardo la caja del aviso (toast) que aparece al generar la paleta
const toast = document.getElementById("toast");

// Aquí guardo el temporizador del aviso, para poder cancelarlo si hace falta
let temporizadorToast;

// Aquí guardo los colores de la paleta actual, para recordarlos entre clics
let colores = [];

// Cuando se envíe el formulario, ejecuto esta función
formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const cantidad = cantidadElegida;
  const formato = formatoElegido;

  // preparo una lista nueva para la paleta que voy a crear
  const nuevosColores = [];

  // Creo tantos colores como eligio el usuario
  for (let i = 0; i < cantidad; i++) {
    //Miro que color habia antes en esta misma posicion (puede que ninguno)
    const anterior = colores[i];

    // Al principio supongo que no hay que conservarlo
    let conservar = false;

    // Si habia un color en esta posicion, miro si estaba bloqueado
    if (anterior) {
      conservar = anterior.bloqueado;
    }

    if (conservar) {
      // Estaba bloqueado: lo paso tal cual a la paleta nueva
      nuevosColores.push(anterior);
    } else {
      // No estaba bloqueado (o no habia): creo un nuevo segun el formato
      let codigo;
      if (formato === "hsl") {
        codigo = colorHsl();
      } else {
        codigo = colorHex();
      }

      // Lo guardo como objeto: su codigo y que empieza sin bloquear
      nuevosColores.push({ codigo: codigo, bloqueado: false, nuevo: true });
    }
  }
  // La paleta nueva pasa a ser la paleta actual
  colores = nuevosColores;

  // Pinto en la página los colores que acabo de guardar
  pintarPaleta();

  // Muestro el aviso con cuántos colores se generaron
  mostrarAviso("¡Paleta de " + cantidad + " colores generada!");
});

// Los 16 dígitos que puede tener un color hexadecimal
const digitosHex = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "a", "b", "c", "d", "e", "f"];

// Devuelve un color completo, por ejemplo "#3fa2c1"
function colorHex() {
  // Empiezo el código con la almohadilla
  let codigo = "#";

  // Un color HEX tiene 6 dígitos: en cada vuelta elijo uno al azar
  for (let i = 0; i < 6; i++) {
    // Posición al azar entre 0 y 15
    const indice = Math.floor(Math.random() * digitosHex.length);

    // Añado ese dígito al final del código
    codigo = codigo + digitosHex[indice];
  }

  return codigo;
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
    const color = colores[i].codigo;

    // Creo un <li> nuevo (todavia no esta en la pagina)
    const item = document.createElement("li");
    
    // Si el color acaba de generarse, le pongo la clase para que aparezca con el fundido (solo una vez)
    if (colores[i].nuevo) {
      item.classList.add("nuevo");
      colores[i].nuevo = false;
    }

    // Creo un boton con el codigo del color, por ejemplo "#3fa2c1"
    const botonCopiar = document.createElement("button");
    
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

    // Creo el boton del candado para bloquear o desbloquear este color
    const botonBloquear = document.createElement("button");

    // Si el color esta bloqueado muestro el candado; si no, abierto
    if (colores[i].bloqueado) {
      botonBloquear.textContent = "🔒";
      botonBloquear.setAttribute("aria-label", "Desbloquear " + color);
      item.classList.add("bloqueado");
    } else {
      botonBloquear.textContent = "🔓";
      botonBloquear.setAttribute("aria-label", "Bloquear " + color);
    }

    // Al pulsar el candado, cambio el estado de este color y vuelvo a pintar
    botonBloquear.addEventListener("click", function() {
      if (colores[i].bloqueado) {
        colores[i].bloqueado = false;
      } else {
        colores[i].bloqueado = true;
      }
      pintarPaleta();
    });

    // Meto el candado dentro de la tarjeta
    item.appendChild(botonBloquear);


    //Pinto el fondo del <li> con el mismo color
    item.style.backgroundColor = color;

    //Meto la tarjeta dentro de la lista para que aparezca en la pagina
    listaPaleta.appendChild(item);
  }
}
