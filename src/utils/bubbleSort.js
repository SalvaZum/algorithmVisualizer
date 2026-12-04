export function getBubbleSteps(initialArray) {
  const arr = [...initialArray]
  const steps = []
  let moves = 0
  let comparations = 0

  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length - i - 1; j++) {
      comparations++
      steps.push({ arr: [...arr], active: [j, j + 1], moves, comparations })
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]]
        moves++
        steps.push({ arr: [...arr], active: [j, j + 1], moves, comparations })
      }
    }
  }

  steps.push({ arr: [...arr], active: [], moves, comparations })
  return steps
}