# 🎨 Colorfly · Generador de paletas

Aplicación web para generar paletas de colores aleatorias de forma rápida.
Creada como MVP para **Colorfly Studio**, una agencia de branding que necesita
acelerar las propuestas visuales iniciales para sus clientes.

🔗 **Ver la app en vivo:** [sergiopinoargote.github.io/ProyectoM1_Sergio_pinoargote](https://sergiopinoargote.github.io/ProyectoM1_Sergio_pinoargote/)

## 📸 Capturas

**Página al abrir** (iPad, portátil y iPhone)

![Página inicial en tres pantallas](docs/capturas/01-pagina-inicial.png)

**Paleta generada con dos colores bloqueados** (el candado con degradado marca los bloqueados)

![Paleta con colores bloqueados](docs/capturas/02-paleta-con-bloqueos.png)

**Al pulsar un código se copia y aparece el aviso**

![Aviso de color copiado](docs/capturas/03-color-copiado.png)

**Diseño adaptado a cada pantalla**

![La paleta en tres tamaños de pantalla](docs/capturas/04-responsive-tres-pantallas.png)

## ✨ Funcionalidades

- [x] Botón "Generar paleta"
- [x] Elegir el tamaño de la paleta: 6, 8 o 9 colores
- [x] Elegir el formato del código: HEX o HSL
- [x] Mostrar cada color con su código
- [x] Aviso (toast) al generar una paleta

### Extras

- [x] Copiar el código al pulsar la etiqueta de un color, con aviso de confirmación
- [x] Bloquear colores con un candado: se mantienen al generar una paleta nueva
- [x] Animaciones sutiles: aparecen con un fundido y crecen al pasar el ratón
- [x] Mejoras visuales: diseño minimalista con un degradado rosa → violeta como color de marca, y franjas horizontales que se adaptan a celular, tablet y ordenador
- [x] Guardar paletas en el navegador (localStorage): siguen ahí al recargar y se pueden borrar una a una

## 🛠️ Tecnologías

- **HTML5** semántico
- **CSS3** en una hoja de estilos externa
- **JavaScript** sin librerías
- **Git y GitHub** para el control de versiones
- **GitHub Pages** para publicarla

## ♿ Accesibilidad

- Los botones de opción (6/8/9 y HEX/HSL) tienen texto visible y el elegido se marca con el degradado.
- Etiquetas semánticas: `<header>`, `<main>`, `<section>` y `<footer>`.
- El aviso usa `aria-live="polite"` para que los lectores de pantalla lo lean.
- El foco del teclado se ve con `:focus` (anillo rosa al pulsar Tab).
- Cada botón de la paleta tiene `aria-label` ("Copiar #3fa2c1", "Bloquear #3fa2c1") para que el lector de pantalla diga qué hace, no solo el código.
- Contraste revisado (WCAG AA): texto 16:1, textos grises 6.8:1, texto blanco sobre el degradado 4.6:1 o más, bordes de los botones de opción 6.9:1. El título rosa da 4.1:1, y como es texto grande el mínimo es 3:1.

## 🧠 Decisiones técnicas

### Diseño (CSS)

- **Variables CSS (`:root`):** todos los colores y el radio están en variables. En el primer rediseño cambié 6 valores y cambió toda la página. En el segundo añadí el color de marca: la variable `--degradado` (`linear-gradient`), que se repite en los botones, el aviso y el candado.
- **`box-sizing: border-box`:** el padding no agranda los elementos.
- **Flexbox en todo:** el formulario y la cabecera en fila (con `flex-wrap` para el celular), la paleta en columna y cada franja en fila con `justify-content: space-between` (código a la izquierda, candado a la derecha).
- **Franjas horizontales con `height: 70vh`:** la paleta ocupa el 70% del alto de la pantalla y cada franja se reparte el espacio con `flex: 1`. Así caben 6, 8 o 9 colores en celular, tablet y ordenador sin media queries.
- **Una sola tipografía (Bricolage Grotesque, de Google Fonts):** cargada con `preconnect` para que llegue antes. El logo usa el grosor 800.
- **Título fluido con `clamp(2.5rem, 7vw, 4rem)`:** crece con la pantalla sin media queries, con un mínimo para el celular y un máximo para el ordenador. "Color" y "fly" van en dos colores con un `<span>`.
- **Botones que suben al pasar el ratón:** `transform: translateY(-2px)` con `transition` y una sombra de color (`box-shadow`).
- **Etiquetas con `rgba(255, 255, 255, 0.85)`:** blancas pero un poco transparentes, para que se lean sobre cualquier color sin tapar la franja.
- **Cápsulas con `--radio: 999px`:** botones y etiquetas redondeados al máximo; la paleta usa su propio radio de 20px.
- **Sin estilos inline:** todo el diseño vive en `style.css`.

### Lógica (JavaScript)

- **Un array de objetos `colores`:** cada color es `{ codigo, bloqueado, nuevo }`. Así la paleta se recuerda entre clics y los colores bloqueados pasan tal cual a la paleta nueva.
- **Botones de opción en vez de menús:** cada botón guarda su valor en un atributo `data-` (`data-cantidad="8"`) y JS lo lee con `getAttribute`. Al pulsarlo, quito la clase `activo` a todos y se la pongo solo al pulsado.
- **Una sola función `pintarPaleta()`:** dibuja la paleta a partir del array. Se usa al generar y al pulsar un candado, sin repetir código.
- **Paletas guardadas con `localStorage`:** cada paleta es un array de códigos, y todas juntas un array de arrays. Al abrir la página leo el cajón del navegador y `pintarGuardadas()` dibuja cada una como una tira con un bucle dentro de otro (paletas → colores).
- **Borrar sin métodos nuevos:** para quitar una paleta creo un array nuevo y copio todas menos esa con un `for` y un `if`; luego lo guardo otra vez en el cajón.
- **HEX desde un array de 16 dígitos:** elijo 6 al azar con `Math.floor(Math.random() * 16)`.
- **HSL con rangos:** saturación entre 40% y 90% y luminosidad entre 30% y 80%, para evitar grises apagados y colores casi negros o casi blancos.
- **`let` en los bucles:** cada vuelta guarda su propio `i` y su `color`, por eso cada botón copia o bloquea su color y no el último.
- **La propiedad `nuevo`:** marca los colores recién creados para que solo ellos aparezcan con el fundido. Los bloqueados no se animan, y pulsar un candado tampoco.
- **El hover hace crecer la franja:** por eso conviene esperar un instante antes de pulsar la etiqueta, para que no se mueva al hacer clic.

### Lo que usé y no vimos en clase

Intenté usar solo lo visto en el módulo. Estas piezas las investigué porque el proyecto las necesitaba:

| Qué | Para qué |
|---|---|
| `evento.preventDefault()` | Evita que el formulario recargue la página al pulsar "Generar paleta". |
| `Number()` | `getAttribute` da el valor como texto (`"6"`) y lo paso a número para el bucle. |
| `type="button"` | Dentro de un formulario, un botón lo envía por defecto. Con esto, pulsar "8" o "HSL" solo elige la opción y no genera la paleta. |
| `setTimeout` / `clearTimeout` | Borran el aviso a los 3 segundos y cancelan el anterior si llega otro. |
| `navigator.clipboard.writeText()` con `.then` / `.catch` | Copia el código al portapapeles y muestra un aviso si sale bien o si falla. |
| `role="status"`, `aria-live`, `aria-label` | Accesibilidad: el lector de pantalla lee el aviso y sabe qué hace cada botón. |
| `@keyframes`, `animation` | La animación de fundido (con `opacity`, que sí vimos en clase). La L2 la propone como desafío opcional ("investiga @keyframes"). |
| `localStorage.getItem` / `setItem` | Guardar las paletas en el navegador para que no se pierdan al recargar. En clase solo lo vimos en el panel Application de DevTools. |
| `JSON.stringify` / `JSON.parse` | `localStorage` solo guarda texto: convierto el array en texto al guardar y el texto en array al leer. |

## 📁 Estructura del proyecto

    ProyectoM1_Sergio_pinoargote/
    ├── index.html     → estructura de la página
    ├── style.css      → diseño
    ├── script.js      → lógica e interactividad
    ├── README.md      → este archivo
    └── docs/
        ├── prompts.md → registro de cómo usé la IA para aprender
        └── capturas/  → imágenes del flujo principal

## 🚀 Cómo usarla en tu computadora

1. Clona este repositorio:
`git clone https://github.com/sergiopinoargote/ProyectoM1_Sergio_pinoargote.git`
2. Abre la carpeta en VS Code.
3. Haz clic derecho sobre `index.html` → **Open with Live Server**.

No hace falta instalar nada más.

> Si abres `index.html` con doble clic (dirección `file:///`), todo funciona menos copiar el color: el navegador solo permite usar el portapapeles en páginas servidas por `http` o `https`.

## 🌐 Cómo la publiqué (GitHub Pages)

1. Subí el código a GitHub con `git push`.
2. En el repositorio: **Settings → Pages**.
3. En **Build and deployment**, elegí **Deploy from a branch**, la rama **`main`** y la carpeta **`/ (root)`**, y pulsé **Save**.
4. A los 2–3 minutos apareció el mensaje **"Your site is live at…"** con la URL.

Cada `git push` a `main` vuelve a publicar la página sola en 1–2 minutos.

## 🔮 Próximas mejoras

- Que al pasar el ratón la franja no mueva el botón de copiar.
- Copiar también desde toda la franja, no solo desde la etiqueta.
- Que el lector de pantalla diga qué opción está elegida (6/8/9, HEX/HSL), por ejemplo con `aria-pressed`.

## 🤖 Uso de IA

Usé Claude como **tutor**: le pedí que me explicara cada paso con lenguaje
sencillo en vez de darme el código hecho. Escribí el código yo mismo y lo
comenté con mis palabras. El detalle de los prompts y de lo que aprendí está en
[docs/prompts.md](docs/prompts.md).

## 👤 Autor

**Sergio Pinoargote** · Desarrollador Frontend Junior · 2026