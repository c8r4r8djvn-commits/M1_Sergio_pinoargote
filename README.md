# 🎨 Colorfly · Generador de paletas

Aplicación web para generar paletas de colores aleatorias de forma rápida.
Creada como MVP para **Colorfly Studio**, una agencia de branding que necesita
acelerar las propuestas visuales iniciales para sus clientes.

🔗 **Ver la app en vivo:** [pendiente, se publicará con GitHub Pages]



## ✨ Funcionalidades

- [x] Botón "Generar paleta"
- [x] Elegir el tamaño de la paleta: 6, 8 o 9 colores
- [x] Elegir el formato del código: HEX o HSL
- [x] Mostrar cada color con su código
- [x] Aviso (toast) al generar una paleta



## 🛠️ Tecnologías

- **HTML5** semántico
- **CSS3** en una hoja de estilos externa
- **JavaScript** sin librerías
- **Git y GitHub** para el control de versiones
- **GitHub Pages** para publicarla



## ♿ Accesibilidad

- Cada selector tiene un `<label>` conectado (`for` / `id`).
- Etiquetas semánticas: `<header>`, `<main>`, `<section>` y `<footer>`.
- El aviso usa `aria-live="polite"` para que los lectores de pantalla lo lean.
- El foco del teclado se ve con `:focus-visible` (anillo azul al pulsar Tab).
- Contraste revisado (WCAG AA): texto 14:1, botón 7.9:1, bordes de controles 4.5:1.

## 🧠 Decisiones técnicas

- **Variables CSS (`:root`):** puse los colores como variables para no repetirlos en cada regla
- **`box-sizing: border-box`:** con esto el padding no agranda los elementos.
- **Flexbox en el formulario:** pone los controles en fila y los baja de línea si no caben.
- **`system-ui` como tipografía:** no descarga nada y se lee bien.
- **Sin estilos inline:** todo el diseño vive en `style.css`.


## 📁 Estructura del proyecto

    M1_Sergio_pinoargote/
    ├── index.html     → estructura de la página
    ├── style.css      → diseño
    ├── script.js      → lógica e interactividad
    ├── README.md      → este archivo
    └── docs/
        └── prompts.md → registro de cómo usé la IA para aprender


## 🚀 Cómo usarla en tu computadora

1. Descarga o clona este repositorio.
2. Abre el archivo `index.html` en tu navegador.

No hace falta instalar nada.

### Extras
- [x] Copiar el código al hacer clic en un color
- [ ] Bloquear colores
- [ ] Guardar paletas en el navegador (localStorage)


## 🤖 Uso de IA

Usé Claude como **tutor**: le pedí que me explicara cada paso con lenguaje
sencillo en vez de darme el código hecho. Escribí el código yo mismo y lo
comenté con mis palabras. El detalle de los prompts y de lo que aprendí está en
[docs/prompts.md](docs/prompts.md).



## 👤 Autor

**Sergio Pinoargote** · Desarrollador Frontend Junior · 2026