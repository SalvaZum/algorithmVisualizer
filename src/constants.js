import { getBubbleSteps } from "./utils/bubbleSort.js"
import { getSelectionSteps } from "./utils/selectionSort.js"

export const ALGORITHM = {
  'bubble': getBubbleSteps,
  'selection': getSelectionSteps
}