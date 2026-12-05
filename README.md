# 🎨 Colorfly · Generador de paletas

Colorfly genera paletas de colores al azar. La hice como MVP para **Colorfly Studio**,
una agencia de branding que quiere armar más rápido las primeras propuestas visuales
para sus clientes.

🔗 **Demo:** [sergiopinoargote.github.io/ProyectoM1_Sergio_pinoargote](https://sergiopinoargote.github.io/ProyectoM1_Sergio_pinoargote/)

## Capturas

Así se ve al abrirla en iPad, laptop e iPhone:

![Página inicial en tres pantallas](docs/capturas/01-pagina-inicial.png)

Una paleta con dos colores bloqueados (los candados con degradado):

![Paleta con colores bloqueados](docs/capturas/02-paleta-con-bloqueos.png)

Al tocar un código se copia y sale el aviso:

![Aviso de color copiado](docs/capturas/03-color-copiado.png)

Las paletas que guardo quedan abajo, cada una como una tira de colores con su ✕ para borrarla:

![Paletas guardadas en el navegador](docs/capturas/05-paletas-guardadas.png)

Y con paletas generadas en las tres pantallas:

![La paleta en tres tamaños de pantalla](docs/capturas/04-responsive-tres-pantallas.png)

## Qué hace

- [x] Botón "Generar paleta"
- [x] Elegir 6, 8 o 9 colores
- [x] Elegir el formato del código: HEX o HSL
- [x] Mostrar cada color con su código
- [x] Un aviso (toast) cada vez que se genera una paleta

### Extras

- [x] Copiar el código con un clic en su etiqueta, con aviso de confirmación
- [x] Bloquear colores con el candado para que no cambien en la siguiente paleta
- [x] Animaciones suaves: los colores nuevos aparecen con un fundido y la franja crece al pasar el mouse
- [x] Diseño minimalista con un degradado rosa → violeta como color de marca; las franjas se adaptan a celular, tablet y computadora
- [x] Guardar paletas en el navegador con localStorage. No se pierden al recargar y se pueden borrar una por una

## Tecnologías

HTML5 semántico, CSS3 en una sola hoja externa y JavaScript sin librerías.
Git y GitHub para el control de versiones, y GitHub Pages para publicarla.

## Accesibilidad

- Los botones 6/8/9 y HEX/HSL tienen texto visible, y el que está elegido se pinta con el degradado.
- La página usa `<header>`, `<main>`, `<section>` y `<footer>`.
- El aviso tiene `aria-live="polite"`, así el lector de pantalla lo lee solo.
- Si navegas con Tab, el foco se ve con un anillo rosa (`:focus`).
- Los botones de cada color llevan `aria-label` ("Copiar #3fa2c1", "Bloquear #3fa2c1"). Sin eso, el lector solo diría el código. Las ✕ de las paletas guardadas dicen "Borrar paleta 1", "Borrar paleta 2"…
- Medí el contraste con WCAG AA como referencia: el texto da 16:1, el gris 6.8:1, el blanco sobre el degradado 4.6:1 o más y el borde de los botones de opción 6.9:1. El título rosa se queda en 4.1:1, pero es texto grande y ahí el mínimo es 3:1.

## Decisiones técnicas

### CSS

Todos los colores y el radio están en variables dentro de `:root`. En el primer rediseño
cambié seis valores y cambió toda la página; ahí entendí para qué sirven. En el segundo
agregué `--degradado`, un `linear-gradient` que reutilizo en los botones, el aviso y el candado.

El diseño está hecho con Flexbox. El formulario y la cabecera van en fila (con `flex-wrap`
para que en el celular bajen a otra línea) y la paleta va en columna. Cada franja también
es flex, con `justify-content: space-between`: el código queda a la izquierda y el candado a la derecha.

La paleta mide `height: 70vh` y cada franja tiene `flex: 1`, así se reparten el alto entre
las que haya. Con eso entran 6, 8 o 9 colores en cualquier pantalla y no necesité media queries.

Otros detalles:

- `box-sizing: border-box` para que el padding no agrande las cajas.
- Una sola fuente, Bricolage Grotesque de Google Fonts, cargada con `preconnect`. El logo usa el grosor 800.
- El título usa `clamp(2.5rem, 7vw, 4rem)`: crece con la pantalla, pero tiene un mínimo para el celular y un máximo para la computadora. "Color" y "fly" van en dos colores gracias a un `<span>`.
- Al pasar el mouse, los botones suben 2px (`translateY` con `transition`) y su sombra crece.
- Las etiquetas de los códigos son blancas con algo de transparencia, `rgba(255, 255, 255, 0.85)`, para que se lean sobre cualquier color.
- Botones y etiquetas tienen forma de cápsula (`--radio: 999px`); la paleta tiene su propio radio de 20px.
- No hay estilos inline. Todo está en `style.css`.

### JavaScript

La paleta vive en un array, `colores`, donde cada color es un objeto `{ codigo, bloqueado, nuevo }`.
Así la paleta se recuerda entre clics y los bloqueados pasan tal cual a la paleta nueva.
Una sola función, `pintarPaleta()`, dibuja todo a partir de ese array; la llamo al generar
y al tocar un candado, sin repetir código.

- **Botones de opción:** cada uno guarda su valor en un atributo `data-` (`data-cantidad="8"`) y lo leo con `getAttribute`. Al pulsar uno, le quito la clase `activo` a todos y se la pongo solo a ese.
- **HEX:** tengo un array con los 16 dígitos posibles y elijo 6 al azar con `Math.floor(Math.random() * 16)`.
- **HSL:** la saturación va de 40% a 90% y la luminosidad de 30% a 80%. Sin esos límites salían muchos grises y colores casi negros o casi blancos.
- **`let` en los bucles:** cada vuelta tiene su propio `i` y su propio `color`. Por eso cada botón copia o bloquea su color y no el último de la lista.
- **La propiedad `nuevo`:** marca los colores recién creados para que solo esos hagan el fundido. Los bloqueados no se animan, y tocar un candado tampoco.
- **Paletas guardadas:** cada paleta es un array de códigos, así que todas juntas forman un array de arrays. Al abrir la página leo lo que hay en `localStorage`, y `pintarGuardadas()` dibuja cada paleta como una tira con un bucle dentro de otro (paletas → colores).
- **Borrar una paleta:** no usé métodos nuevos. Creo un array vacío, copio con un `for` y un `if` todas las paletas menos la que quiero quitar y lo vuelvo a guardar.

Hay un detalle que dejé así a propósito: la franja crece al pasar el mouse, y si haces clic
muy rápido la etiqueta se puede mover justo en ese momento.

### Lo que usé y no vimos en clase

Traté de quedarme con lo que vimos en el módulo. Estas piezas las tuve que investigar porque el proyecto las necesitaba:

| Qué | Para qué lo usé |
|---|---|
| `evento.preventDefault()` | Que el formulario no recargue la página al pulsar "Generar paleta". |
| `Number()` | `getAttribute` devuelve texto (`"6"`) y el bucle necesita un número. |
| `type="button"` | Dentro de un formulario, un botón lo envía por defecto. Con esto, pulsar "8" o "HSL" solo elige la opción. |
| `setTimeout` / `clearTimeout` | Borrar el aviso a los 3 segundos, y cancelar el anterior si llega uno nuevo. |
| `navigator.clipboard.writeText()` con `.then` / `.catch` | Copiar el código al portapapeles y avisar si salió bien o mal. |
| `role="status"`, `aria-live`, `aria-label`, `aria-labelledby` | Que el lector de pantalla lea el aviso, sepa qué hace cada botón y cómo se llama cada sección. |
| `@keyframes`, `animation` | El fundido de los colores nuevos (la `opacity` sí la vimos en clase). La L2 lo deja como desafío opcional: "investiga @keyframes". |
| `localStorage.getItem` / `setItem` | Guardar las paletas en el navegador. En clase solo lo vimos de pasada, en el panel Application de DevTools. |
| `JSON.stringify` / `JSON.parse` | `localStorage` solo guarda texto, así que convierto el array en texto al guardar y lo devuelvo a array al leer. |
| `!==` | En clase usamos `===` ("es igual"). Para borrar una paleta necesitaba lo contrario, "es distinto": copio todas las paletas cuya posición no es la que quiero quitar. |
| `transform: translateX(-50%)` | Centrar el aviso abajo. Con `left: 50%` su borde izquierdo queda en el medio, y esto lo mueve hacia atrás la mitad de su propio ancho. |
| `outline-offset` | Separar un poco el anillo de foco del botón, para que se vea mejor al navegar con Tab. |
| `font: inherit` | Los botones no usan la fuente de la página por defecto. Con esto heredan Bricolage Grotesque, como el resto del texto. |

## Estructura del proyecto

    ProyectoM1_Sergio_pinoargote/
    ├── index.html     → estructura de la página
    ├── style.css      → diseño
    ├── script.js      → lógica e interactividad
    ├── README.md      → este archivo
    └── docs/
        ├── prompts.md → cómo usé la IA (16 prompts)
        └── capturas/  → imágenes de la app y de algunas conversaciones

## Cómo usarla en tu computadora

1. Clona el repositorio:
`git clone https://github.com/sergiopinoargote/ProyectoM1_Sergio_pinoargote.git`
2. Abre la carpeta en VS Code.
3. Clic derecho sobre `index.html` → **Open with Live Server**.

No hace falta instalar nada más.

> Ojo: si abres `index.html` con doble clic (una dirección `file:///`), funciona todo menos copiar el color. El navegador solo deja usar el portapapeles en páginas servidas por `http` o `https`.

## Cómo la publiqué (GitHub Pages)

1. Subí el código a GitHub con `git push`.
2. En el repositorio fui a **Settings → Pages**.
3. En **Build and deployment** elegí **Deploy from a branch**, la rama **`main`** y la carpeta **`/ (root)`**, y le di a **Save**.
4. Unos 2–3 minutos después apareció **"Your site is live at…"** con la URL.

Desde entonces, cada `git push` a `main` actualiza la página sola en un par de minutos.

## Próximas mejoras

- Que la franja no mueva el botón de copiar cuando crece.
- Poder copiar tocando cualquier parte de la franja, no solo la etiqueta.
- Que el lector de pantalla diga qué opción está elegida (6/8/9, HEX/HSL), tal vez con `aria-pressed`.
- No dejar guardar dos veces la misma paleta.

## Uso de IA

Claude fue mi tutor en este proyecto. Le pedía que me explicara cada paso con palabras
simples en lugar de darme el código listo, y la mayor parte la escribí yo, con comentarios
a mi manera. No todo, eso sí: cuando me trababa o ya estaba cansado le decía "hazlo tú",
y Claude corregía errores o movía código que yo había pegado donde no iba. También escribió
partes de este README e hizo las capturas de la app. Después le pedía que me explicara qué
había cambiado.

Los prompts y lo que salió de cada uno están en [docs/prompts.md](docs/prompts.md).

## Autor

**Sergio Pinoargote** · Desarrollador Frontend Junior · 2026
