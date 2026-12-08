import { getBubbleSteps } from "./algorithms/bubbleSort.js"
import { getSelectionSteps } from "./algorithms/selectionSort.js"
import { getInsertionSteps } from "./algorithms/insertionSort.js"

export const ALGORITHM = {
  'Bubble sort': getBubbleSteps,
  'Selection sort': getSelectionSteps,
  'Insertion sort': getInsertionSteps
}

export const INFO_ALGORITH = {
  'Bubble sort': "Compara pares de elementos adyacentes y los intercambia si están en el orden incorrecto, haciendo que los valores más grandes 'burbujeen' hacia el final en cada pasada, y creando un efecto 'liebres-tortugas'.",
  'Selection sort': "Busca el elemento mínimo del tramo sin ordenar y lo intercambia con la primera posición de ese tramo, avanzando el límite ordenado paso a paso.",
  'Insertion sort': "Considera que el primer elemento es una lista de un solo elemento ya ordenado. Toma cada elemento del tramo sin ordenar y lo inserta en su posición correcta dentro de la parte ya ordenada, desplazando hacia la derecha los elementos mayores para abrirle lugar."
}

export const generateNumber = (min, max)=>{ return Math.floor(Math.random() * (max - min) + min) }