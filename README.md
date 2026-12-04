# Orden · Visualizador de algoritmos de ordenamiento

Aplicación web interactiva para ver, paso a paso, cómo trabajan los algoritmos de ordenamiento más conocidos. Elegís un algoritmo, ajustás la velocidad y la cantidad de elementos, y mirás cómo las barras se comparan, se mueven y terminan ordenadas.

![Vista previa de la aplicación](./docs/preview.gif)

**[Ver demo en vivo](https://algorithmvisualizer-sigma.vercel.app)**

## Características

- **3 algoritmos:** Burbuja, Selección e Inserción.
- **Controles:** elegís el retardo entre pasos (de 3 a 500 ms) y la cantidad de barras (de 15 a 100).
- **Generar / Comenzar:** creás un array aleatorio nuevo y lo ordenás con un clic.
- **Colores con significado:** una para las barras que se están comparando o moviendo, y otra para el pivote (la barra especial, como el valor más bajo en Selección).
- **Confeti al terminar**, para celebrar que la lista quedó ordenada.
- **Contadores en vivo** de comparaciones y movimientos, para comparar el rendimiento de cada algoritmo con el mismo conjunto de datos.
- **Explicación de cada algoritmo** con su complejidad en mejor caso, caso promedio, peor caso y memoria.
- **Diseño responsive** pensado para entrar en una sola pantalla.

## Tecnologías

| Herramienta | Uso |
| --- | --- |
| [Vite](https://vitejs.dev/) | Entorno de desarrollo y build |
| [React](https://react.dev/) | Interfaz y manejo de estado |
| JavaScript (ES2015+) | Lógica de los algoritmos y manejo de pasos |
| [Tailwind CSS](https://tailwindcss.com/) | Estilos |
| [canvas-confetti](https://github.com/catdad/canvas-confetti) | Animación de confeti al finalizar |

## Algoritmos incluidos

| Algoritmo | Mejor | Promedio | Peor | Memoria |
| --- | --- | --- | --- | --- |
| Burbuja | O(n) | O(n²) | O(n²) | O(1) |
| Selección | O(n²) | O(n²) | O(n²) | O(1) |
| Inserción | O(n) | O(n²) | O(n²) | O(1) |

## Cómo ejecutarlo

Necesitás [Node.js](https://nodejs.org/) 18 o superior.

```bash
# 1. Clonar el repositorio
git clone https://github.com/SalvaZum/algorithmVisualizer.git
cd algorithmVisualizer

# 2. Instalar dependencias
npm install

# 3. Iniciar el servidor de desarrollo
npm run dev
```

Después abrí la dirección que muestra la terminal (normalmente `http://localhost:5173`).

### Scripts disponibles

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo |
| `npm run build` | Genera la versión de producción en `dist/` |
| `npm run preview` | Sirve localmente la versión de producción |

## Estructura del proyecto

```
src/
├── assets/
├── components/
│   ├── Nav.jsx            # Selector de algoritmo, sliders y botones
│   ├── InfoAlgo.jsx       # Descripción del algoritmo, complejidad y contadores
│   └── Canvas.jsx         # Dibuja las barras
├── utils/
│   ├── bubbleSort.js      # getBubbleSteps
│   ├── selectionSort.js   # getSelectionSteps
│   └── insertionSort.js   # getInsertionSteps
├── constants.js           # ALGORITHM (funciones de cada algoritmo) e INFO_ALGORITH (descripciones)
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Cómo funciona

La idea central del proyecto es **separar la lógica de los algoritmos de la interfaz**. Cada algoritmo es una función que recibe el array inicial, lo ordena de principio a fin y devuelve una lista de **pasos**: una "foto" del estado después de cada comparación o movimiento. Después, la interfaz solo tiene que recorrer esa lista a la velocidad que elija el usuario.

```js
export const getSelectionSteps = (initialArray) => {
  const arr = [...initialArray];
  const steps = [];
  let moves = 0;
  let comparations = 0;

  for (let i = 0; i < arr.length; i++) {
    let lowest = i;
    for (let j = i + 1; j < arr.length; j++) {
      comparations++;
      steps.push({ arr: [...arr], active: [j], moves, comparations, special: lowest });
      if (arr[lowest] > arr[j]) {
        lowest = j;
        steps.push({ arr: [...arr], active: [j], moves, comparations, special: lowest });
      }
    }

    if (i !== lowest) {
      moves++;
      [arr[i], arr[lowest]] = [arr[lowest], arr[i]];
      steps.push({ arr: [...arr], active: [i], moves, comparations, special: lowest });
    }
  }

  steps.push({ arr: [...arr], active: [], moves, comparations });
  return steps;
};
```

Cada paso tiene el mismo formato:

| Campo | Significado |
| --- | --- |
| `arr` | Copia del array en ese momento |
| `active` | Índices que se están comparando o moviendo |
| `moves` | Movimientos acumulados hasta ese paso |
| `comparations` | Comparaciones acumuladas hasta ese paso |
| `special` | Índice destacado (por ejemplo, el valor más bajo encontrado en Selección) |

Como cada paso ya incluye sus contadores, la interfaz no tiene que calcular nada: solo muestra el paso actual. Y como todos los algoritmos devuelven el mismo formato, `Canvas` funciona igual con cualquiera de ellos.

### El flujo dentro de `App.jsx`

`App.jsx` concentra el estado y coordina los componentes (`Nav`, `InfoAlgo` y `Canvas`), que solo reciben datos y funciones por props.

1. **Generar:** crea un array de números aleatorios (entre 10 y 100) con la cantidad de barras elegida.
2. **Comenzar:** busca la función del algoritmo en `ALGORITHM[algorithm]`, la ejecuta con el array actual y guarda en el estado la lista completa de pasos. También reinicia los contadores, los índices activos y el índice especial.
3. **Animación:** un `useEffect` con `setTimeout` toma el paso actual (`steps[stepIndex]`) y actualiza el array, los índices activos, el índice especial (como el valor más bajo de Selección o un pivote) y los contadores. Después avanza `stepIndex`, y el efecto se vuelve a disparar. El tiempo del `setTimeout` es el retardo elegido, y el efecto limpia el temporizador cada vez que se vuelve a ejecutar.
4. **Final:** cuando no quedan más pasos, se apaga `isSorting`, se limpian las barras activas y se lanza el confeti.

### Descripción de cada algoritmo

En `constants.js` vive un segundo objeto, `INFO_ALGORITH`, que guarda el texto explicativo de cada algoritmo. Usa los mismos nombres que `ALGORITHM` como claves, y `InfoAlgo.jsx` lo consulta con el algoritmo seleccionado para mostrar cómo funciona.

```js
export const INFO_ALGORITH = {
  'Bubble sort': "Compara pares de elementos adyacentes y los intercambia si están en el orden incorrecto...",
  'Selection sort': "Busca el elemento mínimo del tramo sin ordenar y lo intercambia con la primera posición de ese tramo...",
  'Insertion sort': "Considera que el primer elemento es una lista de un solo elemento ya ordenado..."
}
```

> Nota: al guardar una copia del array en cada paso, el consumo de memoria crece con la cantidad de pasos. Para los tamaños que maneja la app (hasta 100 barras) no es un problema.

## Agregar un nuevo algoritmo

1. Creá `src/utils/miAlgoritmo.js` con una función `getMiAlgoritmoSteps(initialArray)` que copie el array, lo ordene y agregue un paso a la lista en cada comparación o movimiento.
2. Terminá siempre con un paso final con `active: []`, para que no quede ninguna barra resaltada.
3. Registralo en el objeto `ALGORITHM` de `constants.js`, usando como clave el nombre que se muestra en la barra de navegación.
4. Agregá su descripción en el objeto `INFO_ALGORITH` de `constants.js`, con la misma clave, para que `InfoAlgo.jsx` pueda mostrarla.

## Ideas para seguir

- [ ] Botones de paso a paso (avanzar y retroceder)
- [ ] Sonido con la Web Audio API según el valor de cada barra
- [ ] Tipos de arreglo inicial: aleatorio, casi ordenado, invertido
- [ ] Modo carrera con varios algoritmos en paralelo
- [ ] Más algoritmos: Merge sort, Quick sort, Heap sort

## Aprendizajes

Este proyecto me sirvió para practicar:

- Separar la lógica de los algoritmos de la interfaz con una lista de pasos
- Manejo de estado en React con `useState` (array, pasos, índice del paso, estado de ejecución y contadores)
- Animaciones con `useEffect` y `setTimeout`, incluyendo la limpieza del temporizador
- Elegir funciones dinámicamente a partir de un objeto (`ALGORITHM[algorithm]`)
- Comunicación entre componentes con props: el estado vive en `App.jsx` y los componentes hijos solo lo muestran
- Uso de librerías externas, como `canvas-confetti`
- Diseño de interfaces con Tailwind CSS
- Análisis de complejidad algorítmica

## Licencia

Este proyecto es de código abierto: cualquiera puede usar, copiar, pegar, modificar y compartir este código libremente, tanto para aprender como para proyectos propios.

## Autor

**Salvador Zumstein** · [GitHub](https://github.com/SalvaZum)
