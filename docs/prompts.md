# 🤖 Cómo usé la IA en Colorfly

Trabajé con Claude como tutor. La idea era que me explicara cada paso con palabras simples,
que yo escribiera el código y que después él lo revisara. Casi siempre fue así. Pero hubo
momentos en que me trabé o ya estaba cansado y le dije "hazlo tú": ahí Claude corrigió
errores, movió código que yo había pegado donde no iba, escribió partes del README e hizo
las capturas de la app. Cuando eso pasaba, le pedía que me explicara el cambio para poder
entenderlo y defenderlo.

Estos son los prompts que más me sirvieron, en el orden en que los usé.

## 1. Por dónde empezar

Le pedí que me explicara paso a paso cómo armar una paleta de colores, sin palabras
difíciles. No quería copiar código que no entendiera. De esa primera charla me quedó clara
la diferencia entre Git y GitHub, y para qué sirve `defer` en el `<script>`.

## 2. "Reinitialized existing Git repository"

Me salió ese mensaje al hacer `git init` y pensé que había roto algo. No: lo había ejecutado
en la carpeta equivocada. Desde ese día hago `pwd` antes de usar Git.

## 3. Entender `git status`

Git decía que el README estaba "deleted" y no entendía por qué. Resulta que al mover un
archivo, Git lo ve como si lo borraras de un lado y lo crearas en otro. También aprendí qué
significa "untracked": archivos que Git todavía no está vigilando.

## 4. Quedarme con lo de clase

En el código aparecieron `var` y otras cosas que no reconocía, así que le pedí revisarlo y
usar solo lo que está en mis apuntes del módulo. Cambiamos lo que tenía alternativa (por
ejemplo `:focus-visible` por `:focus`, y el HEX pasó a hacerse con un array de dígitos). Lo
que no tenía alternativa quedó anotado en una tabla del README.

Aquí entendí bien la diferencia entre `var`, `let` y `const`, y por qué `let` dentro de un
bucle guarda un valor distinto en cada vuelta.

## 5. No salía ningún color

Pulsaba "Generar paleta" y no pasaba nada. El error era mío: había escrito `let colores = []`
dentro del evento, y eso creaba otro array que tapaba al de afuera. Para cambiar la variable
de afuera hay que escribirla sin `let`.

## 6. Bloquear colores

Quería conservar los colores que me gustaban al generar otra paleta. Para eso pasé de guardar
solo textos a guardar objetos `{ codigo, bloqueado }`, y armé una función, `pintarPaleta()`,
que dibuja todo desde el array. Separar los datos de lo que se ve en pantalla hizo que todo lo
que vino después fuera más fácil de cambiar.

## 7. Publicar en GitHub Pages

La activé en Settings → Pages sin problemas. Lo raro fue que la página publicada se veía más
grande que la de mi computadora. Antes de tocar el código medimos las dos versiones y eran
idénticas: el culpable era el zoom de Safari al 150% en Live Server. De paso aprendí que el
navegador guarda el CSS en caché unos minutos.

![Comparación de medidas: la página publicada y la local son idénticas](capturas/01-zoom.png)

## 8. Que se viera bien en el celular

En el celular solo se veían 3 de los 6 colores. Cambié las franjas a horizontales con
`flex-direction: column` y le di a la paleta `height: 70vh`. Así descubrí la unidad `vh`, y
que a veces cambiar la dirección del diseño te ahorra las media queries.

## 9. Probar `transform: matrix`

Encontré `transform: matrix(0,1,1,0,0,0)` y quise usarlo al pasar el mouse. Lo probamos: volteaba
la franja en diagonal, dejaba un hueco y ponía el texto al revés. Lo descarté y en su lugar hice
que las franjas giraran al generar, con `@keyframes` (más adelante cambié ese giro por un fundido,
ver el punto 13). Lección: no todo lo que encuentro sirve para mi diseño, hay que probarlo primero.

![Explicación de por qué no usar transform: matrix](capturas/02-matrix.png)

## 10. Un diseño más moderno

La página me parecía sin gracia. Le pedí algo más moderno y minimalista: cabecera fina, una sola
fuente de Google Fonts, colores neutros y etiquetas en forma de cápsula. Casi todo se resolvió
cambiando variables de `:root`, y ahí vi para qué sirven de verdad. También revisamos el contraste;
el borde de los selectores no llegaba al mínimo y lo corregí.

![Propuesta del rediseño minimalista](capturas/03-rediseno.png)

## 11. Botones en vez de menús

Le enseñé un proyecto de práctica y le pedí que las opciones 6/8/9 y HEX/HSL fueran botones
visibles, no menús desplegables. Cada botón guarda su valor en un atributo `data-` y lo leo con
`getAttribute`; al pulsar uno, le quito la clase `activo` a los demás.

Mi primer intento tenía varios errores: un `>` que faltaba, una clase mal escrita y el submit que
seguía buscando los menús viejos. Claude me los señaló y los corregí yo. Lo que no sabía es que un
botón dentro de un formulario lo envía por defecto, por eso los de opción llevan `type="button"`.
![Extracto de la conversación: pasar los menús a botones](capturas/04-botones.png)

## 12. Más color

Los botones elegidos se ponían negros y lo veía muy básico. Le pedí algo más vivo pero sin salirnos
de lo que pide el proyecto. Quedó un degradado rosa → violeta en la variable `--degradado`, que uso
en los botones, el aviso y el candado, y un título más grande con `clamp`.

Al pasarlo al código me equivoqué en dos cosas (una variable que ya había borrado y un `o.2` con la
letra o en lugar de `0.2`), y esas las arregló Claude cuando se lo pedí. También medimos el contraste
de los botones de opción: el borde gris claro daba 1.3:1, casi invisible, y lo cambié por uno de 6.9:1.

## 13. Del giro al fundido

Cuando cambiaba la paleta parecía que daba vueltas, y no me gustaba. Le pregunté qué era un fundido y
me lo explicó. Lo escribí yo, con algunos cambios para entenderlo a mi manera: el color nuevo pasa de
`opacity: 0` a `opacity: 1`. Es más simple que el giro y se ve mejor.
![Extracto de la conversación: qué es un fundido](capturas/05-fundido.png)

## 14. Las capturas

Le pedí ayuda para buscar las capturas nuevas, pero en mi computadora no había ninguna con el diseño
actual. Le dije que las hiciera él, y Claude sacó las 4 de `docs/capturas/` con un navegador automático
sobre la demo publicada. En esa misma revisión corrigió comentarios que habían quedado viejos: todavía
hablaban de "girar" y de "franjas verticales".
Las capturas de conversación de los puntos 11, 13 y 15 también las armó Claude con el texto real de nuestras conversaciones, porque esos mensajes ya no se veían en pantalla.

## 15. Guardar y borrar paletas

El último extra. Fuimos por partes: primero el HTML, después leer lo guardado, luego la función
`pintarGuardadas()`, el botón Guardar y el CSS. Lo fui escribiendo yo con sus explicaciones. Me costó
la ubicación: tres veces pegué el código dentro de unas llaves `{ }` que no eran. La primera la arreglé
yo; las otras dos las movió Claude. Cuando ya funcionaba, pensé que con muchas paletas la lista se iba
a llenar, así que agregamos una ✕ para borrar cada una. Claude lo probó en un navegador automático y
escribió la parte del README.

Lo nuevo para mí fue que `localStorage` solo guarda texto: por eso uso `JSON.stringify` al guardar y
`JSON.parse` al leer. También usé por primera vez un bucle dentro de otro, uno para las paletas y otro
para sus colores. Y para borrar no necesité nada raro: copio a un array nuevo todas las paletas menos la
que quiero quitar.
![Extracto de la conversación: localStorage y JSON](capturas/06-localstorage.png)

## 16. Una revisión final

Antes de entregar le pedí a Claude que revisara todo el proyecto, línea por línea. La app funcionaba,
pero encontró detalles: capturas viejas, una tilde que faltaba y cosas que usé sin anotarlas en la
tabla del README. Los fuimos arreglando y también me ayudó a poner al día y redactar este archivo.
Aprendí que revisar antes de entregar vale la pena, aunque creas que ya está todo listo.
