# 🤖 Uso de la IA en Colorfly

Usé Claude como tutor: le pedía que me explicara cada paso en lenguaje sencillo, yo escribía el código y él lo revisaba. Aquí están los prompts más importantes, para qué los usé, qué resultado me dio y qué aprendí.

## Prompt 1
- **Lo que pedí:** Que me explicara paso a paso cómo crear una paleta de colores, con lenguaje sencillo.
- **Para qué:** Entender cada línea de código en vez de copiarla.
- **Qué aprendí:** La diferencia entre Git y GitHub, y para qué sirve `defer`.

## Prompt 2
- **Lo que pedí:** Ayuda porque ejecuté `git init` y salió "Reinitialized existing Git repository".
- **Para qué:** Entender si había roto algo.
- **Qué aprendí:** Lo había ejecutado en la carpeta equivocada. Ahora uso `pwd` para comprobar dónde estoy antes de usar Git.

## Prompt 3
- **Lo que pedí:** Que me explicara qué significaba lo que salió en `git status`.
- **Para qué:** Saber por qué Git decía que README.md estaba "deleted".
- **Qué aprendí:** Que "untracked" son archivos que Git todavía no vigila, y que mover un archivo Git lo ve como borrarlo de un lugar y crearlo en otro.

## Prompt 4
- **Lo que pedí:** Que revisara mi código porque vi `var` y cosas que no reconocía, y que solo usáramos lo que aparece en mis apuntes de clase.
- **Para qué:** Poder entender y defender cada línea con lo que vimos en el módulo.
- **Resultado:** Cambiamos lo que tenía alternativa de clase (por ejemplo `:focus-visible` por `:focus`, y el HEX con un array de dígitos). Lo que no tenía alternativa lo documenté en el README.
- **Qué aprendí:** La diferencia entre `var`, `let` y `const`, y por qué `let` en un bucle guarda su propio valor en cada vuelta.

## Prompt 5
- **Lo que pedí:** Ayuda porque al pulsar "Generar paleta" no salía ningún color.
- **Para qué:** Encontrar el error.
- **Resultado:** Había escrito `let colores = []` dentro del evento, y eso creaba un segundo array que tapaba al de fuera.
- **Qué aprendí:** Una variable declarada otra vez con `let` dentro de una función es una variable distinta. Para cambiar la de fuera se escribe sin `let`.

## Prompt 6
- **Lo que pedí:** Añadir el extra de bloquear colores.
- **Para qué:** Conservar los colores que me gustan al generar una paleta nueva.
- **Resultado:** Pasé de guardar solo textos a guardar objetos `{ codigo, bloqueado }`, y una función `pintarPaleta()` que dibuja todo desde el array.
- **Qué aprendí:** Separar los datos (el array) de lo que se ve (el DOM) hace que todo sea más fácil de cambiar.

## Prompt 7
- **Lo que pedí:** Publicar la página en GitHub Pages, y luego por qué se veía distinta a la de mi computadora.
- **Para qué:** Tener la demo online, como pide el proyecto.
- **Resultado:** La activé en Settings → Pages. La diferencia de tamaño era el zoom de Safari al 150% en Live Server, no el código.
- **Qué aprendí:** A comprobar antes de cambiar nada: midiendo, las dos versiones eran idénticas. También que el navegador guarda el CSS en caché unos minutos.

![Comparación de medidas: la página publicada y la local son idénticas](capturas/ia-01-zoom.png)

## Prompt 8
- **Lo que pedí:** Que el diseño fuera responsive y que las franjas ocuparan casi toda la pantalla.
- **Para qué:** Que se vea bien en celular y tablet; antes solo se veían 3 de 6 colores en el celular.
- **Resultado:** Cambié las franjas a horizontales con `flex-direction: column` y `height: 70vh`.
- **Qué aprendí:** La unidad `vh` (porcentaje del alto de la pantalla) y que a veces cambiar la dirección del diseño evita tener que usar media queries.

## Prompt 9
- **Lo que pedí:** Si podía usar `transform: matrix(0,1,1,0,0,0)` al pasar el ratón.
- **Para qué:** Darle movimiento a la paleta.
- **Resultado:** Lo probamos y volteaba la franja en diagonal, dejaba un hueco y ponía el texto al revés. No lo usé. En su lugar hice que las franjas giren al generar con `@keyframes`.
- **Qué aprendí:** No todo lo que encuentro sirve para mi diseño. Hay que probarlo antes de decidir.

![Explicación de por qué no usar transform: matrix](capturas/ia-02-matrix.png)

## Prompt 10
- **Lo que pedí:** Que la página se viera más moderna y minimalista, porque la veía sin gracia.
- **Para qué:** Mejorar la presentación (es uno de los extras).
- **Resultado:** Una cabecera fina, una sola fuente de Google Fonts, colores neutros y etiquetas en forma de cápsula. Casi todo fue cambiar las variables de `:root`.
- **Qué aprendí:** Para qué sirven de verdad las variables CSS, y a revisar el contraste: el borde de los selectores no llegaba al mínimo y lo corregí.

![Propuesta del rediseño minimalista](capturas/ia-03-rediseno.png)
