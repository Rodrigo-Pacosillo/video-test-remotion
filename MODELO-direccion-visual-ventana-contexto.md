# Dirección visual: "La ventana de contexto" (modelo aislado)

> Documento para el agente que arma el video en Remotion.
> Solo cubre la parte **creativa e ilustrativa**: qué se ve en pantalla mientras suena cada parte de la narración. El stack ya está resuelto.
> Alcance: el **modelo de forma aislada**. No mostrar compactación, agentes, herramientas ni harness (eso va en otra sección del video).

> **Nota de producción.** Las etiquetas de este documento son guía narrativa. El texto en pantalla sigue la política de `AGENTS.md` y `docs/design-system.md` §3: solo contenido (marcas, tecnologías, números, ejemplos); toda etiqueta que repita la voz se sustituye por un equivalente visual.

---

## 0. Principios generales

1. **Una idea por escena.** Cada escena ilustra una sola cosa. Si hay dos ideas, son dos escenas.
2. **Todo se mide en bloques.** La metáfora central del video es: *tokens = bloques*, *ventana = contenedor*. Se mantiene igual de principio a fin para que el espectador nunca se pierda.
3. **El visual va ligeramente antes que la palabra.** El elemento aparece unos 0.3 s antes de que se nombre, nunca después.
4. **Animación que explica, no que decora.** Si un movimiento no comunica algo (llenar, repartir, repetir, acumular), se quita.
5. **Texto en pantalla mínimo:** máximo 3 a 5 palabras por etiqueta. La explicación la da la voz.
6. **Los números son ilustrativos.** Cualquier cifra de tokens o costos mostrada debe llevar la etiqueta pequeña `ilustrativo`. No presentar precios reales.

### Lenguaje visual (se repite en todo el video)

| Elemento | Representación | Color sugerido |
|---|---|---|
| Token | Bloque rectangular redondeado pequeño | según su origen (ver abajo) |
| Ventana de contexto | Contenedor grande con borde, fondo oscuro | borde gris claro |
| Instrucciones del sistema / inicio | Bloques | azul |
| Mensajes del usuario | Bloques | verde |
| Respuestas del modelo | Bloques | naranja |
| Razonamiento (invisible al usuario) | Bloques **translúcidos con borde punteado** | naranja tenue |
| Contenido obsoleto | Bloques rojos con textura de rayas o "fantasma" | rojo |
| Señal útil | Bloques con brillo suave | verde/blanco brillante |
| El modelo | Caja/figura simple con un indicador de "vacío / lleno" | neutro |

**Estilo:** fondo oscuro liso, tipografía sans geométrica (Inter, Geist o similar), mono para ejemplos de texto/tokens. Movimientos con easing suave (spring de baja rigidez), sin rebotes exagerados. Paleta limitada: los colores de la tabla y nada más.

**Regla de oro:** el mismo color significa lo mismo en todas las escenas. Si el naranja es "respuesta del modelo" en la escena 2, lo es en la escena 9.

---

## Escena 1: Tokens

**Narración:** *"El modelo no lee palabras, lee fragmentos. Todo lo que entra y todo lo que sale se mide en una unidad, el token. Cada modelo tiene su propio tokenizador, así que el mismo texto no cuenta igual en todos. El token es la vara con la que se mide tanto el espacio como el costo."*

### 1A. El texto se parte (la idea principal)
- Aparece una frase corta en fuente mono, centrada. Ejemplo: `Programar con inteligencia artificial`.
- Un "cuchillo" o línea de corte vertical recorre la frase y la **divide en fragmentos de colores alternados** (cada fragmento es un bloque).
- Los cortes **no coinciden con las palabras**: una palabra larga se parte en 2 o 3 trozos (ej. `Program` + `ar`, `inteli` + `gencia`), mientras que una palabra corta queda entera. Esto es lo importante: que se vea que el corte no es por palabra.
- Debajo de cada bloque aparece, pequeño, un ID numérico (ej. `4821`) para sugerir que internamente son números.
- Contador a un lado que sube: `tokens: 9` (ilustrativo).

### 1B. Mismo texto, distinto tokenizador
- La pantalla se divide en 2 o 3 columnas, cada una con el **nombre de una familia de modelos** (texto simple o su logo oficial si el creador tiene derecho a usarlo; ver nota abajo).
- La **misma frase** se corta de forma distinta en cada columna, con contadores diferentes (ej. `9`, `11`, `13`; ilustrativo).
- Remarcar la diferencia con un pulso sobre los contadores.

> **Nota sobre logos:** usar el wordmark/logo oficial de cada proveedor tal como lo publican en su página de marca, sin modificarlo, o simplemente su nombre en texto. Si hay duda, texto plano. No usar versiones "reinterpretadas".

### 1C. Vara de medida
- Un bloque se "estira" y pasa a ser una **regla/vara** con dos etiquetas que aparecen: `espacio` y `costo`.
- Cierre de escena: los bloques de la frase se apilan en el contenedor vacío de la escena siguiente (transición).

**Duración relativa:** ~12 % del video.

---

## Escena 2: La ventana de contexto y cómo se llena

**Narración:** *"¿Qué es la ventana de contexto? Es el espacio total de trabajo del modelo, y ahí caben dos cosas: lo que tú le mandas y lo que él genera. La respuesta también ocupa espacio. Y si es un modelo que razona, ese razonamiento también son tokens generados, aunque no los veas en pantalla. Además, la salida tiene su propio tope, aparte del tamaño de la ventana."*

### 2A. El contenedor
- Aparece un **contenedor horizontal grande** (una barra ancha) con etiqueta `ventana de contexto`. Vacío.
- Se marca el total con una cifra ilustrativa (ej. `200 000 tokens`) en la esquina.

### 2B. Entra lo que mandas
- Bloques **verdes** (mensaje del usuario) entran desde la izquierda y se acomodan dentro de la barra, llenándola de izquierda a derecha. Etiqueta: `lo que le mandas`.

### 2C. Sale lo que genera
- Bloques **naranjas** (respuesta) aparecen **dentro del mismo contenedor**, a continuación de los verdes. Etiqueta: `lo que él genera`.
- Idea clave a lograr visualmente: *ambos ocupan el mismo espacio*. Un resaltado de llave o bracket abarca ambos colores bajo el texto `todo cabe aquí`.

### 2D. Razonamiento invisible
- Se mueve a un lado una "pantalla" simulando lo que ve el usuario: muestra solo la respuesta naranja.
- Dentro de la barra real, aparecen bloques **naranjas translúcidos con borde punteado** entre el mensaje del usuario y la respuesta. En la "pantalla del usuario" esos bloques **no aparecen**, pero en la barra **sí ocupan espacio**.
- Etiqueta: `razonamiento: ocupa espacio, no se ve`.

### 2E. Tope de salida
- Sobre la barra, una **segunda marca más corta** (un sub-rango de la zona naranja) con etiqueta `tope de salida`. Una línea vertical roja suave marca el límite: los bloques naranjas no pueden pasarla aunque quede espacio libre en la ventana.
- Importante: que se vea que la ventana **no está llena** y aun así la salida se detiene. Eso comunica que son dos límites distintos.

**Duración relativa:** ~18 % del video.

---

## Escena 3: El modelo no recuerda nada

**Narración:** *"Algo clave: el modelo no recuerda nada entre una respuesta y la siguiente. Cada vez que le escribes, se le vuelve a pasar la conversación entera desde el primer mensaje, incluidas las respuestas que él mismo dio. Él procesa todo eso junto, responde, y queda igual de vacío que al principio."*

Esta es **la escena más importante conceptualmente**. Hay que darle espacio.

### Estructura: tres turnos consecutivos
- A la derecha, una figura/caja que representa **el modelo**, con un indicador de nivel (como un vaso) que empieza en **vacío**.
- A la izquierda, la conversación como una **pila de bloques** que crece.

**Turno 1:** entra 1 bloque verde (pregunta) → viaja al modelo → el vaso se llena → sale 1 bloque naranja (respuesta) → **el vaso se vacía por completo** (animación clara de vaciado). La respuesta se queda en la pila de la izquierda.

**Turno 2:** el usuario agrega 1 bloque verde nuevo. Ahora **toda la pila (verde + naranja + verde nuevo) viaja de nuevo al modelo**. Se debe ver que se *reenvía todo*, no solo lo nuevo (los bloques viejos se "copian" y viajan junto con el nuevo). Vaso se llena, sale respuesta, **vaso se vacía otra vez**.

**Turno 3:** igual, pero con la pila más grande. Aceleración de la animación para dar sensación de repetición.

- Etiqueta fija en pantalla: `cada turno: todo de nuevo`.
- Cierre con un plano en que el vaso vacío queda solo, con la etiqueta `queda vacío`.

**Duración relativa:** ~15 % del video.

---

## Escena 4: Todo se vuelve a cobrar (costo)

**Narración:** *"Y como todo se vuelve a procesar en cada turno, todo se vuelve a cobrar. El historial no se paga una sola vez: se paga de nuevo con cada mensaje que mandas después. Ahora bien, hoy casi todos los proveedores tienen algo llamado caché de prompt: la parte repetida del inicio se cobra a una fracción del precio normal. Pero ese caché expira si te demoras, y se pierde si cambias algo al principio. Así que la idea de fondo se mantiene: el costo no crece de forma lineal, crece mucho más rápido. Una conversación de cuarenta mensajes cuesta bastante más que el doble de una de veinte. Por eso una conversación larga cuesta mucho más de lo que sugiere su tamaño, y por eso diez tareas cortas en conversaciones separadas cuestan una fracción de lo mismo hecho en una sola."*

Escena larga: dividirla en **cuatro sub-bloques** visuales.

### 4A. El historial se paga cada vez
- Continuación visual de la escena 3: debajo de cada turno aparece un **medidor de costo** (una barra o símbolo de moneda genérico, sin marcas ni monedas reales).
- Turno 1: barra corta. Turno 2: más larga. Turno 3: más larga aún. Cada barra está **compuesta por los mismos bloques de antes** (los viejos en tono más apagado + los nuevos brillantes) para que se vea *qué parte es repetida*.
- Etiqueta: `se paga de nuevo`.

### 4B. Caché
- Sobre las barras, los bloques **viejos repetidos** cambian de aspecto: se "encogen" visualmente o se tiñen de un azul claro con etiqueta `caché: fracción del precio`.
- Solo los bloques nuevos mantienen su tamaño de costo completo.
- Luego, dos mini-animaciones rápidas:
  - Un **reloj** que corre y el azul del caché se **desvanece** → etiqueta `expira si te demoras`.
  - Un bloque del **inicio** cambia de color (alguien lo edita) y todo el azul posterior se **rompe/apaga** → etiqueta `cambias el inicio: se pierde`.
- Mensaje visual: el caché **ayuda pero es frágil**.

### 4C. Crecimiento no lineal (20 vs 40 mensajes)
- Dos **triángulos escalonados** (cada turno agrega una fila más larga que la anterior):
  - Izquierda: triángulo de **20 filas**.
  - Derecha: triángulo de **40 filas**.
- El de 40 se ve visiblemente **mucho más grande** (su área es cerca de 4 veces la del otro, no el doble). Mostrar ambos con la **misma escala** para que la diferencia sea honesta.
- Etiquetas: `20 mensajes` / `40 mensajes`. Y una flecha entre ambos: `más del doble`.
- Evitar poner "4x" en pantalla si se quiere ser prudente por el caché; la frase "más del doble" coincide con lo narrado.

### 4D. Una larga vs. diez cortas
- Escena comparativa de dos columnas:
  - Izquierda: **una gran pila** con diez tareas mezcladas, que forma un triángulo grande (mucho "área" de costo).
  - Derecha: **diez pilas pequeñas** separadas, cada una un triángulo chico.
- Se suma el área total de cada lado: la derecha es una fracción de la izquierda. Una barra de comparación final lo deja obvio.
- Etiqueta de cierre: `10 conversaciones cortas ≪ 1 larga`.

**Duración relativa:** ~22 % del video.

---

## Escena 5: Se degrada antes de llenarse

**Narración:** *"Pasemos a cómo se comporta. Un modelo se degrada bastante antes de llenarse. Que algo quepa en la ventana no significa que el modelo lo use bien."*

- Vuelve la barra de contexto (escena 2). Se llena progresivamente.
- Sobre la barra, un **gráfico de línea simple** (calidad) alineado al nivel de llenado: parte alta y **empieza a descender mucho antes de llegar al borde derecho**.
- Dos marcadores:
  - Un punto sobre la zona donde la barra todavía tiene espacio libre con etiqueta `aún cabe`.
  - En ese mismo punto, el gráfico de calidad ya cayó: etiqueta `ya rinde peor`.
- Mensaje visual: **"cabe" ≠ "funciona bien"**. Mostrar los dos conceptos con dos indicadores separados (un check de "cabe" en verde y un indicador de "calidad" en ámbar/rojo).
- La curva es **ilustrativa y suave**: no inventar números ni ejes con valores precisos. Rotular eje: `calidad` vs `contexto usado`, sin cifras.

**Duración relativa:** ~7 % del video.

---

## Escena 6: La atención se diluye

**Narración:** *"La razón principal tiene que ver con la atención. Cada token reparte una cantidad fija de atención entre todos los demás. Con doscientos mil tokens en la ventana, esa atención se reparte entre muchísimo más, y tu instrucción termina compitiendo contra un océano de texto. No es que el modelo se canse: es que la señal se diluye. Y esta no es la única causa, pero sí la más fácil de entender."*

### 6A. Presupuesto fijo
- Un token (bloque destacado) en el centro con **un "presupuesto" fijo de atención**, visualizado como una **jarra de agua / medidor / cantidad de luz** (elegir una sola metáfora y mantenerla).
- Alrededor hay pocos bloques (ej. 8). Del token central salen **líneas gruesas** hacia cada uno: la atención se reparte en pocas líneas fuertes.

### 6B. Escalar a 200 000
- Se añaden cada vez más bloques: 8 → 50 → cientos → una **nube/océano** de miles (en pantalla basta con una textura densa de pequeños bloques; no hay que dibujar 200 000).
- Las líneas se vuelven **cada vez más finas y numerosas** hasta formar una niebla tenue. Etiqueta que aparece al final: `200 000`.
- En medio de ese mar, **un bloque verde brillante** etiquetado `tu instrucción`: en la escena de pocos bloques recibía una línea gruesa; ahora recibe una línea casi invisible.

### 6C. Frase clave
- Texto grande breve sobre el visual: `no se cansa: se diluye`.
- Mensaje pequeño al final (puede ser en esquina): `una de varias causas`. Esto cubre la aclaración honesta de la narración.

**Duración relativa:** ~10 % del video.

---

## Escena 7: No todo pesa igual (inicio, medio, final)

**Narración:** *"Además, no todo pesa igual. El inicio funciona como ancla de todo lo que sigue, y el final es lo más inmediato a la hora de predecir la siguiente palabra. El medio no tiene ninguna de esas dos ventajas, y por eso es la zona más débil. Los modelos recientes sufren esto bastante menos que los de hace unos años, pero el efecto sigue ahí."*

- La barra de contexto vuelve, ahora **dividida en tres zonas** por líneas sutiles: inicio, medio, final.
- Sobre ella, una **curva en forma de U** que muestra el nivel de "uso efectivo": alta al inicio, baja en el medio, alta al final. Ilustrativa, sin cifras.
- Etiquetas aparecen una por una, sincronizadas con la voz:
  - Inicio: icono de **ancla** + `ancla`.
  - Final: icono de **flecha hacia la siguiente palabra** + `lo más inmediato`.
  - Medio: la zona se oscurece/atenúa + `zona débil`.
- Animación demostrativa opcional: un bloque verde brillante `dato clave` se coloca primero al inicio (la curva lo "ilumina"), luego al final (también), luego en el medio (se apaga/desvanece).
- Cierre: una **segunda curva de U más plana, en tono más tenue**, superpuesta con la etiqueta `modelos recientes: menos marcado`. La curva original queda atrás con trazo fino. El mensaje: *mejoró, pero no desapareció*.

**Duración relativa:** ~8 % del video.

---

## Escena 8: Lo obsoleto (cierre práctico, parte 1)

**Narración:** *"Y ahora el cierre práctico. En cuanto a calidad, el problema más grave no es mezclar temas, es lo obsoleto. El contenido no relacionado es un distractor, pero el contenido relacionado y viejo es peor: versiones anteriores de un archivo, decisiones que ya revertiste, restricciones que ya no aplican. Todo eso entra como si estuviera vigente, y el modelo no puede distinguir de forma fiable qué es lo actual."*

### 8A. Distractor vs. obsoleto (comparación)
- Dos mini-ventanas lado a lado:
  - **Izquierda:** bloques grises sin relación (ej. etiqueta `tema distinto`). Se ven como ruido de fondo, claramente ajenos. Etiqueta: `distractor`.
  - **Derecha:** bloques que **se parecen mucho a los útiles** (misma forma/color base) pero con detalles distintos y **textura de rayas rojas**. Etiqueta: `obsoleto: peor`.
- Idea: el distractor se *nota* como ajeno; lo obsoleto **se camufla** como si fuera válido.

### 8B. Los tres ejemplos concretos
Aparecen uno a uno, sincronizados con la voz, como tarjetas pequeñas dentro de la ventana:
1. **Versiones anteriores de un archivo:** dos tarjetas de archivo apiladas, `archivo v1` y `archivo v3` (puede ser nombre genérico tipo `config`), ambas dentro de la ventana con el mismo aspecto.
2. **Decisiones revertidas:** una tarjeta `usar opción A` con una flecha de reversión hacia `usar opción B`. Pero **ambas siguen en pantalla**; la A no desaparece.
3. **Restricciones que ya no aplican:** una tarjeta `restricción X` marcada con un candado abierto/tachado, que **sigue presente** entre los demás bloques.

### 8C. El modelo no sabe cuál es vigente
- Un cursor/lupa (el "modelo") recorre los bloques y **duda** entre dos versiones similares: animación de parpadeo/alternancia entre `v1` y `v3`.
- Etiqueta: `no sabe cuál es la vigente (no de forma fiable)`.
- Importante: **no mostrar que elige siempre mal.** La narración dice "no puede distinguir de forma fiable", no "siempre se equivoca". La animación debe expresar incertidumbre, no error seguro.

**Duración relativa:** ~12 % del video.

---

## Escena 9: La regla final (señal vs. lastre)

**Narración:** *"Por eso la regla no es 'un tema por conversación'. La regla es que lo que está presente sea útil para la tarea actual. Si lo nuevo depende de lo anterior, cortar te obliga a volver a explicar. El criterio es este: cuándo el acumulado deja de ser señal y pasa a ser lastre."*

### 9A. Descartar la falsa regla
- Aparece el texto `un tema por conversación` y se **tacha** con una línea animada (o se desvanece con una pequeña "x"). Pausa breve.

### 9B. La regla real
- Nueva etiqueta grande: `lo presente debe servir a la tarea actual`.
- Visual: la ventana con bloques; los útiles (**señal**) brillan en verde, los inútiles/obsoletos (**lastre**) se ven grises o rojos y pesados.

### 9C. Cortar tiene costo
- Un tijeretazo animado corta la conversación a la mitad: lo nuevo queda en una ventana vacía, con una flecha punteada hacia atrás y un signo de interrogación. Etiqueta: `si lo nuevo depende de lo anterior: hay que reexplicar`.
- Ilustra que cortar **no es gratis** cuando hay dependencia.

### 9D. El criterio (cierre)
- Una **balanza** (o un slider horizontal) con `señal` a la izquierda y `lastre` a la derecha. Conforme avanza el tiempo y se acumulan bloques, el indicador se desplaza de señal hacia lastre.
- Un punto de cruce marcado con una línea y la pregunta en pantalla: `¿cuándo deja de ser señal?`
- Cierre del video (de esta sección): fundido a negro limpio, o transición hacia el título de la siguiente sección (harness). Dejar 1 s de silencio visual.

**Duración relativa:** ~10 % del video.

---

## Resumen de escenas y proporciones

| # | Escena | Idea visual central | % aprox. |
|---|---|---|---|
| 1 | Tokens | Texto partido en bloques; mismo texto, distinto tokenizador | 12 |
| 2 | Ventana y llenado | Barra que se llena con entrada + salida + razonamiento invisible + tope | 18 |
| 3 | Sin memoria | El modelo como vaso que se vacía; reenvío completo de la pila | 15 |
| 4 | Costo | Barras de costo, caché frágil, triángulos 20 vs 40, una larga vs diez cortas | 22 |
| 5 | Degradación | "Cabe" vs "funciona bien" | 7 |
| 6 | Atención | Presupuesto fijo repartido; líneas que se vuelven niebla | 10 |
| 7 | Inicio / medio / final | Curva en U + curva reciente más plana | 8 |
| 8 | Obsoleto | Distractor vs obsoleto camuflado, tres ejemplos | 12 |
| 9 | Regla final | Tachar "un tema por conversación"; balanza señal/lastre | 10 |

> Las proporciones suman más de 100 % de forma intencional en algunas escenas largas; **ajustar al tiempo real de la narración**: la duración de cada escena debe seguir la duración del párrafo narrado, no al revés.

---

## Notas para el agente

- **Consistencia:** definir los componentes reutilizables una sola vez (`TokenBlock`, `ContextBar`, `ModelGlass`, `CostBar`) y usarlos en todas las escenas con los colores de la tabla de la sección 0.
- **Sincronización:** cada elemento etiquetado debe entrar en el momento en que la voz menciona el concepto. Si el audio ya está grabado, calcular los puntos de entrada a partir de los timestamps del audio.
- **Transiciones entre escenas:** reutilizar el mismo elemento como puente (los bloques de la escena 1 caen en la barra de la escena 2; la pila de la escena 3 pasa a ser el costo de la escena 4; la barra de la 2 reaparece en 5 y 7). Evitar cortes duros: la continuidad ayuda a entender.
- **Honestidad visual:** las curvas (calidad, U, balanza) son **ilustrativas**. No poner valores numéricos precisos, y mantener las etiquetas `ilustrativo` donde haya cifras de ejemplo.
- **Lo que NO debe aparecer:** compactación, resúmenes automáticos, herramientas, agentes, memoria externa, system prompts complejos. Todo eso se presenta en la sección de *harness*.
- **Accesibilidad:** no depender solo del color. Combinar color con textura (punteado = invisible, rayas = obsoleto) e iconos/etiquetas.
