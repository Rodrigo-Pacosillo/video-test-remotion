# El modelo: la ventana de contexto

**Módulo:** `el-modelo` · 209.9 s

## Voz

Empecemos por lo más básico: el modelo no lee palabras, lee fragmentos. Todo lo que entra y todo lo que sale se mide en una unidad, el token. Cada modelo tiene su propio tokenizador, así que el mismo texto no cuenta igual en todos. El token es la vara con la que se mide tanto el espacio como el costo.

Ahora, ¿qué es la ventana de contexto? Es el espacio total de trabajo del modelo, y ahí caben dos cosas: lo que tú le mandas y lo que él genera. La respuesta también ocupa espacio. Y si es un modelo que razona, ese razonamiento también son tokens generados, aunque no los veas en pantalla. Además, la salida tiene su propio tope, aparte del tamaño de la ventana.

Algo clave: el modelo no recuerda nada entre una respuesta y la siguiente. Cada vez que le escribes, se le vuelve a pasar la conversación entera desde el primer mensaje, incluidas las respuestas que él mismo dio. Él procesa todo eso junto, responde, y queda igual de vacío que al principio.

Y como todo se vuelve a procesar en cada turno, todo se vuelve a cobrar. El historial no se paga una sola vez: se paga de nuevo con cada mensaje que mandas después. Ahora bien, hoy casi todos los proveedores tienen algo llamado caché de prompt: la parte repetida del inicio se cobra a una fracción del precio normal. Pero ese caché expira si te demoras, y se pierde si cambias algo al principio. Así que la idea de fondo se mantiene: el costo no crece de forma lineal, crece mucho más rápido. Una conversación de cuarenta mensajes cuesta bastante más que el doble de una de veinte. Por eso una conversación larga cuesta mucho más de lo que sugiere su tamaño, y por eso diez tareas cortas en conversaciones separadas cuestan una fracción de lo mismo hecho en una sola.

Pasemos a cómo se comporta. Un modelo se degrada bastante antes de llenarse. Que algo quepa en la ventana no significa que el modelo lo use bien.

La razón principal tiene que ver con la atención. Cada token reparte una cantidad fija de atención entre todos los demás. Con doscientos mil tokens en la ventana, esa atención se reparte entre muchísimo más, y tu instrucción termina compitiendo contra un océano de texto. No es que el modelo se canse: es que la señal se diluye. Y esta no es la única causa, pero sí la más fácil de entender.

Además, no todo pesa igual. El inicio funciona como ancla de todo lo que sigue, y el final es lo más inmediato a la hora de predecir la siguiente palabra. El medio no tiene ninguna de esas dos ventajas, y por eso es la zona más débil. Los modelos recientes sufren esto bastante menos que los de hace unos años, pero el efecto sigue ahí.

Y ahora el cierre práctico. En cuanto a calidad, el problema más grave no es mezclar temas, es lo obsoleto. El contenido no relacionado es un distractor, pero el contenido relacionado y viejo es peor: versiones anteriores de un archivo, decisiones que ya revertiste, restricciones que ya no aplican. Todo eso entra como si estuviera vigente, y el modelo no puede distinguir de forma fiable qué es lo actual.

Por eso la regla no es "un tema por conversación". La regla es que lo que está presente sea útil para la tarea actual. Si lo nuevo depende de lo anterior, cortar te obliga a volver a explicar. El criterio es este: cuándo el acumulado deja de ser señal y pasa a ser lastre.

## Notas

- El visual parte en nueve beats rápidos que marcan los subpuntos; no son módulos.
- No aparecen compactación, agentes, herramientas ni harness.
